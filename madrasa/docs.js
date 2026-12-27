/* نماذج الشواهد في نسخة العرض: تُرسم داخل الصفحة، ولا توجد ملفات حقيقية */
window.Docs = (C => {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PAL = {
    idara: ['#1D4A86', '#3E72B4', '#F2B34A', '#FAD79B', '#C98718', '#EEF3FA', '#CFDCEC', '#8A560C', '#3E68A0', '#7494BE', '#C6D7EC', '#14263F', '#50617A'],
    taleem: ['#1C7355', '#3F9A7A', '#F0B94F', '#F8DCA2', '#C78E1C', '#EDF6F2', '#CBE2D8', '#76560A', '#3C8568', '#78AC97', '#C4E0D5', '#12302A', '#4C6659'],
    nawatij: ['#9A5E0B', '#C98A2E', '#3E7FA8', '#A9D0E6', '#2A6186', '#FBF5EA', '#EADBC0', '#7A4A06', '#A8752A', '#C4A26B', '#EBDAB8', '#3A2708', '#74603F'],
    beea: ['#A63D2F', '#CC6A5B', '#F0C25A', '#F9E0A4', '#C9942A', '#FBF1EF', '#EDD3CE', '#85550A', '#B85C4F', '#D08F85', '#F0CDC7', '#3E1712', '#7A554F'],
    khotat: ['#6B3566', '#96608F', '#F0A860', '#F8CD9F', '#C87B30', '#F7F2F6', '#E1D3DF', '#8A4A10', '#814E7B', '#A680A1', '#DFCBDC', '#2C122A', '#675063']
  };
  const V = ['--p', '--p2', '--a', '--a2', '--a3', '--w', '--l'];
  const LAND = new Set(['photo', 'cert']);
  const scene = (p, v, t) => `<svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${SCENES[v](p, esc(t || ''))}</svg>`;
  function doc(f, s) {
    const p = PAL[s.d], st = V.map((v, i) => v + ':' + p[i]).join(';');
    const hd = `<div class="dh"><div><b>${esc(C.name)}</b><span>${esc(C.stage)}</span></div><i></i><div><b>${esc(s.t)}</b><span>${esc(f.at || '')}</span></div></div><h4>${esc(f.t)}</h4>`;
    const sg = `<div class="sg"><span>إعداد: ${esc(s.owner)}</span><span>مديرة المدرسة: ${esc(C.head)}</span></div>`, ft = '<div class="df">نموذج للعرض ببيانات افتراضية</div>';
    const W = h => `<div class="pp" style="${st}">${hd}${h}${sg}${ft}</div>`, ul = a => `<ul>${(a || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
    const table = (h, r) => `<table><thead><tr>${h.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${r.map(q => `<tr>${q.map(x => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    switch (f.k) {
      case 'min': return W(`<h5>محاور الاجتماع</h5>${ul(f.x)}<h5>القرارات</h5>${table(['القرار', 'المسؤولة', 'الموعد'], f.r)}<h5>التوصيات</h5><p>تُراجع القرارات في الاجتماع القادم، ويُرفق شاهد التنفيذ مع كل قرار.</p>`);
      case 'plan': return W(`${table(f.h, f.r)}<h5>المتابعة</h5><p>تُراجع الخطة نهاية كل شهر، وتُسجل نسبة التنفيذ وأسباب أي تأخير.</p><h5>ملاحظات</h5><u></u><u></u><u></u>`);
      case 'rep': return W(`<dl>${f.m.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl><h5>ما تم تنفيذه</h5>${ul(f.x)}<h5>صور التنفيذ</h5><div class="im">${f.v.map(v => `<div>${scene(p, v, '')}</div>`).join('')}</div><h5>الأثر</h5><p>قيس الأثر بأداة قصيرة بعد التنفيذ، وأُرفقت النتيجة مع ملف البرنامج.</p>`);
      case 'chart': { const mx = Math.max(...f.c.map(x => x[1])); return W(`<h5>النتائج (بيانات تجريبية)</h5><div class="ch">${f.c.map(([l, v]) => `<div><b>${v}${f.u || ''}</b><i style="height:${Math.round(v / mx * 230)}px"></i><span>${esc(l)}</span></div>`).join('')}</div><h5>قراءة النتائج</h5>${ul(f.x)}<h5>الإجراء القادم</h5><p>تُعرض النتائج على اللجنة المختصة، ويُحدد إجراء واحد لكل فرصة تحسين.</p>`); }
      case 'survey': return W(`<p>${esc(f.x)}</p><div class="sv">${f.r.map(([l, v]) => `<span>${esc(l)}</span><div><i style="width:${v}%"></i></div><b>${v}%</b>`).join('')}</div><h5>الخلاصة</h5><p>تُستخدم النتائج في تحديث خطة الشهر القادم.</p>`);
      case 'check': return W(`<table><thead><tr><th>البند</th><th>الحالة</th><th>الملاحظة</th></tr></thead><tbody>${f.r.map(([a, k, n]) => `<tr><td>${esc(a)}</td><td class="${k ? 'y' : 'n'}">${k ? '✓' : '!'}</td><td>${esc(n)}</td></tr>`).join('')}</tbody></table><h5>الإجراء المتخذ</h5><p>رُفعت الملاحظات إلى الجهة المعنية، وتُراجع خلال أسبوع.</p><u></u><u></u>`);
      case 'letter': return W(f.x.map(x => `<p class="lt">${esc(x)}</p>`).join(''));
      case 'photo': return `<div class="sl" style="${st}">${scene(p, f.v, f.x)}<em>مشهد مرسوم للعرض</em></div>`;
      default: return `<div class="ce" style="${st}"><div><small>شهادة شكر وتقدير</small><p>تُقدَّم إلى</p><h3>${esc(C.name)}</h3><p>${esc(f.x)}</p><i></i></div><em>نموذج للعرض</em></div>`;
    }
  }
  /* المقاس: ورقة 600×848 أو 800×600 تُصغَّر حسب مكانها */
  const size = el => { const c = el.firstElementChild, w = el.clientWidth, h = el.clientHeight; if (!c || !w || !h || !/^(pp|sl|ce)$/.test(c.className)) return; const p = c.classList.contains('pp'), W = p ? 600 : 800, H = p ? 848 : 600, k = el.dataset.fit ? Math.min(w / W, h / H) : Math.max(w / W, p ? 0 : h / H); Object.assign(c.style, { transform: `scale(${k})`, left: (w - W * k) / 2 + 'px', top: (el.dataset.fit || !p ? (h - H * k) / 2 : 0) + 'px', visibility: 'visible' }); };
  const RO = new ResizeObserver(es => es.forEach(e => size(e.target)));
  const scan = n => n.querySelectorAll('.dc').forEach(e => { if (!e._o) { e._o = 1; size(e); RO.observe(e); } });
  return { doc, scan, land: f => LAND.has(f.k), PAL };
})(window.SCHOOL);
