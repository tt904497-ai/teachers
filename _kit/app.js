
{
const SHEET_ID = '__SHEET__';
const SCRIPT_URL = '__SCRIPT__';
let GFILES = {};
const ICONS = __ICONS__;
const DEF_S = __SECTIONS__;
const DEF_G = __GROUPS__;
const DEF_FILES = __FILES__;
__TXT__
let S = DEF_S.map(s=>s.slice());
let G = DEF_G.map(g=>[g[0],g[1],g[2],g[3].slice()]);
let FILES = JSON.parse(JSON.stringify(DEF_FILES));

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm = s => String(s||'').replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim();
const cnt = k => (FILES[k]||[]).length;
const icon = k => { const s=S.find(x=>x[0]===k); return (s && ICONS[(s[3]||'').trim()]) || ICONS['مستند']; };

/* ---------- عرض الملفات ---------- */
const kindLbl = {vid:'فيديو',canva:'كانفا',pdf:'PDF',docx:'Word',img:'صورة',xlsx:'Excel',pptx:'عرض',folder:'مجلد',yt:'فيديو',link:'رابط',file:'ملف'};
const kindIco = {vid:'🎬',canva:'🎨',pdf:'📄',docx:'📝',img:'🖼️',xlsx:'📊',pptx:'📽️',folder:'📁',yt:'▶️',link:'🔗',file:'📄'};
const thumb = f => f.th ? f.th : (f.src && f.k==='img') ? f.src : (f.src||f.k==='canva') ? '' : f.k==='yt' ? `https://i.ytimg.com/vi/${encodeURIComponent(f.id)}/hqdefault.jpg`
  : (f.k==='folder'||f.k==='link') ? '' : `https://drive.google.com/thumbnail?id=${encodeURIComponent(f.id)}&sz=w400`;
const card = f => `<button class="f" data-id="${esc(f.id||'')}" data-k="${esc(f.k)}" data-u="${esc(f.u||'')}" data-src="${esc(f.src||'')}" data-t="${esc(f.t)}"><div class="th">${kindIco[f.k]||'📄'}${thumb(f)?`<img loading="lazy" alt="" src="${thumb(f)}" onerror="this.remove()">`:''}</div><div class="bd"><span class="kd">${kindLbl[f.k]||'ملف'}</span><b>${esc(f.t)}</b></div></button>`;
function numbered(list){ const c={},n={},K=f=>(f.g||'')+'|'+f.t; list.forEach(f=>c[K(f)]=(c[K(f)]||0)+1); return list.map(f=>c[K(f)]>1?{...f,t:`${f.t} (${n[K(f)]=(n[K(f)]||0)+1})`}:f); }
function groups(list){ const g=new Map(); list.forEach(f=>{const b=f.g||f.t.replace(/ \(\d+\)$/,''); if(!g.has(b)) g.set(b,[]); g.get(b).push(f)}); return g; }

const gIcon = g => ICONS[(g[2]||'').trim()] || ICONS['مجلد'];
const gCnt = g => g[3].reduce((n,k)=>n+cnt(k),(GFILES[g[0]]||[]).length);
const st = k => cnt(k) ? cnt(k)+' ملف' : (TXT[k] ? 'محتوى نصي' : '—');
const groupOf = k => G.findIndex(g=>g[3].includes(k));
const leaves = () => G.flatMap(g=>g[3]).filter(k=>S.some(s=>s[0]===k));
const sOf = k => S.find(s=>s[0]===k) || [k,k,null,''];
function render(k){
  let h='';
  if(k==='icons'){
    $('mTitle').textContent='الأيقونات المتاحة';
    h=`<h2>الأيقونات المتاحة</h2><p class="lead">اكتب اسم الأيقونة كما هو في عمود «الأيقونة» بتبويب «البنود» في الشيت.</p><div class="icgrid">${Object.entries(ICONS).map(([n,svg])=>`<div>${svg}<b>${esc(n)}</b></div>`).join('')}</div>`;
    $('main').innerHTML=h; return;
  }
  const gi=G.findIndex(g=>g[0]===k), L=leaves(), li=L.indexOf(k);
  const active = gi>=0 ? k : (li>=0 ? k : 'home');
  const og = gi>=0 ? gi : (li>=0 ? groupOf(k) : -1);
  document.querySelectorAll('#side a').forEach(a=>a.classList.toggle('on',a.dataset.k===active));
  document.querySelectorAll('#side .subs').forEach((d,i)=>d.classList.toggle('open',i===og));
  document.querySelectorAll('#side a.gl').forEach((a,i)=>a.classList.toggle('in',i===og && gi<0));
  if(gi>=0){
    const g=G[gi]; $('mTitle').textContent=g[1];
    h=`<div class="crumb">البند ${gi+1}</div><h2 class="ht"><span class="hi">${gIcon(g)}</span>${esc(g[1])}</h2><p class="lead">يضم هذا البند ${g[3].length} من البنود الفرعية، اختر أيًّا منها لاستعراض محتواه وشواهده.</p>
    <div class="home-grid">${g[3].map((kk,j)=>`<a href="#${kk}"><span class="hi">${icon(kk)}</span><span class="n">${gi+1}.${j+1}</span><b>${esc(sOf(kk)[1])}</b><span>${st(kk)}</span></a>`).join('')}</div>`;
    if((GFILES[g[0]]||[]).length) h+=`<div class="grp">ملفات عامة للبند <small>${GFILES[g[0]].length}</small></div><div class="files">${numbered(GFILES[g[0]]).map(card).join('')}</div>`;
    const p=G[gi-1], n=G[gi+1];
    h += `<div class="pager">${p?`<a href="#${p[0]}"><small>البند السابق</small>${esc(p[1])}</a>`:''}${n?`<a class="nx" href="#${n[0]}"><small>البند التالي</small>${esc(n[1])}</a>`:''}</div>`;
  } else if(li>=0){
    const [key,title,lead]=sOf(k), g=G[og], j=g[3].indexOf(k);
    $('mTitle').textContent=title;
    h = `<a class="crumb" href="#${g[0]}">البند ${og+1}: ${esc(g[1])}</a><h2 class="ht"><span class="hi">${icon(key)}</span>${esc(title)}</h2>${lead?`<p class="lead">${esc(lead)}</p>`:''}${TXT[key]||''}`;
    const list = numbered(FILES[key]||[]);
    if(list.length){ const gr=groups(list); if(list.some(f=>f.g) || (gr.size>1 && gr.size<list.length && list.length>6)){ gr.forEach((fs,b)=>{ h+=`<div class="grp">${esc(b)} <small>${fs.length}</small></div><div class="files">${fs.map(card).join('')}</div>`; }); } else h += `<div class="files">${list.map(card).join('')}</div>`; }
    else if(!TXT[key]) h += `<div class="empty">لا توجد شواهد مرفوعة لهذا البند حاليًا.</div>`;
    const p=L[li-1], n=L[li+1];
    h += `<div class="pager">${p?`<a href="#${p}"><small>السابق</small>${esc(sOf(p)[1])}</a>`:''}${n?`<a class="nx" href="#${n}"><small>التالي</small>${esc(sOf(n)[1])}</a>`:''}</div>`;
  } else {
    $('mTitle').textContent='الرئيسية';
    h = `<h2>مرحبًا بكم في ملف إنجازي</h2><p class="lead">بنود الملف مرتبة وفق بنود متابعة الأداء الوظيفي للمعلمات. اختر أي بند لاستعراض بنوده الفرعية وشواهده، ويمكن معاينة جميع الملفات داخل الموقع مباشرة.</p><div class="home-grid">${G.map((g,j)=>`<a href="#${g[0]}"><span class="hi">${gIcon(g)}</span><span class="n">البند ${j+1}</span><b>${esc(g[1])}</b><span>${g[3].length} بنود فرعية${gCnt(g)?' · '+gCnt(g)+' ملف':''}</span></a>`).join('')}</div>`;
  }
  $('main').innerHTML = h;
}
function boot(){
  const total = Object.values(FILES).reduce((a,b)=>a+b.length,0), L=leaves();
  const withFiles = L.filter(k=>cnt(k)).length;
  $('stats').innerHTML = [[total,'شاهدًا وملفًا'],[G.length,'بندًا رئيسيًا'],[L.length,'بندًا فرعيًا'],[withFiles,'بندًا موثقًا بالشواهد']].map(([b,s])=>`<div><b>${b}</b><span>${s}</span></div>`).join('');
  $('side').innerHTML = `<a href="#home" data-k="home"><span class="lbl">${ICONS['بيت']}<span>الرئيسية</span></span></a>` + G.map((g,i)=>`<a href="#${g[0]}" data-k="${g[0]}" class="gl"><span class="lbl">${gIcon(g)}<span><span class="n">${i+1}</span>${esc(g[1])}</span></span>${gCnt(g)?`<small>${gCnt(g)}</small>`:''}</a><div class="subs">${g[3].map(k=>`<a href="#${k}" data-k="${k}"><span class="lbl">${icon(k)}<span>${esc(sOf(k)[1])}</span></span>${cnt(k)?`<small>${cnt(k)}</small>`:''}</a>`).join('')}</div>`).join('');
  route();
}
function route(){ render(decodeURIComponent(location.hash.slice(1))||'home'); $('side').classList.remove('open'); $('closeNav').hidden=true; }

async function loadSheet(){
  if(!SHEET_ID || SHEET_ID.indexOf('__')===0) return;
  try{
    const [info,secs,files] = await Promise.all([gv('البيانات').catch(()=>null), gv('البنود'), gv('الملفات')]);
    const byTitle=new Map(DEF_S.map(s=>[norm(s[1]),s])), used=new Set(['home']), t2k=new Map(), nS=[DEF_S[0]], mainOf={};
    secs.forEach((r,i)=>{ const title=get(r,'البند'); if(!title) return;
      const d=byTitle.get(norm(title)); let key=d?d[0]:'b'+(i+1); while(used.has(key)) key+='x'; used.add(key);
      nS.push([key,title,get(r,'الوصف')||null,get(r,'الايقونه')||(d?d[3]:'')]); t2k.set(norm(title),key); mainOf[key]=get(r,'الرئيسي');
      const tx=get(r,'نص'); if(tx) TXT[key]=txt2html(tx); });
    const kindById={}; Object.values(DEF_FILES).flat().forEach(f=>kindById[f.id]=f.k);
    const nF={}, thBy={}; Object.values(DEF_FILES).flat().forEach(f=>{ if(f.th) thBy[f.src||f.u]=f.th; });
    files.forEach(r=>{ const key=t2k.get(norm(get(r,'البند'))), link=get(r,'رابط'); if(!key||!link) return;
      const f=parseLink(link); if(!f) return; f.t=get(r,'اسم')||'ملف'; const grp=get(r,'المجموعه'); if(grp) f.g=grp;
      const ref=f.src||f.u; if(ref && thBy[ref]) f.th=thBy[ref];
      const typ=norm(get(r,'النوع')).toLowerCase(); f.k = KIND[typ] || f.k || kindById[f.id] || 'file';
      (nF[key]=nF[key]||[]).push(f); });
    if(nS.length>1){
      const gByT=new Map(DEF_G.map(g=>[norm(g[1]),g])), nG=[], gi={};
      nS.slice(1).forEach(([key])=>{ let mt=mainOf[key];
        if(!mt){ const d=DEF_G.find(g=>g[3].includes(key)); mt=d?d[1]:'بنود أخرى'; }
        if(!(norm(mt) in gi)){ const d=gByT.get(norm(mt)); gi[norm(mt)]=nG.length; nG.push([d?d[0]:'g'+(nG.length+1)+'x',mt,d?d[2]:'مجلد',[]]); }
        nG[gi[norm(mt)]][3].push(key); });
      S=nS; FILES=nF; G=nG; }
    if(info) applyInfo(info);
    boot();
  }catch(e){ console.warn('تعذر تحميل الشيت، تم عرض النسخة المحفوظة', e); }
}


/* ---------- القراءة من فولدرات Google Drive ---------- */
function mimeKind(m){ m=m||'';
  if(m==='application/pdf') return 'pdf';
  if(m.startsWith('image/')) return 'img';
  if(m.startsWith('video/')) return 'vid';
  if(/folder/.test(m)) return 'folder';
  if(/word|document/.test(m)) return 'docx';
  if(/sheet|excel/.test(m)) return 'xlsx';
  if(/presentation|powerpoint/.test(m)) return 'pptx';
  return 'file'; }
const dFile = f => ({id:f.id, t:String(f.name||'ملف').replace(/\.[a-z0-9]{2,5}$/i,'').trim(), k:mimeKind(f.mime)});
function jsonp(url){ return new Promise((res,rej)=>{ const cb='__dr'+Math.random().toString(36).slice(2), s=document.createElement('script');
  const done=()=>{ clearTimeout(to); delete window[cb]; s.remove(); }; const to=setTimeout(()=>{done();rej('timeout')},25000);
  window[cb]=d=>{done();res(d)}; s.onerror=()=>{done();rej('net')}; s.src=url+(url.includes('?')?'&':'?')+'callback='+cb; document.head.appendChild(s); }); }
function applyDrive(d){
  if(!d||!d.ok) return;
  /* «مخفي» في أول اسم الفولدر = يستخبى من الموقع، والاسم بعد الرقم = عنوان البند */
  const HID=/^\s*مخفي\s*[-–:_]?\s*/;
  const hideG=new Set(), hideS=new Set();
  (d.groups||[]).forEach(dg=>{
    let gname=String(dg.name); const gHidden=HID.test(gname); gname=gname.replace(HID,'');
    const m=gname.match(/^\s*(\d+)\s*[-–.)_]?\s*(.*)$/); let gi=m?parseInt(m[1],10)-1:-1;
    const gTitle=(m?m[2]:gname).trim();
    if(!(gi>=0 && gi<G.length && G[gi][0].startsWith('g'))){ G.push(['dg'+dg.id,gTitle||gname,'مجلد',[]]); gi=G.length-1; }
    else if(gTitle) G[gi][1]=gTitle;
    const g=G[gi];
    if(gHidden){ hideG.add(g[0]); return; }
    if(dg.files&&dg.files.length){ const have=new Set((GFILES[g[0]]||[]).map(f=>f.id)); GFILES[g[0]]=(GFILES[g[0]]||[]).concat(dg.files.filter(f=>!have.has(f.id)).map(dFile)); }
    (dg.subs||[]).forEach(ds=>{
      let sname=String(ds.name); const sHidden=HID.test(sname); sname=sname.replace(HID,'');
      const sm=sname.match(/^\s*(\d+)\s*[.\-_]\s*(\d+)\s*[-–.)]?\s*(.*)$/);
      const sTitle=(sm?sm[3]:sname).trim();
      let key = sm && parseInt(sm[2],10)>=1 ? g[3][parseInt(sm[2],10)-1] : null;
      if(!key){ key='d'+ds.id; if(!S.some(s=>s[0]===key)){ S.push([key,sTitle||sname,null,'مستند']); g[3].push(key); } }
      else if(sTitle){ const s=S.find(s=>s[0]===key); if(s) s[1]=sTitle; }
      if(sHidden){ hideS.add(key); return; }
      const add=(ds.files||[]).map(dFile).concat((ds.folders||[]).map(f=>({id:f.id,t:f.name,k:'folder'})));
      if(add.length){ const have=new Set((FILES[key]||[]).map(f=>f.id)); FILES[key]=(FILES[key]||[]).concat(add.filter(f=>!have.has(f.id))); }
    });
  });
  /* الإخفاء بعد الربط علشان الأرقام ما تتلخبطش */
  G.forEach(g=>{ g[3]=g[3].filter(k=>!hideS.has(k)); });
  for(let i=G.length-1;i>=0;i--) if(hideG.has(G[i][0])) G.splice(i,1);
  [...hideS].forEach(k=>delete FILES[k]); [...hideG].forEach(k=>delete GFILES[k]);
  boot();
}
async function loadDrive(){
  if(!SCRIPT_URL || SCRIPT_URL.indexOf('__')===0) return;
  try{ applyDrive(await jsonp(SCRIPT_URL)); }catch(e){ console.warn('تعذر قراءة فولدرات الدرايف', e); }
}
/* ---------- الأحداث ---------- */
addEventListener('hashchange',()=>{route(); scrollTo({top: innerWidth>900 ? document.querySelector('.wrap').offsetTop-10 : document.querySelector('.wrap').offsetTop-60})});
$('main').addEventListener('click',e=>{ const b=e.target.closest('.f'); if(!b) return; const {id,k,u,t,src}=b.dataset;
  if(k==='link'){ open(u,'_blank','noopener'); return; }
  const E=encodeURIComponent(id), abs=src?new URL(src,location.href).href:'';
  const [view,prev] = src ? [abs, (k==='pdf' && navigator.pdfViewerEnabled===false) ? `https://docs.google.com/viewer?embedded=true&url=${encodeURIComponent(abs)}` : abs]
    : k==='canva' ? [u.replace('?embed',''), u]
    : k==='folder' ? [`https://drive.google.com/drive/folders/${E}`,`https://drive.google.com/embeddedfolderview?id=${E}#grid`]
    : k==='yt' ? [`https://youtu.be/${E}`,`https://www.youtube.com/embed/${E}`]
    : [`https://drive.google.com/file/d/${E}/view`,`https://drive.google.com/file/d/${E}/preview`];
  $('dTitle').textContent=t; $('dOpen').href=view; $('dOpen').textContent=k==='yt'?'فتح في يوتيوب':k==='canva'?'فتح في Canva':src?'فتح في صفحة جديدة':'فتح في Drive'; $('dFrame').src=prev; $('dlg').showModal(); });
$('dClose').onclick=()=>{ $('dlg').close(); };
$('dlg').addEventListener('close',()=>{ $('dFrame').src='about:blank'; });
$('openNav').onclick=()=>{ $('side').classList.add('open'); $('closeNav').hidden=false; };
$('closeNav').onclick=()=>{ $('side').classList.remove('open'); $('closeNav').hidden=true; };
boot();
if(location.hash.length>1) setTimeout(()=>document.querySelector('.wrap').scrollIntoView(),60);
(async()=>{ await loadSheet(); await loadDrive(); })();
}
