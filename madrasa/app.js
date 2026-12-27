(() => {
const C = window.SCHOOL, $ = (s, e = document) => e.querySelector(s), M = $('#main');
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const S = C.sections, dom = Object.fromEntries(C.domains.map(d => [d.id, d])), col = s => dom[s.d].c;
const hash = () => location.hash.slice(1), at = (location.pathname.match(/\/edit\/?(index\.html)?$/) ? 'edit' : 'site');
const HOME = at === 'edit' ? '../' : './', EDIT = at === 'edit' ? './' : 'edit/';
let toastT; const toast = (t, bad) => { const e = $('#toast'); e.textContent = t; e.className = bad ? 'on bad' : 'on'; clearTimeout(toastT); toastT = setTimeout(() => e.className = '', 2800); };
const nEv = n => n === 0 ? 'لا شواهد بعد' : n === 1 ? 'شاهد واحد' : n === 2 ? 'شاهدان' : n < 11 ? n + ' شواهد' : n + ' شاهدًا';
const nMs = n => n === 1 ? 'ينقصه شاهد' : n === 2 ? 'ينقصه شاهدان' : 'ينقصه ' + n;
const KN = { pdf: 'PDF', doc: 'ملف وورد', ppt: 'عرض تقديمي', xls: 'ملف إكسل', img: 'صورة', vid: 'فيديو', link: 'رابط' };
const when = f => typeof f.at === 'number' && f.at ? new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric' }).format(f.at).replace(/[\u200e\u200f]/g, '').replace(/\s*هـ?$/, '') : (f.at || '');
const num = d => { const m = String(d).split('/').map(Number); return m.length === 3 ? m[2] * 10000 + m[1] * 100 + m[0] : 0; };
/* ---- البيانات: الشواهد المثبتة + ما أضافته المسؤولات ---- */
const ADD = {}; let store = window.Store.open(C, null);
const files = (s, i) => [...(s.items[i].ev || []), ...((ADD[s.id] || []).filter(f => f.i === i))];
const all = s => s.items.flatMap((_, i) => files(s, i).map(f => [f, i]));
const miss = s => s.items.map((it, i) => [it, Math.max(0, it.need - files(s, i).length)]).filter(x => x[1]);
const need = s => s.items.reduce((a, it) => a + it.need, 0), have = s => s.items.reduce((a, it, i) => a + Math.min(it.need, files(s, i).length), 0);
const last = s => all(s).map(x => when(x[0])).sort((a, b) => num(b) - num(a))[0] || '';
async function pull(fresh) { await Promise.all(S.map(async s => { try { ADD[s.id] = (await store.list(s.id, s.root, fresh)).files; } catch (e) {} })); }
/* ---- الرسم ---- */
const qr = t => { const q = qrcode(0, 'M'); q.addData(t); q.make(); const n = q.getModuleCount(); let d = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`; return `<svg class="qr" viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="باركود يفتح هذا الملف"><path fill="#fff" d="M-2-2h${n + 4}v${n + 4}h-${n + 4}z"/><path d="${d}" fill="#15242C"/></svg>`; };
const media = (f, s, big) => { if (!f.own) return Docs.doc(f, s);
  if (f.k === 'img' && !f.dr) return `<img src="${esc(f.u)}" alt="${esc(f.t)}">`; if (f.k === 'vid' && !f.dr) return `<video src="${esc(f.u)}" ${big ? 'controls autoplay' : 'muted preload="metadata"'}></video>`;
  if (!big && f.th) return `<img src="${esc(f.th)}" alt="" loading="lazy" referrerpolicy="no-referrer">`;
  return `<div class="fi">${KN[f.k] || 'ملف'}<small>${esc(f.k === 'link' ? new URL(f.u).hostname.replace('www.', '') : f.n || '')}</small></div>`; };
const card = (s, i, n, sub) => { const f = files(s, i)[n]; return `<button class="ev" style="--c:${col(s)}" data-open="${s.id}/${i}/${n}"><span class="dc">${media(f, s)}</span><span><b>${esc(f.t)}</b><br>${sub || esc(when(f))}${f.own ? ' <span class="new">أضافته المسؤولة</span>' : ''}</span></button>`; };
const shelf = tags => { const D = C.domains; return `<div class="case">${D.map((d, k) => { const a = S.filter(s => s.d === d.id); const rowEnd = k === 1 || k === D.length - 1, pe = k === 0 || k === 2 || k === 4; return `<section class="bay${a.length > 2 ? ' w4' : ''}${rowEnd ? ' e' : ''}${pe ? ' pe' : ''}" style="--c:${d.c}" aria-label="${esc(d.t)}">${a.map(s => { const m = need(s) - have(s), n = all(s).length; return `<a class="box" href="#malaf/${s.id}" style="--f:${Math.min(100, 18 + n * 14)}%"><span class="lb"><b>${esc(s.t)}</b><span>${nEv(n)}</span></span><span class="ring"></span>${tags ? `<span class="tagx${m ? '' : ' ok'}">${m ? `<span class="lg">${nMs(m)}</span><span class="sh">ناقص ${m}</span>` : 'مكتمل'}</span>` : ''}</a>`; }).join('')}<div class="rail"><i></i>${esc(d.t)}</div></section>`; }).join('')}</div>`; };
/* ---- الصفحات ---- */
function home() {
  const n = S.reduce((a, s) => a + all(s).length, 0), nw = S.flatMap(s => s.items.flatMap((_, i) => files(s, i).map((f, k) => ({ s, i, k, d: num(when(f)), f })))).sort((a, b) => b.d - a.d || (b.f.own ? 1 : 0) - (a.f.own ? 1 : 0)).slice(0, 8);
  M.innerHTML = `<div class="lead"><h1 tabindex="-1">ملف شواهد المدرسة</h1><p>${S.length} ملفًا فيها ${n} شاهدًا للعام الدراسي ${esc(C.year)}. اختاري ملفًا من الخزانة لعرض بنوده وشواهده.</p></div>${shelf(false)}
  <section class="sec"><h2>أحدث ما أُضيف</h2><div class="news">${nw.map(x => card(x.s, x.i, x.k, `${esc(x.s.t)}، ${esc(when(x.f))}`)).join('')}</div></section>
  <section class="sec"><h2>للملفات الورقية</h2><p>اطبعي بطاقة لكعب كل ملف في الخزانة، وعليها باركود يفتح نسخته الإلكترونية.</p><p style="margin-top:14px"><a class="btn line" href="#bitaqat">بطاقات الملفات</a></p></section>`;
}
let only = 0;
function board() {
  const full = S.filter(s => !miss(s).length).length, ms = S.reduce((a, s) => a + need(s) - have(s), 0);
  M.innerHTML = `<div class="lead"><h1 tabindex="-1">${full === S.length ? 'كل الملفات مكتملة' : `${full} من ${S.length} ملفًا مكتملة`}</h1><p>${ms ? `بقي ${nEv(ms).replace('شاهد واحد', 'شاهد واحد مطلوب')} حتى تكتمل كل البنود. انسخي تذكيرًا جاهزًا لكل مسؤولة وأرسليه لها.` : 'اكتملت كل الشواهد المطلوبة.'}</p></div>${shelf(true)}
  <section class="sec"><h2>متابعة المسؤولات</h2><div class="tools np"><div class="seg"><button data-only="0" aria-pressed="${!only}">كل الملفات</button><button data-only="1" aria-pressed="${!!only}">الناقص فقط</button></div><button class="btn line" data-print>طباعة المتابعة</button></div>
  <table class="tb"><thead><tr><th>الملف</th><th>المسؤولة</th><th>المكتمل</th><th>آخر إضافة</th><th>الناقص</th><th class="np"></th></tr></thead><tbody>${S.filter(s => !only || miss(s).length).map(s => { const m = miss(s), n = need(s), h = have(s); return `<tr style="--c:${col(s)}"><td><b><a href="#malaf/${s.id}">${esc(s.t)}</a></b><small>${esc(dom[s.d].t)}</small></td><td>${esc(s.owner)}<small>${esc(s.role)}</small></td><td><div class="pr${m.length ? ' no' : ''}"><span>${h} من ${n}</span><div><i style="width:${h / n * 100}%"></i></div></div></td><td class="la"><span class="ml">آخر إضافة </span>${esc(last(s))}</td><td>${m.length ? `<ul class="ms">${m.map(([it, k]) => `<li>${esc(it.t)}${k > 1 ? ` (${k})` : ''}</li>`).join('')}</ul>` : '<span class="done">مكتمل</span>'}</td><td class="np">${m.length ? `<button class="btn line sm" data-remind="${s.id}">نسخ تذكير</button>` : ''}</td></tr>`; }).join('')}</tbody></table></section>`;
}
function section(id) {
  const s = S.find(x => x.id === id); if (!s) return home(); const u = C.url + '#malaf/' + s.id;
  M.innerHTML = `<div class="file"><aside class="cover" style="--c:${col(s)}"><div class="in"><h1 tabindex="-1">${esc(s.t)}</h1><p>${esc(dom[s.d].t)}<br>المسؤولة: ${esc(s.owner)}</p>${qr(u)}<button class="btn line sm" data-copy="${esc(u)}">نسخ رابط الملف</button></div></aside><div><a class="back" href="#">كل الملفات</a>${s.items.map((it, i) => { const f = files(s, i); return `<section class="it"><header><h2>${esc(it.t)}</h2><span>${nEv(f.length)}</span></header>${f.length ? `<div class="grid">${f.map((_, n) => card(s, i, n)).join('')}</div>` : `<p class="none">لم تُضف شواهد لهذا البند بعد.</p>`}</section>`; }).join('')}</div></div>`;
}
function labels() { M.innerHTML = `<div class="lead np"><h1 tabindex="-1">بطاقات الملفات</h1><p>كل بطاقة تُلصق على كعب الملف الورقي، والباركود يفتح الملف نفسه في الموقع. تُطبع على ورق A4، ست بطاقات في الصفحة.</p><p class="tools"><button class="btn" data-print>طباعة البطاقات</button><a class="btn line" href="#">رجوع</a></p></div><div class="labels">${S.map(s => `<div class="lab" style="--c:${col(s)}"><i></i><small>${esc(dom[s.d].t)}</small><b>${esc(s.t)}</b>${qr(C.url + '#malaf/' + s.id)}<span>${esc(C.name)}<br>${esc(C.year)}</span></div>`).join('')}</div>`; }
/* ---- العارض ---- */
let cur; const V = $('#view');
function open(id, i, n) { const s = S.find(x => x.id === id), list = all(s); let k = list.findIndex(([f, j]) => j === i && f === files(s, i)[n]); cur = { s, list, k }; paint(); if (!V.open) V.showModal(); }
function paint() { const { s, list, k } = cur, [f, i] = list[k]; V.innerHTML = `<header><div><b>${esc(f.t)}</b><span>${esc(s.items[i].t)}</span></div>${f.own && f.u ? `<a class="btn sm" href="${esc(f.dr ? f.u.replace('/preview', '/view') : f.u)}" ${f.k === 'link' || f.dr ? 'target="_blank" rel="noopener"' : `download="${esc(f.n || f.t)}"`}>${f.k === 'link' ? 'فتح الرابط' : 'تنزيل'}</a>` : ''}<button class="btn sm x" data-x>إغلاق</button></header><div class="st">${f.dr ? `<iframe src="${esc(f.u)}" title="${esc(f.t)}" allow="autoplay" allowfullscreen></iframe>` : `<div class="dc" data-fit="1">${media(f, s, 1)}</div>`}</div><footer><button class="btn" data-go="-1" ${k ? '' : 'disabled'}>السابق</button><button class="btn" data-go="1" ${k < list.length - 1 ? '' : 'disabled'}>التالي</button></footer>`; Docs.scan(V); }
V.addEventListener('close', () => { V.innerHTML = ''; });
V.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') go(1); if (e.key === 'ArrowRight') go(-1); });
const go = d => { const k = cur.k + d; if (k >= 0 && k < cur.list.length) { cur.k = k; paint(); } };
const copy = async (t, m) => { try { await navigator.clipboard.writeText(t); toast(m); } catch (e) { const d = $('#pop'); d.innerHTML = `<div><h2>انسخي النص</h2><textarea rows="8" style="width:100%;padding:12px;border:1.5px solid var(--steel);border-radius:6px" readonly>${esc(t)}</textarea><button class="btn" data-px>إغلاق</button></div>`; d.showModal(); $('textarea', d).select(); } };
/* ---- صفحة المسؤولة: تضيف في ملفها فقط ---- */
let ME = null;
function pick() { M.innerHTML = `<div class="own"><div class="lead" style="padding:0"><h1 tabindex="-1">صفحة المسؤولة</h1><p>في المدرسة الحقيقية تصل لكل مسؤولة رسالة فيها رابطها الخاص، فيفتح ملفها وحده. جرّبي هنا بدور أي مسؤولة.</p></div><div class="pick">${S.map(s => `<a href="#${s.id}" style="--c:${col(s)}"><b>${esc(s.t)}</b><span>${esc(s.owner)}، ${esc(s.role)}</span></a>`).join('')}</div></div>`; }
function mine() { const s = ME; M.innerHTML = `<div class="own">${C.demo ? '<a class="back" href="#">تغيير المسؤولة</a>' : ''}<div class="oh" style="--c:${col(s)}"><div><h1 tabindex="-1">${esc(s.t)}</h1><p>${esc(s.owner)}، ${esc(s.role)}</p></div><p>${have(s)} من ${need(s)} شواهد مطلوبة</p></div>
  ${s.items.map((it, i) => { const f = files(s, i), m = Math.max(0, it.need - f.length); return `<section class="oi"><div><h2>${esc(it.t)}</h2><p class="n${m ? ' no' : ''}">${m ? `المطلوب ${nEv(it.need)}، ${nMs(m).replace('ينقصه', 'وينقص')}` : `مكتمل، ${nEv(f.length)}`}</p></div><button class="btn" data-add="${i}">إضافة شاهد</button>${f.length ? `<ul>${f.map((x, n) => `<li><span>${esc(x.t)}<small>${x.own ? KN[x.k] + '، أضيف ' : ''}${esc(when(x))}</small></span><button data-open="${s.id}/${i}/${n}">عرض</button>${x.own ? `<button class="rd" data-del="${esc(x.id)}">حذف</button>` : ''}</li>`).join('')}</ul>` : ''}</section>`; }).join('')}
  <p class="tools"><a class="btn line" href="${HOME}#malaf/${s.id}">شاهدي ملفك في الموقع</a></p></div>`; }
function form(i) { const it = ME.items[i], d = $('#pop'); d.innerHTML = `<form><h2>إضافة شاهد: ${esc(it.t)}</h2><div class="two"><label><input type="radio" name="w" value="f" checked>ملف أو صورة</label><label><input type="radio" name="w" value="l">رابط</label></div>
  <label class="drop" data-f><span>اختاري ملفًا من جهازك</span><input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp4,.mov,image/*"></label><label class="fld" data-l hidden>الرابط<input type="url" inputmode="url" dir="ltr" placeholder="https://"></label>
  <label class="fld">عنوان الشاهد<input name="t" maxlength="120" autocomplete="off"><small>لا تضعي أسماء الطالبات أو بياناتهن.</small></label><p class="err" role="alert" hidden></p><div class="acts"><button class="btn" type="submit">إضافة</button><button class="btn line" type="button" data-px>إلغاء</button></div></form>`;
  const F = $('form', d), fi = $('[type=file]', d), ti = $('[name=t]', d), er = $('.err', d), say = t => { er.textContent = t; er.hidden = !t; };
  F.addEventListener('change', e => { say(''); const l = F.w.value === 'l'; $('[data-f]', d).hidden = l; $('[data-l]', d).hidden = !l; if (e.target === fi && fi.files[0]) { $('[data-f] span', d).textContent = fi.files[0].name; if (!ti.value) ti.value = fi.files[0].name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim(); } });
  F.onsubmit = async e => { e.preventDefault(); say(''); const l = F.w.value === 'l', u = $('[data-l] input', d).value.trim(), o = { t: ti.value.trim(), gn: it.t };
    if (l) { if (!/^https:\/\/[^\s"'<>]+\.[^\s"'<>]+$/i.test(u)) return say('اكتبي الرابط كاملًا، ويبدأ بـ https://'); o.u = u; } else { if (!fi.files[0]) return say('اختاري الملف أولًا.'); o.file = fi.files[0]; }
    if (!o.t) return say('اكتبي عنوان الشاهد.'); const b = $('[type=submit]', d); b.disabled = true; b.textContent = 'يُضاف…';
    try { await store.add(ME.id, i, o); await pullMe(1); d.close(); mine(); toast('أُضيف الشاهد'); } catch (x) { say(x instanceof Store.Bad ? x.message : 'لم يُضف الشاهد. حاولي مرة أخرى.'); b.disabled = false; b.textContent = 'إضافة'; } };
  d.showModal(); }
const pullMe = async fresh => { ADD[ME.id] = (await store.list(ME.id, ME.root, fresh)).files; };
/* ---- التشغيل ---- */
function chrome() {
  const h = hash(), r = at === 'edit' ? 2 : h === 'lawha' ? 1 : 0;
  $('.top').innerHTML = `<a href="${HOME}"><b>${esc(C.name)}</b><span>${esc(C.stage)}، ${esc(C.year)}</span></a>${C.demo ? `<nav class="role" aria-label="شاهدي الموقع بدور">${[['الزائرة', HOME], ['المديرة', HOME + '#lawha'], ['المسؤولة', EDIT]].map(([t, u], i) => `<a href="${u}"${i === r ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>` : ''}`;
  if (C.demo && !$('#bar')) { const b = document.createElement('aside'); b.id = 'bar'; b.innerHTML = `<p>${at === 'edit' ? 'نسخة عرض: ما تضيفينه يبقى على جهازك أنتِ فقط.' : 'نسخة عرض من إنجاز بلس بمدرسة افتراضية.'}</p><a class="btn" target="_blank" rel="noopener" href="${C.order}?text=${encodeURIComponent('السلام عليكم، شاهدت نسخة عرض ملف شواهد المدرسة، وأرغب في معرفة السعر لمدرستنا.')}">اطلبي السعر</a>`; document.body.append(b); }
}
let first = 1;
function route() {
  if ($('#pop').open) $('#pop').close(); if (V.open) V.close(); chrome(); const h = hash();
  if (at === 'edit') { if (C.demo) { ME = S.find(s => s.id === h) || null; ME ? mine() : pick(); } else mine(); }
  else if (h === 'lawha') board(); else if (h === 'bitaqat') labels(); else if (h.startsWith('malaf/')) section(h.split('/')[1]); else home();
  Docs.scan(M); document.title = ($('h1', M) || {}).textContent + ' | ' + C.name; if (!first) { scrollTo(0, 0); $('h1', M).focus({ preventScroll: true }); } first = 0;
}
document.addEventListener('click', async e => {
  const q = s => e.target.closest(s); let b;
  if (b = q('[data-open]')) { const [a, i, n] = b.dataset.open.split('/'); open(a, +i, +n); }
  else if (q('[data-x]')) V.close(); else if (q('[data-px]')) $('#pop').close(); else if (b = q('[data-go]')) go(+b.dataset.go);
  else if (b = q('[data-only]')) { only = +b.dataset.only; const y = scrollY; board(); scrollTo(0, y); } else if (q('[data-print]')) print();
  else if (b = q('[data-copy]')) copy(b.dataset.copy, 'نُسخ رابط الملف');
  else if (b = q('[data-remind]')) { const s = S.find(x => x.id === b.dataset.remind); copy(`السلام عليكم ${s.owner.replace(/^أ\.\s*/, 'أستاذة ')}،\nشكرًا لجهودك في ملف «${s.t}». بقي لاكتماله:\n${miss(s).map(([it, k]) => `- ${it.t}: ${nEv(k)}`).join('\n')}\nيمكنك الإضافة من رابطك الخاص مباشرة، ولو احتجتِ مساعدة فأخبريني.`, 'نُسخ التذكير'); }
  else if (b = q('[data-add]')) form(+b.dataset.add);
  else if (b = q('[data-del]')) { const f = (ADD[ME.id] || []).find(x => x.id === b.dataset.del), d = $('#pop'); d.innerHTML = `<div><h2>حذف «${esc(f.t)}»؟</h2><p>يُحذف من ملفك ومن الموقع.</p><div class="acts"><button class="btn" style="background:var(--red)" id="yes">نعم، احذفيه</button><button class="btn line" data-px>إلغاء</button></div></div>`; d.showModal(); $('#yes').onclick = async () => { try { await store.del(ME.id, f); await pullMe(1); d.close(); mine(); toast('حُذف الشاهد'); } catch (x) { d.close(); toast('لم يُحذف. حاولي مرة أخرى.', 1); } }; }
  else if (e.target === $('#pop')) $('#pop').close();
});
(async () => {
  if (at === 'edit' && !C.demo) { const [id, tok] = hash().split('.'); const s = S.find(x => x.id === id); try { store = Store.open(C, tok); if (!s || (await store.who()) !== C.slug + '--' + id) throw 0; ME = s; await pullMe(); } catch (e) { chrome(); M.innerHTML = `<div class="own"><h1>هذا الرابط لا يعمل</h1><p>قد يكون ناقصًا أو تغيّر. افتحيه كاملًا كما وصلك، أو اطلبي رابطًا جديدًا من إدارة المدرسة.</p></div>`; return; } route(); return; }
  addEventListener('hashchange', route);
  if (C.demo) { await pull(); route(); } else { route(); await pull(); route(); pull(1).then(() => { if (!V.open) route(); }); }
})();
})();
