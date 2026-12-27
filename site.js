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
/* gallery: [title, material, text, [[file in images/gallery, width, height, width of the small -s copy, alt text]]] */
const works=[
 ["Gold", "Bronze, 24 karat gold", "A technical experiment, and a long thought about the idea of gold. Parts of the bronze are electroplated with 24 karat gold and will never oxidise. Parts are only polished, and will darken with the years. Others were treated with acid and have already begun to erode. Time is one of the materials.",[
  ["gold-1",934,1400,480,"Polished golden bust seen from the front, with a dark, eroded face"],
  ["gold-2",934,1400,480,"The golden bust in profile, with traces of patina on the shoulder"]]],
 ["Dorian", "Bronze, two parts", "Two heads look at each other: a beautiful young face, and its own image broken by cracks. The work is inspired by The Picture of Dorian Gray.",[
  ["dorian-1",1400,801,720,"Two bronze heads on stands, facing each other"],
  ["dorian-2",934,1400,480,"The young, unbroken bronze face"],
  ["dorian-3",934,1400,480,"The second bronze head in profile, its surface cracked"]]],
 ["Chaos", "Cold-cast bronze, mixed materials", "Bronze cast cold into improvised moulds and mixed with all kinds of materials, real coins among them. Heavy, abstract and highly experimental.",[
  ["chaos-1",934,1400,480,"Torn bronze bust, split open between the face and the back of the head"]]],
 ["Ella", "Bronze", "The muse, cast in bronze.",[
  ["ella-1",934,1400,480,"Dark bronze bust of a young woman, seen from the side"],
  ["ella-2",934,1400,480,"The same bust from behind, showing the bound hair"]]],
 ["Ikarus", "Plaster", "A draped figure that looks back to Greek sculpture.",[
  ["ikarus-1",787,1400,405,"White plaster figure holding a long cloth, against a dark blue wall"],
  ["ikarus-2",934,1400,480,"The figure with a dark metallic surface, seen from the side"]]],
 ["Parabolic study", "Steel, horseshoes", "A large, experimental figure built from horseshoes. It stands today in Obererbach, Germany, and has been on the cover of the magazine Atelier.",[
  ["parabolic-study-1",1050,1400,540,"Upper body of a steel figure with crossed arms, built from many curved pieces"],
  ["parabolic-study-2",1050,1400,540,"The whole figure standing on a steel base in a glass hall"]]],
 ["Damen", "Six busts on a chessboard", "Women as chess pieces, three in white and three in black. In German, Dame means both lady and queen.",[
  ["damen-1",1400,1009,720,"Three white and three black busts of women facing each other on a large chessboard"]]],
 ["Der Gründer", "Clay", "The founder: a very large head, made as an experimental project.",[
  ["founder-1",895,1400,460,"Very large clay head of a bearded man"]]],
 ["The hanging hand", "Clay", "A big hand, reaching down. The sculpture itself no longer exists.",[
  ["hanging-hand-1",1050,1400,540,"Oversized hand with its fingers pointing down, in a workshop"]]],
 ["Masks", "Aluminium on wood", "Experimental castings that meet halfway between the sculpture and the shape the metal takes by itself. Each one is unique.",[
  ["mask-1",1121,1400,577,"Aluminium face with an open, broken surface, mounted on a wooden board"]]],
 ["Works on paper", "Prints", "Works in various printing techniques, such as aquatint, engraving, woodcut and screen print.",[
  ["print-1",1235,1274,698,"Print of a man’s back in dark blue layers"],
  ["print-2",1400,1074,720,"Print of a reclining face in dark blue tones"]]]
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
const shot=(t,[f,w,h,sw,alt])=>`<a class="shot${w>h*1.35?' wide':''}" href="images/gallery/${f}.jpg" data-t="${esc(t)}"><img src="images/gallery/${f}-s.jpg" srcset="images/gallery/${f}-s.jpg ${sw}w, images/gallery/${f}.jpg ${w}w" sizes="(max-width:820px) 88vw, ${w>h*1.35?700:340}px" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${esc(alt)}"></a>`;
const photos=()=>`<section class="photos band"><div class="wrap">${works.map(([t,m,x,l])=>`<article class="work"><div class="about"><h2>${esc(t)}</h2><p class="mat">${esc(m)}</p><p>${esc(x)}</p></div><div class="shots">${l.map(p=>shot(t,p)).join('')}</div></article>`).join('')}</div></section>`;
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
 big.querySelector('p').textContent=l.dataset.t;big.showModal();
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
