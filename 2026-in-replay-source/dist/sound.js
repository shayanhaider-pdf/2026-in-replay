// An original score composed for the recap, with live synthesized UI sounds.
const speakerOff='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="m17 10 4 4m0-4-4 4"/></svg>';
const speakerOn='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 10v4h4l5 4V6l-5 4H4z"/><path d="M16 8.7c2 1.8 2 4.8 0 6.6M18.5 6c3.7 3.2 3.7 8.8 0 12"/></svg>';
export function setupSound(button) {
  const music=new Audio('./audio/replay-ambient.mp3');
  music.loop=true;music.preload='auto';music.volume=.55;
  let enabled=true, started=false, ctx=null, master=null, lastFX=0;
  try {enabled=localStorage.getItem('replay-sound')!=='muted'} catch{}
  const refresh=()=>{
    const playing=enabled&&!music.paused&&!music.ended;
    button.classList.toggle('is-playing', playing);
    button.innerHTML=playing?speakerOn:speakerOff;
    button.title=playing?'Mute sound':'Enable sound';
    button.setAttribute('aria-label',button.title);
    button.setAttribute('aria-pressed',String(playing));
  };
  function persist(){try{localStorage.setItem('replay-sound',enabled?'on':'muted')}catch{}}
  function engine(){
    const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;
    try {
      if(!ctx){ctx=new C();master=ctx.createGain();master.gain.value=.42;master.connect(ctx.destination)}
      if(ctx.state==='suspended')ctx.resume().catch(()=>{});
      return true;
    } catch {return false}
  }
  function start(){
    if(!enabled)return;
    started=true;engine();
    if(music.paused){const p=music.play();p?.then(refresh).catch(()=>refresh())}
  }
  function stop(){
    music.pause();if(master&&ctx){master.gain.cancelScheduledValues(ctx.currentTime);master.gain.setTargetAtTime(0,ctx.currentTime,.018)}
    refresh();
  }
  function sound(index=0,kind='page'){
    if(!enabled||!started||!engine()||ctx.state!=='running')return;
    const t=ctx.currentTime;if(t-lastFX<.15)return;lastFX=t;
    master.gain.cancelScheduledValues(t);master.gain.setTargetAtTime(.42,t,.018);
    // Airy, short filtered noise sweep. No jarring alert or exaggerated swoosh.
    const length=.32,samples=Math.round(ctx.sampleRate*length),buf=ctx.createBuffer(1,samples,ctx.sampleRate),d=buf.getChannelData(0);
    let z=0;for(let i=0;i<samples;i++){z=.72*z+.28*(Math.random()*2-1);d[i]=z}
    const n=ctx.createBufferSource(),bp=ctx.createBiquadFilter(),gain=ctx.createGain();n.buffer=buf;bp.type='bandpass';bp.Q.value=.7;
    bp.frequency.setValueAtTime(480,t);bp.frequency.exponentialRampToValueAtTime(2100,t+.11);bp.frequency.exponentialRampToValueAtTime(690,t+length);
    gain.gain.setValueAtTime(.001,t);gain.gain.linearRampToValueAtTime(.075,t+.075);gain.gain.exponentialRampToValueAtTime(.001,t+length);
    n.connect(bp).connect(gain).connect(master);n.start(t);n.stop(t+length);
    // A soft original two-note glass accent. Pitches agree with the score.
    const base=[440,523.251,659.255,587.33,493.88][index%5];
    [1,1.5].forEach((ratio,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain(),ts=t+.065+i*.045;o.type='sine';o.frequency.value=base*ratio;
      g.gain.setValueAtTime(.0001,ts);g.gain.exponentialRampToValueAtTime(i===0?.040:.018,ts+.018);g.gain.exponentialRampToValueAtTime(.0001,ts+.28);o.connect(g).connect(master);o.start(ts);o.stop(ts+.29);
    })
  }
  button.addEventListener('click',()=>{
    if(enabled&&started&&!music.paused){enabled=false;persist();stop()}
    else {enabled=true;persist();start()}
  });
  music.addEventListener('play',refresh);music.addEventListener('pause',refresh);music.addEventListener('error',refresh);
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){if(started)music.pause();if(ctx&&ctx.state==='running')ctx.suspend().catch(()=>{})}
    else if(started&&enabled)start()
  });
  refresh();
  return {start,transition(index){start();if(ctx&&ctx.state==='suspended')ctx.resume().then(()=>sound(index)).catch(()=>{});else sound(index)},get enabled(){return enabled}};
}
