/* حرف المادة: يُرسم من نقاط معيّنية، وكل نقطة ملف حقيقي في الموقع.
   عدد النقاط = عدد الشواهد، فالحرف يكتمل ويزداد دقة كلما أُضيف ملف. */
class Letter{
  constructor(canvas,opt={}){
    this.c=canvas; this.x=canvas.getContext('2d'); this.o=opt; this.dots=[]; this.mode='letter'; this.hot=-1; this.hotG=-1; this.raf=0;
    this.still=matchMedia('(prefers-reduced-motion:reduce)').matches || opt.still;
    if(!opt.passive){
      canvas.addEventListener('pointermove',e=>{ if(e.pointerType==='mouse') this.point(e); });
      canvas.addEventListener('pointerleave',e=>{ if(e.pointerType==='mouse') this.pick(-1); });
      canvas.addEventListener('click',e=>{ const mouse=!e.pointerType||e.pointerType==='mouse'; this.point(e); if(mouse&&this.hot>=0) opt.onOpen&&opt.onOpen(this.dots[this.hot].d); });
      canvas.addEventListener('keydown',e=>{ const n=this.dots.length; if(!n) return;
        if(e.key==='ArrowLeft'){ this.pick((this.hot+1)%n); e.preventDefault(); }
        else if(e.key==='ArrowRight'){ this.pick((this.hot-1+n)%n); e.preventDefault(); }
        else if((e.key==='Enter'||e.key===' ')&&this.hot>=0){ opt.onOpen&&opt.onOpen(this.dots[this.hot].d); e.preventDefault(); } });
    }
    this.ro=new ResizeObserver(()=>{ const w=canvas.clientWidth,h=canvas.clientHeight; if(w&&h&&(w!==this.W||h!==this.H)) this.size(); }); this.ro.observe(canvas);
  }
  async ready(){ if(!C.shape) try{ await document.fonts.load('700 100px Glyph',C.glyph); }catch(e){} }
  /* الألوان من متغيرات CSS حتى تتبع لون النسخة */
  pal(){ const s=getComputedStyle(document.documentElement),v=n=>s.getPropertyValue(n).trim(); this.P={g:[v('--gold'),v('--gold3'),v('--gold2')],bg:v('--nili'),dim:v('--dim'),edge:v('--edge'),mist:v('--mist')}; }
  /* قناع الرمز: حرف من الخط، أو شكل مرسوم C.shape=(ctx) على مربع 24 */
  paint(q,mw,mh){ q.fillStyle=q.strokeStyle='#000';
    if(C.shape){ const k=Math.min(mw,mh)/24*.98; q.save(); q.translate((mw-24*k)/2,(mh-24*k)/2); q.scale(k,k); q.lineCap='round'; q.lineJoin='round'; C.shape(q); q.restore(); return; }
    const font=s=>`700 ${s}px Glyph,serif`; q.font=font(400); let b=q.measureText(C.glyph);
    const gw=b.actualBoundingBoxLeft+b.actualBoundingBoxRight,gh=b.actualBoundingBoxAscent+b.actualBoundingBoxDescent,s=Math.min((mw-16)/gw,(mh-16)/gh)*400;
    q.font=font(s); b=q.measureText(C.glyph); q.fillText(C.glyph,(mw-(b.actualBoundingBoxRight+b.actualBoundingBoxLeft))/2+b.actualBoundingBoxLeft,(mh-(b.actualBoundingBoxAscent+b.actualBoundingBoxDescent))/2+b.actualBoundingBoxAscent); }
  /* list: [{gi:رقم البند, ...}] مرتبة حسب البنود */
  set(list,groups,intro){
    /* عند إضافة ملف: النقاط القديمة تتحرك لأماكنها الجديدة، والجديدة تنزل من أعلى */
    const old=new Map(this.dots.map(d=>[d.d.f,d])),grow=old.size&&!intro&&!this.still; this.list=list; this.ng=groups; this.first=intro&&!this.still; this.hot=-1; this.hotG=-1;
    this.dots=list.map((d,i)=>{ const o=old.get(d.f); return {d,i,x:o?o.x:this.W/2,y:o?o.y:-10,s:o?o.s:(this.r||8)*5,tone:o?o.tone:(i*7+((i*i)%11))%3,neu:grow&&!o}; });
    if(grow){ this.layout(); this.to(this.mode,'move'); } else this.size(true);
  }
  size(force){
    const c=this.c,w=c.clientWidth,h=c.clientHeight; if(!w||!h||!this.list) return;
    this.W=w; this.H=h; const p=Math.min(devicePixelRatio||1,3); c.width=w*p; c.height=h*p; this.x.setTransform(p,0,0,p,0,0);
    this.layout(); this.to(this.mode,this.first?'write':'cut'); this.first=false;
  }
  layout(){
    const n=this.dots.length,W=this.W,H=this.H; this.L=[]; this.B=[];
    if(!n) return;
    /* قناع الحرف */
    const mw=720,mh=Math.round(720*H/W),m=document.createElement('canvas'); m.width=mw; m.height=mh; const q=m.getContext('2d',{willReadFrequently:true});
    this.paint(q,mw,mh);
    const px=q.getImageData(0,0,mw,mh).data;
    const cov=(cx,cy,r)=>{ let hit=0,t=0; for(let i=-3;i<=3;i++) for(let j=-3;j<=3;j++){ if(Math.abs(i)+Math.abs(j)>3) continue; const X=Math.round(cx+i*r/3.4),Y=Math.round(cy+j*r/3.4); t++; if(X>=0&&Y>=0&&X<mw&&Y<mh&&px[(Y*mw+X)*4+3]>128) hit++; } return hit/t; };
    const grid=r=>{ const o=[]; for(let row=0;row*r<=mh;row++) for(let col=0;col*2*r<=mw+r;col++){ const X=col*2*r+(row%2?r:0),Y=row*r,v=cov(X,Y,r); if(v>=.5) o.push([X,Y,v]); } return o; };
    let lo=1.5,hi=120,best=null; for(let k=0;k<20;k++){ const r=(lo+hi)/2,g=grid(r); if(g.length>=n){ best=[r,g]; lo=r; } else hi=r; }
    if(!best) best=[lo,grid(lo)];
    const k=W/mw; this.r=best[0]*k;
    const cells=best[1].sort((a,b)=>b[2]-a[2]).slice(0,n).sort((a,b)=>b[0]-a[0]||a[1]-b[1]);
    this.L=cells.map(p=>[p[0]*k,p[1]*k]);
    while(this.L.length<n) this.L.push(this.L[this.L.length-1]||[W/2,H/2]);
    /* الأعمدة */
    const cnt=Array(this.ng).fill(0); this.dots.forEach(d=>cnt[d.d.gi]++); this.cnt=cnt;
    const cw=W/this.ng,foot=34,head=26,max=Math.max(...cnt); let R=16,per=1;
    for(;R>1.2;R-=.2){ per=Math.max(1,Math.floor(cw*.82/(2*R))); if(Math.ceil(max/per)*2*R<=H-foot-head) break; }
    this.R=R; this.foot=foot; const seen=Array(this.ng).fill(0);
    this.B=this.dots.map(d=>{ const g=d.d.gi,i=seen[g]++,row=Math.floor(i/per),col=i%per,cx=W-(g+.5)*cw; return [cx+(per/2-.5-col)*2*R,H-foot-R-row*2*R]; });
    this.top=cnt.map(c=>H-foot-Math.ceil(c/per)*2*R);
  }
  to(mode,how='move'){
    this.mode=mode; const T=mode==='letter'?this.L:this.B,r=mode==='letter'?this.r:this.R,now=performance.now(); if(!T.length){ this.draw(); return; }
    if(this.still) how='cut';
    this.dots.forEach((d,i)=>{ const [x,y]=T[i];
      if(how==='cut') Object.assign(d,{x,y,s:r,a:null});
      else if(how==='write'){ Object.assign(d,{x,y,s:0}); d.a={x0:x,y0:y,s0:0,x1:x,y1:y,s1:r,t:now+200+(1-x/this.W)*1500,d:420}; }
      else d.a={x0:d.x,y0:d.y,s0:d.s,x1:x,y1:y,s1:r,t:now+(d.neu?500:(1-T[i][0]/this.W)*380),d:d.neu?1100:760}; });
    this.lab=how==='cut'?1:0; this.labT=now+(how==='move'?700:0); this.run();
  }
  run(){ if(!this.raf) this.raf=requestAnimationFrame(t=>this.tick(t)); }
  tick(t){ this.raf=0; let live=false; const ease=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
    this.dots.forEach(d=>{ const a=d.a; if(!a) return; const u=Math.max(0,Math.min(1,(t-a.t)/a.d)),e=ease(u); d.x=a.x0+(a.x1-a.x0)*e; d.y=a.y0+(a.y1-a.y0)*e; d.s=a.s0+(a.s1-a.s0)*e; if(u<1) live=true; else d.a=null; });
    if(this.lab<1&&this.mode==='bars'){ this.lab=Math.max(0,Math.min(1,(t-this.labT)/300)); live=true; }
    this.draw(); if(live) this.run(); }
  draw(){
    if(!this.P) this.pal(); const x=this.x,P=this.P,G=P.g; x.clearRect(0,0,this.W,this.H);
    const dim=this.hotG>=0;
    const falling=[]; const one=(d,i)=>{ if(d.s<=0||i===this.hot) return; const R=d.s*.93; x.fillStyle=dim&&d.d.gi!==this.hotG?P.dim:d.neu&&d.a?'#fff':G[d.tone]; x.beginPath(); x.moveTo(d.x,d.y-R); x.lineTo(d.x+R,d.y); x.lineTo(d.x,d.y+R); x.lineTo(d.x-R,d.y); x.fill(); };
    this.dots.forEach((d,i)=>d.neu&&d.a?falling.push([d,i]):one(d,i)); falling.forEach(f=>one(...f));
    if(this.mode==='bars'&&this.cnt){ const cw=this.W/this.ng; x.globalAlpha=this.lab; x.textAlign='center'; x.direction='rtl';
      this.cnt.forEach((c,g)=>{ const cx=this.W-(g+.5)*cw,on=this.hotG===g; x.fillStyle=on?'#fff':P.mist; x.font=`600 ${cw>40?16:13}px "Plex",sans-serif`; x.fillText(ar(g+1),cx,this.H-8);
        x.font=`500 ${cw>40?14:11}px "Plex",sans-serif`; if(c) x.fillText(ar(c),cx,this.top[g]-9);
        else { const R=this.R; x.strokeStyle=P.edge; x.lineWidth=1.2; x.beginPath(); const y=this.H-this.foot-R; x.moveTo(cx,y-R); x.lineTo(cx+R,y); x.lineTo(cx,y+R); x.lineTo(cx-R,y); x.closePath(); x.stroke(); } });
      x.globalAlpha=1; }
    const h=this.dots[this.hot]; if(h){ const R=Math.max(h.s*1.7,9); x.fillStyle=P.bg; x.beginPath(); x.moveTo(h.x,h.y-R-3); x.lineTo(h.x+R+3,h.y); x.lineTo(h.x,h.y+R+3); x.lineTo(h.x-R-3,h.y); x.fill(); x.fillStyle='#fff'; x.beginPath(); x.moveTo(h.x,h.y-R); x.lineTo(h.x+R,h.y); x.lineTo(h.x,h.y+R); x.lineTo(h.x-R,h.y); x.fill(); }
  }
  point(e){ const b=this.c.getBoundingClientRect(),X=e.clientX-b.left,Y=e.clientY-b.top; let bi=-1,bd=1e9; const lim=Math.max((this.mode==='letter'?this.r:this.R)*2.2,e.pointerType==='touch'?22:0);
    this.dots.forEach((d,i)=>{ const q=Math.abs(d.x-X)+Math.abs(d.y-Y); if(q<bd){ bd=q; bi=i; } }); this.pick(bd<=lim?bi:-1); }
  pick(i){ if(i===this.hot) return; this.hot=i; this.hotG=i>=0?this.dots[i].d.gi:-1; this.c.style.cursor=i>=0?'pointer':'default'; if(!this.raf) this.draw(); this.o.onHover&&this.o.onHover(i>=0?this.dots[i].d:null); }
  stop(){ this.ro.disconnect(); if(this.raf) cancelAnimationFrame(this.raf); }
}
