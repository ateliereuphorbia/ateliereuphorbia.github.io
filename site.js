/* Atelier Euphorbia. Views are switched by the URL hash; area pages are rendered from `areas`. */
{
/* line drawings, viewBox 0 0 240 200 */
const D={
 arm:'<path class="thin" d="M20 176H220"/><path d="M70 176l8-22h44l8 22"/><path d="M100 154V132"/><path d="M100 124 76 62 168 44"/><circle cx="100" cy="124" r="8"/><circle cx="76" cy="62" r="7"/><path d="M168 44l14-10M168 44l16 4"/><path class="thin dash" d="M76 62m-44 0a44 44 0 0 1 88 0"/><circle class="dot" cx="196" cy="36" r="9"/>',
 game:'<rect x="76" y="16" width="88" height="168" rx="12"/><path class="thin" d="M88 40h64v96H88ZM88 64h64M88 88h64M88 112h64M109.3 40v96M130.700 40v96"/><path d="M108 160h24"/><circle class="dot" cx="120" cy="76" r="8"/>',
 cer:'<path class="thin" d="M20 176H220"/><path d="M86 28h36M92 28v16c-30 18-42 46-42 76 0 34 24 56 54 56s54-22 54-56c0-30-12-58-42-76V28"/><path class="thin" d="M52 108c28 10 76 10 104 0M51 126c30 10 78 10 106 0"/><path d="M168 132h44c0 26-9 44-22 44s-22-18-22-44Z"/><circle class="dot" cx="104" cy="20" r="8"/>',
 art:'<rect x="40" y="26" width="160" height="130"/><rect class="thin" x="54" y="40" width="132" height="102"/><path d="M54 122c30-22 50 6 74-12s38-6 58 4"/><path class="thin" d="M120 26V10M110 10h20M20 184H220"/><circle class="dot" cx="150" cy="72" r="11"/>',
 toy:'<path class="thin" d="M20 176H220"/><path d="M50 176V96h100v80"/><path d="M42 96V72h16v10h16V72h20v10h16V72h20v10h16V72h12v24Z"/><path d="M86 176v-30a14 14 0 0 1 28 0v30"/><path d="M170 176v-40l18-22 18 22v40"/><circle class="dot" cx="188" cy="98" r="8"/>',
 vid:'<rect x="30" y="34" width="180" height="116" rx="4"/><path d="M106 70v44l38-22Z"/><path class="thin" d="M30 132h180M120 150v26M84 176h72"/><path class="thin dash" d="M30 34 8 16M210 34l22-18"/><circle class="dot" cx="74" cy="132" r="6"/>'
};
const areas=[
 {id:'robotic-arms',ask:'robotic arms',k:'arm',t:'Robotic arms',s:'Machines that move with care',st:'Active project',
  l:'Our robotics workshop designs and builds robotic arms. We treat a machine the way a sculptor treats a figure: every joint, curve and motion should be useful and a pleasure to watch.',
  p:[['Design','Arms planned as objects, from the first sketch of the shape to the way each joint moves.'],['Build','Mechanics, electronics and software made in our own workshop.'],['Purpose','Arms that help with real tasks, from making things to showing them.']]},
 {id:'mobile-games',ask:'mobile games',k:'game',t:'Mobile games',s:'Old games, new rules',st:'In development',
  l:'We make games for phones: old games given new rules, built with the same care as everything else in the atelier. Our first game is in development.',
  p:[['Play','Rules that are easy to learn and deep enough to stay interesting.'],['Worlds','Places and characters drawn and modelled in the studio.'],['Craft','Art, sound and code made under one roof.']]},
 {id:'ceramics',ask:'ceramics',k:'cer',t:'Ceramics',s:'Earth, fire and glaze',st:'Studio pieces',
  l:'Clay is one of the oldest ways people have made things, and it is still one of the most alive. We shape vessels, bowls and sculptural pieces by hand and finish them with our own glazes.',
  p:[['Vessels','Vases and jars made to hold plants and light.'],['Tableware','Bowls and cups to live with every day.'],['Sculpture','Ceramic objects that exist just to be looked at.']]},
 {id:'gallery',ask:'the gallery',k:'art',t:'Art gallery',s:'Where it all began',st:'Collection',
  l:'Atelier Euphorbia started as an art project, and the gallery is its heart. Sculpture, prints, paintings and mixed works, old craft and new tools side by side.',
  p:[['Sculpture','Figures and portraits in bronze, steel, clay, plaster, stone and wood.'],['Paintings','Works on canvas and panel.'],['Drawings and prints','Studies, sketches and limited prints.'],['Mixed works','Pieces that use code, 3D and light next to paint.']]},
 {id:'toys',ask:'toys',k:'toy',t:'Children’s toys',s:'Small worlds to play in',st:'In the workshop',
  l:'Toys that invite children to build, imagine and tell their own stories. Castles, knights, creatures and things on wheels, made to be held and played with for a long time.',
  p:[['Building toys','Castles and towns to put together and rearrange.'],['Characters','Knights, animals and figures with their own personality.'],['Play sets','Worlds that connect with our games and stories.']]},
 {id:'video',ask:'video',k:'vid',t:'Video content',s:'Stories for the screen',st:'Ongoing',
  l:'We make films, animations and short videos: stories from the atelier, how things are made, and pieces that are art in their own right.',
  p:[['Short films','Animated and filmed stories.'],['Making-of','How robots, ceramics, games and toys come to life.'],['Music and visuals','Moving images with sound, made in the studio.']]}
];
/* gallery photographs: [heading,[[file in images/gallery, width, height, width of the small -s copy, caption, alt text]]] */
const works=[
 ["Bronze",[
  ["ella-1",1001,1500,507,"Ella","Dark bronze bust of a young woman with bound hair, seen from the side"],
  ["ella-2",1062,1330,607,"Ella","Dark bronze bust of a young woman with bound hair, from the front"],
  ["ella-3",1001,1500,507,"Ella","Dark bronze bust of a young woman with bound hair, from behind"],
  ["ella-4",1500,1125,760,"Ella","Dark bronze bust of a young woman with bound hair, close up"],
  ["dorian-1",1001,1500,507,"Dorian","Bronze head of a man, facing forward"],
  ["dorian-2",1001,1500,507,"Dorian","Bronze head of a man, close up from below"],
  ["dorian-3",1001,1500,507,"Dorian","Bronze head of a man, with a cracked surface, in profile"],
  ["dorian-4",1001,1500,507,"Dorian","Bronze head of a man, with a cracked surface, facing forward"],
  ["chaos-1",1500,1001,760,"Chaos","Rough, torn bronze bust, on a stand"],
  ["chaos-2",1001,1500,507,"Chaos","Rough, torn bronze bust, close up"],
  ["gold-1",1500,1001,760,"Gold","Polished golden bronze bust, in profile, facing left"],
  ["gold-2",1500,1001,760,"Gold","Polished golden bronze bust, in profile, facing right"],
  ["gold-3",1001,1500,507,"Gold","Polished golden bronze bust, from the front"],
  ["gold-4",1500,1001,760,"Gold","Polished golden bronze bust, against a white wall"],
  ["bronze-process-1",1178,1461,613,"Bronze casting","Glowing crucible in the furnace"],
  ["bronze-process-2",1500,844,760,"Bronze casting","Metal glowing orange inside the furnace"],
  ["bronze-process-3",1500,844,760,"Bronze casting","Open casting mould of a bust"]]],
 ["Ikarus",[
  ["ikarus-1",1195,1500,606,"Ikarus","Clay study of the head and shoulders with the muscles exposed"],
  ["ikarus-2",844,1500,427,"Ikarus","Clay figure wrapped in a cloth"],
  ["ikarus-3",844,1500,427,"Ikarus","White cast of the draped figure against a dark blue wall"],
  ["ikarus-4",1024,1286,605,"Ikarus","White cast of the figure looking over its shoulder"],
  ["ikarus-5",1000,1500,507,"Ikarus","Finished dark figure standing on a rough base"],
  ["ikarus-6",1000,1500,507,"Ikarus","Finished figure in a metallic grey tone, seen from the side"]]],
 ["Steel",[
  ["parabolic-study-1",1125,1500,570,"Parabolic study","Life-size standing figure with crossed arms, built from strips of steel, close up"],
  ["parabolic-study-2",1125,1500,570,"Parabolic study","Life-size standing figure with crossed arms, built from strips of steel, in a glass-walled hall"],
  ["parabolic-study-3",1125,1500,570,"Parabolic study","Life-size standing figure with crossed arms, built from strips of steel, in profile"],
  ["don-quixote-1",1198,1500,607,"Don Quixote","Steel figure in armour, standing with a lance"],
  ["don-quixote-2",844,1500,427,"Don Quixote","Steel figure in armour, close up of the helmet and shoulders"],
  ["don-quixote-3",844,1500,427,"Don Quixote","Steel figure in armour, seen from behind"],
  ["steel-small-1",898,980,696,"Small work in steel","Arched form covered in dense black steel spikes"],
  ["steel-small-2",1392,1392,760,"Small work in steel","Outline of a violin drawn in steel wire"],
  ["steel-small-3",1130,1409,610,"Small work in steel","Rough face-like form hanging from a branch"]]],
 ["Clay and plaster",[
  ["hanging-hand-1",1125,1500,570,"The hanging hand","Oversized hand hanging with the fingers down, in the workshop"],
  ["hanging-hand-2",600,748,600,"The hanging hand","Oversized hand hanging with the fingers down, close up"],
  ["founder-1",844,1500,427,"The founder","Monumental clay head of a bearded man, from the front"],
  ["founder-2",844,1500,427,"The founder","Monumental clay head of a bearded man, in profile"],
  ["ella-clay-1",1203,1500,610,"Ella, in clay","Clay model of the bust, in profile"],
  ["ella-clay-2",844,1500,427,"Ella, in clay","Clay model of the bust, from the front"],
  ["nude-model-1",1202,1500,609,"Nude model","Standing female figure in clay with one hand on the hip"],
  ["plaster-bust-1",1190,1483,610,"Portrait in plaster","White plaster bust of a person with short hair and a high collar"]]],
 ["Aluminium, stone and wood",[
  ["aluminium-1",1201,1500,609,"Aluminium casting","Cast aluminium face on a wooden board, with an open, broken surface"],
  ["aluminium-2",1500,1067,760,"Aluminium casting","Cast aluminium face on a wooden board, with a fine-grained surface"],
  ["stone-1",1199,1500,607,"Stone","Face in profile emerging from a dark stone"],
  ["wood-1",1200,1500,608,"Wood","Detail of a carved wreath of leaves on a wooden board"],
  ["wood-2",844,1500,427,"Wood","Carved wooden board framed by leaves"],
  ["wood-3",1125,1500,570,"Wood","Pale wooden figure seen from behind"]]],
 ["Prints",[
  ["print-1",1235,1274,737,"Print","Back of a man in dark blue layers"],
  ["print-2",1500,1151,760,"Print","Reclining face in dark blue tones"],
  ["print-3",1167,1500,591,"Print","Boxer in black on pale paper"],
  ["print-4",1500,844,760,"Print","Boxer in yellow on a blue ground"],
  ["print-5",743,990,570,"Print","Framed print of a figure in dark and golden tones"],
  ["print-6",794,780,760,"Print","Framed print of a reddish-brown body form"],
  ["print-7",794,810,745,"Print","Framed print of a reddish-brown twisted form"]]]
];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const fig=(k,label)=>`<svg viewBox="0 0 240 200" ${label?`role="img" aria-label="${esc(label)}"`:'aria-hidden="true"'}><g class="ink">${D[k]}</g></svg>`;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* draw a line drawing in, stroke by stroke */
function draw(svg,step=70,start=0){
 if(still||!svg)return;
 svg.querySelectorAll('.ink>*').forEach((el,i)=>{if(!el.classList.contains('dash'))el.setAttribute('pathLength','1');el.style.animationDelay=(start+i*step)+'ms'});
 const n=svg.querySelectorAll('.ink>*').length;
 svg.querySelectorAll('.dot').forEach(el=>{el.style.animationDelay=(start+n*step+300)+'ms'});
 svg.classList.remove('anim');void svg.getBoundingClientRect();svg.classList.add('anim');
}
const shot=([f,w,h,sw,cap,alt])=>`<a class="shot" href="images/gallery/${f}.jpg"><img src="images/gallery/${f}-s.jpg" srcset="images/gallery/${f}-s.jpg ${sw}w, images/gallery/${f}.jpg ${w}w" sizes="(max-width:560px) 45vw, (max-width:900px) 30vw, 280px" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${esc(alt)}"><span>${esc(cap)}</span></a>`;
const photos=()=>`<section class="photos band"><div class="wrap">${works.map(([t,l])=>`<h2>${esc(t)}</h2><div class="shots">${l.map(shot).join('')}</div>`).join('')}</div></section>`;
const $=id=>document.getElementById(id);
const page=$('page'),home=$('home'),peek=$('peek'),base=document.title;
$('rows').innerHTML=areas.map(a=>`<li><a href="#${a.id}" data-k="${a.id}">${fig(a.k)}<b>${esc(a.t)}</b><span>${esc(a.s)}</span><u aria-hidden="true">\u2192</u></a></li>`).join('');
let shown;
function show(id,animate=true){
 const a=areas.find(x=>x.id===id);if(!a||shown===id)return;shown=id;
 peek.innerHTML=fig(a.k)+`<figcaption><i></i>${esc(a.st)}</figcaption>`;
 document.querySelectorAll('#rows a').forEach(l=>l.classList.toggle('on',l.dataset.k===id));
 if(animate)draw(peek.querySelector('svg'),22);
}
document.querySelectorAll('#rows a').forEach(l=>{for(const ev of ['pointerenter','focus'])l.addEventListener(ev,()=>show(l.dataset.k))});
show(areas[0].id,false);
let first=true;
function view(){
 const id=location.hash.slice(1),a=areas.find(x=>x.id===id);
 document.querySelectorAll('#links a').forEach(l=>{if(a&&l.getAttribute('href')==='#'+id)l.setAttribute('aria-current','page');else l.removeAttribute('aria-current')});
 if(id==='contact'){$('contact').scrollIntoView();first=false;return}
 if(!a){
  const was=home.hidden;home.hidden=false;page.hidden=true;document.title=base;
  if(was){home.classList.remove('fade');void home.offsetWidth;home.classList.add('fade')}
  const el=id&&id!=='home'&&$(id);if(el)el.scrollIntoView();else scrollTo(0,0);first=false;return}
 const nx=areas[(areas.indexOf(a)+1)%areas.length];
 page.innerHTML=`<section class="phero band"><div class="wrap"><div><a class="crumb" href="#works">\u2190 All works</a><p class="state"><i></i>${esc(a.st)}</p><h1 tabindex="-1">${esc(a.t)}</h1><p class="lede">${esc(a.l)}</p>${a.id==='gallery'?'':'<p class="soon">This room is still being furnished. More will appear here as the work is made.</p>'}<div class="btns"><a class="btn" href="#contact">Ask about ${esc(a.ask)}</a></div></div><div class="fig">${fig(a.k,'Line drawing for '+a.t.toLowerCase())}</div></div></section>${a.id==='gallery'?photos():''}<section class="pts band"><div class="wrap cols">${a.p.map(([t,d])=>`<div><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></section><section class="next band"><div class="wrap"><small>Next</small><a href="#${nx.id}"><h2>${esc(nx.t)}</h2><h2 aria-hidden="true">\u2192</h2></a></div></section>`;
 home.hidden=true;page.hidden=false;document.title=a.t+' | Atelier Euphorbia';
 page.classList.remove('fade');void page.offsetWidth;page.classList.add('fade');
 scrollTo(0,0);draw(page.querySelector('.fig svg'),60,150);
 if(!first)page.querySelector('h1').focus({preventScroll:true});
 first=false;
}
/* a photograph opens large in a dialog; without it the link opens the picture itself */
const big=$('big');
page.addEventListener('click',e=>{
 const l=e.target.closest('.shot');if(!l||!big.showModal||e.ctrlKey||e.metaKey||e.shiftKey)return;
 e.preventDefault();
 const i=big.querySelector('img');i.src=l.href;i.alt=l.querySelector('img').alt;
 big.querySelector('p').textContent=l.querySelector('span').textContent;big.showModal();
});
big.addEventListener('click',e=>{if(e.target.tagName!=='IMG')big.close()});
addEventListener('hashchange',()=>{if(big.open)big.close();view()});view();
if(!home.hidden)draw(document.querySelector('.art svg'),40,150);
/* the fine-art-to-innovation line draws itself when it scrolls into view */
const wave=document.querySelector('.wave');
if(still||!('IntersectionObserver' in window))wave.classList.add('in');
else{wave.classList.add('wait');const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){wave.classList.add('in');io.disconnect()}},{threshold:1});io.observe(wave.nextElementSibling)}
/* the contact form has no server: it opens the visitor's own email app */
$('f').addEventListener('submit',e=>{
 e.preventDefault();
 const v=id=>$(id).value,sub=encodeURIComponent(v('kind')+(v('nm')?' from '+v('nm'):'')),bd=encodeURIComponent(v('txt'));
 location.href=`mailto:ateliereuphorbia@gmail.com?subject=${sub}&body=${bd}`;
 $('msg').textContent='Your email app should open with this message. If it does not, write to ateliereuphorbia@gmail.com.';
});
$('year').textContent=new Date().getFullYear();
}
