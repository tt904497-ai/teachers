/* الاسم من الشواهد: كل قطعة داخل حروف الاسم صورة شاهد حقيقي، وعدد القطع = عدد الشواهد.
   C.name: رسم الاسم، C.tiles: لوحة الصور المصغرة (من name.py). له نفس واجهة Letter.
   بدون C.name يُرسم الاسم من خط ليلزار داخل المتصفح (نسخة العرض: أي اسم يُكتب). */
const INK='1000px Lalezar,Plex,sans-serif';
class Mosaic{
  constructor(canvas,opt={}){
    this.c=canvas; this.x=canvas.getContext('2d'); this.o=opt; this.T=[]; this.hot=-1; this.raf=0; this.mode='letter'; this.im=new Map(); this.path=C.name?new Path2D(C.name.d):null; this.word=C.first;
    this.still=opt.still||matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(!opt.passive){
      canvas.addEventListener('pointermove',e=>{ if(e.pointerType==='mouse') this.point(e); });
      canvas.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse') this.pick(-1); });
      canvas.addEventListener('click',e=>{ const mouse=!e.pointerType||e.pointerType==='mouse'; this.point(e); if(mouse&&this.hot>=0) opt.onOpen&&opt.onOpen(this.T[this.hot].d); });
      canvas.addEventListener('keydown',e=>{ const n=this.T.length; if(!n) return;
        if(e.key==='ArrowLeft'){ this.pick((this.hot+1)%n); e.preventDefault(); } else if(e.key==='ArrowRight'){ this.pick((this.hot-1+n)%n); e.preventDefault(); }
        else if((e.key==='Enter'||e.key===' ')&&this.hot>=0){ opt.onOpen&&opt.onOpen(this.T[this.hot].d); e.preventDefault(); } });
      canvas.addEventListener('blur',()=>this.pick(-1)); }
    this.ro=new ResizeObserver(()=>{ const w=canvas.clientWidth,h=canvas.clientHeight; if(w&&h&&(w!==this.W||h!==this.H)) this.size(); }); this.ro.observe(canvas);
  }
  async ready(){ const i=this.sheet=new Image(); i.src=C.sheet||'mosaic.webp'; await i.decode().catch(()=>{});
    if(!this.path){ await document.fonts.load('40px Lalezar',this.word).catch(()=>{}); const q=document.createElement('canvas').getContext('2d'); this.type(q); const m=q.measureText(this.word); this.b=[-m.actualBoundingBoxLeft,-m.actualBoundingBoxAscent,m.actualBoundingBoxRight,m.actualBoundingBoxDescent]; } }
  type(q){ q.font=INK; q.textAlign='left'; q.textBaseline='alphabetic'; q.direction='rtl'; }
  ink(q){ if(this.path) return q.fill(this.path); this.type(q); q.fillText(this.word,0,0); }
  set(list,groups,intro){ this.list=list; this.first=intro&&!this.still; this.hot=-1; this.size(true); }
  to(){} 
  /* صور درايف للشواهد التي تُرفع لاحقًا (لا تُستخدم في الطباعة حتى لا تُقفل اللوحة) */
  img(f){ if(this.o.still||f.big||f.nc) return null; const k=slug(f); if(!this.im.has(k)){ const u=thumb(f,240),i=u?new Image():null; this.im.set(k,i); if(i){ i.onload=()=>{ i.ok=1; this.run(); }; i.src=u; } } const i=this.im.get(k); return i&&i.ok?i:null; }
  size(){ if(!this.b&&!this.path) return; this.tuck(); const c=this.c,w=c.clientWidth,h=c.clientHeight; if(!w||!h||!this.list) return; this.W=w; this.H=h; const p=this.p=Math.min(devicePixelRatio||1,3); c.width=w*p; c.height=h*p; this.layout();
    this.t0=this.first?performance.now()+150:0; this.first=false; this.run(); }
  /* النص تحت الاسم مباشرة إذا كانت الجهة اليمنى خالية من الحروف النازلة */
  tuck(){ if(C.tuck!=='auto'||this.o.passive||this.path) return; const el=this.c.closest('.nmc'),who=el&&el.querySelector('.who>div'); if(!who) return; let on=false;
    if(matchMedia('(min-width:1200px) and (min-aspect-ratio:4/3)').matches){ const [bx,by,ex,ey]=this.b,W=this.c.clientWidth,low=parseFloat(getComputedStyle(el).getPropertyValue('--low'))||0,H=innerHeight-232-low,z=Math.min((W-4)/(ex-bx),(H-4)/(ey-by)),k=.25,m=document.createElement('canvas'); m.width=Math.ceil(W*k); m.height=Math.ceil(H*k); const q=m.getContext('2d',{willReadFrequently:true}); q.setTransform(z*k,0,0,z*k,((W-(ex-bx)*z)/2-bx*z)*k,((H-(ey-by)*z)/2-by*z)*k); this.ink(q);
      const x0=Math.max(0,Math.floor((W-who.offsetWidth-24)*k)),y0=Math.floor((innerHeight-low-116-who.offsetHeight-10)*k); if(y0>=m.height) on=true; else { const d=q.getImageData(x0,y0,m.width-x0,m.height-y0).data; on=true; for(let i=3;i<d.length;i+=4) if(d[i]>40){ on=false; break; } } }
    el.classList.toggle('tuck',on); }
  layout(){
    const n=this.list.length,[bx,by,ex,ey]=this.path?C.name.b:this.b,W=this.W,H=this.H,z=this.z=Math.min((W-4)/(ex-bx),(H-4)/(ey-by)); this.ox=(W-(ex-bx)*z)/2-bx*z; this.oy=(H-(ey-by)*z)/2-by*z; this.T=[]; this.E=[]; if(!n) return;
    /* قناع الاسم وجدول مساحات تراكمي لحساب تغطية كل خلية */
    const mw=560,k=mw/W,mh=Math.ceil(H*k),m=document.createElement('canvas'); m.width=mw; m.height=mh; const q=m.getContext('2d',{willReadFrequently:true}); q.setTransform(z*k,0,0,z*k,this.ox*k,this.oy*k); this.ink(q);
    const px=q.getImageData(0,0,mw,mh).data; if(!this.path){ this.A={px,mw,mh,k}; const M=this.M=document.createElement('canvas'); M.width=this.c.width; M.height=this.c.height; const Q=M.getContext('2d'); Q.setTransform(z*this.p,0,0,z*this.p,this.ox*this.p,this.oy*this.p); this.ink(Q); }
    const S=new Float64Array((mw+1)*(mh+1)); for(let y=0;y<mh;y++){ let r=0; for(let x=0;x<mw;x++){ r+=px[(y*mw+x)*4+3]/255; S[(y+1)*(mw+1)+x+1]=S[y*(mw+1)+x+1]+r; } }
    const cl=(v,a)=>v<0?0:v>a?a:Math.round(v),area=(x0,y0,x1,y1)=>{ x0=cl(x0,mw);x1=cl(x1,mw);y0=cl(y0,mh);y1=cl(y1,mh); const s=mw+1; return S[y1*s+x1]-S[y0*s+x1]-S[y1*s+x0]+S[y0*s+x0]; };
    const X0=(this.ox+bx*z)*k,Y0=(this.oy+by*z)*k,bw=(ex-bx)*z*k,bh=(ey-by)*z*k;
    const grid=(c,dx,dy)=>{ const h=c*4/3,o=[]; for(let y=Y0-dy*h;y<Y0+bh;y+=h) for(let x=X0-dx*c;x<X0+bw;x+=c){ const v=area(x,y,x+c,y+h)/(c*h); if(v>.004) o.push([x,y,v]); } return o; };
    const big=g=>g.reduce((s,a)=>s+(a[2]>=.3),0);
    let lo=2,hi=bw,best=null; for(let i=0;i<22;i++){ const c=(lo+hi)/2; let g=null; for(const dx of [0,.25,.5,.75]) for(const dy of [0,.33,.66]){ const t=grid(c,dx,dy); if(big(t)>=n&&(!g||t.length<g.length)) g=t; } if(g){ best=[c,g]; lo=c; } else hi=c; }
    if(!best) best=[lo,grid(lo,0,0)];
    const c=best[0],cells=best[1].sort((a,b)=>b[2]-a[2]),full=cells.slice(0,n),rest=cells.slice(n);
    this.cw=c/k; this.ch=this.cw*4/3;
    /* الصور الفاتحة على حواف الحروف والداكنة في قلبها، فيبقى الاسم مقروءًا */
    const lum=d=>{ const t=C.tiles.m[slug(d.f)]; return t?t[1]:150; }, L=this.list.slice().sort((a,b)=>lum(b)-lum(a)), edge=full.slice().sort((a,b)=>a[2]-b[2]);
    this.T=edge.map((g,i)=>({d:L[i%L.length],x:g[0]/k,y:g[1]/k})).sort((a,b)=>Math.round((b.x-a.x)/this.cw)||a.y-b.y);
    this.E=rest.map(g=>({x:g[0]/k,y:g[1]/k})); }
  run(){ if(!this.raf) this.raf=requestAnimationFrame(t=>{ this.raf=0; this.draw(t); }); }
  draw(now){ const x=this.x,p=this.p,s=getComputedStyle(document.documentElement),v=n=>s.getPropertyValue(n).trim(),cw=this.cw,ch=this.ch,gap=Math.max(.8,Math.min(2,cw*.035)); let live=false;
    if(!this.P) this.P={seam:v('--seam')||v('--dim'),pale:v('--pale')||'#eee',hot:v('--gold')};
    x.setTransform(p,0,0,p,0,0); x.clearRect(0,0,this.W,this.H); x.save(); x.translate(this.ox,this.oy); x.scale(this.z,this.z); this.path&&x.clip(this.path); x.setTransform(p,0,0,p,0,0);
    const age=(X)=>this.t0?Math.max(0,Math.min(1,(now-this.t0-(1-X/this.W)*1250)/420)):1;
    if(!this.t0||now-this.t0>0){ x.fillStyle=this.P.seam; x.globalAlpha=this.t0?Math.min(1,(now-this.t0)/500):1; x.fillRect(0,0,this.W,this.H); x.globalAlpha=1; }
    x.fillStyle=this.P.pale; this.E.forEach(e=>{ const a=age(e.x); if(a<1) live=true; x.globalAlpha=a; x.fillRect(e.x+gap/2,e.y+gap/2,cw-gap,ch-gap); });
    const hg=this.hot>=0?this.T[this.hot].d.gi:-1; x.imageSmoothingQuality='high';
    this.T.forEach((t,i)=>{ const a=age(t.x); if(a<1) live=true; if(a<=0) return; const e=1-Math.pow(1-a,3),w=(cw-gap),h=(ch-gap),X=t.x+gap/2,Y=t.y+gap/2+(1-e)*ch*.5,m=C.tiles.m[slug(t.d.f)],im=m?null:this.img(t.d.f); x.globalAlpha=e;
      x.fillStyle='#fff'; x.fillRect(X,Y,w,h);
      if(m&&this.sheet&&this.sheet.naturalWidth){ const c=C.tiles; x.drawImage(this.sheet,m[0]%c.cols*c.w,Math.floor(m[0]/c.cols)*c.h,c.w,c.h,X,Y,w,h); }
      else if(im){ const r=Math.max(w/im.naturalWidth,h/im.naturalHeight),sw=w/r,sh=h/r; x.drawImage(im,(im.naturalWidth-sw)/2,(im.naturalHeight-sh)*.12,sw,sh,X,Y,w,h); }
      else { x.fillStyle=this.P.pale; x.fillRect(X,Y,w,h); }
      if(hg>=0&&t.d.gi!==hg){ x.globalAlpha=.62; x.fillStyle=this.P.seam; x.fillRect(X,Y,w,h); }
      if(i===this.hot){ x.globalAlpha=1; x.lineWidth=Math.max(2.5,cw*.07); x.strokeStyle=this.P.hot; x.strokeRect(X,Y,w,h); } });
    x.restore(); x.globalAlpha=1; if(!this.path){ x.setTransform(1,0,0,1,0,0); x.globalCompositeOperation='destination-in'; x.drawImage(this.M,0,0); x.globalCompositeOperation='source-over'; } if(live) this.run(); else this.t0=0; }
  point(e){ const b=this.c.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top; let k=-1,d=1e9; this.T.forEach((t,i)=>{ const dx=Math.max(t.x-X,0,X-t.x-this.cw),dy=Math.max(t.y-Y,0,Y-t.y-this.ch),q=dx*dx+dy*dy; if(q<d){ d=q; k=i; } });
    const x=this.x; let on; if(this.path){ x.save(); x.setTransform(this.z,0,0,this.z,this.ox,this.oy); on=x.isPointInPath(this.path,X,Y); x.restore(); } else if(this.A){ const {px,mw,mh,k}=this.A,u=Math.floor(X*k),w=Math.floor(Y*k); on=u>=0&&w>=0&&u<mw&&w<mh&&px[(w*mw+u)*4+3]>90; } const lim=e.pointerType==='mouse'?0:16; this.pick(on&&d<this.cw*this.cw||!on&&lim&&d<lim*lim?k:-1); }
  pick(i){ if(i===this.hot) return; this.hot=i; this.c.style.cursor=i>=0?'pointer':'default'; this.run(); const t=this.T[i]; this.o.onHover&&this.o.onHover(t?t.d:null,t?[t.x+this.cw/2,t.y,this.cw,this.ch]:null); }
  stop(){ this.ro.disconnect(); if(this.raf) cancelAnimationFrame(this.raf); }
}
function nameCover(total){ return `<section class="cover nmc${C.tuck===true?' tuck':''}"><h1 class="vh">${esc(C.first)} ${esc(C.rest)}</h1>
  <div class="mz"><canvas id="letter" tabindex="0" role="img" aria-label="اسم ${esc(C.first)} مكوّن من ${count(total)}. استخدم السهمين للتنقل بين الشواهد وزر الإدخال لفتح الشاهد."></canvas><div class="pop" id="pop" aria-hidden="true"></div></div>
  <p id="cap" class="tapcap" aria-live="polite"></p>
  <div class="who"><div><p class="nm" aria-hidden="true">${esc(C.first)} ${esc(C.rest)}</p><p class="role">${esc(C.role)}، <span>${esc(C.school)}</span></p><p class="adm">${esc(C.admin)}</p>${C.tags?`<ul class="tags" aria-label="المقررات والمؤهل">${C.tags.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`:''}<p class="say">الاسم مكوّن من ${count(total)}، وكل واحد منها يُفتح بضغطة.</p></div>
  <p class="acts"><a class="btn" href="#index" data-scroll="fihris">تصفّح البنود</a><button class="btn ghost" data-do="show">${ic('play')}ابدأ العرض</button></p></div></section>`; }
/* بطاقة الشاهد: فوق القطعة مع المؤشر، وتحت الاسم مع اللمس */
function namePop(a,r){ const c=$('#cap'),p=$('#pop'); if(!c) return; const touch=matchMedia('(hover:none)').matches,t=a?a.f.d?`<span class="dc" aria-hidden="true">${DM.doc(a)}</span>`:(u=>u?`<img alt="" src="${esc(u)}">`:'')(a.f.nc||a.f.big?'':thumb(a.f,480)):'';
  c.innerHTML=a?`<a href="#${a.k}/${esc(slug(a.f))}">${t}<span><b>${esc(ar(a.f.n))}</b><small>${numOf(a.k)} ${esc(titleOf(a.k))}</small><em>افتح الشاهد</em></span></a>`:touch?`الاسم مكوّن من ${count(uniq().length)}. المس أي صورة داخله لتعرف الشاهد الذي تمثّله.`:'';
  if(!a||touch){ p.classList.remove('in'); return; }
  p.innerHTML=`${t}<b>${esc(ar(a.f.n))}</b><small>${numOf(a.k)} ${esc(titleOf(a.k))}</small>`;
  const W=p.parentNode.clientWidth,w=210,h=p.offsetHeight,H=p.parentNode.clientHeight,right=r[0]>W/2; let x=right?r[0]-r[2]/2-w-14:r[0]+r[2]/2+14; x=Math.max(0,Math.min(W-w,x)); p.style.left=x+'px'; p.style.top=Math.max(8,Math.min(H-h+70,r[1]+r[3]/2-h/2))+'px'; p.classList.add('in'); }
