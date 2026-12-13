'use strict';
/* ================= постраничный скролл ================= */
const pages=document.getElementById('pages');
const sections=[...pages.querySelectorAll('.page')];
const dotsBox=document.querySelector('.dots');

sections.forEach((_,i)=>{
  const b=document.createElement('button');
  b.setAttribute('aria-label','Секция '+(i+1));
  b.addEventListener('click',()=>sections[i].scrollIntoView({behavior:'smooth'}));
  dotsBox.appendChild(b);
});
const dots=[...dotsBox.children];

const io=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      const i=sections.indexOf(e.target);
      dots.forEach((d,di)=>d.classList.toggle('on',di===i));
    }
  });
},{root:pages,threshold:.55});
sections.forEach(s=>io.observe(s));

/* появление карточек и шагов при входе секции */
const cardIO=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add('in-view');cardIO.unobserve(e.target);}
  });
},{root:pages,threshold:.2});
document.querySelectorAll('.card, .step').forEach(c=>cardIO.observe(c));

/* клавиатура: вертикаль — экраны, горизонталь — лента */
let lock=false;
function go(dir){
  const current=dots.findIndex(d=>d.classList.contains('on'));
  const next=Math.min(sections.length-1,Math.max(0,current+dir));
  if(next!==current&&!lock){
    lock=true;
    sections[next].scrollIntoView({behavior:'smooth'});
    setTimeout(()=>lock=false,700);
  }
}

/* ================= лента работ ================= */
const track=document.getElementById('track');
const prevBtn=document.getElementById('prevBtn');
const nextBtn=document.getElementById('nextBtn');
const progress=document.querySelector('.works__progress');
const bar=document.getElementById('progressBar');

/* ось прокрутки ленты: 'y' на мобильных (колонка), 'x' на десктопе */
function trackAxis(){
  return getComputedStyle(track).flexDirection==='column' ? 'y' : 'x';
}
function scrollTrackBy(d){
  const step=cardStep();
  if(trackAxis()==='y')track.scrollBy({top:d*step,behavior:'smooth'});
  else track.scrollBy({left:d*step,behavior:'smooth'});
}
/* вертикальный отступ ленты (точка отсчёта карточек) */
function trackPadTop(){
  return parseFloat(getComputedStyle(track).paddingTop)||0;
}
/* прижимает прокрутку к ближайшей карточке: её верх — вровень с краем области */
function snapToNearest(){
  const step=cardStep();
  if(!step)return;
  const max=Math.max(0,track.scrollHeight-track.clientHeight);
  const base=trackPadTop();
  const idx=Math.max(0,Math.round((track.scrollTop-base)/step));
  track.scrollTo({top:Math.min(base+idx*step,max),behavior:'smooth'});
}
function cardStep(){
  const c=track.querySelector('.card');
  if(!c)return 300;
  const cs=getComputedStyle(track);
  const gap=parseFloat(trackAxis()==='y'?cs.rowGap:cs.columnGap)||20;
  const r=c.getBoundingClientRect();
  return (trackAxis()==='y'?r.height:r.width)+gap;
}
prevBtn.addEventListener('click',()=>scrollTrackBy(-1));
nextBtn.addEventListener('click',()=>scrollTrackBy(1));

/* ===== расчёт ширины карточек портфолио ===== */
const CARD_TARGET=260; /* целевая ширина карточки, px */
const CARD_HEIGHT_TARGET=346; /* целевая высота карточки в вертикальном режиме */

function fitCards(){
  const cards=track.querySelectorAll('.card');
  if(!cards.length)return;
  const cs=getComputedStyle(track);
  if(trackAxis()==='y'){
    /* вертикальный режим: делим доступную высоту на целое число карточек */
    const avail=track.clientHeight;
    const n=Math.max(1,Math.round(avail/CARD_HEIGHT_TARGET));
    const gap=parseFloat(cs.rowGap)||20;
    const h=(avail-gap*(n-1))/n;
    const w=Math.round(h*3/4); /* ширина из пропорции карточки 3:4 */
    cards.forEach(c=>{c.style.width=w+'px';c.style.height='';});
  }else{
    /* горизонтальный режим: расчёт по ширине */
    const avail=track.clientWidth-8;
    const n=Math.max(1,Math.round(avail/CARD_TARGET));
    const gap=parseFloat(cs.columnGap)||20;
    const w=(avail-gap*(n-1))/n;
    cards.forEach(c=>{c.style.width=w+'px';});
  }
  updateProgress();
}
addEventListener('resize',fitCards);
addEventListener('load',fitCards);
fitCards();

/* перетаскивание мышью; в вертикальном режиме — и пальцем */
let isDown=false,startX=0,startY=0,startScroll=0,moved=false;
track.addEventListener('pointerdown',e=>{
  if(trackAxis()!=='y'&&e.pointerType!=='mouse')return;
  isDown=true;moved=false;
  startX=e.clientX;startY=e.clientY;
  startScroll=trackAxis()==='y'?track.scrollTop:track.scrollLeft;
  track.classList.add('dragging');
  track.setPointerCapture(e.pointerId);
});
track.addEventListener('pointermove',e=>{
  if(!isDown)return;
  const delta=trackAxis()==='y'?e.clientY-startY:e.clientX-startX;
  if(Math.abs(delta)>4)moved=true;
  if(trackAxis()==='y')track.scrollTop=startScroll-delta;
  else track.scrollLeft=startScroll-delta;
});
['pointerup','pointercancel'].forEach(ev=>{
  track.addEventListener(ev,()=>{
    if(!isDown)return;
    isDown=false;
    track.classList.remove('dragging');  /* сначала вернуть снап */
    if(trackAxis()==='y')snapToNearest(); /* затем выровнять по карточке */
  });
});
track.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false;}});

/* колесо мыши: ровно одна карточка за жест */
let wheelLock=false;
track.addEventListener('wheel',e=>{
  if(trackAxis()!=='y')return;
  e.preventDefault();
  if(wheelLock)return;
  wheelLock=true;
  scrollTrackBy(e.deltaY>0?1:-1);
  setTimeout(()=>wheelLock=false,420);
},{passive:false});

/* ползунок прогресса ленты */
function updateProgress(){
  if(trackAxis()==='y')return;

  const w=progress.clientWidth;
  const bw=Math.max(w*track.clientWidth/track.scrollWidth,24);
  bar.style.width=bw+'px';
  const max=track.scrollWidth-track.clientWidth;
  const range=w-bw;
  bar.style.transform=`translateX(${max>0?track.scrollLeft/max*range:0}px)`;
}
track.addEventListener('scroll',updateProgress,{passive:true});
addEventListener('resize',updateProgress);
updateProgress();

addEventListener('keydown',e=>{
  if(['ArrowDown','PageDown',' '].includes(e.key)){e.preventDefault();go(1);}
  if(['ArrowUp','PageUp'].includes(e.key)){e.preventDefault();go(-1);}
  if(e.key==='ArrowRight'){scrollTrackBy(1);}
  if(e.key==='ArrowLeft'){scrollTrackBy(-1);}
});

/* ================= сцена: полупрозрачные каркасные кубы ================= */
const hero=document.querySelector('.hero');
const canvas=document.getElementById('scene');
const ctx=canvas.getContext('2d');

let W=0,H=0,DPR=1,viewScale=1;
function resize(){
  DPR=Math.min(window.devicePixelRatio||1,2);
  W=hero.clientWidth;H=hero.clientHeight;
  canvas.width=W*DPR;canvas.height=H*DPR;
  ctx.setTransform(DPR,0,0,DPR,0,0);
  viewScale=Math.max(.55,Math.min(1.15,Math.min(W,H)/820));
}
resize();
addEventListener('resize',resize);

const V=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]];
const E=[[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
const F=[[0,1,2,3],[5,4,7,6],[0,4,5,1],[2,3,7,6],[1,5,6,2],[3,0,4,7]];

const FOV=900;
const LIGHT=[.45,-.55,.7];
const mouse={x:0,y:0,lastMove:0};
addEventListener('mousemove',e=>{
  mouse.x=(e.clientX/W)*2-1;
  mouse.y=(e.clientY/H)*2-1;
  mouse.lastMove=performance.now();
});

const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

class Cube{
  constructor(o){
    Object.assign(this,o);
    this.a1=Math.random()*6.28;this.a2=Math.random()*6.28;this.a3=Math.random()*6.28;
    this.phase=Math.random()*6.28;
    this.ox=0;this.oy=0;this.tx=0;this.ty=0;this.pts=null;this.pts3=null;
  }
  update(dt,t){
    if(!reduced){this.a1+=this.s1*dt;this.a2+=this.s2*dt;this.a3+=this.s3*dt;}
    const swayX=Math.sin(t*0.00025+this.phase)*0.12;
    const swayY=Math.cos(t*0.00021+this.phase*1.7)*0.10;
    this.tx=this.k*mouse.x*0.55+swayX;
    this.ty=this.k*mouse.y*0.40+swayY;
    this.ox+=(this.tx-this.ox)*0.05;
    this.oy+=(this.ty-this.oy)*0.05;

    const cx=W/2+this.x*viewScale, cy=H*0.60+this.y*viewScale;
    const sz=this.size*viewScale;
    this.pts=[];this.pts3=[];
    for(const v of V){
      let x=v[0]*sz,y=v[1]*sz,z=v[2]*sz;
      let c=Math.cos(this.a1+this.oy),s=Math.sin(this.a1+this.oy);
      [y,z]=[y*c-z*s,y*s+z*c];
      c=Math.cos(this.a2+this.ox);s=Math.sin(this.a2+this.ox);
      [x,z]=[x*c+z*s,-x*s+z*c];
      c=Math.cos(this.a3);s=Math.sin(this.a3);
      [x,y]=[x*c-y*s,x*s+y*c];
      z+=this.z;
      const sc=FOV/(FOV+z);
      this.pts.push({x:cx+x*sc,y:cy+y*sc,s:sc});
      this.pts3.push([x*sc,y*sc,z]);
    }
  }
}

const cubes=[
  new Cube({x:0,    y:20,  z:0,   size:100,k:.55,s1:.10, s2:.16, s3:.035}),
  new Cube({x:168,  y:-72, z:90,  size:74, k:.70,s1:-.12,s2:.20, s3:-.05}),
  new Cube({x:-186, y:96,  z:-40, size:46, k:.85,s1:.18, s2:-.13,s3:.06}),
  new Cube({x:-140, y:-128,z:110, size:40, k:.85,s1:-.20,s2:.14, s3:-.04}),
  new Cube({x:132,  y:132, z:-70, size:34, k:.90,s1:.15, s2:-.18,s3:.05}),
  new Cube({x:246,  y:36,  z:40,  size:30, k:.95,s1:-.16,s2:.11, s3:-.06}),
];

const pulses=[];let pulseTimer=0.6;

function drawPulse(a,b,t,len){
  const dx=b.x-a.x,dy=b.y-a.y;
  const depth=(a.s+b.s)/2;
  ctx.lineCap='round';
  for(let i=0;i<8;i++){
    const t0=t-i*0.02;
    if(t0<=0)continue;
    const t1=Math.min(t0+0.02,1);
    const fade=1-i/8;
    ctx.strokeStyle=`rgba(255,${Math.round(150+60*fade)},${Math.round(70+50*fade)},${0.55*fade*depth})`;
    ctx.lineWidth=(2.6*fade+0.4)*depth;
    ctx.beginPath();
    ctx.moveTo(a.x+dx*t0,a.y+dy*t0);
    ctx.lineTo(a.x+dx*t1,a.y+dy*t1);
    ctx.stroke();
  }
  const hx=a.x+dx*t,hy=a.y+dy*t;
  const g=ctx.createRadialGradient(hx,hy,0,hx,hy,16*depth);
  g.addColorStop(0,`rgba(255,205,130,${0.5*depth})`);
  g.addColorStop(1,'rgba(255,140,60,0)');
  ctx.fillStyle=g;
  ctx.beginPath();ctx.arc(hx,hy,16*depth,0,6.283);ctx.fill();
}

const dust=Array.from({length:34},()=>({
  x:Math.random(),y:Math.random(),
  r:.5+Math.random()*1.5,
  v:(8+Math.random()*18)/100000,
  ph:Math.random()*6.28
}));

function step(dt,t){
  if(t-mouse.lastMove>2600){mouse.x*=.96;mouse.y*=.96;}
  for(const c of cubes)c.update(dt,t);
  pulseTimer-=dt;
  if(pulseTimer<=0&&pulses.length<11){
    const ci=(Math.random()*cubes.length)|0;
    const ei=(Math.random()*E.length)|0;
    pulses.push({ci,ei,t:0,sp:.7+Math.random(),len:.09+Math.random()*.09});
    pulseTimer=.30+Math.random()*1.1;
  }
  for(let i=pulses.length-1;i>=0;i--){
    pulses[i].t+=pulses[i].sp*dt;
    if(pulses[i].t>1+pulses[i].len)pulses.splice(i,1);
  }
}

function gatherFaces(){
  const faces=[];
  cubes.forEach((c,ci)=>{
    for(let fi=0;fi<F.length;fi++){
      const idx=F[fi];
      const p3=idx.map(i=>c.pts3[i]);
      const u=[p3[1][0]-p3[0][0],p3[1][1]-p3[0][1],p3[1][2]-p3[0][2]];
      const w=[p3[3][0]-p3[0][0],p3[3][1]-p3[0][1],p3[3][2]-p3[0][2]];
      let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];
      const nl=Math.hypot(n[0],n[1],n[2])||1;
      n=[n[0]/nl,n[1]/nl,n[2]/nl];
      const lit=Math.max(0,n[0]*LIGHT[0]+n[1]*LIGHT[1]+n[2]*LIGHT[2]);
      const facing=Math.max(0,n[2]);
      const depth=(p3[0][2]+p3[1][2]+p3[2][2]+p3[3][2])/4;
      faces.push({ci,fi,idx,depth,lit,facing});
    }
  });
  faces.sort((a,b)=>b.depth-a.depth);
  return faces;
}

function draw(t){
  ctx.clearRect(0,0,W,H);
  for(const d of dust){
    const yy=((d.y-t*d.v)%1+1)%1;
    const a=.05+.06*(.5+.5*Math.sin(t*.0012+d.ph));
    ctx.fillStyle=`rgba(255,190,120,${a})`;
    ctx.beginPath();ctx.arc(d.x*W,yy*H,d.r,0,6.283);ctx.fill();
  }
  for(const f of gatherFaces()){
    const c=cubes[f.ci];
    const p=f.idx.map(i=>c.pts[i]);
    const depth=(p[0].s+p[1].s+p[2].s+p[3].s)/4;
    const alpha=(.045+.10*f.lit+.05*f.facing)*depth;
    ctx.beginPath();
    ctx.moveTo(p[0].x,p[0].y);
    for(let i=1;i<4;i++)ctx.lineTo(p[i].x,p[i].y);
    ctx.closePath();
    ctx.fillStyle=`rgba(255,${Math.round(185+40*f.lit)},${Math.round(115+45*f.lit)},${alpha})`;
    ctx.fill();
    if(f.facing>.55){
      ctx.strokeStyle=`rgba(255,200,150,${.05*depth})`;
      ctx.lineWidth=1;
      ctx.stroke();
    }
  }
  ctx.lineCap='round';
  for(const c of cubes){
    for(const [i,j] of E){
      const a=c.pts[i],b=c.pts[j],depth=(a.s+b.s)/2;
      ctx.strokeStyle=`rgba(255,196,140,${.16*depth})`;
      ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
    }
    ctx.fillStyle='rgba(255,210,160,.22)';
    for(const p of c.pts){ctx.beginPath();ctx.arc(p.x,p.y,1.5,0,6.283);ctx.fill();}
  }
  ctx.globalCompositeOperation='lighter';
  for(const p of pulses)
    drawPulse(cubes[p.ci].pts[E[p.ei][0]],cubes[p.ci].pts[E[p.ei][1]],p.t,p.len);
  ctx.globalCompositeOperation='source-over';
}

let raf=null,last=performance.now();
function frame(now){
  const dt=Math.min((now-last)/1000,.05);last=now;
  step(dt,now);draw(now);
  raf=requestAnimationFrame(frame);
}
raf=requestAnimationFrame(frame);

document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&raf){cancelAnimationFrame(raf);raf=null;}
  else if(!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(frame);}
});

/* флип куба шага по тапу — только на устройствах без ховера */
if(!matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.step__media').forEach(m=>{
    m.addEventListener('click',()=>m.classList.toggle('is-flipped'));
  });
}
