(() => {
const base=new URL('.',document.currentScript.src),asset=name=>new URL('../img/apps/'+name,base).href,link=slug=>new URL('apps/'+slug+'.html',base).href;
// A file name can be one string, or [Japanese, English].
const pick=(value,en)=>Array.isArray(value)?value[en?1:0]:value;
const isEn=()=>document.documentElement.lang==='en';

// Collection grid, in the order of projects.js.
const grid=document.querySelector('.work-grid');
const tiles=IOS_PROJECTS.map(p=>{const a=document.createElement('a');a.className='work-tile ios-tile';a.href=link(p.slug);a.innerHTML=(p.cover?`<img class="${p.frame==='simulator-crop'?'captured-ui':''}" alt="${p.name}">`:'<div class="placeholder">歴</div>')+`<b>${p.name} ↗</b><span></span>`;grid.append(a);return [a,p]});

// The large panels (one with its own picture in the page keeps it), and the three floating icons on the cover.
const panels=[['#ios','tiny-japan'],['#second','mi-ciudadita'],['#diomi','diomi'],['#fastprompt','fastprompt']].map(([selector,slug])=>{const el=document.querySelector(selector),p=IOS_PROJECTS.find(x=>x.slug===slug);const scene=el.querySelector('.scene,.duo');if(scene)scene.href=link(slug);else el.querySelector('.art').innerHTML=p.film?`<a href="${link(slug)}" class="film"><video muted loop playsinline preload="metadata" aria-label="${p.name}"></video></a>`:`<a href="${link(slug)}" class="real-phone"><img alt="${p.name}"></a>`;el.querySelector('.details').href=link(slug);if(p.store)el.querySelector('.store').href=p.store;return [el,p]});
['.icon-one','.icon-two','.icon-three'].forEach((selector,i)=>{const p=IOS_PROJECTS[i],b=document.querySelector(selector);b.innerHTML=`<img src="${asset(p.icon)}" alt="">`;b.setAttribute('aria-label',p.name);b.onclick=()=>location.href=link(p.slug)});

// Films play only while they are on screen, and never when motion is switched off.
const films=[...document.querySelectorAll('.film video')],onScreen=new Set(),calm=matchMedia('(prefers-reduced-motion:reduce)');
function playFilms(){films.forEach(v=>onScreen.has(v)&&!calm.matches&&!document.body.classList.contains('still')?v.play().catch(()=>{}):v.pause())}
const watch=new IntersectionObserver(list=>{list.forEach(e=>onScreen[e.isIntersecting?'add':'delete'](e.target));playFilms()},{threshold:.4});films.forEach(v=>watch.observe(v));
calm.addEventListener('change',playFilms);document.querySelector('.motion-toggle').addEventListener('click',playFilms);

function translate(){const en=isEn(),n=en?1:0;
tiles.forEach(([a,p])=>{a.querySelector('span').textContent=(p.platform||'iOS')+' · '+p.status[n];if(p.cover)a.querySelector('img').src=asset(pick(p.cover,en))});
panels.forEach(([el,p])=>{el.querySelector('.copy').textContent=p.description[n];if(p.film){const v=el.querySelector('video'),name=pick(p.film,en);v.poster=asset(name+'.webp');v.src=asset(name+'.mp4');playFilms()}else if(el.querySelector('.real-phone'))el.querySelector('.real-phone img').src=asset(pick(p.cover,en));el.querySelectorAll('[data-screen]').forEach(i=>i.src=asset(`${i.dataset.screen}-${en?'en':'ja'}.webp`));el.querySelector('.details').textContent=en?'Explore the UI screens ↗':'UI画面を詳しく見る ↗';if(p.store)el.querySelector('.store').textContent=en?'View on the App Store ↗':'App Storeで見る ↗'});
document.querySelector('.collection-note').textContent=en?'Open a project to explore its story, screenshots and artwork.':'各作品の詳細ページで、紹介・UI画面・アートワークを見られます。'}
translate();window.addEventListener('portfolio-language',translate);
})();
