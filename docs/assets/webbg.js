// Animated spider-web background: blurred picture + blurred webs behind, live webs on top
(()=>{
const css=document.createElement('style');
css.textContent=`body{background:#000;-webkit-user-select:none;user-select:none}
input,textarea,pre,code{-webkit-user-select:text;user-select:text}

#webbg{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none;background:#000}
#webbg>*{position:absolute;inset:0;width:100%;height:100%}
#webbg .pic{object-fit:cover}
#webbg .far{opacity:.3}
[data-name="Page background"],[data-name="Background image"],#home>img[aria-hidden="true"]{display:none}`;
document.head.appendChild(css);
const box=document.createElement('div');box.id='webbg';box.setAttribute('aria-hidden','true');
box.innerHTML='<canvas class="pic"></canvas><canvas class="far"></canvas><canvas></canvas>';
document.body.prepend(box);
const [pic,far,near]=box.children;
const img=new Image();
img.onload=()=>{pic.width=320;pic.height=Math.round(320*img.height/img.width);const x=pic.getContext('2d');x.filter='blur(1px) grayscale(1) brightness(.6)';x.drawImage(img,0,0,pic.width,pic.height)};
img.src='https://maker-devi-dev.s3-accelerate.amazonaws.com/user-files/user_3NnI5llC3ByNynU4XQ1ZTSYbSkP/image_e0328211-09d2xgf7b4mm.jpg';
// true when the pointer is over a card or control, i.e. the web is hidden there
const onContent=e=>{
  for(let el=e.target;el&&el!==document.body&&el!==document.documentElement;el=el.parentElement){
    if(el.matches('a,button,input,textarea,select,label,iframe,img,pre,table'))return true;
    const s=getComputedStyle(el);
    if(s.backgroundImage!=='none'||!/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor)||parseFloat(s.borderTopWidth)>0)return true;
  }
  return false;
};
const g=near.getContext('2d'),c=near;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,webs=[],waves=[],m={x:-999,y:-999,vx:0,vy:0},spider={x:0,y:0,vx:0,vy:0},grab=null;

// Hər düyün öz yayına bağlıdır: itələnir, titrəyir, yerinə qayıdır
function makeWeb(ox,oy,from,to,R,rays,col){
  const nodes=[],rings=Math.ceil(R/38);
  for(let i=0;i<rays;i++){
    const a=from+(to-from)*i/(rays-1)+(i%(rays-1)?Math.sin(i*7)*.04:0),line=[];
    for(let j=1;j<=rings;j++){
      const r=R*Math.pow(j/rings,1.15)*(1+Math.sin(i*13+j*5)*.025);
      const x=ox+Math.cos(a)*r,y=oy+Math.sin(a)*r;
      line.push({hx:x,hy:y,x,y,vx:0,vy:0,k:j/rings});
    }
    nodes.push(line);
  }
  return{ox,oy,nodes,col,rings};
}
function size(){
  const d=1;W=innerWidth;H=innerHeight;
  c.width=W*d;c.height=H*d;g.setTransform(d,0,0,d,0,0);
  const R=Math.min(Math.max(W,H)*.55,760),P=Math.PI;
  webs=[makeWeb(0,0,0,P/2,R,11,'232,236,242'),makeWeb(W,H*.35,P/2,P*1.5,R*.85,14,'232,236,242'),makeWeb(0,H,-P/2,0,R*.55,8,'232,236,242')];
  spider={x:W*.72,y:H*.3,vx:0,vy:0};
  drawBack(d);
  if(still)draw(0);
}
// arxa plan: yalnız bu qat bulanıqdır, ölçü dəyişəndə bir dəfə çəkilir
function drawBack(d){
  const b=far,x=b.getContext('2d');b.width=W/4;b.height=H/4;x.setTransform(.25,0,0,.25,0,0);
  x.strokeStyle='#e8ecf2';x.lineWidth=2;
  for(const [ox,oy,R] of [[W*.38,H*.18,Math.min(W,H)*.3],[W*.6,H*.82,Math.min(W,H)*.4]]){
    const at=(i,r)=>[ox+Math.cos(i*Math.PI/6)*r,oy+Math.sin(i*Math.PI/6)*r];
    x.beginPath();
    for(let i=0;i<12;i++){x.moveTo(ox,oy);x.lineTo(...at(i,R))}
    for(let r=R/7;r<R;r+=R/7){x.moveTo(...at(0,r));for(let i=1;i<=12;i++)x.quadraticCurveTo(...at(i-.5,r*.88),...at(i,r))}
    x.stroke();
  }
}
function update(t){
  waves=waves.filter(w=>(w.r+=11)<Math.max(W,H));
  for(const web of webs)for(const line of web.nodes)for(const n of line){
    const wind=Math.sin(t/2000+n.hy/140)*2.5*n.k,drop=Math.cos(t/2600+n.hx/170)*1.5*n.k;
    // tutulan nöqtəyə yaxın düyünlər onunla birlikdə dartılır
    let px=0,py=0,pull=0;
    if(grab&&grab.web===web){pull=Math.max(0,1-Math.hypot(n.hx-grab.n.hx,n.hy-grab.n.hy)/520)**1.4;px=(m.x-grab.n.hx)*pull;py=(m.y-grab.n.hy)*pull}
    const k=.025+pull*.25;
    n.vx+=(n.hx+wind*(1-pull)+px-n.x)*k;n.vy+=(n.hy+drop*(1-pull)+py-n.y)*k;
    const dx=n.x-m.x,dy=n.y-m.y,d=Math.hypot(dx,dy)||1;
    if(!grab&&d<120){const f=(1-d/120)**2;n.vx+=(dx/d*1.6+m.vx*.04)*f;n.vy+=(dy/d*1.6+m.vy*.04)*f}
    for(const w of waves){
      const wx=n.x-w.x,wy=n.y-w.y,wd=Math.hypot(wx,wy)||1,q=Math.abs(wd-w.r);
      if(q<30){const f=(1-q/30)*.8*(1-w.r/Math.max(W,H));n.vx+=wx/wd*f;n.vy+=wy/wd*f}
    }
    n.vx*=.82-pull*.3;n.vy*=.82-pull*.3;n.x+=n.vx;n.y+=n.vy;
  }
  m.vx*=.8;m.vy*=.8;
  // hörümçək: sapdan yellənir
  const tx=W*.72+Math.sin(t/1600)*14,ty=H*.3+Math.sin(t/2600)*H*.08;
  spider.vx+=(tx-spider.x)*.008;spider.vy+=(ty-spider.y)*.008;
  const dx=spider.x-m.x,dy=spider.y-m.y,d=Math.hypot(dx,dy)||1;
  if(d<90){spider.vx+=dx/d*1.6;spider.vy+=dy/d*1.6}
  spider.vx*=.95;spider.vy*=.95;spider.x+=spider.vx;spider.y+=spider.vy;
}
function drawWeb(web,t){
  const {nodes,col,ox,oy,rings}=web;
  g.lineWidth=.8;g.strokeStyle=`rgba(${col},.62)`;g.beginPath();
  for(const line of nodes){g.moveTo(ox,oy);for(const n of line)g.lineTo(n.x,n.y)}
  for(let j=0;j<rings;j++){
    g.moveTo(nodes[0][j].x,nodes[0][j].y);
    for(let i=1;i<nodes.length;i++){
      const a=nodes[i-1][j],b=nodes[i][j];
      // sap mərkəzə tərəf sallanır
      const cx=(a.x+b.x)/2,cy=(a.y+b.y)/2;
      g.quadraticCurveTo(cx+(ox-cx)*.09,cy+(oy-cy)*.09,b.x,b.y);
    }
  }
  g.stroke();
}
function drawSpider(t){
  const {x,y}=spider;
  g.strokeStyle='rgba(203,213,225,.35)';g.lineWidth=.7;g.beginPath();g.moveTo(W*.72,0);g.quadraticCurveTo(W*.72,y*.5,x,y-9);g.stroke();
  g.strokeStyle='#64748b';g.lineWidth=1.6;g.lineJoin='round';
  for(const s of [-1,1])for(let i=0;i<4;i++){
    const w=Math.sin(t/240+i*1.7+s)*2,ly=y-5+i*4;
    g.beginPath();g.moveTo(x+s*4,y-2+i*2);g.lineTo(x+s*(13+(i%3?3:0)),ly-7+w);g.lineTo(x+s*(18+(i%3?3:0)),ly+3+w);g.stroke();
  }
  g.fillStyle='#1e293b';g.strokeStyle='#94a3b8';g.lineWidth=1;
  for(const [dy,r] of [[-5,5],[6,8]]){g.beginPath();g.arc(x,y+dy,r,0,7);g.fill();g.stroke()}
  g.fillStyle='#f43f5e';g.shadowColor='#f43f5e';g.shadowBlur=8;
  for(const s of [-2,2]){g.beginPath();g.arc(x+s,y-7,1.2,0,7);g.fill()}
  g.shadowBlur=0;
}
function draw(t){g.clearRect(0,0,W,H);for(const w of webs)drawWeb(w,t);drawSpider(t)}
// 60 addım/san: 120Hz ekranda da eyni sürət
let last=0,acc=0,drawn=0,touched=0;for(const n of ['pointermove','pointerdown','resize'])addEventListener(n,()=>touched=performance.now(),{passive:true});
function loop(t){
  acc+=Math.min(t-last,100);last=t;
  while(acc>=1000/60){if(t-touched<3000)update(t);acc-=1000/60}
  if(t-touched<3000&&t-drawn>=32){draw(t);drawn=t}requestAnimationFrame(loop);
}
addEventListener('resize',size);
addEventListener('pointermove',e=>{if(!grab&&onContent(e)){m={x:-999,y:-999,vx:0,vy:0};return}if(m.x>-999){m.vx=e.clientX-m.x;m.vy=e.clientY-m.y}m.x=e.clientX;m.y=e.clientY});
addEventListener('pointerdown',e=>{
  if(e.button!==0||onContent(e))return;
  m={x:e.clientX,y:e.clientY,vx:0,vy:0};
  let best=40;grab=null;
  for(const web of webs)for(const line of web.nodes)for(const n of line){const d=Math.hypot(n.x-m.x,n.y-m.y);if(d<best){best=d;grab={web,n}}}
  if(grab){if(e.pointerType==='mouse')e.preventDefault();document.body.style.cursor='grabbing'}else waves.push({x:m.x,y:m.y,r:0});
});
const release=()=>{grab=null;document.body.style.cursor=''};
addEventListener('pointerup',release);addEventListener('pointercancel',release);addEventListener('blur',release);
const away=()=>{m={x:-999,y:-999,vx:0,vy:0}};
addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')away()});
addEventListener('pointercancel',away);document.documentElement.addEventListener('pointerleave',()=>{if(!grab)away()});
size();draw(0);if(!still)requestAnimationFrame(t=>{last=t;loop(t)});
})();
