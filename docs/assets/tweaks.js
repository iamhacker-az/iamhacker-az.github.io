// Layout widening, equal page height, contact copyright and copy deterrents
(()=>{
const css=document.createElement('style');
css.textContent=`
#home>div.relative{max-width:1760px}
html.fit,html.fit body{height:100%;overflow:hidden}
html.fit #home main{align-items:stretch!important}
html.fit #home main>*{display:flex;flex-direction:column;min-width:0;min-height:0;align-self:stretch!important}
html.fit #home main>*>section:last-child{flex:1 0 auto}
html.fit #home main>[data-name="Posts"]>:last-child{margin-top:auto}
html.fit #home main>[data-name="Profile and terminal"]>:last-child{display:flex;flex-direction:column;flex:1 0 auto}
html.fit #home main>[data-name="Profile and terminal"]>:last-child>*{flex:1 1 0;min-height:max-content}
html.fit.measure #home main{align-items:start!important;height:auto!important}
html.fit.measure #home main>*{align-self:start!important}
html.fit.measure #home main>*>*,html.fit.measure #home main>[data-name="Profile and terminal"]>:last-child>*{flex-grow:0!important}
.pager{display:flex;gap:8px;justify-content:center;margin-top:auto;padding-top:14px}
.pager button{min-width:36px;height:36px;border-radius:8px;border:1px solid #334155;color:#cbd5e1;font-size:13px}
.pager button[aria-current="page"]{border-color:#22d3ee;color:#22d3ee;background:#22d3ee1a}
section[data-name="Contact directory"]{display:flex;flex-direction:column}
#home main:has(>[data-name="Contact directory"])::after{content:"© 2026 zerbaliy3v. All rights reserved.";grid-column:1/-1;padding:16px;text-align:center;border:1px solid #1e293b;border-radius:12px;background:#000;font:13px 'JetBrains Mono',monospace;color:#94a3b8}
html.fit #home main:has(>[data-name="Contact directory"]){grid-template-rows:1fr auto}
body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
input,textarea{-webkit-user-select:text;user-select:text}
img{-webkit-user-drag:none}
section.tsp{display:flex;flex-direction:column}
html.fit section.tsp .tsp-list{flex:1 1 0;min-height:12em;max-height:none;scrollbar-width:none}
/* From Uiverse.io by narmesh_sah - https://uiverse.io/narmesh_sah/purple-quail-14
   MIT License, Copyright (c) narmesh_sah (Narmesh Kumar Sah) */
.nks-bar{position:relative;flex-shrink:0;display:flex;align-items:center;gap:8px;height:56px;margin-top:12px;padding:.5rem;background:rgba(255,255,255,.15);box-shadow:0 8px 32px 0 #0d2626;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border-radius:60Q;border:1px solid rgba(255,255,255,.18);color:#fff}
.nks-art{width:40px;height:40px;flex-shrink:0;background:rgba(149,0,255,.25) center/cover;box-shadow:0 8px 32px 0 #0d2626;border-radius:15Q;border:1px solid rgba(255,255,255,.18)}
.nks-text{min-width:0;flex:1;text-align:left}
.nks-text b,.nks-text small{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.nks-text b{font-size:13px;font-weight:600}
.nks-text small{font-size:.75rem;letter-spacing:2px;color:#ffffffce}
.nks-bar button{display:flex;align-items:center;justify-content:center;width:28px;height:36px;flex-shrink:0;cursor:pointer}
.nks-bar .nks-text b{font-size:12px;white-space:normal;line-height:1.2;max-height:2.4em}
.nks-bar button:active svg{transform:scale(.9)}
.mini{position:fixed;left:20px;bottom:20px;z-index:50;width:68px;height:68px}
.mini-art{position:relative;width:68px;height:68px;padding:8px;border-radius:50%;cursor:pointer;color:#fff;background:rgba(255,255,255,.15);box-shadow:0 8px 32px 0 #0d2626;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.18);transition:transform .1s ease-in-out}
.mini-art:hover{transform:translateY(-2px)}
.mini-cover{display:block;width:100%;height:100%;border-radius:50%;background:rgba(149,0,255,.35) center/cover}
.mini-mark{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:18px;text-shadow:0 0 8px #000,0 0 3px #000;opacity:0;transition:opacity .15s}
.mini-art:hover .mini-mark,.mini-art:focus-visible .mini-mark,.mini-art.paused .mini-mark{opacity:1}
.mini-x{position:absolute;right:-6px;top:-6px;width:24px;height:24px;border-radius:50%;cursor:pointer;background:#0b121c;border:1px solid #475569;color:#fff;font-size:14px;line-height:1}
[data-name="Profile"] p i{display:none}
[data-name="Social links"] a:hover,[data-name="Social links"] a:focus:not(:focus-visible){border-color:#0c1420!important;box-shadow:none!important;outline:none!important}
[data-name="Projects"],[data-name="Projects"] *{animation:none!important;transition:none!important}
[data-name="Projects"] article:hover{transform:none!important}
[data-name="Posts"],.blog-hero,.blog-body,[data-name="Posts"] article,.blog-card{background:#000!important}
[data-name="Posts"] article,.blog-card{border:1px solid #ef4444!important}
.blog-hero{position:relative}
.marq{flex:1;max-width:48%;margin:0 24px;overflow:hidden;white-space:nowrap;border-block:1px solid #ef444466;padding:10px 0;font:14px 'JetBrains Mono',monospace;color:#f1f5f9;-webkit-mask-image:linear-gradient(90deg,transparent,#000 10%,#000 90%,transparent)}
.marq>div{display:inline-block;animation:marq linear infinite}
.marq span::after{content:"◆";color:#ef4444;margin:0 28px}
.marq:hover>div{animation-play-state:paused}
@keyframes marq{to{transform:translateX(-50%)}}
[aria-label="Back to top"]{background:rgba(255,255,255,.15)!important;border:1px solid rgba(255,255,255,.18)!important;box-shadow:0 8px 32px 0 #0d2626;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#fff!important;border-radius:50%!important}
.cform{display:none}
.neon,.cform>*,[data-name="Contact details"]>section{border:1px solid transparent!important;border-radius:14px!important;background:linear-gradient(#000,#000) padding-box,linear-gradient(135deg,#a78bfa,#1e293b 35%,#1e293b 65%,#22d3ee) border-box!important}
@media (min-width:1280px){
 #home main.contact{grid-template-columns:280px minmax(0,1fr) 340px!important}
 main.contact>[data-name="Profile and terminal"]{display:none!important}
 main.contact>*{grid-row:1;grid-column:auto!important}
 main.contact>[data-name="Contact directory"]{grid-column:1!important;padding:0!important;background:none!important;border:0!important}
 main.contact>.cform{grid-column:2!important;display:flex;flex-direction:column;gap:14px}
 main.contact>[data-name="Contact details"]{grid-column:3!important}
 #home main.contact::after{grid-row:2}
 main.contact [data-name="Contact directory"]>h1,main.contact [data-name="Contact directory"]>p,main.contact [data-name="Contact directory"]>:last-child:not(div.mt-6){display:none}
 main.contact [data-name="Contact directory"]::after{content:none}
 main.contact [data-name="Contact directory"]>div{display:flex;flex-direction:column;gap:10px;margin:0;flex:1}
 main.contact .contact-card{position:relative;overflow:hidden;flex:1;display:flex;flex-direction:row;flex-wrap:wrap;align-content:center;align-items:center;gap:6px;padding:12px 14px;border-radius:12px;border:1px solid color-mix(in srgb,var(--c) 45%,transparent);background:linear-gradient(135deg,color-mix(in srgb,var(--c) 14%,#000),#000 70%)}
 main.contact .contact-tile{position:absolute;right:-6px;bottom:-8px;opacity:.22;background:none;border:0;transform:scale(1.2)}
 main.contact .contact-card>div:not(.contact-tile){text-align:left}
 main.contact .contact-card>div:first-of-type{width:100%;text-align:left}
 main.contact .contact-card h2{color:var(--c);font:700 16px 'JetBrains Mono',monospace}
 main.contact .contact-card>div:last-of-type{display:flex;gap:6px;width:auto;margin:0}
 main.contact .contact-btn{padding:4px 10px;min-height:32px;font-size:12px;width:auto;margin:0}
}
.chero{position:relative;overflow:hidden;padding:28px;min-height:190px}
.chero img{position:absolute;right:0;top:0;height:100%;width:45%;object-fit:cover;opacity:.55;-webkit-mask-image:linear-gradient(90deg,transparent,#000 50%)}
.chero h1{position:relative;font:700 52px 'JetBrains Mono',monospace}
.chero p{position:relative;max-width:55%;color:#cbd5e1}
.chero small{color:#a78bfa;position:relative}
.cform form{flex:1;display:flex;flex-direction:column;gap:14px;padding:24px}
.cform h2{font-size:20px;font-weight:700}
.cform .two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.cform label{display:flex;flex-direction:column;gap:6px;font-size:13px;color:#cbd5e1}
.cform input,.cform select,.cform textarea{min-height:44px;padding:10px 14px;border-radius:10px;border:1px solid #334155;background:#05070d;color:#e2e8f0;font-size:14px}
.cform .msg{flex:1}.cform textarea{flex:1;min-height:120px;resize:none}
.cform [type=submit]{align-self:flex-start;min-height:46px;padding:0 26px;border-radius:12px;cursor:pointer;color:#fff;font-weight:600;border:1px solid transparent;background:linear-gradient(#0b0716,#0b0716) padding-box,linear-gradient(90deg,#a78bfa,#22d3ee) border-box}
.cform form>small{color:#94a3b8}
[data-name="Contact details"] h2{font-size:15px!important}
[data-name="Contact details"]>section:last-child{display:grid!important;grid-template-columns:150px 1fr;grid-template-rows:auto auto auto 1fr;column-gap:14px}
[data-name="Contact details"]>section:last-child>h2{grid-column:1/-1}
[data-name="Contact details"] .qr-frame{grid-column:1;grid-row:2/span 2;margin-top:14px;padding:6px}
[data-name="Contact details"] .qr-frame img{width:100%;height:auto}
[data-name="Contact details"] .qr-frame~p{grid-column:2;text-align:left;align-self:end}
[data-name="Contact details"] .qr-frame~p:last-child{align-self:start}
.over{position:fixed;inset:0;z-index:40;width:100%;height:100%;border:0;background:#000}
/* red navigation */
header nav a:hover,header .nm-btn:hover{color:#f87171!important}
header nav a[aria-current="page"],header .nm-btn[data-on="true"],header .nm-btn[aria-expanded="true"]{color:#ef4444!important;border-color:#7f1d1d!important;background:#450a0a80!important}
header .nav-dot::before{background:#ef4444!important;box-shadow:none!important}
::selection{background:#b91c1c;color:#fff}
/* project cards look like the profile card and stay still on hover */
.project-card,.project-card:hover,.project-card:focus-visible{border:1px solid transparent!important;background:linear-gradient(#05070c,#05070c) padding-box,linear-gradient(135deg,#a78bfa,#0c1420 40%,#0c1420 60%,#06b6d4) border-box!important;box-shadow:none!important;transform:none!important}
/* certificate and score cards keep their own look, with no coloured edge or glow on hover */
.cert:hover,.cert:focus-visible,[data-name="Certificates and music"]>section.score-card:hover{border-color:color-mix(in srgb,var(--c) 40%,#1e293b)!important;box-shadow:0 18px 40px #000c,0 0 28px #06b6d433!important}
/* Posts: black and red */
.blog-hero,.blog-body{border-color:#7f1d1d!important}
.blog-hero p.font-mono{color:#ef4444!important}
.blog-hero h1{background:linear-gradient(90deg,#fff,#ef4444)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
.blog-hero>svg{filter:hue-rotate(205deg) saturate(1.4)}
.blog-chip,.blog-page,.blog-search{background:#000!important;border-color:#3f1518!important}
.blog-chip:hover,.blog-page:hover:not(:disabled),.blog-chip[aria-pressed="true"],.blog-page[aria-current="page"],.blog-search:focus-within{border-color:#ef4444!important;color:#fff!important;box-shadow:0 0 14px #ef444440!important}
.blog-chip[aria-pressed="true"],.blog-page[aria-current="page"]{background:#450a0a!important}
.blog-cover{background:radial-gradient(circle at 70% 30%,#450a0a,#000 70%)!important;color:#ef4444!important}
.blog-card:hover{box-shadow:0 0 20px #ef444440!important}
.blog-card a,.blog-card [class*="emerald"],.blog-card [class*="text-green"],.blog-card footer span:last-child{color:#f87171!important}
/* plain black certificate cards: no tinted fill */
.cert,.cert:hover,.cert:focus-visible{background:#000!important;border-color:#1f2937!important}
/* right column: black score card, black glass player, no green */
[data-name="Certificates and music"]>section.score-card{--c:#e2e8f0!important;background:#000!important;border-color:#1f2937!important}
.score-card .score-tile,.score-card .score-btn{border-color:#334155!important}
#home section.tsp,#home section.tsp:hover{--c:#e2e8f0;background:rgba(0,0,0,.55)!important;border:1px solid rgba(255,255,255,.16)!important;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}
#home .tsp-head span{color:#34d399!important}
#home .tsp-head svg,#home .tsp-head img{transition:transform .2s}
#home .tsp-head svg:hover,#home .tsp-head img:hover,#home .tsp-head:focus-visible svg{transform:scale(1.15)}
@media (prefers-reduced-motion:reduce){#home .tsp-head svg:hover{transform:none}}
#home .tsp-play,#home .tsp-bars i{background:#e2e8f0!important}
#home .tsp-row:hover,#home .tsp-row:focus-visible,#home .tsp-row[aria-current="true"]{background:rgba(255,255,255,.1)!important;border-color:rgba(255,255,255,.18)!important}
#home .tsp-row[aria-current="true"] .tsp-name{color:#fff!important}
#home .tsp-cover{border-color:#334155!important}
#home .nks-bar{box-shadow:0 8px 32px 0 #000}
.marq .go{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;margin-left:10px;border-radius:50%;border:1px solid #ef4444;color:#ef4444;font-size:12px;line-height:1;vertical-align:middle}
.marq .go:hover,.marq .go:focus-visible{background:#ef4444;color:#000}
/* score and Spotify cards in the Contact card style */
[data-name="Certificates and music"]>section.score-card,[data-name="Certificates and music"]>section.score-card:hover,#home section.tsp,#home section.tsp:hover{--c:#94a3b8!important;border:1px solid color-mix(in srgb,#94a3b8 45%,transparent)!important;border-radius:12px!important;background:linear-gradient(135deg,color-mix(in srgb,#94a3b8 14%,#000),#000 70%)!important}
#webbg.plain>canvas:not(.pic){display:none}
/* logo: only "iamhacker" moves on hover, ".az" stays put */
[data-name="Site name"]{position:relative;display:block}
[data-name="Site name"] .brand-logo{display:block;clip-path:inset(0 21.8% 0 0);transform-origin:39% 50%;transition:transform .25s}
[data-name="Site name"] .brand-logo.brand-az{position:absolute;left:0;top:0;clip-path:inset(0 0 0 78.2%);transform:none!important;pointer-events:none}
[data-name="Site name"]:hover .brand-logo:not(.brand-az){transform:scale(1.05) rotate(-2.5deg)}
@media print{body{display:none!important}}
#home section.score-card p,#home section.score-card p b{color:#fff!important}
#home section.score-card .score-cd{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;margin-top:8px}
#home section.score-card .score-ic{display:flex;align-items:center;justify-content:center;gap:5px;white-space:nowrap;font-size:11px;padding-left:2px;padding-right:2px}
#home section.score-card .score-ico{position:static;width:15px;height:15px;flex:none;opacity:1;color:#fff!important;fill:currentColor}
#home section.score-card .score-ico[data-n="htb"],#home section.score-card a[href*="hackthebox"] .score-ico{color:#9fef00!important}
#home section.score-card a[href*="tryhackme"] .score-ico{filter:brightness(0) invert(1)}
[aria-label="Back to top"],header .pill{background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.04) 45%,rgba(255,255,255,.02) 60%,rgba(255,255,255,.12))!important;border:1px solid rgba(255,255,255,.28)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.55),inset 0 -1px 1px rgba(255,255,255,.18),inset 0 0 12px rgba(255,255,255,.08),0 8px 24px rgba(0,0,0,.45)!important;backdrop-filter:blur(6px) saturate(180%)!important;-webkit-backdrop-filter:blur(6px) saturate(180%)!important}
[aria-label="Back to top"]:hover{background:linear-gradient(135deg,rgba(255,255,255,.32),rgba(255,255,255,.08) 50%,rgba(255,255,255,.18))!important}
.nm-row:hover,.nm-row:focus-visible,.nm-row[data-on="true"],header .nm-btn[aria-expanded="true"],header .nm-btn:focus-visible{background:linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.04) 45%,rgba(255,255,255,.02) 60%,rgba(255,255,255,.12))!important;border-color:rgba(255,255,255,.28)!important;box-shadow:inset 0 1px 1px rgba(255,255,255,.5),inset 0 -1px 1px rgba(255,255,255,.16),0 6px 18px rgba(0,0,0,.4)!important;backdrop-filter:blur(6px) saturate(180%);-webkit-backdrop-filter:blur(6px) saturate(180%);outline:none!important}
.nm-group p{color:#fff!important;font-weight:700!important}
#home section.score-card h2{color:#ff2d47!important}
#home section.score-card .score-btn{color:#ff2d47!important}
#home section.score-card [role="img"] i[style*="var(--c)"]{background:#34d399!important}
`;
document.head.appendChild(css);
const field=e=>e.target.closest&&e.target.closest('input,textarea');
for(const t of ['contextmenu','copy','cut','dragstart','selectstart'])
  document.addEventListener(t,e=>{if(!field(e))e.preventDefault()},true);
document.addEventListener('keydown',e=>{
  const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(e.key==='F12'||(mod&&(k==='u'||k==='s'||k==='p'))||(mod&&e.shiftKey&&'ijc'.includes(k))||(mod&&(k==='a'||k==='c'||k==='x')&&!field(e)))e.preventDefault();
},true);
// MITRE and Notes pages: blurred picture only, no web
const plain=()=>{const box=document.getElementById('webbg');if(box)box.classList.toggle('plain',/mitre(\.html)?$/.test(location.pathname)||String(window.__route||'').startsWith('notes'))};
plain();addEventListener('spa',plain);addEventListener('load',plain);
// Home, Posts, Contact, Projects and Notes overview fit one screen; other pages scroll as usual
const FIT=['home','posts','contact','projects','notes'],PER_PAGE=3;
let projectPage=0;
function paginate(){
  const sec=document.querySelector('#home main>section[data-name="Projects"]');if(!sec)return;
  const list=sec.querySelector(':scope>div:not(.pager):last-of-type')||sec.children[1];if(!list)return;
  const cards=[...list.children],pages=Math.ceil(cards.length/PER_PAGE);
  if(pages<2)return;
  projectPage=Math.min(projectPage,pages-1);
  cards.forEach((c,i)=>c.style.display=Math.floor(i/PER_PAGE)===projectPage?'':'none');
  let nav=sec.querySelector('.pager');
  if(!nav){nav=document.createElement('nav');nav.className='pager';nav.setAttribute('aria-label','Project pages');sec.appendChild(nav);sec.style.display='flex';sec.style.flexDirection='column'}
  nav.replaceChildren(...Array.from({length:pages},(_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=i+1;if(i===projectPage)b.setAttribute('aria-current','page');b.onclick=()=>{projectPage=i;fit()};return b}));
}
function fit(){
  const main=document.querySelector('#home main'),root=document.documentElement;
  if(!main)return;
  paginate();
  main.style.zoom='';main.style.height='';
  const on=FIT.includes(window.__route||'home')&&innerWidth>=1280;
  root.classList.toggle('fit',on);
  if(!on)return;
  scrollTo(0,0);
  const avail=innerHeight-main.getBoundingClientRect().top-20;
  // zoom out just enough for the tallest column; a few passes because text reflows
  let z=1;
  root.classList.add('measure');
  // offsetHeight ignores zoom, so z is set from it directly, never compounded
  for(let i=0;i<4;i++){
    main.style.zoom=z;
    const next=Math.min(1,avail/main.offsetHeight);
    if(next>=z-.002)break;
    z=next;
  }
  main.style.zoom=z;
  root.classList.remove('measure');
  main.style.height=avail/z+'px';
}
let timer,seen;
// glass music bar under the Spotify list (look adapted from the Uiverse card above)
const PLAY='<svg viewBox="0 0 28 28" width="22" height="22" fill="#fff"><path d="M21.4 12.55 2.42.31C1.29-.3 0-.23 0 1.95v24.1c0 2 1.39 2.31 2.42 1.64l19-12.24c.78-.8.78-2.1 0-2.9" transform="translate(4)"/></svg>';
const PAUSE='<svg viewBox="0 0 28 28" width="22" height="22" fill="#fff"><path d="M6 3h6v22H6zM16 3h6v22h-6z"/></svg>';
const NEXT='<svg viewBox="0 0 32 32" width="28" height="28" fill="#fff"><path d="M0 24c0 1.6 1.8 2.6 3.1 1.7l12-8c1.2-.8 1.2-2.5 0-3.3l-12-8C1.8 5.500 0 6.400 0 8zM16 24c0 1.6 1.8 2.600 3.100 1.700l12-8c1.200-.8 1.200-2.500 0-3.300l-12-8C17.800 5.500 16 6.400 16 8z"/></svg>';
function musicBar(){
  const sec=document.querySelector('section.tsp');if(!sec)return;
  const rows=()=>[...sec.querySelectorAll('.tsp-row')],cur=()=>Math.max(0,rows().findIndex(r=>r.getAttribute('aria-current')==='true'));
  let bar=sec.querySelector('.nks-bar');
  if(!bar){
    bar=document.createElement('div');bar.className='nks-bar';
    bar.innerHTML='<span class="nks-art"></span><span class="nks-text"><b></b><small></small></span><button type="button" class="nks-play"></button><button type="button" aria-label="Next track">'+NEXT+'</button>';
    const [play,next]=bar.querySelectorAll('button');
    play.onclick=()=>rows()[cur()]?.click();
    next.onclick=()=>{const r=rows();r[(cur()+1)%r.length]?.click()};
    sec.appendChild(bar);later();
  }
  const row=rows()[cur()];if(!row)return;
  const playing=(row.getAttribute('aria-label')||'').startsWith('Pause'),art=row.querySelector('.tsp-cover').style.backgroundImage;
  const set=(sel,v)=>{const e=bar.querySelector(sel);if(e.textContent!==v)e.textContent=v};
  set('b',row.querySelector('.tsp-name').textContent);set('small',row.querySelector('.tsp-artist').textContent);
  const a=bar.querySelector('.nks-art');if(a.style.backgroundImage!==art)a.style.backgroundImage=art;
  const play=bar.querySelector('.nks-play');
  if(play.dataset.s!==String(playing)){play.dataset.s=String(playing);play.innerHTML=playing?PAUSE:PLAY;play.setAttribute('aria-label',playing?'Pause':'Play')}
  bar.querySelectorAll('button').forEach(b=>b.disabled=row.disabled);
}
setInterval(musicBar,250);
// floating icon on other pages while music started on Home keeps playing
function miniPlayer(){
  const M=window.__mp;let box=document.querySelector('.mini');
  const show=M&&M.started&&!document.querySelector('section.tsp');
  if(!show){box&&box.remove();return}
  if(!box){
    box=document.createElement('div');box.className='mini';
    box.innerHTML='<button type="button" class="mini-art"><span class="mini-cover"></span><span class="mini-mark"></span></button><button type="button" class="mini-x" aria-label="Stop music">×</button>';
    box.firstChild.onclick=()=>M.toggle();box.lastChild.onclick=()=>{M.stop();box.remove()};
    document.body.appendChild(box);
  }
  const art=box.firstChild,cover=art.firstChild,label=art.lastChild,mark=M.state.isPaused?'▶':'❚❚';
  if(label.textContent!==mark)label.textContent=mark;
  art.classList.toggle('paused',M.state.isPaused);
  art.title=M.title();art.setAttribute('aria-label',(M.state.isPaused?'Play ':'Pause ')+M.title());
  if(cover.dataset.i!==String(M.index)){cover.dataset.i=M.index;cover.style.backgroundImage='';M.cover(cover)}
}
setInterval(miniPlayer,200);
// Contact layout, Posts ticker
let posts;
function extras(){
  const main=document.querySelector('#home main');if(!main)return;
  const contact=window.__route==='contact';
  if(main.classList.contains('contact')!==contact){main.classList.toggle('contact',contact);later()}
  if(contact&&!main.querySelector(':scope>.cform')){
    const d=document.createElement('div');d.className='cform';
    d.innerHTML='<div class="chero"><img alt="" src="'+(window.__base||'.')+'/assets/bg.gif"><small>/ contact</small><h1>Contact</h1><p>Let’s connect! Reach out for collaboration, questions, or just to say hi.</p></div>'+
    '<form><h2>Send a Message</h2><div class="two"><label>Your Name *<input name="n" required></label><label>Your Email *<input name="e" type="email" required></label></div>'+
    '<label>Subject *<select name="s" required><option value="">Select a subject</option><option>Collaboration</option><option>Job opportunity</option><option>Question</option><option>Just saying hi</option></select></label>'+
    '<label class="msg">Your Message *<textarea name="m" required placeholder="Type your message..."></textarea></label><button type="submit">Send Message →</button><small>Opens your email app to send the message.</small></form>';
    d.querySelector('form').onsubmit=e=>{e.preventDefault();const f=new FormData(e.target);location.href='mailto:zerbaliy3v@proton.me?subject='+encodeURIComponent(f.get('s'))+'&body='+encodeURIComponent(f.get('m')+'\n\n'+f.get('n')+' <'+f.get('e')+'>')};
    main.appendChild(d);
    const h=main.querySelectorAll('[data-name="Contact details"] h2');
    if(h[0])h[0].textContent='🔒 PGP Public Key';if(h[1])h[1].textContent='📥 Scan to Connect';later();
  }
  if(!contact)main.querySelector(':scope>.cform')?.remove();
  const hero=document.querySelector('.blog-hero');
  if(hero&&!hero.querySelector('.marq')){
    const m=document.createElement('div');m.className='marq';m.innerHTML='<div></div>';hero.insertBefore(m,hero.lastElementChild);
    posts=posts||Promise.resolve(window.__posts||fetch((window.__base||'.')+'/posts.json').then(r=>r.json()));
    posts.then(list=>{
      const t=m.firstChild,sorted=[...list].sort((a,b)=>String(a.date).localeCompare(String(b.date)));
      for(let i=0;i<2;i++)for(const p of sorted){const x=document.createElement('span');x.textContent=p.title;
        if(p.link){const a=document.createElement('a'),ext=/^https?:/.test(p.link);a.className='go';a.textContent='→';a.href=ext?p.link:new URL(p.link,(window.__base||'.')+'/').href;if(ext){a.target='_blank';a.rel='noopener noreferrer'}a.setAttribute('aria-label','Open '+p.title);if(i)a.tabIndex=-1;x.appendChild(a)}
        t.appendChild(x)}
      t.style.animationDuration=sorted.length*5+'s';
    }).catch(()=>{posts=null;m.style.display='none'});
  }
}
setInterval(extras,200);
setInterval(()=>{const a=document.querySelector('[data-name="Site name"]');if(!a||a.querySelector('.brand-az'))return;const c=a.querySelector('.brand-logo').cloneNode();c.classList.add('brand-az');c.alt='';a.appendChild(c)},200);

// keep music alive on the ATT&CK page: show it on top instead of leaving this page
document.addEventListener('click',e=>{
  const a=e.target.closest&&e.target.closest('a[href*="mitre"]');
  if(!a||!window.__mp?.started||!location.protocol.startsWith('http')||e.ctrlKey||e.metaKey)return;
  e.preventDefault();e.stopImmediatePropagation();
  const f=document.createElement('iframe');f.className='over';f.title='MITRE ATT&CK';f.src=a.href;
  f.onload=()=>{const u=f.contentWindow.location;if(/mitre/.test(u.pathname))return;const href=u.href;f.remove();if(href===location.href)return;
    const l=[...document.querySelectorAll('a[href]')].find(x=>x.href===href);l?l.click():location.href=href};
  document.body.appendChild(f);
},true);



const later=()=>{clearTimeout(timer);timer=setTimeout(fit,60)};
addEventListener('resize',later);addEventListener('load',later);addEventListener('spa',later);
document.addEventListener('load',later,true);document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.blog-page,.blog-chip'))later()});
document.fonts&&document.fonts.ready.then(later);
setInterval(()=>{const m=document.querySelector('#home main');if(m!==seen){seen=m;fit()}},150);
})();
