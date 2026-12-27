/* مخزن الإضافات. نسخة العرض: على جهاز الزائر فقط. النسخة الحقيقية: فولدر درايف مستقل لكل ملف، ورمز مستقل لكل مسؤولة. */
window.Store = (() => {
  const EXT = { pdf: 'pdf', doc: 'doc', docx: 'doc', ppt: 'ppt', pptx: 'ppt', xls: 'xls', xlsx: 'xls', jpg: 'img', jpeg: 'img', png: 'img', webp: 'img', gif: 'img', heic: 'img', mp4: 'vid', mov: 'vid' };
  const ext = n => (String(n).split('.').pop() || '').toLowerCase();
  class Bad extends Error {}
  /* ---- العرض: IndexedDB ---- */
  const DBN = 'enjaz-demo';
  let dbp;
  const db = () => dbp || (dbp = new Promise((ok, no) => {
    const r = indexedDB.open(DBN, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('f', { keyPath: 'id' }); r.result.createObjectStore('t'); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  }));
  const tx = async (s, m, f) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction(s, m), q = f(t.objectStore(s)); t.oncomplete = () => ok(q && q.result); t.onerror = () => no(t.error); }); };
  const urls = new Map();
  const demo = C => ({
    demo: true,
    async list(box) {
      let a = [], text = {};
      try { a = (await tx('f', 'readonly', s => s.getAll())).filter(x => x.box === C.slug + '/' + box); text = await tx('t', 'readonly', s => s.get(C.slug + '/' + box)) || {}; } catch (e) {}
      return { files: a.sort((x, y) => x.at - y.at).map(x => { if (x.blob && !urls.has(x.id)) urls.set(x.id, URL.createObjectURL(x.blob)); return { id: x.id, i: x.i, t: x.t, k: x.k, u: x.blob ? urls.get(x.id) : x.u, n: x.n, at: x.at, own: 1 }; }), text };
    },
    async add(box, i, o) {
      const x = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), box: C.slug + '/' + box, i, t: o.t, at: Date.now() };
      if (o.file) { const e = ext(o.file.name); if (!EXT[e]) throw new Bad('نوع الملف غير مدعوم. ارفعي PDF أو صورة أو ملف أوفيس أو فيديو.'); if (o.file.size > 30 * 1048576) throw new Bad('حجم الملف أكبر من 30 ميجابايت.'); x.k = EXT[e]; x.blob = o.file; x.n = o.file.name; }
      else { x.k = 'link'; x.u = o.u; }
      try { await tx('f', 'readwrite', s => s.put(x)); } catch (e) { throw new Bad('المتصفح لا يسمح بالحفظ على هذا الجهاز. جرّبي من نافذة عادية وليست خاصة.'); }
    },
    async del(box, f) { await tx('f', 'readwrite', s => s.delete(f.id)); },
    async text(box, patch) { const o = await tx('t', 'readonly', s => s.get(C.slug + '/' + box)) || {}; Object.entries(patch).forEach(([k, v]) => { if (v === null) delete o[k]; else o[k] = v; }); await tx('t', 'readwrite', s => s.put(o, C.slug + '/' + box)); },
    async clear() { const a = (await tx('f', 'readonly', s => s.getAll())).filter(x => x.box.startsWith(C.slug + '/')); await tx('f', 'readwrite', s => { a.forEach(x => s.delete(x.id)); }); const k = (await tx('t', 'readonly', s => s.getAllKeys())).filter(x => String(x).startsWith(C.slug + '/')); await tx('t', 'readwrite', s => { k.forEach(x => s.delete(x)); }); }
  });
  /* ---- الحقيقي: سكربت الدرايف ---- */
  const kind = f => EXT[ext(f.name)] || (/pdf/.test(f.mime) ? 'pdf' : /^image/.test(f.mime) ? 'img' : /^video/.test(f.mime) ? 'vid' : 'doc');
  const parse = d => {
    const files = [], ed = d.edits || {}, hide = ed.hide || {}, title = ed.title || {};
    (d.groups || []).forEach(g => {
      const m = String(g.name).match(/^\D*(\d+)/); if (!m) return; const i = +m[1] - 1;
      [...(g.files || []), ...(g.subs || []).flatMap(s => s.files || [])].forEach(f => { if (!hide[f.id]) files.push({ id: f.id, i, t: title[f.id] || String(f.name).replace(/\.[A-Za-z0-9]{2,5}$/, '').replace(/_/g, ' ').trim(), k: kind(f), u: 'https://drive.google.com/file/d/' + f.id + '/preview', th: 'https://drive.google.com/thumbnail?id=' + f.id + '&sz=w600', at: +new Date(f.t) || 0, own: 1, dr: 1 }); });
    });
    Object.entries(ed.links || {}).forEach(([id, l]) => files.push({ id, i: +String(l.k).replace(/\D/g, '') - 1, t: l.t, k: 'link', u: l.u, at: l.at, own: 1 }));
    return { files: files.sort((a, b) => a.at - b.at), text: ed.text || {} };
  };
  const live = (C, token) => {
    const post = async o => { let d; try { const r = await fetch(C.exec, { method: 'POST', body: JSON.stringify({ token, ...o }) }); d = await r.json(); } catch (e) { throw new Bad('تعذر الاتصال. تأكدي من الإنترنت ثم حاولي مرة أخرى.'); } if (!d || !d.ok) { const e = new Bad(d && d.error ? 'لم يتم الحفظ: ' + d.error + '.' : 'حدث خطأ غير متوقع. حاولي مرة أخرى.'); e.code = d && d.code; throw e; } return d; };
    const b64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = () => no(new Bad('تعذرت قراءة الملف من الجهاز.')); r.readAsDataURL(f); });
    return {
      async list(box, root, fresh) { if (token) return parse(await post({ do: fresh ? 'index' : 'load' })); if (!root) return { files: [], text: {} }; const r = await fetch(C.exec + '?root=' + encodeURIComponent(root) + (fresh ? '' : '&fast=1'), { credentials: 'omit' }); return parse(await r.json()); },
      async who() { return (await post({ do: 'load' })).slug; },
      async add(box, i, o) {
        if (o.file) { const e = ext(o.file.name); if (!EXT[e]) throw new Bad('نوع الملف غير مدعوم. ارفعي PDF أو صورة أو ملف أوفيس أو فيديو.'); if (o.file.size > 30 * 1048576) throw new Bad('حجم الملف أكبر من 30 ميجابايت.'); await post({ do: 'upload', g: i + 1, j: 1, gn: o.gn, ln: 'الشواهد', title: o.t, ext: e, data: await b64(o.file) }); }
        else await post({ do: 'save', patch: { links: { [Date.now().toString(36)]: { k: 'i' + (i + 1), t: o.t, u: o.u } } } });
      },
      async del(box, f) { if (f.dr) await post({ do: 'trash', id: f.id }); else await post({ do: 'save', patch: { links: { [f.id]: null } } }); },
      async text(box, patch) { await post({ do: 'save', patch: { text: patch } }); }
    };
  };
  return { open: (C, token) => C.demo ? demo(C) : live(C, token), Bad, EXT, ext };
})();
