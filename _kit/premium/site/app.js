/* ===== أدوات ===== */
const DM=window.DEMO||null; /* نسخة العرض: شواهد مصممة بدل ملفات الدرايف */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s+/g,' ').trim().toLowerCase();
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
/* الأرقام العربية في كل النصوص العربية */
function arabize(el){ const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT); let n; while(n=w.nextNode()){ const v=n.nodeValue; if(/\d/.test(v)&&(/[\u0600-\u06FF]/.test(v)||!/[A-Za-z]/.test(v))) n.nodeValue=ar(v); } return el; }
/* تمييز العدد: ٣ شواهد، ١١ شاهدًا، ١٠٠ شاهد */
const FORMS={ev:['شاهد واحد','شاهدان','شواهد','شاهدًا','شاهد'],sub:['بند فرعي واحد','بندان فرعيان','بنود فرعية','بندًا فرعيًا','بند فرعي'],pg:['صفحة واحدة','صفحتان','صفحات','صفحة','صفحة'],it:['بند واحد','بندان','بنود','بندًا','بند']};
const count=(n,k='ev')=>{ const f=FORMS[k]; if(n===1) return f[0]; if(n===2) return f[1]; const m=n%100; return ar(n)+' '+(m>=3&&m<=10?f[2]:m>=11&&m<=99?f[3]:f[4]); };
const SVG={x:'<path d="M5 5l14 14M19 5 5 19"/>',next:'<path d="m14 6-6 6 6 6"/>',prev:'<path d="m10 6 6 6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',open:'<path d="M13 5h6v6M19 5l-9 9M17 14v5H5V7h5"/>',link:'<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>',qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',print:'<path d="M7 9V4h10v5M7 17H4v-8h16v8h-3M7 14h10v6H7z"/>',play:'<rect x="3" y="4" width="18" height="12"/><path d="M12 16v4M8 20h8"/>',dl:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${SVG[n]}</svg>`;
const toast=t=>{ const e=$('#toast'); e.textContent=t; e.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove('on'),2200); };
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};

/* ===== البيانات ===== */
let S=S0.map(s=>s.slice()), G=G0.map(g=>[g[0],g[1],g[2],g[3].slice()]), F=JSON.parse(JSON.stringify(F0)), GF={};
/* FB وGB: كل الملفات قبل تعديلات المعلمة، وED: تعديلاتها من صفحة التعديل */
let FB=JSON.parse(JSON.stringify(F0)), GB={}, ED=null; const TXT0={...TXT}, TAGS0=C.tags;
const KIND={vid:'فيديو',canva:'عرض كانفا',pdf:'ملف PDF',docx:'مستند وورد',img:'صورة',xlsx:'جدول بيانات',pptx:'عرض تقديمي',folder:'مجلد',yt:'فيديو',link:'رابط',file:'ملف'};
const sOf=k=>S.find(s=>s[0]===k)||[k,k,null,''], icon=k=>ICONS[(sOf(k)[3]||'').trim()]||ICONS['مستند'], gIcon=g=>ICONS[(g[2]||'').trim()]||ICONS['مجلد'];
const local=u=>/^(https?:|\/)/.test(u)?u:C.base+u;
const thumb=(f,w=480)=>f.th&&w>640&&(f.pg||f.k==='img'&&f.src)?local(f.pg?f.p+'-1.webp':f.src):f.th?local(f.th):f.src&&f.k==='img'?local(f.src):(f.src||['canva','folder','link'].includes(f.k))?'':f.k==='yt'?`https://i.ytimg.com/vi/${encodeURIComponent(f.id)}/hqdefault.jpg`:`https://drive.google.com/thumbnail?id=${encodeURIComponent(f.id)}&sz=w${w}`;
const slug=f=>f.s||f.id||(f.src||f.u||f.t).replace(/^https?:\/\/www\.canva\.com\/design\//,'canva-').replace(/\/.*view.*$/,'').replace(/[^\w-]+/g,'-');
const isNew=f=>f.at&&Date.now()-f.at<14*864e5;
let Gall=G; const trim=()=>{ if(!C.hideEmpty) return; Gall=G; G=G.map(g=>[g[0],g[1],g[2],g[3].filter(k=>(F[k]||[]).length||TXT[k])]).filter(g=>g[3].length||(GF[g[0]]||[]).length); };
const cnt=k=>(F[k]||[]).length, gCnt=g=>g[3].reduce((n,k)=>n+cnt(k),(GF[g[0]]||[]).length);
let ALL=[];
function index(){
  ALL=[]; G.forEach((g,gi)=>{ const add=(k,list)=>{ const c={},n={},K=f=>(f.g||'')+'|'+f.t; list.forEach(f=>c[K(f)]=(c[K(f)]||0)+1);
      list.forEach((f,i)=>{ f.n=c[K(f)]>1?`${f.t} (${n[K(f)]=(n[K(f)]||0)+1})`:f.t; ALL.push({gi,k,i,f}); }); };
    add(g[0],GF[g[0]]||[]); g[3].forEach(k=>add(k,F[k]||[])); });
}
/* x: ملف معروض في بند ثانٍ أيضًا، فلا يُحسب مرتين */
const uniq=()=>ALL.filter(a=>!a.f.x);
const light=l=>[...l.filter(a=>!a.f.big),...l.filter(a=>a.f.big)];
const listOf=k=>ALL.filter(a=>a.k===k);
const titleOf=k=>{ const g=G.find(g=>g[0]===k); return g?g[1]:sOf(k)[1]; };
const giOf=k=>G.findIndex(g=>g[0]===k||g[3].includes(k));
const numOf=k=>{ const gi=giOf(k),j=G[gi][3].indexOf(k); return j<0?ar(gi+1):ar(`${gi+1}.${j+1}`); };

/* ملفات الأوفيس الأكبر من حد معاينة درايف لا صورة لها ولا معاينة: big من البيانات، وBAD من التصفح */
const BAD=new Set(); window.noThumb=i=>{ if(i.dataset.id) BAD.add(i.dataset.id); i.remove(); };
const heavy=f=>f.id&&!f.lk&&['pptx','docx','xlsx'].includes(f.k)&&(f.big||BAD.has(f.id));
/* ===== أجزاء مشتركة ===== */
const strip=(n,cls='')=>`<span class="strip ${cls}" style="--n:${n};--full:${Math.floor(n/40)};--rest:${n%40}" aria-hidden="true">${n?`${n>=40?'<i class="a"></i>':''}${n%40?'<i class="b"></i>':''}`:'<i class="z"></i>'}</span>`;
const cover=(a,o={})=>{ const f=a.f; if(f.d) return `<span class="cv k-${esc(f.k)} ${DM.land(f)?'ld':''}"><span class="dc" aria-hidden="true">${DM.doc(a)}</span></span>`; const t=f.big||f.nc?'':thumb(f,o.w); return `<span class="cv k-${esc(f.k)}"><span class="fb"><b>${esc(f.n||f.t)}</b><i></i></span>${t?`<img alt="" loading="${o.eager?'eager':'lazy'}" decoding="async" src="${esc(t)}" onload="this.classList.add('ok')" onerror="noThumb(this)" data-id="${esc(f.id||'')}">`:''}</span>`; };
const card=a=>`<a class="ev" href="#${a.k}/${esc(slug(a.f))}">${cover(a)}<b>${esc(a.f.n)}</b><small>${KIND[a.f.k]||'ملف'}${isNew(a.f)?' <em>أضيف حديثًا</em>':''}</small></a>`;
const pic=a=>a.f.d?`<span class="dc">${DM.doc(a)}</span>`:`<img alt="${esc(a.f.t)}" src="${esc(thumb(a.f,1200))}">`;
const openA=a=>{ location.hash='#'+a.k+'/'+slug(a.f); };

/* ===== الصفحة الرئيسية ===== */
let letter=null; const NAME=C.hero==='name', Hero=NAME?Mosaic:Letter;
function home(){
  const total=uniq().length, picks=(C.shelf||[]).map(([k,i])=>listOf(k)[i]).filter(Boolean), cG=[C.certs&&[C.certs.title,listOf(C.certs.key).filter(a=>!C.certs.g||a.f.g===C.certs.g)],['شهادات الشكر',listOf('thanks')],...(C.homeLists||[]).map(([k,t])=>[t,listOf(k)])].filter(g=>g&&g[1].length), certs=cG.flatMap(g=>g[1]);
  $('#main').innerHTML=`
  ${NAME?nameCover(total):`<section class="cover">
    <div class="who">
      <h1><span>${esc(C.first)}</span><small>${esc(C.rest)}</small></h1>
      <p class="role">${esc(C.role)} في ${esc(C.school)}</p>
      <p class="say">${count(total)} ترسم ${esc(C.glyphName)}، وكل نقطة منها ملف ${DM?"تجريبي يُفتح بضغطة":C.say?esc(C.say):"حقيقي من عمل العام الدراسي "+esc(C.year)}.</p>
      <p class="acts"><a class="btn" href="#index" data-scroll="fihris">تصفّح البنود</a><button class="btn ghost" data-do="show">${ic('play')}ابدأ العرض</button></p>
    </div>
    <div class="glyph">
      <canvas id="letter" tabindex="0" role="img" aria-label="${count(total)} ترسم ${esc(C.glyphName)}. استخدم السهمين للتنقل بين الشواهد وزر الإدخال لفتح الشاهد."></canvas>
      <div class="cap" aria-live="polite"><p id="cap"></p><div class="seg" role="group" aria-label="طريقة عرض النقاط"><button data-mode="letter" aria-pressed="true">${esc(C.glyphName)}</button><button data-mode="bars" aria-pressed="false">توزيع البنود</button></div>${DM?DM.homeExtra:''}</div>
    </div>
  </section>`}
  <section class="fihris" id="fihris"><div class="in">
    <h2>الفهرس</h2><p class="lead">${count(G.length,'it')} ${C.lead?esc(C.lead):'وفق نموذج متابعة الأداء الوظيفي للمعلمات'}. اضغط على البند لعرض بنوده الفرعية.</p>
    <ol>${G.map((g,i)=>{ const n=gCnt(g); return `<li><button aria-expanded="false" aria-controls="p-${g[0]}"><span class="no">${ar(i+1)}</span><span class="ti">${esc(g[1])}</span>${n||!g[3].some(k=>TXT[k])?strip(n):'<span></span>'}<span class="ct">${n?count(n):g[3].some(k=>TXT[k])?'محتوى نصي':'بلا شواهد بعد'}</span>${ic('down')}</button>
      <div class="pn" id="p-${g[0]}"><div><ul>${g[3].map(k=>`<li><a href="#${k}"><span class="ico">${icon(k)}</span><span>${esc(sOf(k)[1])}</span><small>${cnt(k)?ar(cnt(k)):TXT[k]?'نص':''}</small></a></li>`).join('')}</ul></div></div></li>`; }).join('')}</ol>
  </div></section>
  ${certs.length?`<section class="certs${certs.length>8?' long':''}"><div class="in"><div class="list">${cG.map(g=>`<h2>${esc(g[0])}</h2><ul>${g[1].map(a=>{ const i=certs.indexOf(a); return `<li><button data-c="${i}" aria-pressed="${!i}">${esc(a.f.t.replace(/^(شكر وتقدير|خطاب شكر|شهادة شكر)\s*[–-]\s*/,''))}</button></li>`; }).join('')}</ul>`).join('')}</div>
    <a class="frame" href="#${certs[0].k}/${esc(slug(certs[0].f))}">${pic(certs[0])}</a></div></section>`:''}
  ${picks.length?`<section class="shelf"><div class="in"><h2>أعمال بارزة</h2><p class="lead">${esc(C.shelfLead||'إنتاج المعلمة المعرفي وملفات إنجاز طالباتها.')}</p></div><div class="row">${picks.map(a=>`<a href="#${a.k}/${esc(slug(a.f))}">${cover(a,{w:600})}<b>${esc(a.f.t)}</b></a>`).join('')}</div></section>`:''}
  <section class="bio"><div class="in"><div class="vis">${visHTML()}</div><div class="cvx"><h2>${esc(C.cvTitle||'السيرة الذاتية')}</h2>${TXT.cv||''}<p class="acts">${listOf('cv').map(a=>`<a class="lnk" href="#cv/${esc(slug(a.f))}">${esc(a.f.t)}</a>`).join('')}</p></div></div></section>`;
  arabize($('#main'));
  fit(); if(letter) letter.stop();
  const h=letter=new Hero($('#letter'),{onHover:NAME?namePop:caption,onOpen:openA}); NAME?namePop(null):caption(null);
  h.ready().then(()=>{ h.set(uniq(),G.length,!NAME||!home.seen); home.seen=1; });
  /* الفهرس */
  $$('.fihris ol>li>button').forEach(b=>b.onclick=()=>{ const o=b.getAttribute('aria-expanded')==='true'; $$('.fihris ol>li>button[aria-expanded=true]').forEach(x=>x!==b&&x.setAttribute('aria-expanded','false')); b.setAttribute('aria-expanded',String(!o)); });
  /* الشهادات */
  const fr=$('.certs .frame'); $$('.certs button').forEach(b=>b.onclick=()=>{ const a=certs[+b.dataset.c]; $$('.certs button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); fr.href='#'+a.k+'/'+slug(a.f); fr.innerHTML=pic(a); arabize(fr); });
  $$('.seg [data-mode]').forEach(b=>b.onclick=()=>{ $$('.seg button').forEach(x=>x.setAttribute('aria-pressed',String(x===b))); letter.pick(-1); letter.to(b.dataset.mode); caption(null); });
}
/* الاسم الطويل يصغر حتى يسع سطرًا واحدًا */
function fit(){ $$('.who h1 span').forEach(e=>{ e.style.fontSize=''; const w=e.parentNode.clientWidth; e.style.whiteSpace='nowrap'; e.style.width='max-content'; const r=w/e.offsetWidth; if(r<1) e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*r*.98+'px'; }); }
function visHTML(){ const d=document.createElement('div'); d.innerHTML=TXT.vision||''; return [...d.querySelectorAll('.vbox')].map((b,i)=>`<div><h3>${b.querySelector('h3').textContent}</h3><p${i?'':' class="big"'}>${b.querySelector('p').textContent}</p></div>`).join(''); }
function caption(a){ const c=$('#cap'); if(!c) return; const touch=matchMedia('(hover:none)').matches;
  if(!a){ c.innerHTML=letter&&letter.mode==='bars'?'كل عمود بند من بنود الملف، وارتفاعه عدد شواهده.':touch?'المس أي نقطة لتعرف الشاهد الذي تمثّله.':'مرّر المؤشر على أي نقطة لتعرف الشاهد الذي تمثّله.'; return; }
  c.innerHTML=`<b>${esc(ar(a.f.n))}</b><span>${numOf(a.k)} ${esc(titleOf(a.k))}</span>${touch?`<a href="#${a.k}/${esc(slug(a.f))}">افتح الشاهد</a>`:''}`; }

/* ===== صفحة البند ===== */
const band=(k,gi,sub)=>`<header class="band"><div class="in">${sub?`<a class="up" href="#${G[gi][0]}">${ar(gi+1)}. ${esc(G[gi][1])}</a>`:`<a class="up" href="#home">الفهرس</a>`}
  <h1>${esc(titleOf(k))}</h1><div class="meta"><span>${(n=>n?count(n):(sub?TXT[k]:G[gi][3].some(x=>TXT[x]))?'محتوى نصي':'بلا شواهد بعد')(sub?cnt(k):gCnt(G[gi]))}${sub?'':' في '+count(G[gi][3].length,'sub').replace('بندان فرعيان','بندين فرعيين')}</span>
  <button data-qr="${k}">${ic('qr')}باركود البند</button><button data-share="${k}">${ic('link')}نسخ الرابط</button></div></div></header>`;
function group(gi){ const g=G[gi];
  $('#main').innerHTML=band(g[0],gi,false)+`<div class="in subs">${g[3].map(k=>{ const l=listOf(k); return `<a class="sb${l.length?'':' no'}" href="#${k}"><span class="ico">${icon(k)}</span><span class="tx"><b>${esc(sOf(k)[1])}</b><small>${l.length?count(l.length):TXT[k]?'محتوى نصي':'بلا شواهد بعد'}</small></span><span class="pk">${light(l).slice(0,3).map(a=>cover(a,{w:300})).join('')}</span></a>`; }).join('')}</div>`
  +(GF[g[0]]&&GF[g[0]].length?`<div class="in"><h2 class="gh">ملفات عامة للبند</h2><div class="grid">${listOf(g[0]).map(card).join('')}</div></div>`:'')+pager(G[gi-1]&&[G[gi-1][0],G[gi-1][1]],G[gi+1]&&[G[gi+1][0],G[gi+1][1]]);
}
const pager=(p,n)=>`<nav class="pager in" aria-label="التنقل بين البنود">${p?`<a href="#${p[0]}"><small>السابق</small>${esc(p[1])}</a>`:'<span></span>'}${n?`<a class="nx" href="#${n[0]}"><small>التالي</small>${esc(n[1])}</a>`:''}</nav>`;
function leaf(k){ const gi=giOf(k),g=G[gi],l=listOf(k),L=G.flatMap(g=>g[3]),li=L.indexOf(k);
  const gr=new Map(); l.forEach(a=>{ const b=a.f.g||a.f.t.replace(/ \(\d+\)$/,''); if(!gr.has(b)) gr.set(b,[]); gr.get(b).push(a); });
  const split=l.some(a=>a.f.g)?true:gr.size>1&&gr.size<=l.length/2&&l.length>6;
  const secs=split?[...gr]:[['',l]];
  /* المجموعات ذات الملف الواحد تُجمع معًا */
  let blocks=secs; if(split&&!l.some(a=>a.f.g)){ const one=secs.filter(s=>s[1].length<2).flatMap(s=>s[1]); blocks=secs.filter(s=>s[1].length>1); if(one.length) blocks.push(['ملفات أخرى',one]); }
  $('#main').innerHTML=band(k,gi,true)+`<div class="in two"><aside><nav aria-label="بنود ${esc(g[1])}">${g[3].map(x=>`<a href="#${x}"${x===k?' aria-current="page"':''}>${esc(sOf(x)[1])}<small>${cnt(x)?ar(cnt(x)):''}</small></a>`).join('')}</nav></aside>
  <div class="body">${l.length&&(C.filesOnly||[]).includes(k)?'':TXT[k]||''}${split&&blocks.length>2?`<p class="chips">${blocks.map((b,i)=>`<button data-to="b${i}">${esc(b[0])} <small>${ar(b[1].length)}</small></button>`).join('')}</p>`:''}
  ${l.length?blocks.map((b,i)=>{ const wide=b[1].filter(a=>['pptx','img','yt','vid','canva'].includes(a.f.k)).length>b[1].length/2; return `${b[0]?`<h2 class="gh" id="b${i}">${esc(b[0])}</h2>`:''}<div class="grid${wide?' wide':''}">${b[1].map(card).join('')}</div>`; }).join(''):TXT[k]?'':`<div class="none"><i></i><p>لم تُرفع شواهد لهذا البند بعد.</p><a class="lnk" href="#${g[0]}">عرض بقية بنود «${esc(g[1])}»</a></div>`}</div></div>`
  +pager(li>0&&[L[li-1],sOf(L[li-1])[1]],li<L.length-1&&[L[li+1],sOf(L[li+1])[1]]);
  $$('.chips button').forEach(b=>b.onclick=()=>$('#'+b.dataset.to).scrollIntoView({behavior:'smooth'}));
}

/* ===== العارض ===== */
const V=$('#view'); let cur=null, inside=false, page=null;
function srcOf(f){ const E=encodeURIComponent(f.id||''), abs=f.src?new URL(local(f.src),location.href).href:'';
  if(f.em) return [f.u,f.em,'فتح الرابط']; if(f.pg) return [abs,'','تنزيل الملف']; if(f.src) return [abs,f.k==='pdf'&&navigator.pdfViewerEnabled===false?`https://docs.google.com/viewer?embedded=true&url=${encodeURIComponent(abs)}`:abs,'فتح الملف'];
  if(f.k==='canva') return [f.u.replace('?embed',''),f.u,'فتح في كانفا']; if(f.k==='link') return [f.u,'','فتح الرابط'];
  if(f.k==='folder') return [`https://drive.google.com/drive/folders/${E}`,`https://drive.google.com/embeddedfolderview?id=${E}#grid`,'فتح المجلد'];
  if(f.k==='yt') return [`https://youtu.be/${E}`,`https://www.youtube.com/embed/${E}`,'فتح في يوتيوب'];
  return [`https://drive.google.com/file/d/${E}/view`,`https://drive.google.com/file/d/${E}/preview`,'فتح في درايف']; }
const pagesHTML=f=>`<div class="pages" tabindex="0">${f.pg.map(([w,h],i)=>`<div style="aspect-ratio:${w}/${h}${w>h?'':';max-width:900px'}"><img alt="صفحة ${ar(i+1)}" loading="${i<2?'eager':'lazy'}" decoding="async" src="${esc(local(`${f.p}-${i+1}.webp`))}">${(f.ln||[]).filter(l=>l[0]===i).map(l=>`<a ${/^#p\d+$/.test(l[5])?`role="button" tabindex="0" data-pg="${l[5].slice(2)}" aria-label="الانتقال إلى الصفحة ${ar(l[5].slice(2))}"`:`target="_blank" rel="noopener" aria-label="فتح الرابط" href="${esc(l[5])}"`} style="left:${l[1]}%;top:${l[2]}%;width:${l[3]}%;height:${l[4]}%"></a>`).join('')}</div>`).join('')}</div>`;
function view(a){ cur=a; const l=listOf(a.k),i=l.indexOf(a),[u,p,lb]=srcOf(a.f);
  const hv=heavy(a.f);
  V.innerHTML=`<div class="stage">${a.f.d?`<div class="sheet ${DM.land(a.f)?'ld':''}">${DM.doc(a)}</div>`:hv?`<div class="hv"><i></i><h3>${esc(ar(a.f.n))}</h3><p>حجم هذا الملف أكبر من حد المعاينة في درايف، ويُفتح كاملًا بعد تنزيله.</p><p class="acts"><a class="btn" href="https://drive.google.com/uc?export=download&id=${encodeURIComponent(a.f.id)}" target="_blank" rel="noopener">${ic('dl')}تنزيل الملف</a>${a.f.big?'':`<button class="btn ghost" data-v="try">جرّب المعاينة</button>`}</p></div>`:a.f.pg?pagesHTML(a.f):a.f.k==='vid'&&a.f.src?`<video controls playsinline preload="metadata" poster="${esc(local(a.f.th))}" src="${esc(p)}"></video>`:a.f.k==='img'&&a.f.src?`<img alt="${esc(a.f.t)}" src="${esc(p)}">`:p?`<p class="wait">يفتح الملف الآن…</p><iframe title="${esc(a.f.n)}" src="${esc(p)}" allow="autoplay;fullscreen" allowfullscreen></iframe>`:`<a class="btn" target="_blank" rel="noopener" href="${esc(u)}">${lb}</a>`}</div>
  <div class="side"><button class="cl" data-v="x" aria-label="إغلاق">${ic('x')}</button><p class="up">${numOf(a.k)} ${esc(titleOf(a.k))}</p><h2 id="vT">${esc(a.f.n)}</h2><p class="kd">${KIND[a.f.k]||'ملف'}${a.f.pg&&a.f.pg.length>1?`، ${count(a.f.pg.length,'pg')}`:''}</p>${a.f.note?`<p class="nt">${esc(a.f.note)}</p>`:''}
  <div class="tools">${a.f.d?'':`<a target="_blank" rel="noopener" href="${esc(u)}">${ic(a.f.pg?'dl':'open')}<span>${lb}</span></a>`}<button data-v="link">${ic('link')}<span>نسخ الرابط</span></button><button data-v="qr">${ic('qr')}<span>باركود الشاهد</span></button></div>
  <div class="nav"><button data-v="p" ${i?'':'disabled'} aria-label="الشاهد السابق">${ic('prev')}</button><span>${ar(i+1)} من ${ar(l.length)}</span><button data-v="n" ${i<l.length-1?'':'disabled'} aria-label="الشاهد التالي">${ic('next')}</button></div></div>`;
  arabize($('.side',V)); if(a.f.d) arabize($('.sheet',V)); const fr=$('iframe',V); if(fr) fr.onload=()=>{ const w=$('.wait',V); if(w) w.remove(); };
  if(!V.open) V.showModal(); $('.cl',V).focus({preventScroll:true}); }
const step=d=>{ const l=listOf(cur.k),a=l[l.indexOf(cur)+d]; if(a){ history.replaceState(history.state,'','#'+a.k+'/'+slug(a.f)); view(a); } };
function closeV(){ if(!V.open) return; V.close(); V.innerHTML=''; if(inside) history.back(); else { const k=cur.k; history.replaceState(null,'','#'+k); route(); } }
V.addEventListener('cancel',e=>{ e.preventDefault(); closeV(); });
V.addEventListener('click',e=>{ const b=e.target.closest('[data-v]'); if(!b) return; const v=b.dataset.v; v==='x'?closeV():v==='try'?(BAD.delete(cur.f.id),view(cur)):v==='n'?step(1):v==='p'?step(-1):v==='link'?copy(cur.k+'/'+slug(cur.f)):qr(cur.k+'/'+slug(cur.f),cur.f.n); });
V.addEventListener('keydown',e=>{ if(e.key==='ArrowLeft') step(1); else if(e.key==='ArrowRight') step(-1); });

/* ===== الروابط والباركود ===== */
const link=h=>C.url+(h&&h!=='home'?'#'+h:DM?DM.tag():'');
async function copy(h){ const u=link(h); try{ await navigator.clipboard.writeText(u); toast('نُسخ الرابط'); }catch(e){ prompt('انسخ الرابط:',u); } }
function qrSVG(t){ const q=qrcode(0,'M'); q.addData(t); q.make(); const n=q.getModuleCount(); let d=''; for(let r=0;r<n;r++) for(let c=0;c<n;c++) if(q.isDark(r,c)) d+=`M${c} ${r}h1v1h-1z`; return `<svg class="qr" viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" role="img" aria-label="باركود"><path fill="#fff" d="M-2-2h${n+4}v${n+4}h-${n+4}z"/><path fill="${css('--nili')}" d="${d}"/></svg>`; }
function qrPNG(t,title){ const q=qrcode(0,'M'); q.addData(t); q.make(); const n=q.getModuleCount(),W=1200,m=Math.floor(960/n),o=(W-m*n)/2,c=document.createElement('canvas'); c.width=W; c.height=1420; const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,W,1420); x.fillStyle=css('--nili'); for(let r=0;r<n;r++) for(let k=0;k<n;k++) if(q.isDark(r,k)) x.fillRect(o+k*m,90+r*m,m,m);
  x.textAlign='center'; x.direction='rtl'; const words=ar(title).split(' '); let z=64,lines; do{ x.font=`600 ${z}px Plex,sans-serif`; lines=['']; words.forEach(w=>{ const t=(lines[lines.length-1]+' '+w).trim(); x.measureText(t).width>1040?lines.push(w):lines[lines.length-1]=t; }); z-=4; }while(lines.length>2&&z>30); lines.forEach((l,i)=>x.fillText(l,W/2,1160+i*(z+26)));
  x.font='500 34px Plex,sans-serif'; x.fillStyle='#5A6383'; x.fillText('ملف إنجاز '+C.short,W/2,1370); return c.toDataURL('image/png'); }
function qr(h,title){ const D=$('#qrd'); D.innerHTML=`<button class="cl" data-q="x" aria-label="إغلاق">${ic('x')}</button>${qrSVG(link(h))}<h2>${esc(ar(title))}</h2><p>امسح الباركود بكاميرا الجوال ليفتح مباشرة.</p><div class="acts"><button class="btn" data-q="dl">${ic('dl')}تنزيل الصورة</button><button class="btn line" data-q="cp">نسخ الرابط</button></div>`; if(!D.open) D.showModal();
  D.onclick=async e=>{ if(e.target===D) return D.close(); const b=e.target.closest('[data-q]'); if(!b) return; if(b.dataset.q==='x') D.close(); else if(b.dataset.q==='cp') copy(h); else { await document.fonts.load('600 60px Plex','ا'); const a=document.createElement('a'); a.download='باركود '+title.replace(/[^\u0600-\u06FF\w ]/g,' ').replace(/\s+/g,' ').trim().slice(0,60)+'.png'; a.href=qrPNG(link(h),title); a.click(); } }; }

/* ===== البحث ===== */
const Q=$('#find');
function find(){ Q.innerHTML=`<div class="bar">${'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'}<input type="text" inputmode="search" enterkeyhint="search" placeholder="ابحث في البنود والشواهد" aria-label="ابحث في البنود والشواهد" autocomplete="off"><button data-x aria-label="إغلاق">${ic('x')}</button></div><div class="res"></div>`; Q.showModal(); const inp=$('input',Q),res=$('.res',Q);
  const go=()=>{ const q=norm(inp.value),w=q.split(' ').filter(Boolean); if(!w.length){ res.innerHTML=`<p class="hint">جرّب: خطة علاجية، التوابع، شهادة، القدرات</p>`; return; }
    const hit=t=>{ const n=norm(t); return w.every(x=>n.includes(x)); }; const it=[...G.map(g=>[g[0],g[1]]),...S.filter(s=>G.some(g=>g[3].includes(s[0])))].filter(s=>hit(s[1])).slice(0,8), ev=uniq().filter(a=>hit(a.f.n+' '+(a.f.g||'')+' '+titleOf(a.k)+' '+(KIND[a.f.k]||'')));
    res.innerHTML=(it.length?`<h3>البنود</h3>${it.map(s=>`<a href="#${s[0]}"><b>${esc(s[1])}</b><small>${numOf(s[0])}</small></a>`).join('')}`:'')+(ev.length?`<h3>الشواهد (${ev.length})</h3>${ev.slice(0,60).map(a=>`<a href="#${a.k}/${esc(slug(a.f))}"><b>${esc(a.f.n)}</b><small>${esc(titleOf(a.k))}</small></a>`).join('')}`:'')||`<p class="hint">لا توجد نتيجة لـ«${esc(inp.value)}». جرّب كلمة أقصر.</p>`; arabize(res); res.scrollTop=0; };
  inp.oninput=go; go(); inp.focus(); }
Q.addEventListener('click',e=>{ if(e.target===Q||e.target.closest('[data-x]')||e.target.closest('a')) Q.close(); });

/* ===== الفهرس السريع ===== */
const M=$('#menu');
function menu(){ M.innerHTML=`<div class="bar"><h2>الفهرس</h2><button data-x aria-label="إغلاق">${ic('x')}</button></div><ol>${G.map((g,i)=>`<li><a class="g" href="#${g[0]}"><span class="no">${ar(i+1)}</span>${esc(g[1])}</a><ul>${g[3].map(k=>`<li><a href="#${k}">${esc(sOf(k)[1])}<small>${cnt(k)?ar(cnt(k)):''}</small></a></li>`).join('')}</ul></li>`).join('')}</ol>`; arabize(M); M.showModal(); }
M.addEventListener('click',e=>{ if(e.target===M||e.target.closest('[data-x]')||e.target.closest('a')) M.close(); });

/* ===== وضع العرض ===== */
const W=$('#show'); let slides=[],si=0,sl=null;
function show(){ const doc=G.map((g,i)=>[g,i]).filter(([g,i])=>gCnt(g)&&g[0]!=='g1');
  slides=[()=>`<div class="s0${NAME?' sm':''}"><canvas id="sl"></canvas><div><h1>${esc(C.first)} <small>${esc(C.rest)}</small></h1><p>${esc(C.role)}${NAME?'،':' في'} ${esc(C.school)}</p>${NAME?`<p class="yr">${esc(C.admin)}</p>`:''}<p class="yr">ملف الإنجاز للعام الدراسي ${esc(C.year)}</p></div></div>`,
    ()=>`<div class="sv">${visHTML()}</div>`,
    ...doc.map(([g,i])=>()=>{ const all=ALL.filter(a=>a.gi===i),by=g[3].map(k=>light(listOf(k))).filter(l=>l.length).sort((a,b)=>b.length-a.length),p=[]; for(let r=0;p.length<4&&r<12;r++) by.forEach(l=>{ if(l[r]&&p.length<4) p.push(l[r]); });
      return `<div class="sg"><div class="tx"><span class="no">${ar(i+1)}</span><h1>${esc(g[1])}</h1><p>${count(all.length)}</p><ul>${g[3].filter(cnt).map(k=>`<li>${esc(sOf(k)[1])}<b>${ar(cnt(k))}</b></li>`).join('')}</ul></div><div class="pc n${p.length}">${p.map(a=>`<button data-ev="${a.k}/${esc(slug(a.f))}">${cover(a,{w:800,eager:1})}<b>${esc(a.f.n)}</b></button>`).join('')}</div></div>`; }),
    ()=>`<div class="sz"><div><h1>شكرًا لكم</h1><p>امسح الباركود لتصفّح الملف كاملًا من جوالك.</p></div>${qrSVG(link(''))}</div>`];
  si=0; W.hidden=false; document.documentElement.classList.add('showing'); W.innerHTML=`<div class="deck"></div><div class="ctl"><button data-s="x">${ic('x')}<span>إنهاء العرض</span></button><div class="pg">${slides.map((_,i)=>`<button data-i="${i}" aria-label="شريحة ${ar(i+1)}"></button>`).join('')}</div><button data-s="p" aria-label="السابق">${ic('prev')}</button><button data-s="n" aria-label="التالي">${ic('next')}</button></div>`;
  const de=document.documentElement; if(de.requestFullscreen&&innerWidth>700) de.requestFullscreen().catch(()=>{}); slide(0); }
function slide(i){ if(i<0||i>=slides.length) return; si=i; if(sl){ sl.stop(); sl=null; } const d=$('.deck',W); d.innerHTML=slides[i](); arabize(d); d.firstElementChild.classList.add('in-s'); $$('.pg button',W).forEach((b,j)=>b.setAttribute('aria-current',String(j===i))); $('[data-s=p]',W).disabled=!i; $('[data-s=n]',W).disabled=i===slides.length-1;
  if(!i){ sl=new Hero($('#sl'),{passive:true}); sl.ready().then(()=>sl&&sl.set(uniq(),G.length,true)); } }
function endShow(){ if(W.hidden) return; W.hidden=true; W.innerHTML=''; if(sl){ sl.stop(); sl=null; } document.documentElement.classList.remove('showing'); if(document.fullscreenElement) document.exitFullscreen().catch(()=>{}); }
W.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.ev){ const [k,...r]=b.dataset.ev.split('/'); location.hash='#'+k+'/'+r.join('/'); } else if(b.dataset.i) slide(+b.dataset.i); else if(b.dataset.s==='x') endShow(); else slide(si+(b.dataset.s==='n'?1:-1)); });
let tx=0; W.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true}); W.addEventListener('touchend',e=>{ const d=e.changedTouches[0].clientX-tx; if(Math.abs(d)>60) slide(si+(d>0?1:-1)); },{passive:true});
document.addEventListener('fullscreenchange',()=>{ if(!document.fullscreenElement&&!W.hidden&&!V.open) endShow(); });

/* ===== نسخة الطباعة ===== */
async function printIt(){ const P=$('#print'); toast('يجهّز نسخة الطباعة…');
  P.innerHTML=`<section class="p0"><canvas id="pl"></canvas><h1>${esc(C.first)} ${esc(C.rest)}</h1><p>${esc(C.role)}، ${esc(C.school)}</p>${NAME?`<p>${esc(C.admin)}</p>`:''}<p>ملف الإنجاز للعام الدراسي ${esc(C.year)}</p><div class="pq">${qrSVG(link(''))}<span>الملف كاملًا</span></div></section>
  <section class="p1"><h2>بنود الملف وشواهده</h2>${G.map((g,i)=>`<div class="pg1"><div><h3>${ar(i+1)}. ${esc(g[1])}</h3><ul>${g[3].map(k=>`<li><span>${esc(sOf(k)[1])}</span><b>${cnt(k)?count(cnt(k)):TXT[k]?'نص':'—'}</b></li>`).join('')}</ul></div>${qrSVG(link(g[0]))}</div>`).join('')}
  <div class="sig"><p>${esc(C.who||'المعلمة')}: ${esc(C.first)} ${esc(C.rest)}</p><p>مديرة المدرسة: ${esc(C.principal)}</p></div></section>`;
  arabize(P); P.classList.add('prep'); const c=$('#pl'),l=new Hero(c,{passive:true,still:true}); await l.ready(); l.set(uniq(),G.length); await new Promise(r=>setTimeout(r,250)); const im=new Image(); im.src=c.toDataURL(); await im.decode().catch(()=>{}); c.replaceWith(im); l.stop(); P.classList.remove('prep'); $('#toast').classList.remove('on'); window.print(); }

/* ===== ربط الدرايف ===== */
const jsonp=url=>new Promise((res,rej)=>{ const cb='cb'+Math.random().toString(36).slice(2),s=document.createElement('script'),t=setTimeout(()=>{done();rej('timeout')},25000),done=()=>{clearTimeout(t);delete window[cb];s.remove()}; window[cb]=d=>{done();res(d)}; s.onerror=()=>{done();rej('net')}; s.src=url+(url.includes('?')?'&':'?')+'callback='+cb; document.head.append(s); });
/* fetch بلا كوكيز أولًا: وسم السكربت يفشل في المتصفح المسجل فيه أكثر من حساب جوجل */
const getJ=u=>fetch(u,{credentials:'omit'}).then(r=>r.json()).catch(()=>jsonp(u));
const mk=(m,n)=>/pdf/.test(m)?'pdf':/^image\//.test(m)?'img':/^video\//.test(m)?'vid':/presentation|powerpoint/.test(m)?'pptx':/spreadsheet|excel/.test(m)?'xlsx':/document|word/.test(m)?'docx':({pdf:'pdf',ppt:'pptx',pptx:'pptx',doc:'docx',docx:'docx',xls:'xlsx',xlsx:'xlsx'})[(n.split('.').pop()||'').toLowerCase()]||'file';
const dFile=f=>({id:f.id,t:String(f.name).replace(/\.[A-Za-z0-9]{2,5}$/,'').replace(/_/g,' ').trim(),k:mk(f.mime||'',String(f.name)),at:f.t});
function drive(d){ if(!d||!d.ok) return false; const sig=sigOf(); S=S0.map(s=>s.slice()); G=Gall=G0.map(g=>[g[0],g[1],g[2],g[3].slice()]); FB=JSON.parse(JSON.stringify(F0)); GB={}; const HID=/^\s*مخفي\s*[-–:_]?\s*/, hg=new Set(), hs=new Set();
  const join=(a,b)=>{ const have=new Set((a||[]).map(f=>f.id)); return (a||[]).concat(b.filter(f=>!have.has(f.id))); };
  (d.groups||[]).forEach(x=>{ let nm=String(x.name); const hid=HID.test(nm); nm=nm.replace(HID,''); const m=nm.match(/^\s*(\d+)\s*[-–.)_]?\s*(.*)$/); let gi=m?+m[1]-1:-1; const t=(m?m[2]:nm).trim();
    if(!(gi>=0&&gi<G.length&&G[gi][0].startsWith('g'))){ G.push(['dg'+x.id,t||nm,'مجلد',[]]); gi=G.length-1; } else if(t) G[gi][1]=t; const g=G[gi]; if(hid){ hg.add(g[0]); return; }
    if(x.files&&x.files.length) GB[g[0]]=join(GB[g[0]],x.files.map(dFile));
    const base=g[3].slice(); (x.subs||[]).forEach(y=>{ let sn=String(y.name); const sh=HID.test(sn); sn=sn.replace(HID,''); const q=sn.match(/^\s*(\d+)\s*[.\-_]\s*(\d+)\s*[-–.)]?\s*(.*)$/),st=(q?q[3]:sn).trim(); let key=q&&+q[2]>=1?base[+q[2]-1]:null;
      if(!key){ key='d'+y.id; if(!S.some(s=>s[0]===key)){ S.push([key,st||sn,null,'مستند']); g[3].push(key); } } else if(st) sOf(key)[1]=st; if(sh){ hs.add(key); return; }
      FB[key]=join(FB[key],(y.files||[]).map(dFile).concat((y.folders||[]).map(f=>({id:f.id,t:f.name,k:'folder'})))); }); });
  G.forEach(g=>g[3]=g[3].filter(k=>!hs.has(k))); G=Gall=G.filter(g=>!hg.has(g[0])); ED=d.edits||null; store.set(EK,ED?JSON.stringify(ED):''); derive(); return sig!==sigOf(); }

/* ===== تعديلات المعلمة (صفحة teachers/edit) ===== */
const lis=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`, ps=a=>a.map(x=>`<p>${esc(x)}</p>`).join('');
const TX={intro:d=>ps(d),conclusion:d=>ps(d),goals:d=>lis(d),vision:d=>d.map(([h,p])=>`<div class="vbox"><h3>${esc(h)}</h3><p>${esc(p)}</p></div>`).join(''),
  cv:d=>`<div class="cards">${d.cards.map(([b,t])=>`<div><b>${esc(b)}</b>${esc(t).replace(/\n+/g,'<br>')}</div>`).join('')}</div>${(d.secs||[]).filter(x=>x[1].length).map(([h,l])=>`${h?`<h3>${esc(h)}</h3>`:''}${lis(l)}`).join('')}`};
const linkFile=l=>{ const u=String(l.u),m=r=>(u.match(r)||[])[1],y=m(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/),d=m(/drive\.google\.com\/(?:file\/(?:u\/\d+\/)?d\/|(?:open|uc)\?(?:.*&)?id=)([\w-]{20,})/),o=m(/drive\.google\.com\/drive\/(?:u\/\d+\/)?(?:mobile\/)?folders\/([\w-]{20,})/),
    g=u.match(/docs\.google\.com\/(presentation|document|spreadsheets)\/(?:u\/\d+\/)?d\/(?!e\/)([\w-]{20,})/),c=u.match(/canva\.com\/design\/([\w-]+)\/([\w-]+)\/(?:view|watch)/),q=m(/(docs\.google\.com\/forms\/d\/e\/[\w-]+\/viewform)/);
  return {t:String(l.t),at:l.at,lk:1,...(y?{id:y,k:'yt'}:d?{id:d,k:'file'}:o?{id:o,k:'folder'}:g?{id:g[2],u,em:`https://docs.google.com/${g[1]}/d/${g[2]}/preview`,k:{presentation:'pptx',document:'docx',spreadsheets:'xlsx'}[g[1]]}:c?{u:`https://www.canva.com/design/${c[1]}/${c[2]}/view?embed`,k:'canva'}:q?{u,em:`https://${q}?embedded=true`,k:'link'}:{u,k:'link'})}; };
/* المجموعة الافتراضية لملف جديد في بند مقسّم (مثل شهادات التطوير المهني) */
const defG=k=>{ const c={}; (F0[k]||[]).forEach(f=>f.g&&(c[f.g]=(c[f.g]||0)+1)); return C.certs&&C.certs.key===k&&C.certs.g||Object.keys(c).sort((a,b)=>c[b]-c[a])[0]; };
function derive(){ if(C.hideEmpty) G=Gall; const e=ED||{},ti=e.title||{},hi=e.hide||{},tx=e.text||{};
  const fx=(l,k)=>l.filter(f=>!hi[slug(f)]).map(f=>{ const s=slug(f),g=!f.g&&f.at&&defG(k); return ti[s]||g?{...f,...(ti[s]?{t:String(ti[s])}:{}),...(g?{g}:{})}:f; });
  F={}; Object.keys(FB).forEach(k=>F[k]=fx(FB[k],k)); GF={}; Object.keys(GB).forEach(k=>GF[k]=fx(GB[k],k));
  Object.entries(e.links||{}).forEach(([id,l])=>{ if(!l||!/^https:\/\//i.test(l.u)||!G.some(g=>g[3].includes(l.k))) return; const f={...linkFile(l),s:'r'+id}; F[l.k]=(F[l.k]||[]).concat(fx([f],l.k)); });
  (C.mirror||[]).forEach(([to,from])=>{ F[to]=(F[from]||[]).map(f=>({...f,x:1})).concat((F[to]||[]).filter(f=>!f.x)); }); // بند يعرض نسخة من بند آخر
  Object.keys(TX).forEach(k=>{ TXT[k]=TXT0[k]; if(TXT[k]===undefined) delete TXT[k]; if(tx[k]) try{ TXT[k]=`<div class="txt">${TX[k](tx[k])}</div>`; }catch(x){} });
  C.tags=Array.isArray(tx.tags)?tx.tags.map(String).filter(Boolean):TAGS0; trim(); index(); }
const EK='edits-'+C.slug, sigOf=()=>JSON.stringify([S,G,F,GF,TXT,C.tags]);

/* ===== التوجيه ===== */
function foot(){ $('#foot').innerHTML=`<div class="in"><div>${qrSVG(link(''))}</div><div><h2>الملف في جوالك</h2><p>امسح الباركود، أو أرسل الرابط لمن تريد أن يطّلع على الملف.</p><p class="acts"><button class="btn" data-share="">${ic('link')}نسخ رابط الملف</button><button class="btn ghost" data-do="print">${ic('print')}نسخة للطباعة</button></p></div><dl><div><dt>المدرسة</dt><dd>${esc(C.school)}</dd></div><div><dt>الإدارة</dt><dd>${esc(C.admin)}</dd></div><div><dt>مديرة المدرسة</dt><dd>${esc(C.principal)}</dd></div><div><dt>العام الدراسي</dt><dd>${esc(C.year)}</dd></div></dl></div>`; arabize($('#foot')); }
function render(k){ page=k; const gi=G.findIndex(g=>g[0]===k); if(k!=='home'&&letter){ letter.stop(); letter=null; }
  document.body.dataset.page=k==='home'?'home':'in'; if(gi>=0) group(gi); else if(giOf(k)>=0) leaf(k); else { page='home'; document.body.dataset.page='home'; home(); }
  if(page!=='home') arabize($('#main')); document.title=(page==='home'?'':ar(titleOf(k))+' | ')+`ملف إنجاز ${C.first} ${C.rest}`; }
function route(){ const [k0,...r]=decodeURIComponent(location.hash.slice(1)).split('/'),k=k0||'home',id=r.join('/');
  if(id){ const a=listOf(k).find(a=>slug(a.f)===id); if(a){ if(page===null) render(k); else inside=true; view(a); return; } }
  if(V.open){ V.close(); V.innerHTML=''; } inside=false; if(k==='index') return; if(DM&&k==='for'){ if(page!=='home') { render('home'); scrollTo(0,0); } return; }
  if(k!==page){ endShow(); render(k); scrollTo(0,0); } }
addEventListener('hashchange',route);
document.addEventListener('click',e=>{ const b=e.target.closest('[data-do],[data-qr],[data-share],[data-scroll]'); if(!b) return; const d=b.dataset;
  if(d.scroll){ e.preventDefault(); $('#'+d.scroll).scrollIntoView({behavior:'smooth'}); } else if(d.qr) qr(d.qr,ar(titleOf(d.qr))); else if('share' in d&&d.share!==undefined&&!d.do) copy(d.share);
  else ({index:menu,search:find,show,qr:()=>qr('','ملف إنجاز '+C.first+' '+C.rest),print:printIt})[d.do]?.(); });
document.addEventListener('keydown',e=>{ if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'||(e.key==='/'&&!/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&!$('dialog[open]'))){ e.preventDefault(); if(!Q.open) find(); return; }
  if(!W.hidden&&!V.open){ if(['ArrowLeft','PageDown',' ','Enter'].includes(e.key)&&!(e.target.dataset&&e.target.dataset.ev)){ e.preventDefault(); slide(si+1); } else if(['ArrowRight','PageUp'].includes(e.key)){ e.preventDefault(); slide(si-1); } else if(e.key==='Escape') endShow(); } });
addEventListener('scroll',()=>document.body.classList.toggle('scr',scrollY>40),{passive:true});
if(DM){ DM.boot(); trim(); index(); } else { try{ ED=JSON.parse(store.get(EK)||'null'); }catch(e){} derive(); } foot(); route(); if(document.fonts) document.fonts.ready.then(()=>page==='home'&&fit());
const sync=d=>{ const ck=cur&&cur.k+'/'+slug(cur.f), ch=drive(d); if(ck) cur=ALL.find(a=>a.k+'/'+slug(a.f)===ck)||cur; if(ch){ const y=scrollY,v=V.open,hk=decodeURIComponent(location.hash.slice(1)).split('/')[0]; if(!v&&W.hidden) render(page==='home'&&hk&&giOf(hk)>=0?hk:page); /* بند كان فارغًا قبل وصول ملفات المعلمة */ scrollTo(0,y); if(!v&&location.hash.includes('/')) route(); } };
/* النسخة المحفوظة أولًا لأنها أسرع، ثم الأحدث إذا انتهت مدتها */
if(C.script) getJ(C.script+(C.script.includes('?')?'&':'?')+'fast=1').then(d=>{ sync(d); if(d&&d.stale) return getJ(C.script).then(sync); }).catch(()=>{});
// روابط داخل الملف نفسه (فهرس الكتاب): انتقال إلى الصفحة
const pgGo=e=>{ const a=e.target.closest&&e.target.closest('a[data-pg]'); if(!a||(e.type==='keydown'&&e.key!=='Enter'))return; e.preventDefault(); e.stopPropagation(); const p=a.closest('.pages').children[a.dataset.pg-1]; if(p)p.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}); };
document.addEventListener('click',pgGo,true); document.addEventListener('keydown',pgGo,true);
