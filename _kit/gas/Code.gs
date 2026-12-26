/**
 * ملفات الإنجاز الإلكترونية – سكربت واحد لكل المعلمات
 * ------------------------------------------------------
 * كل معلمة ليها فولدر جوه «ملفات إنجاز في صورة موقع إلكتروني».
 * الموقع بيبعت رقم فولدرها (?root=ID) والسكربت يرجّع ملفاتها.
 * إنشاء فولدر معلمة جديدة: ?action=new&key=المفتاح&name=الاسم
 * مشاركة فولدر مع معلمة:  ?action=share&key=المفتاح&root=ID&email=الإيميل
 * لينك التعديل لمعلمة:   ?action=link&key=المفتاح&root=ID&slug=اسم-الموقع   (زوّد &renew=1 لتغيير اللينك وإلغاء القديم)
 * (المفتاح محفوظ في خصائص السكربت ويظهر في السجل عند تشغيل organize)
 */

// ===== الإعدادات =====
const PARENT_NAME   = 'ملفات إنجاز في صورة موقع إلكتروني';
const ROOT_NAME     = 'ملف إنجاز – أحلام عسيري (ارفعي ملفاتك هنا)'; // أول معلمة (الافتراضي لو الموقع ما بعتش root)
const TEACHER_EMAIL = '';
const CACHE_SECONDS = 120;
const OLD_SECONDS   = 21600; // نسخة احتياطية من الفهرس تفتح بسرعة لحد ما الجديد يجهز
const EDIT_PAGE     = 'https://tt904497-ai.github.io/teachers/edit/';
const EDIT_FILE     = 'تعديلات الموقع (لا تحذفي هذا الملف).json';
const MAX_MB        = 30;

// ===== هيكل الفولدرات (نفس بنود الموقع) =====
const STRUCTURE = [
 [
  "01- ملف الإنجاز (الإلكتروني)",
  [
   "01.1 المقدمة",
   "01.2 السيرة الذاتية",
   "01.3 الهدف من ملف الإنجاز",
   "01.4 الرؤية والرسالة",
   "01.5 سياسة التعليم في المملكة العربية السعودية",
   "01.6 ميثاق أخلاقيات مهنة التعليم",
   "01.7 مدونة السلوك الوظيفي",
   "01.8 الخاتمة"
  ]
 ],
 [
  "02- أداء الواجبات الوظيفية",
  [
   "02.1 المشاركة في عضوية اللجان أو المجالس المدرسية وتنفيذ التوصيات",
   "02.2 المشاركة في تنفيذ برامج ومشاريع الخطة التشغيلية وتوثيقها",
   "02.3 المشاركة في تنفيذ المبادرات وتوثيقها",
   "02.4 المشاركة في تنفيذ الأنشطة غير الصفية وتوثيقها",
   "02.5 تأدية الحصص وفق الجدول",
   "02.6 المشاركة في الإشراف والمناوبة",
   "02.7 تفعيل الدور الهام في متابعة الطالبات خلال الطابور الصباحي",
   "02.8 تفعيل آلية حصص الانتظار وتوثيقها"
  ]
 ],
 [
  "03- التفاعل مع المجتمع المحلي",
  [
   "03.1 المشاركات في مجتمعات التعلم المهنية",
   "03.2 تبادل الزيارات",
   "03.3 الدروس التطبيقية",
   "03.4 حضور الدورات",
   "03.5 حضور الورش التدريبية"
  ]
 ],
 [
  "04- التفاعل مع أولياء الأمور",
  [
   "04.1 التواصل مع أولياء الأمور",
   "04.2 تزويد أولياء الأمور بمستويات الطالبات"
  ]
 ],
 [
  "05- التنوع في استراتيجيات التدريس",
  [
   "05.1 استخدام استراتيجيات متنوعة"
  ]
 ],
 [
  "06- تحسين نتائج المتعلمات",
  [
   "06.1 معالجة الفاقد التعليمي",
   "06.2 خطط علاجية للطالبات الضعيفات",
   "06.3 خطط إثرائية للمتميزات",
   "06.4 تكريم الطالبات المتميزات"
  ]
 ],
 [
  "07- إعداد وتنفيذ خطة التعلم",
  [
   "07.1 توزيع المنهج",
   "07.2 الخطط الأسبوعية",
   "07.3 التقويم الدراسي",
   "07.4 أهداف المادة",
   "07.5 مهارات المادة",
   "07.6 إعداد الواجبات والاختبارات",
   "07.7 تنفيذ الدروس",
   "07.8 عروض البوربوينت",
   "07.9 حصص القدرات"
  ]
 ],
 [
  "08- توظيف تقنيات ووسائل التعليم المناسبة",
  [
   "08.1 دمج التقنية في التعليم",
   "08.2 التنوع في الوسائل التعليمية – أوراق العمل",
   "08.3 التهيئة النفسية والتحفيز المعنوي للطالبات (بطاقات – شهادات – ستكرات)",
   "08.4 توفير متطلبات الدرس"
  ]
 ],
 [
  "09- الإدارة الصفية",
  [
   "09.1 ضبط سلوك الطالبات وشد انتباههن (استخدام سجل السلوك)",
   "09.2 متابعة الحضور والغياب",
   "09.3 الالتزام بالمحافظة على نظام الحصة الدراسية",
   "09.4 متابعة وتنفيذ اللائحة الخاصة بانضباط الطالبات",
   "09.5 تنسيق الفصل وترتيبه"
  ]
 ],
 [
  "10- تحليل نتائج المتعلمات وتشخيص مستوياتهن",
  [
   "10.1 تحليل نتائج الاختبارات",
   "10.2 تصنيف الطالبات حسب النتائج",
   "10.3 معالجة الفاقد التعليمي (التشخيص)",
   "10.4 تحديد نقاط القوة والضعف"
  ]
 ],
 [
  "11- تنوع أساليب التقويم",
  [
   "11.1 تطبيق اختبارات ورقية وإلكترونية",
   "11.2 المشاريع الطلابية",
   "11.3 ملف إنجاز الطالبات (إلكتروني – ورقي)",
   "11.4 متابعة دخول الطالبات لمنصة فيوكلاس (مدرستي) وتوثيق ذلك",
   "11.5 متابعة منجزات الطالبات وتصحيحها (إلكتروني – ورقي)"
  ]
 ],
 [
  "12- إنجازات وشهادات",
  [
   "12.1 شهادات الشكر",
   "12.2 الإنتاج المعرفي"
  ]
 ]
];

// ===== 1) إنشاء الفولدرات – تتشغل مرة واحدة =====
function setup() {
  const props = PropertiesService.getScriptProperties();
  let root;
  const savedId = props.getProperty('ROOT_ID');
  if (savedId) { try { root = DriveApp.getFolderById(savedId); } catch (e) { root = null; } }
  if (!root) {
    const found = DriveApp.getFoldersByName(ROOT_NAME);
    root = found.hasNext() ? found.next() : DriveApp.createFolder(ROOT_NAME);
  }
  props.setProperty('ROOT_ID', root.getId());
  try { root.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); }
  catch (e) { Logger.log('تنبيه: لم يتم تغيير المشاركة تلقائيًا، اجعل الفولدر "أي شخص لديه الرابط" يدويًا.'); }
  if (TEACHER_EMAIL) { try { root.addEditor(TEACHER_EMAIL); } catch (e) { Logger.log('تعذر إضافة المعلمة: ' + e); } }

  STRUCTURE.forEach(function (g) {
    const main = getOrCreate_(root, g[0]);
    g[1].forEach(function (sub) { getOrCreate_(main, sub); });
  });
  CacheService.getScriptCache().remove('idx:' + root.getId());
  Logger.log('✅ تم إنشاء الفولدرات. رابط الفولدر الرئيسي:');
  Logger.log(root.getUrl());
}

function getOrCreate_(parent, name) {
  const it = parent.getFoldersByName(name);
  return it.hasNext() ? it.next() : parent.createFolder(name);
}

// ===== تنظيم: فولدر أب واحد لكل المعلمات (تتشغل مرة واحدة) =====
function organize() {
  const props = PropertiesService.getScriptProperties();
  const parent = parent_();
  const rid = props.getProperty('ROOT_ID');
  if (rid) {
    const r = DriveApp.getFolderById(rid);
    if (!isChildOf_(r, parent.getId())) r.moveTo(parent);
  }
  if (!props.getProperty('SETUP_KEY')) props.setProperty('SETUP_KEY', Utilities.getUuid().replace(/-/g, '').slice(0, 20));
  Logger.log('الفولدر الأب: ' + parent.getUrl());
  Logger.log('KEY=' + props.getProperty('SETUP_KEY'));
}

function parent_() {
  const props = PropertiesService.getScriptProperties();
  let p = null;
  const pid = props.getProperty('PARENT_ID');
  if (pid) { try { p = DriveApp.getFolderById(pid); if (p.isTrashed()) p = null; } catch (e) { p = null; } }
  if (!p) {
    const it = DriveApp.getRootFolder().getFoldersByName(PARENT_NAME);
    p = it.hasNext() ? it.next() : DriveApp.createFolder(PARENT_NAME);
    props.setProperty('PARENT_ID', p.getId());
  }
  return p;
}

function isChildOf_(folder, parentId) {
  const ps = folder.getParents();
  while (ps.hasNext()) if (ps.next().getId() === parentId) return true;
  return false;
}

// ===== فولدر معلمة جديدة بالبنود =====
function newTeacher_(name, structure, email) {
  const parent = parent_();
  const root = getOrCreate_(parent, name);
  try { root.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW); } catch (e) {}
  (structure || STRUCTURE).forEach(function (g) {
    const main = getOrCreate_(root, g[0]);
    (g[1] || []).forEach(function (sub) { getOrCreate_(main, sub); });
  });
  if (email) root.addEditor(email);
  return { ok: true, id: root.getId(), url: root.getUrl(), name: root.getName() };
}

// ===== الموقع بيسأل هنا =====
function doGet(e) {
  const p = (e && e.parameter) || {};
  let out;
  try { out = route_(p); } catch (err) { out = JSON.stringify({ ok: false, error: String(err) }); }
  const cb = String(p.callback || '').replace(/[^\w.$]/g, '');
  if (cb) return ContentService.createTextOutput(cb + '(' + out + ');').setMimeType(ContentService.MimeType.JAVASCRIPT);
  return ContentService.createTextOutput(out).setMimeType(ContentService.MimeType.JSON);
}

function route_(p) {
  const props = PropertiesService.getScriptProperties();
  if (p.action) {
    const key = props.getProperty('SETUP_KEY');
    if (!key || p.key !== key) return JSON.stringify({ ok: false, error: 'مفتاح غير صحيح' });
    if (p.action === 'new') {
      const name = String(p.name || '').trim();
      if (!name) return JSON.stringify({ ok: false, error: 'name مطلوب' });
      const st = p.structure ? JSON.parse(p.structure) : null;
      return JSON.stringify(newTeacher_(name, st, p.email || ''));
    }
    if (p.action === 'share') {
      const f = DriveApp.getFolderById(p.root);
      if (!isChildOf_(f, parent_().getId())) return JSON.stringify({ ok: false, error: 'الفولدر مش جوه الفولدر الأب' });
      f.addEditor(String(p.email));
      return JSON.stringify({ ok: true });
    }
    if (p.action === 'link') {
      const f = DriveApp.getFolderById(p.root);
      if (!isChildOf_(f, parent_().getId())) return JSON.stringify({ ok: false, error: 'الفولدر مش جوه الفولدر الأب' });
      const slug = String(p.slug || '').replace(/[^\w-]/g, '');
      if (!slug) return JSON.stringify({ ok: false, error: 'slug مطلوب' });
      return JSON.stringify({ ok: true, link: EDIT_PAGE + '#' + slug + '.' + editToken_(f.getId(), slug, !!p.renew) });
    }
    if (p.action === 'list') {
      const it = parent_().getFolders(), arr = [];
      while (it.hasNext()) { const f = it.next(); arr.push({ id: f.getId(), name: f.getName() }); }
      return JSON.stringify({ ok: true, folders: arr });
    }
    return JSON.stringify({ ok: false, error: 'action غير معروف' });
  }
  let rootId = props.getProperty('ROOT_ID');
  if (p.root) {
    const f = DriveApp.getFolderById(p.root);
    if (!isChildOf_(f, parent_().getId())) return JSON.stringify({ ok: false, error: 'فولدر غير مسموح' });
    rootId = f.getId();
  }
  if (!rootId) return JSON.stringify({ ok: false, error: 'لا يوجد فولدر' });
  const cache = CacheService.getScriptCache();
  let json = p.refresh ? null : cache.get('idx:' + rootId);
  if (!json && p.fast) { json = cache.get('old:' + rootId); if (json) return json.replace('{"ok":true', '{"ok":true,"stale":1'); }
  return json || putIndex_(rootId, buildIndex_(rootId));
}

function putIndex_(id, d) {
  const json = JSON.stringify(d), cache = CacheService.getScriptCache();
  try { cache.put('idx:' + id, json, CACHE_SECONDS); cache.put('old:' + id, json, OLD_SECONDS); } catch (err) { /* أكبر من حد الكاش: يتقري من الدرايف كل مرة */ }
  return json;
}

// بعد تعديل من صفحة المعلمة: يتعدل الفهرس المحفوظ بدل قراءة الدرايف كله من جديد
function touchIndex_(id, change) {
  const cache = CacheService.getScriptCache(), json = cache.get('old:' + id);
  if (!json) { cache.remove('idx:' + id); return; }
  const d = JSON.parse(json); change(d); putIndex_(id, d);
}

function buildIndex_(id) {
  const root = DriveApp.getFolderById(id);
  const groups = [], ids = [], subIds = [];
  const mains = root.getFolders();
  while (mains.hasNext()) {
    const m = mains.next();
    const g = { name: m.getName(), id: m.getId(), files: [], subs: [] };
    ids.push(g.id);
    const subs = m.getFolders();
    while (subs.hasNext()) { const s = subs.next(), o = { name: s.getName(), id: s.getId(), files: [], folders: [] }; ids.push(o.id); subIds.push(o.id); g.subs.push(o); }
    g.subs.sort(function (a, b) { return a.name.localeCompare(b.name, 'ar', { numeric: true }); });
    groups.push(g);
  }
  groups.sort(function (a, b) { return a.name.localeCompare(b.name, 'ar', { numeric: true }); });
  const files = inFolders_(ids, 'searchFiles'), folders = files && inFolders_(subIds, 'searchFolders');
  groups.forEach(function (g) {
    g.files = files ? sortFiles_(files[g.id] || []) : listFiles_(DriveApp.getFolderById(g.id));
    g.subs.forEach(function (s) {
      const f = files && folders ? null : DriveApp.getFolderById(s.id);
      s.files = f ? listFiles_(f) : sortFiles_(files[s.id] || []);
      s.folders = f ? listFolders_(f) : (folders[s.id] || []).map(function (x) { return { id: x.getId(), name: x.getName() }; });
    });
  });
  return { ok: true, updated: new Date().toISOString(), groups: groups, edits: readEdits_(root) };
}

// كل محتوى الفولدرات ببحث واحد بدل ما يفتحها واحد واحد. ولو الملفات كتير أو البحث فشل يرجّع null ونقرأ بالطريقة العادية
function inFolders_(ids, how) {
  const out = {};
  try {
    for (let i = 0; i < ids.length; i += 40) {
      const it = DriveApp[how]('(' + ids.slice(i, i + 40).map(function (x) { return "'" + x + "' in parents"; }).join(' or ') + ') and trashed = false');
      let n = 0;
      while (it.hasNext()) {
        if (++n > 80) return null;
        const f = it.next(), ps = f.getParents();
        while (ps.hasNext()) { const p = ps.next().getId(); if (ids.indexOf(p) >= 0) (out[p] = out[p] || []).push(f); }
      }
    }
  } catch (err) { return null; }
  return out;
}

function info_(f) { return { id: f.getId(), name: f.getName(), mime: f.getMimeType(), t: f.getDateCreated().getTime() }; }
function sortFiles_(a) { return a.map(info_).sort(function (x, y) { return x.t - y.t; }); }

function listFiles_(folder) {
  const out = [], it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    if (f.isTrashed()) continue;
    out.push(info_(f));
  }
  out.sort(function (a, b) { return a.t - b.t; });
  return out;
}

function listFolders_(folder) {
  const out = [], it = folder.getFolders();
  while (it.hasNext()) { const f = it.next(); out.push({ id: f.getId(), name: f.getName() }); }
  return out;
}

// ===== صفحة التعديل: كل معلمة ليها لينك خاص =====
// اللينك فيه رمز سري، والرمز مربوط بفولدر المعلمة وحدها، فما يقدرش يوصل لفولدر غيرها.
function editToken_(rootId, slug, renew) {
  const props = PropertiesService.getScriptProperties();
  const old = props.getProperty('E_' + rootId);
  if (old && !renew) { props.setProperty('T_' + old, JSON.stringify({ r: rootId, s: slug })); return old; }
  if (old) props.deleteProperty('T_' + old);
  const t = (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g, '').slice(4, 28);
  props.setProperty('T_' + t, JSON.stringify({ r: rootId, s: slug }));
  props.setProperty('E_' + rootId, t);
  return t;
}

function doPost(e) {
  let out;
  try { out = edit_(JSON.parse(e.postData.contents)); }
  catch (err) { out = { ok: false, error: String((err && err.message) || err) }; }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}

function edit_(q) {
  const t = String(q.token || '').replace(/[^\w]/g, '');
  const w = t.length > 15 && PropertiesService.getScriptProperties().getProperty('T_' + t);
  if (!w) return { ok: false, code: 'link', error: 'اللينك غير صالح' };
  const who = JSON.parse(w), root = DriveApp.getFolderById(who.r);
  if (q.do === 'load') { // السريع: التعديلات فورًا، والملفات من النسخة المحفوظة إن وُجدت
    const old = CacheService.getScriptCache().get('old:' + who.r), d = old ? JSON.parse(old) : { ok: true, groups: [], part: 1 };
    if (!old) d.edits = readEdits_(root);
    d.slug = who.s; d.maxMb = MAX_MB; return d;
  }
  if (q.do === 'index')  { const d = buildIndex_(who.r); putIndex_(who.r, d); return d; }
  if (q.do === 'save')   { const e = saveEdits_(root, q.patch || {}); touchIndex_(who.r, function (d) { d.edits = e; }); return { ok: true, edits: e }; }
  if (q.do === 'upload') {
    const u = upload_(root, q);
    touchIndex_(who.r, function (d) { let hit = 0; d.groups.forEach(function (g) { g.subs.forEach(function (s) { if (s.id === u.sub) { s.files.push(u.file); hit = 1; } }); }); if (!hit) d.groups = buildIndex_(who.r).groups; });
    return { ok: true, file: u.file };
  }
  if (q.do === 'trash') {
    const id = String(q.id || ''); trash_(root, id);
    touchIndex_(who.r, function (d) { d.groups.forEach(function (g) { g.subs.forEach(function (s) { s.files = s.files.filter(function (f) { return f.id !== id; }); }); }); });
    return { ok: true };
  }
  return { ok: false, error: 'طلب غير معروف' };
}

const TYPES = {
  pdf: 'application/pdf', jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif', heic: 'image/heic',
  doc: 'application/msword', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ppt: 'application/vnd.ms-powerpoint', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  xls: 'application/vnd.ms-excel', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  mp4: 'video/mp4', mov: 'video/quicktime'
};

function upload_(root, q) {
  const ext = String(q.ext || '').toLowerCase(), title = clean_(q.title, 180).replace(/[\\\/]/g, '-');
  if (!TYPES[ext]) throw new Error('نوع الملف غير مدعوم');
  if (!title) throw new Error('العنوان مطلوب');
  const data = String(q.data || '');
  if (!data) throw new Error('الملف فارغ');
  if (data.length * 0.75 > MAX_MB * 1048576) throw new Error('حجم الملف أكبر من ' + MAX_MB + ' ميجابايت');
  const folder = leafFolder_(root, +q.g, +q.j, q.gn, q.ln);
  const f = folder.createFile(Utilities.newBlob(Utilities.base64Decode(data), TYPES[ext], title + '.' + ext));
  return { file: info_(f), sub: folder.getId() };
}

// فولدر البند: بالرقم زي «03.4 …»، ولو مش موجود يتعمل
function leafFolder_(root, g, j, gn, ln) {
  if (!(g >= 1 && g <= 40 && j >= 1 && j <= 40)) throw new Error('البند غير معروف');
  const pad = function (n) { return (n < 10 ? '0' : '') + n; };
  const find = function (parent, re) { const it = parent.getFolders(); while (it.hasNext()) { const f = it.next(); if (re.test(f.getName())) return f; } return null; };
  const main = find(root, new RegExp('^\\s*(?:مخفي\\s*[-–:_]?\\s*)?0*' + g + '\\s*[-–.)_]')) || root.createFolder(pad(g) + '- ' + clean_(gn, 120));
  return find(main, new RegExp('^\\s*(?:مخفي\\s*[-–:_]?\\s*)?0*' + g + '\\s*[.\\-_]\\s*0*' + j + '(?!\\d)')) || main.createFolder(pad(g) + '.' + j + ' ' + clean_(ln, 120));
}

function trash_(root, id) {
  const f = DriveApp.getFileById(id);
  if (!inside_(f, root.getId(), 4)) throw new Error('الملف ليس في هذا الملف');
  f.setTrashed(true); // يفضل في سلة المحذوفات ٣٠ يوم
}

function inside_(x, rootId, depth) {
  const ps = x.getParents();
  while (ps.hasNext()) { const p = ps.next(); if (p.getId() === rootId || (depth > 1 && inside_(p, rootId, depth - 1))) return true; }
  return false;
}

function editsFile_(root) { const it = root.getFilesByName(EDIT_FILE); return it.hasNext() ? it.next() : null; }

function readEdits_(root) {
  const f = editsFile_(root);
  if (!f) return null;
  try { return JSON.parse(f.getBlob().getDataAsString('UTF-8')); } catch (e) { return null; }
}

// التعديل بيوصل كأجزاء: {text:{cv:{…}}, title:{رقم الشاهد:العنوان}, hide:{رقم الشاهد:1}, links:{رقم:{k,t,u,at}}}، وقيمة null ترجّع الأصل
function saveEdits_(root, patch) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const f = editsFile_(root), d = (f && readEdits_(root)) || {};
    if (f && !Object.keys(d).length && f.getSize() > 2) throw new Error('تعذرت قراءة التعديلات السابقة، حاولي مرة أخرى');
    ['text', 'title', 'hide', 'links'].forEach(function (a) {
      const b = patch[a];
      if (!b) return;
      d[a] = d[a] || {};
      Object.keys(b).forEach(function (k) {
        if (!/^[\w-]{1,140}$/.test(k) || k.slice(0, 2) === '__') return;
        const v = b[k];
        if (v === null) { delete d[a][k]; return; }
        if (a === 'title') d[a][k] = clean_(v, 180);
        else if (a === 'hide') d[a][k] = 1;
        else if (a === 'links') { if (/^https:\/\/[^\s"'<>]+$/i.test(String(v.u))) d[a][k] = { k: clean_(v.k, 40), t: clean_(v.t, 180), u: String(v.u).slice(0, 900), at: Date.now() }; }
        else d[a][k] = v;
      });
    });
    d.v = 1; d.at = Date.now();
    const json = JSON.stringify(d);
    if (json.length > 60000) throw new Error('النص أطول من المسموح');
    if (f) f.setContent(json); else root.createFile(EDIT_FILE, json, 'application/json');
    return d;
  } finally { lock.releaseLock(); }
}

function clean_(s, n) { return String(s == null ? '' : s).replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, n); }
