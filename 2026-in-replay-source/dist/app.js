import * as THREE from './three.module.min.js';
import { setupSound } from './sound.js';

const chapters=[
  {name:'Opening',period:'JAN 01 – DEC 18, 2026',title:'2026<br><em>IN REPLAY.</em>',class:'large',lead:'One family account. An entire year of ideas, career moves, exam drills, side quests and extremely specific questions.',tags:['Our conversations','A year in highlights'],scene:'ribbon',label:'THE MEMORY ATLAS',detail:'2026 · CURATED EDITION',paper:'#f4f0e2',ink:'#18251f',accent:'#f05437',panel:'#d9e3ca',colors:['#f05437','#e0ac30','#193f35','#f8ddad']},
  {name:'The genres',period:'THE YEAR IN THEMES',title:'Your chat<br><em>multiverse.</em>',lead:'There was never just one storyline. The family account turned into a shared command centre for very different lives.',list:[['Pharma & engineering','Tulip, MES, validation'],['Medicine & residency','USMLE, clinical experience'],['Life administration','Visas, housing, travel'],['Curiosity & chaos','AI, menswear, cooking']],scene:'orbit',label:'THE THEMATIC ORBITS',detail:'FOUR INTERTWINED STORYLINES',paper:'#191d2c',ink:'#f6f1dc',accent:'#b8ee4e',panel:'#293048',colors:['#b8ee4e','#ff865e','#a6b0fd','#f5e1b4']},
  {name:'The opening arc',period:'JANUARY – MARCH',title:'From crystals<br><em>to couture.</em>',lead:'The year began with crystallography, MES interview prep, German tax questions and a remarkably serious wedding-suit quality-control incident.',metrics:[['€900','Custom wedding suit dispute'],['Mar 25','Desi wedding planning checklist']],tags:['Miller indices','Reciprocal lattice','Bride arrival rituals'],scene:'crystal',label:'MATERIAL SCIENCE MEETS MENSWEAR',detail:'THE EARLY-YEAR PLOT TWIST',paper:'#f2bacc',ink:'#34202d',accent:'#a22b4d',panel:'#eaa3b6',colors:['#a22b4d','#fce980','#572e56','#f5d6df']},
  {name:'New career chapter',period:'SPRING – MAY',title:'Hello,<br><em>Tulip.</em>',lead:'From digitising batch records to joining Tulip as a Solutions Engineer in May. The year’s work language was officially MES.',metrics:[['11 May','New role begins'],['8','Pharma curriculum modules later in 2026']],tags:['Bayer cleaning suite','GxP','Pharma workflows'],scene:'factory',label:'FROM WORKFLOW TO REALITY',detail:'THE PROFESSIONAL LEVEL-UP',paper:'#dce8f1',ink:'#1a3048',accent:'#075dba',panel:'#b5cbe6',colors:['#075dba','#fbb664','#253d68','#f2f4ea']},
  {name:'Study sprint',period:'APRIL – JUNE',title:'Step 2<br><em>season.</em>',lead:'The speed-run era: rapid-fire medical questions, exam traps, high-yield clues, and just one more practice question.',list:[['Squamous = calcium','A memory hook'],['Sensitivity vs specificity','Biostatistics arc'],['Fetal decelerations','Obstetrics marathon'],['Pleural fluid','Another very specific rabbit hole']],note:'USMLE Step 2 CK completed in June.',scene:'medical',label:'THE HIGH-YIELD MEMORY BANK',detail:'CLUE → DIAGNOSIS → TREATMENT',paper:'#e6efb4',ink:'#203624',accent:'#3c782f',panel:'#c0d88a',colors:['#3c782f','#fc8b51','#1e4d3c','#f0f3db']},
  {name:'Across the Atlantic',period:'JULY – OCTOBER',title:'Medicine<br><em>on the move.</em>',lead:'Clinical experience in the US became a whole new adventure: apartment hunting, packing, local transport, and learning how to start over in each city.',route:['Queens, NY','Sugar Land, TX','Morehead, KY'],metrics:[['3','Clinical locations'],['≈3 mo','US clinical experience']],scene:'route',label:'THE TRANSATLANTIC CHAPTER',detail:'NEW YORK · TEXAS · KENTUCKY',paper:'#f0ab73',ink:'#37241d',accent:'#b43d26',panel:'#eeb17b',colors:['#b43d26','#1f645e','#f8e3a9','#5c3533']},
  {name:'Match journey',period:'SEPTEMBER – DECEMBER',title:'The Match<br><em>marathon.</em>',lead:'From ERAS and program research to interview practice. The Morehead family medicine interview became a milestone worth celebrating.',metrics:[['≈105','Residency applications'],['29 Sep','Morehead interview invitation']],quote:'Interview prompt: Why Morehead?',scene:'ladder',label:'A FUTURE IN MEDICINE',detail:'APPLICATIONS · INTERVIEWS · NEXT STEPS',paper:'#242824',ink:'#f4f4e3',accent:'#f4bd3a',panel:'#353f35',colors:['#f4bd3a','#b4dbad','#d1745b','#e2e7d7']},
  {name:'The delivery streak',period:'SUMMER – AUTUMN',title:'App after<br><em>app.</em>',lead:'The pharma project sprint carried through the year. Cleaning schedules, electronic batch records, quality checks, dashboards, and an impressive number of acceptance criteria.',list:[['Bayer','Cleaning suite'],['Opella','EBR delivery and UAT'],['Corza','Blades & knives digitisation'],['Octapharma','MES training & site visit']],scene:'stack',label:'THE MES PROJECT STACK',detail:'REQUIREMENTS → BUILD → VALIDATE → TRAIN',paper:'#b4b1f1',ink:'#282149',accent:'#6936ba',panel:'#9d9bdf',colors:['#6936ba','#f7a94b','#513779','#f1e8ff']},
  {name:'Global brain',period:'ACROSS THE YEAR',title:'From lab<br><em>to diplomacy.</em>',lead:'On the same account: diffraction, international affairs, official statements, and a research project on US solar import tariffs. No topic was too niche.',tags:['Pakistan foreign policy','Press briefing drafts','US Section 201 tariffs','PV imports & decarbonisation'],scene:'globe',label:'RESEARCH WITHOUT BORDERS',detail:'SCIENCE · POLICY · WRITING',paper:'#23433f',ink:'#eef3d8',accent:'#f6ce66',panel:'#2d5a50',colors:['#f6ce66','#e88565','#b9d7b4','#d9e5d3']},
  {name:'The admin saga',period:'SUMMER – WINTER',title:'Paperwork:<br><em>the sequel.</em>',lead:'Blue Cards, family reunion, naturalisation, health insurance, Anmeldung, customs forms. The checklists developed checklists of their own.',metrics:[['121','Items in a family-reunion master tracker']],tags:['Documents','Appointments','Official portals','Print the form?'],scene:'paper',label:'THE BUREAUCRACY DIMENSION',detail:'A CHECKLIST WITHIN A CHECKLIST',paper:'#f2e4c9',ink:'#352f25',accent:'#a84a21',panel:'#dfcfac',colors:['#a84a21','#ec9c61','#41526a','#fff3d4']},
  {name:'Moving mode',period:'DECEMBER',title:'Berlin →<br><em>Munich.</em>',lead:'The apartment move became its own operations dashboard, featuring parcel labels, a meter reading, box weights and the wardrobe search of the century.',metrics:[['23','Numbered moving boxes'],['18 kg','Heaviest logged box (#21)'],['140 cm','Current closet width']],scene:'boxes',label:'THE LOGISTICS CHAPTER',detail:'PACK. WEIGH. LABEL. REPEAT.',paper:'#e9d496',ink:'#3b2b1d',accent:'#a95126',panel:'#ceb26e',colors:['#a95126','#f6e3a4','#654638','#6e8b52']},
  {name:'The AI laboratory',period:'NOVEMBER – DECEMBER',title:'AI on<br><em>AI on AI.</em>',lead:'A MacBook, local models, APIs, self-hosted assistants, Goose, and the dream of switching agents without losing context. Naturally, there was a Notion project for that.',tags:['Local LLMs','Goose','Agent orchestration','Browser automation','Tulbelt addons'],scene:'computer',label:'THE SIDE-PROJECT LAB',detail:'BUILDING THE THING THAT BUILDS THINGS',paper:'#262a43',ink:'#f4f3ea',accent:'#7ee5d0',panel:'#333957',colors:['#7ee5d0','#ed86c7','#949cff','#f1da83']},
  {name:'The investing era',period:'DECEMBER',title:'Small starts.<br><em>Long game.</em>',lead:'A new recurring investment routine arrived, followed immediately by questions about German retirement accounts and how the subsidies actually work.',metrics:[['€125','Weekly investment plan'],['80/20','S&P 500 / World ex USA split']],scene:'coins',label:'THE COMPOUNDING CHAPTER',detail:'A ROUTINE, NOT A FORECAST',paper:'#dae7c7',ink:'#21392d',accent:'#417a42',panel:'#c7d7a9',colors:['#417a42','#f1c764','#264b50','#f4f0d7']},
  {name:'The side quests',period:'ALL YEAR LONG',title:'Wait.<br><em>One more thing.</em>',lead:'The real signature of this account: no problem was too ordinary, too specific, or too unexpected for a full investigation.',list:[['A shrunken wool sweater','Conditioner rescue mission'],['A blinking Bosch key','Washing-machine detective'],['A 50 × 50 × 50 cm box','Storage search parameters'],['D.Va’s Legendary Kitten title','Gaming research department'],['Creamy pasta, no cream','Kitchen improvisation']],scene:'knot',label:'THE BEAUTIFULLY RANDOM CHAPTER',detail:'THE SIDE QUESTS WERE THE MAIN QUEST',paper:'#fe977f',ink:'#3a2024',accent:'#982b4c',panel:'#f37c78',colors:['#982b4c','#f9e16b','#f4bec7','#4c405b']},
  {name:'Your chat personality',period:'A VERY UNOFFICIAL AWARD',title:'The<br><em>Optimiser.</em>',lead:'You see a vague answer, a broken process or a messy table and immediately want it better. Shorter. More compact. And preferably editable.',quote:'“make it shorter and more compact”',tags:['The spreadsheet perfectionist','The follow-up specialist','The swarm-search enthusiast'],scene:'trophy',label:'YOUR CONVERSATION PERSONALITY',detail:'A PLAYFUL, EDITORIAL INTERPRETATION',paper:'#efe8d6',ink:'#211e23',accent:'#8b3c9c',panel:'#dbd0e8',colors:['#8b3c9c','#ffbe55','#355953','#f3d9b0']},
  {name:'The credits',period:'2026: THE FINAL CARD',title:'Make it.<br>Fix it.<br><em>Make it better.</em>',class:'compact',lead:'That is the title of your year. It was never about having all the answers. It was about always finding the next question.',note:'Based on available conversations through 18 December 2026. Highlights are curated, not ranked by chat volume. Here’s to the next chapter.',scene:'book',label:'YOUR YEAR AS A BOOK',detail:'NEXT UP: 2027',paper:'#161f27',ink:'#f7efd9',accent:'#f6a14e',panel:'#293944',colors:['#f6a14e','#ec7262','#a3e8cd','#e5dfac']}
];

const $=id=>document.getElementById(id);
let index=0, switching=false, autoplay=false, autoStart=0;
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const story=$('storyInner'), next=$('next'), prev=$('previous'), progress=$('progressBar');
const dialog=$('indexDialog');
const fmt=n=>String(n).padStart(2,'0');
const N=chapters.length;
const sound=setupSound($('soundButton'));
function buildStory(c,i){
  return `<h1 class="${c.class||''}">${c.title}</h1><p class="lede">${c.lead}</p>`
  +(c.route?`<div class="route">${c.route.map(t=>`<span>${t}</span>`).join('')}</div>`:'')
  +(c.metrics?`<div class="metrics">${c.metrics.map(([v,t])=>`<div class="metric"><strong>${v}</strong><small>${t}</small></div>`).join('')}</div>`:'')
  +(c.list?`<div class="list">${c.list.map(([v,t])=>`<div class="list-row"><b>${v}</b><span>${t}</span></div>`).join('')}</div>`:'')
  +(c.quote?`<div class="quote-box">${c.quote}</div>`:'')
  +(c.tags?`<div class="tags">${c.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>`:'')
  +(c.note?`<p class="note">${c.note}</p>`:'')
  +(i===N-1?`<div class="replay-actions"><button id="restart">Replay 2026</button><button id="saveCard">Save recap card</button></div>`:'');
}
function setTheme(c){
  const root=document.documentElement;
  for(const key of ['paper','ink','accent','panel'])root.style.setProperty('--'+key,c[key]);
  root.style.setProperty('--line',c.ink+'40');
  root.style.setProperty('--paper-quote',(['#191d2c','#242824','#23433f','#262a43','#161f27'].includes(c.paper))?'#1a201d':'#fff9e9');
  $('sceneLabel').textContent=c.label;
  $('sceneDetail').textContent=c.detail;
  root.style.setProperty('--stage-color',c.colors[2]);
}
function render(i,instant=false) {
  index=i;const c=chapters[i];setTheme(c);story.innerHTML=buildStory(c,i);story.className='story-inner'+(!instant?' enter':'');
  if(i===N-1){$('restart').onclick=()=>go(0);$('saveCard').onclick=saveCard}
  $('chapterCount').textContent=fmt(i+1)+'/'+fmt(N);
  $('currentChapter').textContent=fmt(i+1)+' / '+fmt(N)+'  ·  '+c.name;
  $('nextChapter').textContent=i<N-1?'Next: '+chapters[i+1].name:'That’s a wrap.';
  $('nextText').textContent=i===0?'Start replay':i===N-1?'Replay':'Continue';
  prev.disabled=i===0;
  [...progress.children].forEach((b,j)=>{b.className=j===i?'active':j<i?'done':'';b.setAttribute('aria-current',j===i?'step':'false');});
  [...$('chapterList').children].forEach((b,j)=>b.classList.toggle('active',j===i));
  autoStart=performance.now();progress.style.setProperty('--progress',0);
  changeScene(c,instant);
  if(location.hash!=='#'+(i+1))history.replaceState(null,'','#'+(i+1));
  if(i===N-1&&autoplay)togglePlay(false);
}
function go(i){
  if(switching||i===index||i<0||i>=N)return;
  sound.transition(i);
  switching=true;
  story.className='story-inner exit';
  setTimeout(()=>{render(i);switching=false;if(innerWidth<=660)window.scrollTo({top:0,behavior:reduce?'instant':'smooth'})},reduce?0:160)
}
function increment(){go(index===N-1?0:index+1)}
function togglePlay(force){
  autoplay=force??!autoplay;
  if(autoplay)sound.start();
  if(autoplay&&index===N-1)go(0);
  autoStart=performance.now();progress.style.setProperty('--progress',0);
  const el=$('autoplay');el.classList.toggle('active',autoplay);el.setAttribute('aria-label',autoplay?'Pause automatic recap':'Play automatic recap');el.title=autoplay?'Pause automatic recap':'Play automatic recap';
  el.innerHTML=autoplay?'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 5h4v14H7zM14 5h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
}
for(let i=0;i<N;i++){const c=chapters[i];const b=document.createElement('button');b.setAttribute('aria-label','Open '+c.name);b.title=c.name;b.onclick=()=>go(i);progress.append(b);const link=document.createElement('button');link.className='chapter-link';link.innerHTML=`<span class="index-num">${fmt(i+1)}</span><span class="index-name">${c.name}</span><span class="swatch" style="background:${c.accent}"></span>`;link.onclick=()=>{dialog.close();go(i)};$('chapterList').append(link)}
$('indexButton').onclick=()=>{if(autoplay)togglePlay(false);dialog.showModal()};$('closeIndex').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$('home').onclick=e=>{e.preventDefault();go(0)};next.onclick=increment;prev.onclick=()=>go(index-1);$('autoplay').onclick=()=>togglePlay();
document.addEventListener('keydown',e=>{if(dialog.open||e.target.matches('button,input,textarea'))return;if(e.key==='ArrowRight'){e.preventDefault();increment()}else if(e.key==='ArrowLeft'){e.preventDefault();go(index-1)}else if(e.key.toLowerCase()==='p'){togglePlay()}});
let touchX=0,touchY=0;document.querySelector('.story').addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY},{passive:true});document.querySelector('.story').addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(dy)*1.5){dx<0?increment():go(index-1)}},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&autoplay)togglePlay(false)});
function autoTick(t){if(autoplay&&!switching){const p=Math.min(1,(t-autoStart)/10500);progress.style.setProperty('--progress',p);if(p>=1)go(index+1)}requestAnimationFrame(autoTick)}requestAnimationFrame(autoTick);

// WebGL: each chapter is a distinct, original sculptural object. The contours are
// constructed as actual tube meshes, not a flat background image.
let renderer,scene,camera,active=null,outgoing=null,pointer={x:0,y:0},drag={x:0,y:0,down:false},clock=0,sceneTime=0;
let ready=false,software=false;
let canvas=$('canvas');const visual=$('visual');
const PI=Math.PI,TAU=PI*2;
const v=(x,y,z)=>new THREE.Vector3(x,y,z);
function mat(color,roughness=.32,metalness=.14){return new THREE.MeshPhysicalMaterial({color,roughness,metalness,clearcoat:.65,clearcoatRoughness:.22,envMapIntensity:1.55})}
function mesh(g,m,p=[0,0,0],r=[0,0,0],s=[1,1,1]){const o=new THREE.Mesh(g,m);o.position.set(...p);o.rotation.set(...r);o.scale.set(...s);return o}
function tube(points,m,r=.025,closed=false){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points,closed,'catmullrom',.5),Math.max(28,points.length*2),r,software?6:14,closed),m)}
function roundBox(w,h,d){
  // Precision bevels: a curved normal through the edge and corner instead of raw cube facets.
  const dims=[w,h,d],radius=Math.min(.09,w*.14,h*.14,d*.14);
  if(Math.min(w,h,d)<.13||Math.max(w,h,d)<.4)return new THREE.BoxGeometry(w,h,d);
  const seg=software?3:5, geo=new THREE.BoxGeometry(w,h,d,seg,seg,seg);
  const pos=geo.attributes.position,norm=geo.attributes.normal,q=new THREE.Vector3(),core=new THREE.Vector3(),normal=new THREE.Vector3();
  const values=(dim)=>{
    const a=dim/2;return seg===3?[-a,-a+radius,a-radius,a]:[-a,-a+radius*.3,-a+radius,a-radius,a-radius*.3,a];
  };
  const lookup=dims.map(values);
  for(let i=0;i<pos.count;i++){
    q.set(pos.getX(i),pos.getY(i),pos.getZ(i));
    for(let k=0;k<3;k++){
      const dim=dims[k],index=Math.min(seg,Math.max(0,Math.round((q.getComponent(k)/dim+.5)*seg)));
      q.setComponent(k,lookup[k][index]);core.setComponent(k,THREE.MathUtils.clamp(q.getComponent(k),-dim/2+radius,dim/2-radius));
    }
    normal.copy(q).sub(core).normalize();q.copy(core).addScaledVector(normal,radius);
    pos.setXYZ(i,q.x,q.y,q.z);norm.setXYZ(i,normal.x,normal.y,normal.z);
  }
  pos.needsUpdate=true;norm.needsUpdate=true;geo.computeBoundingSphere();return geo;
}
function box(w,h,d,m,p,r=[0,0,0]){return mesh(roundBox(w,h,d),m,p,r)}
function sphere(r,m,p,scale=[1,1,1]){return mesh(new THREE.SphereGeometry(r,software?24:56,software?16:36),m,p,[0,0,0],scale)}
function torus(r,t,m,p=[0,0,0],rot=[0,0,0]){return mesh(new THREE.TorusGeometry(r,t,12,120),m,p,rot)}
function cyl(a,b,h,m,p,r=[0,0,0],s=[1,1,1]){return mesh(new THREE.CylinderGeometry(a,b,h,software?14:40,1),m,p,r,s)}
function capsule(r,l,m,p,rot=[0,0,0]){return mesh(new THREE.CapsuleGeometry(r,l,software?4:10,software?12:24),m,p,rot)}
function roundedRing(g,m,rad,tilt,phase=0){g.add(torus(rad,.031,m,[0,0,0],tilt));const x=Math.cos(phase)*rad,y=Math.sin(phase)*rad;const dot=sphere(.105,m,[x,y,0]);dot.position.applyEuler(new THREE.Euler(...tilt));g.add(dot)}
function makeRibbon(g,m,variant=0){
  // A sculptural trefoil with a rounded rectangular profile. It is a single
  // continuous mesh, not a set of rings on a ball. Face pigments are part of
  // the mesh; the polished bevel catches the studio lights.
  const rows=software?128:250, sides=software?20:28;
  const pos=[],colors=[],indices=[];
  const palette=m.map(a=>a.color.clone());
  const cream=palette[3], coral=palette[0], gold=palette[1], deep=palette[2];
  const center=(t)=>{const a=1.30+.43*Math.cos(3*t+variant*.2);return v(a*Math.cos(2*t),a*Math.sin(2*t)*.95,.58*Math.sin(3*t+variant*.2))};
  for(let i=0;i<=rows;i++){
    const t=i/rows*TAU, centerPt=center(t);
    const tangent=center(t+.0001).sub(center(t-.0001)).normalize();
    const radial=v(Math.cos(2*t),Math.sin(2*t),0);radial.addScaledVector(tangent,-radial.dot(tangent)).normalize();
    const binormal=new THREE.Vector3().crossVectors(tangent,radial).normalize();
    const twist=.43*Math.sin(3*t+.35)+.55*Math.cos(t*2+variant)+.24;
    const axis1=radial.clone().multiplyScalar(Math.cos(twist)).addScaledVector(binormal,Math.sin(twist));
    const axis2=binormal.clone().multiplyScalar(Math.cos(twist)).addScaledVector(radial,-Math.sin(twist));
    const width=.39+.045*Math.cos(3*t),thick=.145+.015*Math.sin(t*3);
    for(let j=0;j<=sides;j++){
      const a=TAU*j/sides,x=Math.cos(a),y=Math.sin(a);
      const u=Math.sign(x)*Math.pow(Math.abs(x),.54),w=Math.sign(y)*Math.pow(Math.abs(y),.54);
      const pt=centerPt.clone().addScaledVector(axis1,width*u).addScaledVector(axis2,thick*w);
      pos.push(pt.x,pt.y,pt.z);
      // A warm glazed upper face, deep jade underside, gold and ivory along the rolled edges.
      let color;
      const sweep=.5+.5*Math.sin(t*2+.55);
      if(y>.25)color=coral.clone().lerp(cream,Math.pow(sweep,2)*.78);
      else if(y<-.25)color=deep.clone().lerp(coral,.04+.09*sweep);
      else color=gold.clone().lerp(cream,.50+.32*sweep);
      colors.push(color.r,color.g,color.b);
    }
  }
  for(let i=0;i<rows;i++)for(let j=0;j<sides;j++){
    const a=i*(sides+1)+j,b=(i+1)*(sides+1)+j;
    indices.push(a,a+1,b,b,a+1,b+1);
  }
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals();
  // Weld the duplicated UV seam normals so highlights flow around the loop.
  const normals=geo.attributes.normal;
  const blend=(a,b)=>{const n=v(normals.getX(a)+normals.getX(b),normals.getY(a)+normals.getY(b),normals.getZ(a)+normals.getZ(b)).normalize();normals.setXYZ(a,n.x,n.y,n.z);normals.setXYZ(b,n.x,n.y,n.z)};
  for(let i=0;i<=rows;i++)blend(i*(sides+1),i*(sides+1)+sides);
  for(let j=0;j<=sides;j++)blend(j,rows*(sides+1)+j);
  geo.userData.smoothRibbon=true;
  const material=new THREE.MeshPhysicalMaterial({color:0xffffff,vertexColors:true,metalness:.26,roughness:.27,clearcoat:.88,clearcoatRoughness:.16,envMapIntensity:1.75,side:THREE.DoubleSide});
  const ribbon=mesh(geo,material);g.add(ribbon);g.rotation.set(-.14,.20,-.26);
  g.userData.hero=true;
}
function makeGlobe(g,m){
  // Science / diplomacy: a smooth ceramic sphere with three latitude accents and a broad orbital ring.
  g.add(sphere(1.38,m[2],[0,0,0]));
  for(let k=0;k<7;k++){
    const lat=-1.05+k*.35,points=[];
    for(let i=0;i<100;i++){const t=TAU*i/100;points.push(v(1.396*Math.cos(lat)*Math.cos(t),1.396*Math.sin(lat),1.396*Math.cos(lat)*Math.sin(t)))}
    g.add(tube(points,m[3],.019,true))
  }
  const ring=torus(1.78,.075,m[0],[0,0,0],[.65,.22,-.58]);g.add(ring);
  g.add(sphere(.18,m[1],[1.30,1.02,.52]));g.rotation.z=-.2;
}
function makeOrbit(g,m){
  const center=sphere(.72,m[3],[0,0,0],[1,.85,1]);g.add(center);
  const ring=torus(1.52,.055,m[2],[0,0,0],[.61,.12,-.72]);g.add(ring);
  const ring2=torus(1.60,.045,m[1],[0,0,0],[.12,.54,.87]);g.add(ring2);
  const group=new THREE.Group();
  for(let k=0;k<4;k++){
    const a=TAU*k/4+.28;
    const sat=sphere(.44,m[k],[Math.cos(a)*1.45,Math.sin(a)*1.45,Math.sin(a*2)*.34],[1,1,.76]);
    sat.rotation.set(.3*k,.2*k,.28*k);group.add(sat);
  }
  g.add(group);g.rotation.set(.15,.16,-.10);
}
function makeCrystal(g,m){
  const cluster=new THREE.Group();
  for(let i=0;i<9;i++){
    const r=.29+(i%3)*.10, h=i===4?2.45:.9+(i*3%7)*.18;
    const item=mesh(new THREE.CylinderGeometry(0.06,r,h,6,1),m[i%4],[(i%3-1)*.69,(h-1)*.38,(Math.floor(i/3)-1)*.64],[.08*(i%3-1),.3*i,.16*(i%3-1)]);
    cluster.add(item);const geo=new THREE.EdgesGeometry(item.geometry);const ln=new THREE.LineSegments(geo,new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.38}));item.add(ln);
  }
  g.add(cluster);cluster.rotation.z=-.18;roundedRing(g,m[1],1.78,[1.0,0,.18],.6);roundedRing(g,m[0],1.60,[.6,1.0,.2],3.2);
}
function makeFactory(g,m){
  const base=box(3.1,.20,2.4,m[2],[0,-1.03,0]);g.add(base);
  const count=3;for(let i=0;i<count;i++){
    const x=(i-1)*1.02;g.add(box(.8,1.45,.88,m[i],[x,-.2,0]));
    g.add(box(.58,.4,.04,m[3],[x,.16,.46]));
    g.add(box(.46,.065,.05,m[2],[x,.08,.49]));
    g.add(box(.2,.13,.06,m[1],[x,-.50,.49]));g.add(cyl(.19,.19,.3,m[2],[x,.65,0]));
    for(let j=0;j<3;j++)g.add(box(.13,.12,.06,m[3],[x-.2+j*.2,-.25,.48]));
  }
  const p=[];for(let j=0;j<40;j++){const t=j/39;p.push(v(-1.35+2.7*t,1.04+.36*Math.sin(PI*t),.1));}g.add(tube(p,m[1],.09));
  for (let k=0;k<6;k++)g.add(box(.32,.08,.75,m[k%2],[(-2.5+k)*.52,-.65,1.02]));
  g.rotation.set(.15,.16,-.05)
}
function makeMedical(g,m){
  for(let i=0;i<3;i++){const ob=new THREE.Group();ob.add(capsule(.23,.82,m[i],[0,0,0]));ob.add(cyl(.235,.235,.037,m[3],[0,0,0]));ob.position.set((i-1)*.8,-.25+i*.18,.1*(i-1));ob.rotation.set(.08,0,.47+i*.37);g.add(ob)}
  const cross=new THREE.Group();cross.add(box(.35,1.28,.35,m[0],[0,0,0]),box(1.28,.35,.35,m[0],[0,0,0]));cross.position.set(.1,.89,-.42);cross.rotation.z=-.12;g.add(cross); 
  const pts=[v(-1.7,-.85,.75),v(-1.1,-.85,.75),v(-.76,-.85,.75),v(-.5,-.35,.75),v(-.19,-1.15,.75),v(.13,-.54,.75),v(.34,-.85,.75),v(.62,-.85,.75),v(1.7,-.85,.75)];
  const line=new THREE.CurvePath();for(let i=1;i<pts.length;i++)line.add(new THREE.LineCurve3(pts[i-1],pts[i]));g.add(mesh(new THREE.TubeGeometry(line,56,.042,8,false),m[1]));
  roundedRing(g,m[2],1.64,[.75,.52,.33],1.6);
}
function makeRoute(g,m){
  g.add(sphere(1.19,m[2],[0,-.1,0]));
  for(let k=1;k<11;k++){
    const lat=-PI/2+k/12*PI,pts=[];for(let i=0;i<90;i++){const a=i/90*TAU;pts.push(v(1.218*Math.cos(lat)*Math.cos(a),1.218*Math.sin(lat)-.1,1.218*Math.cos(lat)*Math.sin(a)))}g.add(tube(pts,m[3],.012,true))
  }
  for(let k=0;k<8;k++){const a=k*PI/4,pts=[];for(let i=0;i<90;i++){const t=i/90*TAU;pts.push(v(1.23*Math.cos(t)*Math.cos(a),1.23*Math.sin(t)-.1,1.23*Math.cos(t)*Math.sin(a)))}g.add(tube(pts,m[3],.012,true))}
  const arcs=[
    [v(-1.12,-.15,.55),v(-.92,.98,.84),v(-.37,1.7,.3),v(.45,1.2,.7)],
    [v(.45,1.2,.7),v(1.3,1,.65),v(1.68,.23,0),v(.97,-.45,.77)]
  ];
  arcs.forEach((p,i)=>g.add(tube(p,m[i],.065)));
  [arcs[0][0],arcs[0][3],arcs[1][3]].forEach((p,i)=>{g.add(sphere(.14,m[i],p.toArray()));g.add(torus(.23,.025,m[i],p.toArray(),[.5,.4,0]))})
}
function makeLadder(g,m){
  for(let i=0;i<6;i++)g.add(box(.68+.09*i,.32,1.25,m[i%4],[-1.28+i*.5,-1.22+i*.35,0],[0,0,0]));
  g.add(torus(.38,.09,m[0],[1.18,1.15,0],[.2,.5,.5]));g.add(sphere(.17,m[3],[1.18,1.15,0]));g.add(tube([v(-1.7,-1.35,.8),v(-.88,-.08,.8),v(-.15,.5,.8),v(.8,1.2,.8)],m[1],.028));
}
function makeStack(g,m){
  for(let k=0;k<5;k++){
    const item=new THREE.Group();const y=-1.05+k*.49;
    item.add(box(2.4,.31,1.57,m[k%4],[0,0,0]));item.add(box(2.12,.025,1.32,m[3],[0,.17,0]));
    for(let i=0;i<4;i++){item.add(box(.34+.22*(i%2),.03,.095,m[(k+1)%3],[-.65+i*.42,.19,.3]))}
    item.add(box(.7,.03,.13,m[2],[-.51,.19,-.25]));item.position.set(.08*Math.sin(k*2),y,.08*Math.cos(k));item.rotation.set(.002,k*.16-.3,.07*Math.sin(k));g.add(item);
  }
  g.rotation.z=-.08;
}
function makePaper(g,m){
  for(let k=0;k<8;k++){const p=new THREE.Group();p.add(box(1.75,2.25,.048,m[(k%3===0)?1:3],[0,0,0]));
    for(let j=0;j<6;j++){p.add(box(.70+(j%3)*.18,.06,.02,m[2],[-.1,.7-j*.25,.04]));p.add(box(.1,.1,.02,m[0],[-.67,.7-j*.25,.04]))}
    p.rotation.set(-.05*k,.04*k,-.20+k*.055);p.position.set(.06*k,-.035*k,.16*(k-3));g.add(p);}
  g.add(torus(.42,.08,m[0],[.8,-.62,.92],[0,0,0]));g.add(box(.48,.095,.07,m[0],[.81,-.59,.98],[0,0,.75]));
}
function makeBoxes(g,m){
  const coords=[[-.95,-.65,.45],[.18,-.65,.45],[.85,-.65,-.48],[-.4,.34,.43],[.38,.25,-.55],[-.4,1.13,.37]];
  coords.forEach(([x,y,z],i)=>{
    const a=i===5?.63:.90,b=i===5?.60:.88,d=i===5?.67:.84;
    const bp=new THREE.Group();bp.add(box(a,b,d,m[i%3===0?1:0],[0,0,0]));bp.add(box(.16,.02,d+.01,m[2],[0,b/2+.011,0]));bp.add(box(.16,.22,.025,m[2],[0,b/2-.10,d/2+.01]));bp.add(box(.29,.2,.03,m[3],[-.18,-.07,d/2+.025]));
    bp.position.set(x,y,z);bp.rotation.y=.06*(i%3-1);g.add(bp)
  });
}
function makeComputer(g,m){
  const base=new THREE.Group();base.add(box(2.8,.14,1.95,m[2],[0,-.73,.42]));base.add(box(2.6,.02,1.55,m[0],[0,-.649,.40]));for(let i=0;i<6;i++)for(let j=0;j<12;j++)base.add(box(.13,.025,.11,m[2],[-1.04+j*.185,-.63,.18-i*.16]));base.add(box(.65,.026,.29,m[1],[0,-.62,1.06]));g.add(base);
  const screen=new THREE.Group();screen.add(box(2.8,1.83,.12,m[2],[0,.05,0]));screen.add(box(2.55,1.58,.025,m[0],[0,.05,.077]));for(let i=0;i<7;i++)screen.add(box(.45+(i%3)*.37,.07,.015,m[i%3],[.08-(i%3)*.19,.57-i*.16,.10]));screen.rotation.x=-.24;screen.position.set(0,.27,-.55);g.add(screen);
  for(let j=0;j<5;j++){const a=j*TAU/5;g.add(sphere(.10,m[j%4],[1.45*Math.cos(a),.8+.65*Math.sin(a),.05]))}
}
function makeCoins(g,m){
  [4,7,10].forEach((n,j)=>{for(let i=0;i<n;i++){g.add(cyl(.45,.45,.12,m[(i+j)%3===0?0:1],[(j-1)*1.02,-1.0+i*.13,.13*Math.sin(j)]));g.add(torus(.40,.017,m[3],[(j-1)*1.02,-.934+i*.13,.13*Math.sin(j)],[PI/2,0,0]))}});
  let pts=[v(-1.65,-.25,.7),v(-.8,.08,.6),v(.01,.5,.4),v(.85,1.1,.25),v(1.49,1.48,.06)];g.add(tube(pts,m[0],.06));
}
function makeKnot(g,m){
  makeRibbon(g,m,2);g.rotation.set(.24,.38,.38);
}
function makeTrophy(g,m){
  g.add(cyl(.55,.72,.25,m[2],[0,-1.13,0]));g.add(cyl(.30,.39,.19,m[1],[0,-.91,0]));g.add(cyl(.13,.16,.64,m[1],[0,-.60,0]));g.add(cyl(.74,.30,.85,m[0],[0,.1,0]));g.add(cyl(.79,.70,.14,m[1],[0,.58,0]));g.add(sphere(.56,m[0],[0,.02,0],[1,.65,1]));
  // Hollow-looking handles built from tube arcs
  for(const sign of [-1,1]){const points=[];for(let j=0;j<60;j++){const a=-PI/2+PI*j/59;points.push(v(sign*(.60+.49*Math.cos(a)),.26+.49*Math.sin(a),0))}g.add(tube(points,m[1],.075))}
  const star=new THREE.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.32:.71;const x=r*Math.cos(a),y=r*Math.sin(a);i===0?star.moveTo(x,y):star.lineTo(x,y)}star.closePath();g.add(mesh(new THREE.ExtrudeGeometry(star,{depth:.13,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.045,bevelThickness:.045}),m[1],[0,.93,.06],[.05,0,-.1]));
  roundedRing(g,m[3],1.72,[1.0,.1,-.6],1.4)
}
function makeBook(g,m){
 const book=new THREE.Group();book.add(box(1.75,2.55,.28,m[3],[0,0,0]));book.add(box(1.84,2.65,.065,m[0],[0,0,.19]));book.add(box(1.84,2.65,.065,m[1],[0,0,-.19]));book.add(box(.16,2.66,.47,m[2],[-.86,0,0]));for(let i=0;i<13;i++)book.add(box(1.66,.012,.02,m[2],[.02,-1.20+i*.19,-.014]));for(let k=0;k<5;k++){book.add(torus(.22+k*.105,.018,m[2],[.14,.28,.238],[0,0,.1]));}for(let i=0;i<3;i++)book.add(box(.64-i*.09,.065,.03,m[2],[.05,-.46-.18*i,.238]));book.rotation.set(.07,-.32,-.17);g.add(book);roundedRing(g,m[2],1.83,[.6,.1,.4],3.6)
}
const builds={ribbon:makeRibbon,globe:makeGlobe,orbit:makeOrbit,crystal:makeCrystal,factory:makeFactory,medical:makeMedical,route:makeRoute,ladder:makeLadder,stack:makeStack,paper:makePaper,boxes:makeBoxes,computer:makeComputer,coins:makeCoins,knot:makeKnot,trophy:makeTrophy,book:makeBook};
function dispose(obj) {obj.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){const ar=Array.isArray(o.material)?o.material:[o.material];ar.forEach(x=>x.dispose())}})}
function changeScene(c,instant){
  if(!ready)return;
  drag.x=0;drag.y=0;
  if(outgoing){scene.remove(outgoing);dispose(outgoing);outgoing=null}
  if(active){scene.remove(active);dispose(active);active=null}
  const g=new THREE.Group(), inner=new THREE.Group();
  const materials=c.colors.map((color,i)=>mat(color,.27+i*.035,.12+i*.045));
  builds[c.scene](inner,materials);g.add(inner);g.userData={inner,birth:performance.now()-(instant?1000:0),phase:index*.23,hero:!!inner.userData.hero};g.scale.setScalar(instant||reduce?1:.55);scene.add(g);active=g;sceneTime=performance.now();
  if(!instant&&!reduce&&canvas.animate)canvas.animate([{opacity:0,filter:'blur(7px)',transform:'scale(.96)'},{opacity:1,filter:'blur(0px)',transform:'scale(1)'}],{duration:620,easing:'cubic-bezier(.16,1,.3,1)'});
  if(reduce&&outgoing){scene.remove(outgoing);dispose(outgoing);outgoing=null}
}
// A small CPU rasteriser. It projects the same real Three.js scene graph and
// depth-sorts its strokes/facets, for browsers where WebGL is disabled.
function makeSoftRenderer(surface){
  const ctx=surface.getContext('2d',{alpha:true});if(!ctx)throw Error('Canvas 2D unavailable');
  let W=1,H=1,dpr=Math.min(devicePixelRatio,1.5), light=v(.35,.8,.55).normalize();
  const smoothCanvas=document.createElement('canvas'),smoothCtx=smoothCanvas.getContext('2d',{alpha:true});
  let SW=1,SH=1,smoothImage=null,zbuffer=null;
  let world=new THREE.Vector3(),cam=new THREE.Vector3(),normal=new THREE.Vector3();
  const colorCSS=(color,intensity=1,highlight=0)=>{const a=color.clone().multiplyScalar(intensity);if(highlight>0)a.lerp(new THREE.Color(1,1,.93),highlight);return '#'+a.getHexString(THREE.SRGBColorSpace)};
  function project(p,obj,camr){
    world.copy(p).applyMatrix4(obj.matrixWorld);cam.copy(world).applyMatrix4(camr.matrixWorldInverse);
    const depth=-cam.z;const projected=world.clone().project(camr);
    return {x:(projected.x+1)*W*.5,y:(1-projected.y)*H*.5,d:depth};
  }
  function linePoints(obj,pts,r,col,camr,items){
    const first=pts.map(p=>project(p,obj,camr)),s=obj.getWorldScale(new THREE.Vector3()).length()/Math.sqrt(3);
    const focal=H/(2*Math.tan(36*PI/360));
    for(let i=1;i<first.length;i++){const a=first[i-1],b=first[i];const d=(a.d+b.d)*.5;items.push({type:'line',a,b,d,w:Math.max(.7,2*r*focal*s/d),color:col})}
  }
  function drawSmoothRibbon(obj,camr){
    // True interpolated vertex lighting + z-buffer. Low-resolution raster target
    // enables smooth continuous 3D surfaces even without a WebGL context.
    if(!smoothCtx)return;
    const target=Math.min(1,660/Math.max(W,H)),w=Math.max(1,Math.round(W*target)),h=Math.max(1,Math.round(H*target));
    if(w!==SW||h!==SH||!smoothImage){SW=w;SH=h;smoothCanvas.width=w;smoothCanvas.height=h;smoothImage=smoothCtx.createImageData(w,h);zbuffer=new Float32Array(w*h)}
    zbuffer.fill(Infinity);const pix=smoothImage.data;pix.fill(0);
    const geo=obj.geometry,pa=geo.attributes.position,na=geo.attributes.normal,ca=geo.attributes.color,ix=geo.index,normalMatrix=new THREE.Matrix3().getNormalMatrix(obj.matrixWorld),n=new THREE.Vector3();
    const key=v(-.48,.65,.59).normalize(),fill=v(.72,.15,.68).normalize(),rim=v(.4,.6,-.65).normalize(),half=v(-.27,.36,1).normalize(),half2=v(.38,.09,1).normalize();
    const verts=new Float32Array(pa.count*6);
    function gamma(a){a=Math.min(1,Math.max(0,a));return 255*(a<=.0031308?12.92*a:1.055*Math.pow(a,1/2.4)-.055)}
    for(let i=0;i<pa.count;i++){
      const pr=project(v(pa.getX(i),pa.getY(i),pa.getZ(i)),obj,camr);n.set(na.getX(i),na.getY(i),na.getZ(i)).applyMatrix3(normalMatrix).normalize();
      const K=Math.max(0,n.dot(key)),F=Math.max(0,n.dot(fill)),R=Math.max(0,n.dot(rim));
      const diffuse=.35+.95*K+.28*F+.34*R;
      const sheen=.30*Math.pow(Math.max(0,n.dot(half)),9)+.55*Math.pow(Math.max(0,n.dot(half)),34)+.18*Math.pow(Math.max(0,n.dot(half2)),18);
      const r=ca.getX(i),g=ca.getY(i),b=ca.getZ(i),off=i*6;
      verts[off]=pr.x*target;verts[off+1]=pr.y*target;verts[off+2]=pr.d;
      verts[off+3]=gamma((r*diffuse+sheen*.95)/(1+.20*sheen));
      verts[off+4]=gamma((g*diffuse+sheen*.89)/(1+.20*sheen));
      verts[off+5]=gamma((b*diffuse+sheen*.77)/(1+.20*sheen));
    }
    for(let tri=0;tri<ix.count;tri+=3){
      const a=ix.getX(tri)*6,b=ix.getX(tri+1)*6,c=ix.getX(tri+2)*6;
      const ax=verts[a],ay=verts[a+1],bx=verts[b],by=verts[b+1],cx=verts[c],cy=verts[c+1];
      const den=(by-cy)*(ax-cx)+(cx-bx)*(ay-cy);if(den>=-.0001)continue;
      const minx=Math.max(0,Math.floor(Math.min(ax,bx,cx))),maxx=Math.min(w-1,Math.ceil(Math.max(ax,bx,cx)));
      const miny=Math.max(0,Math.floor(Math.min(ay,by,cy))),maxy=Math.min(h-1,Math.ceil(Math.max(ay,by,cy)));
      const inv=1/den,stepA=(by-cy)*inv,stepB=(cy-ay)*inv;
      for(let y=miny;y<=maxy;y++){
        let A=((by-cy)*(minx+.5-cx)+(cx-bx)*(y+.5-cy))*inv;
        let B=((cy-ay)*(minx+.5-cx)+(ax-cx)*(y+.5-cy))*inv;
        for(let x=minx;x<=maxx;x++,A+=stepA,B+=stepB){
          const C=1-A-B;if(A<-.00001||B<-.00001||C<-.00001)continue;
          const depth=A*verts[a+2]+B*verts[b+2]+C*verts[c+2],z=y*w+x;
          if(depth>=zbuffer[z])continue;zbuffer[z]=depth;
          const p=z*4;pix[p]=A*verts[a+3]+B*verts[b+3]+C*verts[c+3];pix[p+1]=A*verts[a+4]+B*verts[b+4]+C*verts[c+4];pix[p+2]=A*verts[a+5]+B*verts[b+5]+C*verts[c+5];pix[p+3]=255;
        }
      }
    }
    smoothCtx.putImageData(smoothImage,0,0);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(smoothCanvas,0,0,W,H);
  }
  return {setSize(w,h){W=w;H=h;surface.width=Math.max(1,Math.round(w*dpr));surface.height=Math.max(1,Math.round(h*dpr))},render(sc,camr){
    sc.updateMatrixWorld(true);camr.updateMatrixWorld(true);
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);let items=[],smooth=[];
    sc.traverse(obj=>{
      if(!obj.isMesh||!obj.geometry||!obj.material?.color)return;
      const geo=obj.geometry,p=geo.parameters||{},color=obj.material.color,col=colorCSS(color);
      if(geo.userData.smoothRibbon){smooth.push(obj);return}
      if(geo.type==='SphereGeometry'){
        const center=project(v(0,0,0),obj,camr),x=project(v(p.radius,0,0),obj,camr),y=project(v(0,p.radius,0),obj,camr);
        const scale=obj.getWorldScale(new THREE.Vector3()),focal=H/(2*Math.tan(36*PI/360));
        const radiusX=Math.max(1,p.radius*focal*scale.x/center.d),radiusY=Math.max(1,p.radius*focal*scale.y/center.d);
        items.push({type:'sphere',center,rx:radiusX,ry:radiusY,d:center.d,col,light:colorCSS(color,1.42),dark:colorCSS(color,.48)});
        return;
      }
      if(geo.type==='TubeGeometry'){
        if(!obj.userData.softPath){obj.userData.softPath=p.path.getPoints(Math.min(140,Math.max(30,p.tubularSegments)))}
        linePoints(obj,obj.userData.softPath,p.radius,col,camr,items);return;
      }
      if(geo.type==='TorusGeometry'){
        if(!obj.userData.softPath){obj.userData.softPath=Array.from({length:101},(_,i)=>v(p.radius*Math.cos(i/100*TAU),p.radius*Math.sin(i/100*TAU),0))}
        linePoints(obj,obj.userData.softPath,p.tube,col,camr,items);return;
      }
      if(geo.type==='TorusKnotGeometry'){
        if(!obj.userData.softPath){obj.userData.softPath=Array.from({length:161},(_,i)=>{const u=i/160*p.p*TAU,qp=p.q/p.p*u;return v(p.radius*(2+Math.cos(qp))*.5*Math.cos(u),p.radius*(2+Math.cos(qp))*.5*Math.sin(u),p.radius*.5*Math.sin(qp))})}
        linePoints(obj,obj.userData.softPath,p.tube,col,camr,items);return;
      }
      const pos=geo.attributes.position,idx=geo.index,normalAttr=geo.attributes.normal;if(!pos)return;
      const verts=Array.from({length:pos.count},(_,i)=>project(v(pos.getX(i),pos.getY(i),pos.getZ(i)),obj,camr));
      const len=idx?idx.count:pos.count,vertexColors=geo.attributes.color;const faceColor=new THREE.Color();
      for(let i=0;i<len;i+=3){const ia=idx?idx.getX(i):i,ib=idx?idx.getX(i+1):i+1,ic=idx?idx.getX(i+2):i+2,a=verts[ia],b=verts[ib],c=verts[ic];if(!a||!b||!c)continue;
        const cross=(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);if(cross>=0)continue; // closed solids: paint only front-facing surfaces
        let intensity=.88,shine=0;
        if(normalAttr){
          normal.set((normalAttr.getX(ia)+normalAttr.getX(ib)+normalAttr.getX(ic))/3,(normalAttr.getY(ia)+normalAttr.getY(ib)+normalAttr.getY(ic))/3,(normalAttr.getZ(ia)+normalAttr.getZ(ib)+normalAttr.getZ(ic))/3).transformDirection(obj.matrixWorld);
          intensity=.59+.60*Math.max(0,normal.dot(light))+.13*Math.max(0,-normal.x);
          const lightSpec=Math.max(0,normal.dot(v(.19,.42,.887).normalize()));shine=Math.pow(lightSpec,12)*.35;
        }
        faceColor.copy(color);if(vertexColors){faceColor.setRGB((vertexColors.getX(ia)+vertexColors.getX(ib)+vertexColors.getX(ic))/3,(vertexColors.getY(ia)+vertexColors.getY(ib)+vertexColors.getY(ic))/3,(vertexColors.getZ(ia)+vertexColors.getZ(ib)+vertexColors.getZ(ic))/3)}
        items.push({type:'face',a,b,c,d:(a.d+b.d+c.d)/3,col:colorCSS(faceColor,intensity,shine)});
      }
    });
    items.sort((a,b)=>b.d-a.d);
    for(const it of items){
      if(it.type==='line'){ctx.strokeStyle=it.color;ctx.lineWidth=it.w;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();ctx.moveTo(it.a.x,it.a.y);ctx.lineTo(it.b.x,it.b.y);ctx.stroke()}
      else if(it.type==='face'){ctx.fillStyle=it.col;ctx.strokeStyle=it.col;ctx.lineWidth=.6;ctx.beginPath();ctx.moveTo(it.a.x,it.a.y);ctx.lineTo(it.b.x,it.b.y);ctx.lineTo(it.c.x,it.c.y);ctx.closePath();ctx.fill();ctx.stroke()}
      else {ctx.save();ctx.translate(it.center.x,it.center.y);ctx.scale(it.rx,it.ry);const grd=ctx.createRadialGradient(-.36,-.43,.04,0,0,1.12);grd.addColorStop(0,it.light);grd.addColorStop(.58,it.col);grd.addColorStop(1,it.dark);ctx.fillStyle=grd;ctx.beginPath();ctx.arc(0,0,1,0,TAU);ctx.fill();ctx.restore()}
    }
    smooth.forEach(obj=>drawSmoothRibbon(obj,camr));
  }};
}
function studioEnvironment(){
  // High-dynamic-range virtual studio: large key, warm strip and cool rim.
  // Generated locally; no external HDR files, texture requests or copyrighted image.
  const width=512,height=256,data=new Float32Array(width*height*4);
  const lights=[
    {d:v(-.6,.65,.62).normalize(),c:[6.5,5.75,4.7],sharp:12},
    {d:v(.75,.2,-.63).normalize(),c:[3.8,5.1,7.0],sharp:22},
    {d:v(.05,.95,.20).normalize(),c:[3.2,3.8,3.2],sharp:8},
    {d:v(.6,-.25,.78).normalize(),c:[2.0,1.15,.62],sharp:27}
  ];
  for(let y=0;y<height;y++)for(let x=0;x<width;x++){
    const u=(x+.5)/width,theta=(y+.5)/height*PI,phi=u*TAU;
    const d=v(-Math.sin(theta)*Math.cos(phi),Math.cos(theta),Math.sin(theta)*Math.sin(phi));let rgb=[.16,.19,.20];
    for(const l of lights){const k=Math.exp((d.dot(l.d)-1)*l.sharp);for(let c=0;c<3;c++)rgb[c]+=l.c[c]*k}
    const at=(y*width+x)*4;data[at]=rgb[0];data[at+1]=rgb[1];data[at+2]=rgb[2];data[at+3]=1;
  }
  const map=new THREE.DataTexture(data,width,height,THREE.RGBAFormat,THREE.FloatType);map.mapping=THREE.EquirectangularReflectionMapping;map.needsUpdate=true;
  const generator=new THREE.PMREMGenerator(renderer);const target=generator.fromEquirectangular(map);scene.environment=target.texture;scene.environmentIntensity=.95;map.dispose();generator.dispose();
}
function initScene(){
  try{
    renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.14;
  }catch(e){
    try{software=true;const replacement=document.createElement('canvas');replacement.id='canvas';replacement.setAttribute('aria-hidden','true');canvas.replaceWith(replacement);canvas=replacement;renderer=makeSoftRenderer(canvas);document.documentElement.classList.add('software-render')}catch(error){document.documentElement.classList.add('no-webgl');console.warn('3D rendering unavailable:',error);return}
  }
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(36,1,.1,60);camera.position.set(0,.1,7.7);camera.lookAt(0,0,0);if(!software){try{studioEnvironment()}catch(e){console.warn('Studio reflections unavailable',e)}}
  scene.add(new THREE.HemisphereLight('#fdf4dd','#414b6b',1.6));const key=new THREE.DirectionalLight('#fff5df',3.2);key.position.set(-3,4,5);scene.add(key);const edge=new THREE.DirectionalLight('#b7c8ff',2.6);edge.position.set(4,2,-5);scene.add(edge);const fill=new THREE.DirectionalLight('#ffb988',.9);fill.position.set(3,-1,3);scene.add(fill);
  const resize=()=>{const r=visual.getBoundingClientRect();const w=Math.max(1,r.width),h=Math.max(1,r.height);renderer.setSize(w,h,false);camera.aspect=w/h;camera.position.z=camera.aspect<.82?8.9:camera.aspect>1.3?7.15:7.7;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(visual);resize();
  visual.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect();pointer.x=(e.clientX-r.left)/r.width*2-1;pointer.y=(e.clientY-r.top)/r.height*2-1;if(drag.down){drag.x+=e.movementX*.006;drag.y+=e.movementY*.006}});
  visual.addEventListener('pointerleave',()=>{pointer.x=0;pointer.y=0;drag.down=false});canvas.addEventListener('pointerdown',e=>{drag.down=true;if(e.pointerType==='mouse')canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointerup',()=>{drag.down=false});canvas.addEventListener('pointercancel',()=>{drag.down=false});
  ready=true;requestAnimationFrame(animate)
}
const ease=t=>1-Math.pow(1-t,4);
function animate(t){
  requestAnimationFrame(animate);if(document.hidden)return;
  if(software&&t-clock<40)return;clock=t;
  if(active){
    const p=reduce?1:Math.min(1,(t-active.userData.birth)/950),q=ease(p);active.scale.setScalar(.55+.45*q);active.position.y=reduce?0:-.18*(1-q)+Math.sin(t*.00095+index)*.035;
    const inner=active.userData.inner,phase=active.userData.phase;
    if(!reduce){const elapsed=(t-active.userData.birth)/1000;const slow=active.userData.hero?elapsed*.21:Math.sin(elapsed*.29+phase)*.48;active.rotation.y+=(slow+pointer.x*.32+drag.x-active.rotation.y)*.05;active.rotation.x+=(.10+Math.cos(elapsed*.21+phase)*.12-pointer.y*.18+drag.y-active.rotation.x)*.05;active.rotation.z=-.06*(1-q)+.04*Math.sin(elapsed*.38+phase);}
    else active.rotation.set(.10,.30,0)
  }
  if(outgoing){const p=Math.min(1,(t-outgoing.userData.start)/430);outgoing.scale.setScalar(Math.max(.001,outgoing.userData.fromScale*(1-.65*p)));outgoing.rotation.z+=.016;outgoing.position.x=3.2*p;if(p>=1){scene.remove(outgoing);dispose(outgoing);outgoing=null}}
  renderer.render(scene,camera);
}
function saveCard(){
  const c=document.createElement('canvas');c.width=1080;c.height=1440;const ctx=c.getContext('2d');const ch=chapters[N-1];ctx.fillStyle=ch.paper;ctx.fillRect(0,0,c.width,c.height);
  ctx.strokeStyle='#ffffff33';ctx.lineWidth=2;ctx.strokeRect(45,45,990,1350);
  ctx.fillStyle=ch.accent;ctx.font='bold 34px Arial';ctx.fillText('✳ REPLAY / 26',72,108);
  ctx.fillStyle=ch.ink;ctx.font='900 110px Arial';ctx.fillText('Make it.',66,270);ctx.fillText('Fix it.',66,380);ctx.fillStyle=ch.accent;ctx.font='900 90px Arial';ctx.fillText('Make it better.',66,484);
  if(ready){const r=canvas.width/canvas.height;const w=Math.min(940,510*r),h=w/r;ctx.drawImage(canvas,(1080-w)/2,525,w,h)}
  ctx.fillStyle=ch.ink;ctx.font='bold 31px Arial';ctx.fillText('THE FAMILY ACCOUNT · 2026',72,1170);
  ctx.font='25px Arial';ctx.fillText('Work. Study. Family. Curiosity. Side quests.',72,1225);ctx.fillText('A year of highlights through 18 December.',72,1265);
  ctx.fillStyle=ch.accent;ctx.font='bold 33px Arial';ctx.fillText('NEXT UP: 2027',72,1345);
  const a=document.createElement('a');a.download='2026-in-replay.png';a.href=c.toDataURL('image/png');a.click()
}
initScene();
const initial=Math.min(N-1,Math.max(0,Number(location.hash.replace('#',''))-1||0));render(initial,true);
