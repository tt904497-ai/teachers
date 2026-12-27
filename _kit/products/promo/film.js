/* محرك اللقطات: كل شيء دالة في الزمن، فيُصوَّر إطارًا إطارًا */
const EZ={l:t=>t,o:t=>1-Math.pow(1-t,3),i:t=>t*t*t,io:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,b:t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2)}};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mx=(a,b,t)=>a+(b-a)*t,seg=(a,b,t,e='io')=>EZ[e](cl((t-a)/(b-a)));
const S=document.getElementById('s'),AN=[],FN=[],SFX=[];let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
Math.random=rnd;
const el=(h,p=S,c='')=>{const d=document.createElement('div');d.className='a '+c;d.innerHTML=h;p.append(d);return d};
/* مفاتيح الحركة: [الزمن, {x,y,s,r,o}, نوع التسارع] */
const an=(e,...k)=>{const d={x:0,y:0,s:1,r:0,o:1};let p=d;const K=k.map(([t,v,z])=>(p={...p,...v},[t,p,z||'io']));AN.push([e,K]);return e};
const fn=f=>FN.push(f),sfx=(t,n,g=1)=>SFX.push([window.CUT&&t>=CUT[0]?t-CUT[1]:t,n,g]);
const cap=(h,a,b,y=150,c='')=>{const e=el(h,S,'cap '+c);an(e,[a,{y:y+46,o:0}],[a+.38,{y,o:1},'o'],[b-.28,{y,o:1}],[b,{y:y-30,o:0},'i']);return e};
const tap=(x,y,t,p=S)=>{const e=el('',p,'tap');an(e,[t-.35,{x:x+70,y:y+90,o:0,s:1.25}],[t-.05,{x,y,o:1,s:1},'o'],[t+.08,{s:.72}],[t+.26,{s:1,o:1}],[t+.5,{o:0,s:1.3}]);sfx(t,'tap');return e};
window.frame=t=>{if(window.CUT&&t>=CUT[0])t+=CUT[1];for(const[e,K]of AN){let i=0;while(i<K.length-1&&t>=K[i+1][0])i++;const A=K[i],B=K[i+1];let v=A[1];if(B&&t>A[0]){const q=EZ[B[2]](cl((t-A[0])/(B[0]-A[0])));v={};for(const k in A[1])v[k]=mx(A[1][k],B[1][k],q)}const off=v.o<=.004;e.style.visibility=off?'hidden':'inherit';if(!off){e.style.opacity=v.o>=.996?1:v.o;e.style.transform=`translate(${v.x}px,${v.y}px) rotate(${v.r}deg) scale(${v.s})`}}for(const f of FN)f(t)};
const phone=(imgs,p=S)=>{const e=el(`<div class="scr">${imgs.map((n,i)=>`<img src="cap/${n}.png" data-i="${i}">`).join('')}</div>`,p,'phone');return e};
const show=(e,i,t,at)=>{e.querySelectorAll('img').forEach((m,k)=>{m.style.opacity=k===0?1:seg(at[k-1],at[k-1]+.14,t,'l')})};
const endcard=(o)=>{const e=el(`<div class="end" style="--e:${o.bg};--i:${o.ink};--k:${o.pill};--kt:${o.pt}"><h1>${o.t}</h1><p>${o.p}</p><b class="pl">اطلبي السعر على تيليجرام<span dir="ltr">@enjaz_plus</span></b><small>إنجاز بلس</small></div>`,S,'full');an(e,[o.at,{y:1920}],[o.at+.6,{y:0},'o']);const q=[...e.querySelectorAll('h1,p,.pl,small')];q.forEach((x,i)=>an(x,[o.at+.35+i*.16,{y:60,o:0}],[o.at+.85+i*.16,{y:0,o:1},'o']));sfx(o.at,'swoosh');sfx(o.at+.7,'hit');return e};
