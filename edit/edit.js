/* صفحة التعديل: لكل معلمة رابط خاص #<اسم الموقع>.<الرمز>. الرمز يُرسل للسكربت فقط، وهو الذي يحدد فولدر المعلمة. */
'use strict';
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const norm=s=>String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\s+/g,' ').trim().toLowerCase();
const P={plus:'<path d="M12 5v14M5 12h14"/>',up:'<path d="M12 16V4M7 9l5-5 5 5M4 15v5h16v-5"/>',link:'<path d="M10 14a4 4 0 0 0 6 .4l3-3a4 4 0 0 0-5.700-5.700l-1.300 1.300M14 10a4 4 0 0 0-6-.4l-3 3a4 4 0 0 0 5.700 5.700l1.300-1.300"/>',pen:'<path d="m5 19 1-4.500L16.500 4 20 7.500 9.500 18zM14 6.500 17.500 10"/>',list:'<path d="M4 5h5v6H4zM4 14h5v5H4zM13 7h7M13 16h7"/>',next:'<path d="m14 6-6 6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',find:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',ok:'<circle cx="12" cy="12" r="9"/><path d="m8 12.500 3 3 5.500-6.500"/>',bin:'<path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13M10.500 11v5M13.500 11v5"/>'};
const ic=n=>`<svg viewBox="0 0 24 24" aria-hidden="true">${P[n]}</svg>`;
const M=$('#m'), PK=$('#pk'), SH=$('#sh');
const toast=t=>{ const e=$('#toast'); e.textContent=t; e.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>e.classList.remove('on'),2600); };
const files=n=>n===1?'ملف واحد':n===2?'ملفان':ar(n)+(n<11?' ملفات':' ملفًا');
const KIND={vid:'فيديو',canva:'عرض كانفا',pdf:'ملف PDF',docx:'مستند وورد',img:'صورة',xlsx:'جدول بيانات',pptx:'عرض تقديمي',folder:'مجلد',yt:'فيديو',link:'رابط',file:'ملف'};
const HAVE=['pdf','jpg','jpeg','png','webp','gif','heic','doc','docx','ppt','pptx','xls','xlsx','mp4','mov'];

/* ===== الاتصال بالسكربت ===== */
const [,SLUG,TOKEN]=location.hash.match(/^#([\w-]+)\.(\w{16,64})$/)||[];
let EXEC='', BASE='', IDX=null, ED={}, GR=[], LV=[], MAXMB=30; const LOCAL=new Map();
class Bad extends Error{}
async function api(o){ let r,d; try{ r=await fetch(EXEC,{method:'POST',body:JSON.stringify({token:TOKEN,...o})}); d=await r.json(); }catch(e){ throw new Bad('تعذر الاتصال. تأكدي من الإنترنت ثم حاولي مرة أخرى.'); }
  if(!d||!d.ok){ if(d&&d.code==='link') dead(); throw new Bad(d&&d.error?'لم يتم الحفظ: '+d.error+'.':'حدث خطأ غير متوقع. حاولي مرة أخرى.'); } return d; }
async function patch(p){ const d=await api({do:'save',patch:p}); ED=d.edits||{}; build(); }
const script=u=>new Promise((a,b)=>{ const s=document.createElement('script'); s.src=u; s.onload=a; s.onerror=b; document.head.append(s); });
function dead(){ $('#back').hidden=$('#site').hidden=true; M.innerHTML=`<div class="in title"><h1 tabindex="-1">هذا الرابط لا يعمل</h1><p>قد يكون الرابط ناقصًا أو تم تغييره. افتحيه كاملًا كما وصلك، أو اطلبي رابطًا جديدًا ممن أعدّ لك الملف.</p></div>`; }

/* ===== البيانات: شواهد الموقع + ما رُفع على الدرايف + الروابط ===== */
const slug=f=>f.s||f.id||(f.src||f.u||f.t).replace(/^https?:\/\/www\.canva\.com\/design\//,'canva-').replace(/\/.*view.*$/,'').replace(/[^\w-]+/g,'-');
const mk=(m,n)=>/pdf/.test(m)?'pdf':/^image\//.test(m)?'img':/^video\//.test(m)?'vid':/presentation|powerpoint/.test(m)?'pptx':/spreadsheet|excel/.test(m)?'xlsx':/document|word/.test(m)?'docx':'file';
const loc=u=>/^(https?:|\/)/.test(u)?u:BASE+(C.base||'')+u;
const thumb=f=>LOCAL.get(f.id)||(f.th?loc(f.th):f.src?(f.k==='img'?loc(f.src):''):f.k==='yt'?`https://i.ytimg.com/vi/${encodeURIComponent(f.id)}/mqdefault.jpg`:f.id&&f.k!=='folder'?`https://drive.google.com/thumbnail?id=${encodeURIComponent(f.id)}&sz=w240`:'');
const HID=/^\s*مخفي\s*[-–:_]?\s*/;
function build(){ LV=[]; const seen=new Map();
  GR=G0.map((g,i)=>({n:g[1],l:g[3].map((k,j)=>{ const l={k,n:(S0.find(s=>s[0]===k)||[k,k])[1],g:i+1,j:j+1,gn:g[1],f:(F0[k]||[]).filter(f=>!f.x).map(f=>{ const o={...f,sl:slug(f)}; if(f.id) seen.set(f.id,o); return o; })}; LV.push(l); return l; })}));
  ((IDX&&IDX.groups)||[]).forEach(x=>{ const m=String(x.name).replace(HID,'').match(/^\s*(\d+)/),g=m&&GR[+m[1]-1]; if(!g) return; const base=g.l.slice();
    (x.subs||[]).forEach(y=>{ const nm=String(y.name).replace(HID,''),q=nm.match(/^\s*(\d+)\s*[.\-_]\s*(\d+)\s*[-–.)]?\s*(.*)$/); let l=q&&base[+q[2]-1]; if(!l){ if(!(y.files||[]).length) return; l={k:'d'+y.id,n:(q?q[3]:nm).trim(),gn:g.n,f:[]}; g.l.push(l); LV.push(l); }
      (y.files||[]).forEach(f=>{ if(seen.has(f.id)) return; const o={id:f.id,sl:f.id,t:String(f.name).replace(/\.[A-Za-z0-9]{2,5}$/,'').replace(/_/g,' ').trim(),k:mk(f.mime||'',f.name),at:f.t,own:1}; seen.set(f.id,o); l.f.push(o); }); }); });
  Object.entries(ED.links||{}).forEach(([id,v])=>{ const l=LV.find(l=>l.k===v.k); if(l) l.f.push({sl:'r'+id,rid:id,t:v.t,u:v.u,k:'link',at:v.at,own:1}); });
  LV.forEach(l=>l.f.forEach(f=>{ f.l=l; f.o=f.t; f.t=(ED.title||{})[f.sl]||f.t; f.hid=!!(ED.hide||{})[f.sl]; })); }
const all=()=>LV.flatMap(l=>l.f);
const upl=()=>LV.filter(l=>l.g);

/* ===== التنقل بين الشاشات ===== */
let view='home', dirty=null, busy=false;
const VW={home,add,text,sec:x=>section(x),items,lnk};
function show(v,a){ view=v; $('#back').hidden=v==='home'; M.innerHTML=''; dirty=null; VW[v](a); scrollTo(0,0); const h=$('h1',M); if(h){ h.tabIndex=-1; h.focus({preventScroll:true}); } }
const go=(v,a)=>{ history.pushState({v,a},''); show(v,a); };
const back=()=>history.back();
addEventListener('popstate',e=>{ const s=e.state||{v:'home'}; if(PK.open||SH.open){ PK.close(); SH.close(); }
  if(busy){ history.pushState({v:view},''); toast('انتظري حتى يكتمل الرفع'); return; }
  if(dirty&&dirty()){ history.pushState({v:view},''); leave(s); return; } show(s.v,s.a); });
$('#back').onclick=back;
addEventListener('beforeunload',e=>{ if(busy||(dirty&&dirty())) e.preventDefault(); });
function leave(s){ sheet('لديك تعديل لم يُحفظ','<p>إذا رجعتِ الآن فلن يُحفظ ما كتبتِه.</p>',[['btn','أكمل التعديل',()=>SH.close()],['btn line','رجوع من دون حفظ',()=>{ SH.close(); dirty=null; history.replaceState(s,''); show(s.v,s.a); }]]); }
function sheet(t,html,acts){ SH.innerHTML=`<div class="hd"><div><h2 id="shh">${esc(t)}</h2><button class="ib" aria-label="إغلاق">${ic('x')}</button></div></div><div class="bd">${html}<div class="acts"></div></div>`; $('.ib',SH).onclick=()=>SH.close();
  const A=$('.acts',SH); acts.forEach(([c,l,f])=>{ const b=document.createElement(typeof f==='string'?'a':'button'); b.className=c; b.textContent=l; if(typeof f==='string'){ b.href=f; b.target='_blank'; b.rel='noopener'; } else b.onclick=()=>f(b); A.append(b); }); if(!SH.open) SH.showModal(); }
SH.addEventListener('click',e=>{ if(e.target===SH) SH.close(); }); PK.addEventListener('click',e=>{ if(e.target===PK) PK.close(); });
async function work(b,label,fn){ if(b.getAttribute('aria-busy')) return; const t=b.textContent; b.textContent=label; b.setAttribute('aria-busy','true'); try{ await fn(); return true; }catch(e){ toast(e instanceof Bad?e.message:'حدث خطأ غير متوقع. حاولي مرة أخرى.'); if(!(e instanceof Bad)) console.error(e); return false; }finally{ b.textContent=t; b.removeAttribute('aria-busy'); } }

/* ===== الرئيسية ===== */
const th=f=>`<span class="th">${{img:'صورة',pdf:'PDF',docx:'وورد',pptx:'عرض',xlsx:'جدول',vid:'فيديو',yt:'فيديو',link:'رابط',folder:'مجلد'}[f.k]||'ملف'}${(u=>u?`<img alt="" loading="lazy" src="${esc(u)}" onerror="this.remove()">`:'')(thumb(f))}</span>`;
const row=(f,sub)=>`<button class="it${f.hid?' hid':''}" data-it="${esc(f.sl)}">${th(f)}<span><b>${esc(ar(f.t))}</b><small>${f.hid?'مخفي من الملف':esc(sub||KIND[f.k]||'ملف')}</small></span>${ic('next')}</button>`;
const bind=()=>$$('[data-it]',M).forEach(b=>b.onclick=()=>item(all().find(f=>f.sl===b.dataset.it)));
function home(){ const rec=all().filter(f=>f.own&&f.at).sort((a,b)=>b.at-a.at).slice(0,6);
  M.innerHTML=`<div class="lead"><div class="in"><h1>أهلًا أ. ${esc(C.first)}</h1><p>أي تعديل هنا يظهر في ملفك مباشرة بعد حفظه.</p>
    <button class="add" data-go="add">${ic('up')}<span><b>إضافة ملف</b><small>صورة أو PDF أو وورد أو عرض تقديمي</small></span></button></div></div>
  <div class="in"><ul class="menu">
    <li><button data-go="lnk">${ic('link')}<span><b>إضافة رابط</b><small>فيديو يوتيوب أو عرض كانفا أو ملف درايف</small></span>${ic('next')}</button></li>
    <li><button data-go="text">${ic('pen')}<span><b>تعديل الكلام</b><small>المؤهلات والدورات والرؤية والرسالة وبقية النصوص</small></span>${ic('next')}</button></li>
    <li><button data-go="items">${ic('list')}<span><b>تعديل الشواهد</b><small>تغيير عنوان شاهد أو إخفاؤه</small></span>${ic('next')}</button></li></ul>
  ${rec.length?`<section class="sec"><h2>آخر ما أضفتِه</h2>${rec.map(f=>row(f,f.l.n)).join('')}</section>`:''}
  <p class="note"><b>هذا الرابط خاص بك.</b> من يملكه يستطيع التعديل على ملفك، فلا ترسليه لأحد. لمشاركة الملف استخدمي «فتح الملف» في الأعلى.</p></div>`;
  $$('[data-go]',M).forEach(b=>b.onclick=()=>go(b.dataset.go)); bind(); }

/* ===== اختيار البند ===== */
let lastLeaf=null;
const quick=()=>{ const w=[lastLeaf,'growth','courses','thanks','volunteer','activities','strategies'],o=[]; w.forEach(k=>{ const l=k&&upl().find(l=>l.k===k); if(l&&!o.includes(l)&&o.length<4) o.push(l); }); return o; };
function pick(cb){ PK.innerHTML=`<div class="hd"><div><h2 id="pkh">اختاري البند</h2><button class="ib" aria-label="إغلاق">${ic('x')}</button></div><div class="srch">${ic('find')}<input type="text" inputmode="search" aria-label="ابحثي عن بند" placeholder="ابحثي عن بند" autocomplete="off"></div></div><div class="ls"></div>`;
  const ls=$('.ls',PK),q=$('input',PK),draw=()=>{ const w=norm(q.value).split(' ').filter(Boolean); ls.innerHTML=GR.map((g,i)=>{ const l=g.l.filter(l=>l.g&&w.every(x=>norm(l.n+' '+g.n).includes(x))); return l.length?`<h3>${ar(i+1)}. ${esc(g.n)}</h3>${l.map(l=>`<button data-k="${esc(l.k)}">${esc(l.n)}<small>${l.f.length?ar(l.f.length):TXT[l.k]?'نص':'فارغ'}</small></button>`).join('')}`:''; }).join('')||'<p class="load">لا يوجد بند بهذا الاسم. جرّبي كلمة أقصر.</p>'; ls.scrollTop=0;
    $$('button',ls).forEach(b=>b.onclick=()=>{ PK.close(); cb(LV.find(l=>l.k===b.dataset.k)); }); };
  q.oninput=draw; draw(); $('.ib',PK).onclick=()=>PK.close(); PK.showModal(); if(matchMedia('(hover:hover)').matches) q.focus(); else $('.ib',PK).focus(); }
const pickHTML=`<div class="f"><p class="lab" id="pl">البند الذي يظهر فيه</p><button class="pickb" aria-labelledby="pl pv"><span id="pv"></span>${ic('down')}</button><div class="chips"></div></div>`;
function picker(){ let cur=null; const b=$('.pickb',M),v=$('#pv',M),c=$('.chips',M),set=l=>{ cur=l; good(b); v.innerHTML=l?`<b>${esc(l.n)}</b><small>${esc(l.gn)}</small>`:'اختاري البند'; $$('button',c).forEach(x=>x.setAttribute('aria-pressed',String(!!l&&x.dataset.k===l.k))); };
  c.innerHTML=quick().map(l=>`<button data-k="${esc(l.k)}" aria-pressed="false">${esc(l.n)}</button>`).join(''); $$('button',c).forEach(x=>x.onclick=()=>set(LV.find(l=>l.k===x.dataset.k))); b.onclick=()=>pick(set); set(null); return ()=>cur; }
const errOf=el=>{ const e=el.nextElementSibling; return e&&e.classList.contains('err')?e:null; };
const bad=(el,msg)=>{ el.classList.add('bad'); let e=errOf(el); if(!e){ e=document.createElement('p'); e.className='err'; el.after(e); } e.textContent=msg; return el; };
const good=el=>{ el.classList.remove('bad'); const e=errOf(el); if(e) e.remove(); };

/* ===== إضافة ملف ===== */
const nice=n=>{ const t=n.replace(/\.[^.]+$/,'').replace(/[_]+/g,' ').replace(/\s+/g,' ').trim(); return /[\u0621-\u064A]{3}/.test(t)&&!/[\d٠-٩]{8}/.test(t)&&!/^(صورة|لقطة|ملف|مستند|واتساب|الصورة)?[\s\d٠-٩().:-]*$/.test(t)&&!/whatsapp|واتساب|لقطة شاشة/i.test(t)?t.slice(0,160):''; };
const size=b=>b>=1048576?ar((b/1048576).toFixed(1).replace('.0','').replace('.','٫'))+' ميجابايت':ar(Math.max(1,Math.round(b/1024)))+' كيلوبايت';
/* الصور: تصغير إلى 2400 بكسل وحذف بيانات الموقع الجغرافي المخزنة داخلها */
async function shrink(f,ext){ if(!['jpg','jpeg','png','webp','heic'].includes(ext)) return [f,ext]; let b; try{ b=await createImageBitmap(f); }catch(e){ return [f,ext]; }
  const z=Math.min(1,2400/Math.max(b.width,b.height)); if(z===1&&ext==='png'&&f.size<1.5e6) return [f,ext];
  const c=document.createElement('canvas'); c.width=Math.round(b.width*z); c.height=Math.round(b.height*z); const x=c.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,c.width,c.height); x.imageSmoothingQuality='high'; x.drawImage(b,0,0,c.width,c.height); const o=await new Promise(r=>c.toBlob(r,'image/jpeg',.9)); return o?[o,'jpg']:[f,ext]; }
const b64=f=>new Promise((a,b)=>{ const r=new FileReader(); r.onload=()=>a(String(r.result).split(',')[1]||''); r.onerror=()=>b(new Bad('تعذرت قراءة الملف من الجهاز.')); r.readAsDataURL(f); });
function add(){ let L=[],n=0;
  M.innerHTML=`<div class="in"><div class="title"><h1>إضافة ملف</h1></div><div class="f"><ul class="files"></ul><label class="drop">${ic('up')}<span></span><input class="vh" type="file" multiple accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp4,.mov,image/*"></label></div>
  ${pickHTML}<label class="ck"><input type="checkbox" id="priv"><span><b>راجعتُ الملفات</b> ولا يظهر فيها رقم هوية أو رقم جوال أو أسماء طالبات. الملف متاح لكل من لديه رابط ملف الإنجاز.</span></label>
  <div class="bar"><button class="btn" id="send">إضافة إلى الملف</button></div></div>`;
  const ul=$('.files',M),dr=$('.drop',M),inp=$('input[type=file]',M),leaf=picker(),ck=$('#priv');
  const lab=()=>{ dr.classList.toggle('sm',!!L.length); $('span',dr).innerHTML=L.length?'إضافة ملفات أخرى':'اختاري الملف أو صوّريه<br><small>يمكنك اختيار أكثر من ملف</small>'; };
  const take=fs=>{ good(dr); [...fs].forEach(f=>{ const ext=(f.name.split('.').pop()||'').toLowerCase(); if(!HAVE.includes(ext)){ toast('هذا النوع من الملفات غير مدعوم: '+f.name.slice(-30)); return; }
      const o={f,ext,id:'n'+(++n),img:/^image\//.test(f.type)||['jpg','jpeg','png','webp','gif','heic'].includes(ext)}; if(o.img) o.url=URL.createObjectURL(f); L.push(o);
      const li=o.li=document.createElement('li'); li.innerHTML=`${th({k:{doc:'docx',docx:'docx',ppt:'pptx',pptx:'pptx',xls:'xlsx',xlsx:'xlsx',pdf:'pdf',mp4:'vid',mov:'vid'}[ext]||'img'})}<div><label for="${o.id}">العنوان في الملف</label><input type="text" id="${o.id}" maxlength="160" placeholder="مثال: شهادة حضور ورشة" value="${esc(nice(f.name))}"><small></small></div><button class="ib" aria-label="إزالة الملف">${ic('x')}</button>`;
      if(o.url){ const i=new Image(); i.alt=''; i.onerror=()=>i.remove(); i.src=o.url; $('.th',li).append(i); }
      $('small',li).textContent=size(f.size); $('input',li).oninput=e=>good(e.target); $('.ib',li).onclick=()=>{ L=L.filter(x=>x!==o); li.remove(); lab(); }; ul.append(li);
      if(!o.img&&f.size>MAXMB*1048576){ o.big=1; const s=$('small',li); s.className='no'; s.textContent=`حجم الملف ${size(f.size)}، والحد الأقصى ${ar(MAXMB)} ميجابايت. ارفعيه على درايف أو يوتيوب ثم أضيفيه من «إضافة رابط».`; } }); lab(); };
  inp.onchange=()=>{ take(inp.files); inp.value=''; }; lab(); ck.onchange=()=>good(ck.parentNode);
  ['dragover','drop','dragleave'].forEach(t=>dr.addEventListener(t,e=>{ e.preventDefault(); dr.classList.toggle('over',t==='dragover'); if(t==='drop') take(e.dataTransfer.files); }));
  dirty=()=>L.some(o=>!o.done);
  $('#send').onclick=async e=>{ if(busy) return; let first=null; const no=(el,m)=>{ bad(el,m); first=first||el; };
    if(!L.length) no(dr,'اختاري ملفًا أولًا.'); L.forEach(o=>{ const i=$('input',o.li); if(o.big) first=first||i; else if(!o.done&&!i.value.trim()) no(i,'اكتبي عنوانًا للملف.'); });
    if(!leaf()) no($('.pickb',M),'اختاري البند الذي يظهر فيه الملف.'); if(!ck.checked) no(ck.parentNode,'راجعي الملفات ثم ضعي علامة هنا.');
    if(first){ first.scrollIntoView({block:'center',behavior:'smooth'}); if(first.matches('input,button')) first.focus({preventScroll:true}); if(L.some(o=>o.big)) toast('أزيلي الملف الكبير أولًا'); return; }
    const to=leaf(),btn=e.currentTarget,todo=L.filter(o=>!o.done); busy=true; btn.setAttribute('aria-busy','true'); M.querySelectorAll('.files input,.files .ib,.pickb,.chips button,#priv,.drop input').forEach(x=>x.disabled=true); let k=0,fail=0;
    for(const o of todo){ k++; btn.textContent=todo.length>1?`يُرفع الملف ${ar(k)} من ${ar(todo.length)}…`:'يُرفع الملف…'; const s=$('small',o.li),t=$('input',o.li).value.trim(); s.className=''; s.textContent='يُرفع الآن، وقد يستغرق الملف الكبير دقيقة…'; o.li.scrollIntoView({block:'center',behavior:'smooth'});
      try{ const [b,x]=await shrink(o.f,o.ext); if(b.size>MAXMB*1048576) throw new Bad('حجم الملف أكبر من المسموح.'); const d=await api({do:'upload',g:to.g,j:to.j,gn:to.gn,ln:to.n,title:t,ext:x,data:await b64(b)});
        o.done=1; s.className='ok'; s.textContent='أُضيف'; $('.ib',o.li).remove(); if(o.url) LOCAL.set(d.file.id,o.url);
        let g=(IDX.groups=IDX.groups||[]).find(z=>+(String(z.name).replace(HID,'').match(/^\s*(\d+)/)||[])[1]===to.g); if(!g) IDX.groups.push(g={name:to.g+'- '+to.gn,subs:[]}); let y=g.subs.find(z=>+(String(z.name).replace(HID,'').match(/^\s*\d+\s*[.\-_]\s*(\d+)/)||[])[1]===to.j); if(!y) g.subs.push(y={name:`${to.g}.${to.j} ${to.n}`,files:[]}); y.files.push(d.file); }
      catch(x){ fail++; s.className='no'; s.textContent=x instanceof Bad?x.message:'لم يُرفع الملف. حاولي مرة أخرى.'; if(!M.contains(btn)) { busy=false; return; } } }
    busy=false; btn.removeAttribute('aria-busy'); btn.textContent=fail?'إعادة المحاولة':'إضافة إلى الملف'; M.querySelectorAll('.files input,.files .ib,.pickb,.chips button,#priv,.drop input').forEach(x=>x.disabled=false); lastLeaf=to.k; build();
    if(!fail) finish(`أُضيف ${files(todo.length)}`,`في بند «${to.n}».`,to.k,'إضافة ملف آخر','add'); else toast('لم يُرفع '+files(fail)); }; }
function finish(t,p,k,again,v){ dirty=null; M.innerHTML=`<div class="in done">${ic('ok')}<h1 tabindex="-1">${esc(t)}</h1><p>${esc(p)}</p><div class="acts"><a class="btn" target="_blank" rel="noopener" href="${esc(BASE+'#'+k)}">شاهديه في ملفك</a><button class="btn line">${esc(again)}</button></div></div>`; $('.done button',M).onclick=()=>show(v); scrollTo(0,0); $('h1',M).focus({preventScroll:true}); }

/* ===== إضافة رابط ===== */
function lnk(){ M.innerHTML=`<div class="in"><div class="title"><h1>إضافة رابط</h1><p>إذا كان الرابط من درايف فاجعلي مشاركته «أي شخص لديه الرابط».</p></div>
  <div class="f"><label for="u">الرابط</label><input type="url" id="u" dir="ltr" inputmode="url" autocomplete="off" placeholder="https://"></div><div class="f"><label for="lt">العنوان في الملف</label><input type="text" id="lt" maxlength="160" placeholder="مثال: فيديو الدرس التطبيقي"></div>${pickHTML}<div class="bar"><button class="btn" id="send">إضافة إلى الملف</button></div></div>`;
  const u=$('#u'),t=$('#lt'),leaf=picker(); u.oninput=()=>good(u); t.oninput=()=>good(t); dirty=()=>!!(u.value.trim()||t.value.trim());
  $('#send').onclick=e=>{ let first=null; const no=(el,m)=>{ bad(el,m); first=first||el; }; let v=u.value.trim(); if(v&&!/^https?:\/\//i.test(v)) v='https://'+v; v=v.replace(/^http:/i,'https:'); let okU=false; try{ okU=/\.[a-z]{2,}$/i.test(new URL(v).hostname)&&!/[\s"'<>]/.test(v); }catch(x){}
    if(!okU) no(u,'الصقي رابطًا كاملًا يبدأ بـ https.'); if(!t.value.trim()) no(t,'اكتبي عنوانًا للرابط.'); if(!leaf()) no($('.pickb',M),'اختاري البند الذي يظهر فيه الرابط.'); if(first){ first.scrollIntoView({block:'center'}); first.focus({preventScroll:true}); return; }
    const to=leaf(); work(e.currentTarget,'يُحفظ…',async()=>{ await patch({links:{[Date.now().toString(36)]:{k:to.k,t:t.value.trim(),u:v}}}); lastLeaf=to.k; finish('أُضيف الرابط',`في بند «${to.n}».`,to.k,'إضافة رابط آخر','lnk'); }); }; }

/* ===== تعديل الكلام ===== */
const dom=h=>{ const d=document.createElement('div'); d.innerHTML=h||''; return d; };
const tx=n=>{ const c=n.cloneNode(true); $$('br',c).forEach(b=>b.replaceWith('\n')); return c.textContent.replace(/[ \t]+/g,' ').replace(/ ?\n ?/g,'\n').trim(); };
const SECS={
  cv:{n:'بطاقة المعلمة',s:'المؤهلات وسنوات التعليم والدورات',from:h=>{ const d=dom(h),cards=$$('.cards>div',d).map(c=>{ const b=$('b',c),l=b?tx(b):''; if(b) b.remove(); return [l,tx(c)]; }),secs=[]; let t=''; $$('h3,ul',d).forEach(e=>{ if(e.tagName==='H3') t=tx(e); else { secs.push([t,$$('li',e).map(tx)]); t=''; } }); return cards.length?{cards,secs}:null; }},
  tags:{n:'كلمات الغلاف',s:'الكلمات القصيرة تحت الاسم',from:()=>C.tags&&C.tags.length?C.tags.slice():null},
  vision:{n:'الرؤية والرسالة',from:h=>{ const p=$$('.vbox p',dom(h)).map(tx); return p.length===2?{v:p[0],m:p[1]}:null; }},
  intro:{n:'المقدمة',from:h=>paras(h)}, goals:{n:'أهداف الملف',from:h=>{ const l=$$('li',dom(h)).map(tx); return l.length?l:null; }}, conclusion:{n:'الخاتمة',from:h=>paras(h)}};
const paras=h=>{ const d=dom(h),p=$$('p',d).map(tx); return p.length&&!$('ul,table,h3',d)?p:null; };
const base=k=>SECS[k].from(k==='tags'?'':TXT[k]);
const secs=()=>Object.keys(SECS).filter(k=>base(k));
function text(){ M.innerHTML=`<div class="in"><div class="title"><h1>تعديل الكلام</h1></div><ul class="menu">${secs().map(k=>{ const s=SECS[k],n=k!=='cv'&&k!=='tags'&&(S0.find(x=>x[0]===k)||[])[1]||s.n; return `<li><button data-s="${k}">${ic('pen')}<span><b>${esc(n)}</b>${(ED.text||{})[k]?'<small>عدّلتِه من هنا</small>':s.s?`<small>${esc(s.s)}</small>`:''}</span>${ic('next')}</button></li>`; }).join('')}</ul><p class="note">لتغيير اسمك أو المدرسة أو اسم المديرة، تواصلي مع من أعدّ لك الملف.</p></div>`;
  $$('[data-s]',M).forEach(b=>b.onclick=()=>go('sec',b.dataset.s)); }
const grow=t=>{ t.style.height='auto'; t.style.height=t.scrollHeight+3+'px'; };
function section(k){ const s=SECS[k],now=JSON.parse(JSON.stringify((ED.text||{})[k]||base(k))); let id=0;
  const area=(v,l,c='')=>`<textarea rows="1" class="${c}" aria-label="${esc(l)}" maxlength="3000">${esc(v)}</textarea>`, del=l=>`<button class="ib" data-del aria-label="${esc(l)}">${ic('bin')}</button>`;
  const line=(v='')=>`<div class="row" data-r>${area(v,'سطر')}${del('حذف السطر')}</div>`, crd=([a,b]=['',''])=>`<div class="row cardr" data-c><div><input type="text" maxlength="80" aria-label="العنوان" placeholder="العنوان، مثل: المؤهلات" value="${esc(a)}">${area(b,a||'النص')}</div>${del('حذف الخانة')}</div>`;
  const list=(a,l)=>`<div data-l>${a.map(line).join('')}</div><button class="txtb" data-more>${esc(l)}</button>`;
  const body=k==='cv'?`<div data-l>${now.cards.map(crd).join('')}</div><button class="txtb" data-more="c">إضافة خانة</button>${now.secs.map(([h,l])=>`<div class="f" data-sec><label for="h${++id}">عنوان القائمة</label><input type="text" id="h${id}" maxlength="120" value="${esc(h)}">${list(l,'إضافة سطر')}</div>`).join('')}`
    :k==='vision'?`<div class="f"><label for="tv">الرؤية</label><textarea id="tv" rows="1" maxlength="1500">${esc(now.v)}</textarea></div><div class="f"><label for="tm">الرسالة</label><textarea id="tm" rows="1" maxlength="1500">${esc(now.m)}</textarea></div>`
    :`<div class="f">${list(now,k==='tags'?'إضافة كلمة':k==='goals'?'إضافة هدف':'إضافة فقرة')}</div>`;
  M.innerHTML=`<div class="in"><div class="title"><h1>${esc(k!=='cv'&&k!=='tags'&&(S0.find(x=>x[0]===k)||[])[1]||s.n)}</h1></div>${body}<div class="bar"><button class="btn" id="save">حفظ</button>${(ED.text||{})[k]?'<button class="btn line" id="orig">النص الأصلي</button>':''}</div></div>`;
  const wire=r=>{ $$('textarea',r).forEach(t=>{ grow(t); t.oninput=()=>grow(t); }); $$('[data-del]',r).forEach(b=>b.onclick=()=>b.closest('.row').remove()); }; wire(M); if(document.fonts) document.fonts.ready.then(()=>$$('textarea',M).forEach(grow));
  $$('[data-more]',M).forEach(b=>b.onclick=()=>{ const l=b.previousElementSibling,d=dom(b.dataset.more==='c'?crd():line()).firstElementChild; l.append(d); wire(d); $('input,textarea',d).focus(); });
  const rows=r=>$$('[data-r] textarea',r).map(t=>t.value.replace(/\s+/g,' ').trim()).filter(Boolean);
  const read=()=>k==='cv'?{cards:$$('[data-c]',M).map(c=>[$('input',c).value.trim(),$('textarea',c).value.trim()]).filter(c=>c[1]),secs:$$('[data-sec]',M).map(x=>[$('input',x).value.trim(),rows(x)])}:k==='vision'?{v:$('#tv').value.trim(),m:$('#tm').value.trim()}:rows(M);
  const was=JSON.stringify(read()); dirty=()=>JSON.stringify(read())!==was;
  $('#save').onclick=e=>{ const v=read(),empty=k==='cv'?!v.cards.length:k==='vision'?!(v.v&&v.m):!v.length&&k!=='tags'; if(empty){ toast(k==='vision'?'اكتبي الرؤية والرسالة معًا':'لا يمكن حفظ القسم فارغًا'); return; }
    if(!dirty()){ toast('لا يوجد تعديل جديد'); return; } work(e.currentTarget,'يُحفظ…',async()=>{ await patch({text:{[k]:v}}); dirty=null; toast('حُفظ التعديل ويظهر الآن في ملفك'); back(); }); };
  const o=$('#orig'); if(o) o.onclick=()=>sheet('الرجوع إلى النص الأصلي','<p>يُحذف تعديلك في هذا القسم ويعود الكلام كما كان أول مرة.</p>',[['btn','الرجوع إلى الأصلي',b=>work(b,'يُحفظ…',async()=>{ await patch({text:{[k]:null}}); SH.close(); dirty=null; toast('عاد النص الأصلي'); back(); })],['btn line','إلغاء',()=>SH.close()]]); }

/* ===== الشواهد ===== */
let openG=new Set(), qv='';
function items(){ M.innerHTML=`<div class="in"><div class="title"><h1>تعديل الشواهد</h1></div><div class="srch">${ic('find')}<input type="text" inputmode="search" aria-label="ابحثي عن شاهد" placeholder="ابحثي عن شاهد" autocomplete="off" value="${esc(qv)}"></div><div id="ls" style="margin-top:14px"></div></div>`;
  const q=$('input',M); q.oninput=()=>{ qv=q.value; draw(); }; draw(); }
function draw(){ const ls=$('#ls'); if(!ls) return; const w=norm(qv).split(' ').filter(Boolean);
  if(w.length){ const r=all().filter(f=>w.every(x=>norm(f.t+' '+f.l.n).includes(x))); ls.innerHTML=r.length?r.slice(0,80).map(f=>row(f,f.l.n)).join(''):'<p class="load">لا يوجد شاهد بهذا الاسم. جرّبي كلمة أقصر.</p>'; }
  else ls.innerHTML=GR.map((g,i)=>{ const n=g.l.reduce((s,l)=>s+l.f.length,0); return n?`<details data-g="${i}"${openG.has(i)?' open':''}><summary><span>${ar(i+1)}. ${esc(g.n)}</span><small>${ar(n)}</small>${ic('down')}</summary>${g.l.filter(l=>l.f.length).map(l=>`<div class="lf"><h3>${esc(l.n)}</h3>${l.f.map(f=>row(f)).join('')}</div>`).join('')}</details>`:''; }).join('');
  $$('details',ls).forEach(d=>d.ontoggle=()=>openG[d.open?'add':'delete'](+d.dataset.g)); bind(); }
const refresh=()=>{ const y=scrollY; if(view==='items') draw(); else if(view==='home') home(); scrollTo(0,y); };
function item(f){ if(!f) return; const drv=f.id&&f.own;
  sheet('تعديل الشاهد',`<p style="color:var(--mut)">${esc(f.l.gn)}، ${esc(f.l.n)}</p><div class="f" style="margin-top:14px"><label for="it">العنوان</label><textarea id="it" rows="1" maxlength="160">${esc(f.t)}</textarea>${f.t!==f.o?`<p class="hint">العنوان الأصلي: ${esc(ar(f.o))}</p>`:''}</div>`,[
    ['btn','حفظ العنوان',b=>{ const v=$('#it').value.replace(/\s+/g,' ').trim(); if(!v) return bad($('#it'),'اكتبي عنوانًا.'); if(v===f.t) return SH.close(); work(b,'يُحفظ…',async()=>{ await patch({title:{[f.sl]:v===f.o?null:v}}); SH.close(); refresh(); toast('حُفظ العنوان'); }); }],
    ['btn line',f.hid?'إظهاره في الملف':'إخفاؤه من الملف',b=>work(b,'يُحفظ…',async()=>{ await patch({hide:{[f.sl]:f.hid?null:1}}); SH.close(); refresh(); toast(f.hid?'عاد الشاهد إلى الملف':'أُخفي الشاهد، ويمكنك إظهاره في أي وقت'); })],
    ['btn line','فتحه',BASE+'#'+f.l.k+(f.hid?'':'/'+encodeURIComponent(f.sl))],
    ...(f.own?[['btn red','حذفه',()=>sheet('حذف الشاهد نهائيًا؟',`<p>يُحذف «${esc(ar(f.t))}» من ملفك.${drv?' إذا أردتِ إبعاده مؤقتًا فاختاري الإخفاء.':''}</p>`,[['btn red','نعم، احذفيه',b=>work(b,'يُحذف…',async()=>{ if(drv){ await api({do:'trash',id:f.id}); IDX.groups.forEach(g=>(g.subs||[]).forEach(s=>s.files=(s.files||[]).filter(x=>x.id!==f.id))); if((ED.title||{})[f.sl]||(ED.hide||{})[f.sl]) await patch({title:{[f.sl]:null},hide:{[f.sl]:null}}); build(); } else await patch({links:{[f.rid]:null},title:{[f.sl]:null},hide:{[f.sl]:null}}); SH.close(); refresh(); toast('حُذف الشاهد'); })],['btn line','إلغاء',()=>item(f)]])]]:[])]);
  const t=$('#it'); grow(t); t.oninput=()=>{ grow(t); good(t); }; }

/* ===== البداية ===== */
(async()=>{ if(!SLUG) return dead(); BASE=new URL('../'+SLUG+'/',location.href).href;
  try{ await script(BASE+'data.js?t='+Math.floor(Date.now()/3e5)); }catch(e){ return dead(); }
  EXEC=C.script.split('?')[0]; document.documentElement.dataset.theme=C.theme||'toot'; document.title='تعديل ملف '+C.short; $('#ht').textContent='تعديل ملف '+C.short; const s=$('#site'); s.href=BASE; s.hidden=false; $('meta[name=theme-color]').content=getComputedStyle(document.documentElement).getPropertyValue('--a').trim();
  const load=async()=>{ try{ IDX=await api({do:'load'}); if(IDX.slug!==SLUG) return dead(); MAXMB=IDX.maxMb||MAXMB; ED=IDX.edits||{}; build(); history.replaceState({v:'home'},''); show('home'); }catch(e){ if($('.load',M)||$('#re')){ M.innerHTML=`<div class="in title"><h1>تعذر فتح ملفك</h1><p>${esc(e.message)}</p><p style="margin-top:22px"><button class="btn" id="re">إعادة المحاولة</button></p></div>`; $('#re').onclick=()=>{ M.innerHTML='<div class="in"><p class="load"><i></i>يفتح ملفك الآن…</p></div>'; load(); }; } } };
  load(); })();
}
