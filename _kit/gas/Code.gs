/**
 * ملفات الإنجاز الإلكترونية – سكربت واحد لكل المعلمات
 * ------------------------------------------------------
 * كل معلمة ليها فولدر جوه «ملفات إنجاز في صورة موقع إلكتروني».
 * الموقع بيبعت رقم فولدرها (?root=ID) والسكربت يرجّع ملفاتها.
 * إنشاء فولدر معلمة جديدة: ?action=new&key=المفتاح&name=الاسم
 * مشاركة فولدر مع معلمة:  ?action=share&key=المفتاح&root=ID&email=الإيميل
 * (المفتاح محفوظ في خصائص السكربت ويظهر في السجل عند تشغيل organize)
 */

// ===== الإعدادات =====
const PARENT_NAME   = 'ملفات إنجاز في صورة موقع إلكتروني';
const ROOT_NAME     = 'ملف إنجاز – أحلام عسيري (ارفعي ملفاتك هنا)'; // أول معلمة (الافتراضي لو الموقع ما بعتش root)
const TEACHER_EMAIL = '';
const CACHE_SECONDS = 120;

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
  const cache = CacheService.getScriptCache(), ck = 'idx:' + rootId;
  let json = p.refresh ? null : cache.get(ck);
  if (!json) {
    json = JSON.stringify(buildIndex_(rootId));
    if (json.length < 95000) cache.put(ck, json, CACHE_SECONDS);
  }
  return json;
}

function buildIndex_(id) {
  const root = DriveApp.getFolderById(id);
  const groups = [];
  const mains = root.getFolders();
  while (mains.hasNext()) {
    const m = mains.next();
    const g = { name: m.getName(), id: m.getId(), files: listFiles_(m), subs: [] };
    const subs = m.getFolders();
    while (subs.hasNext()) {
      const s = subs.next();
      g.subs.push({ name: s.getName(), id: s.getId(), files: listFiles_(s), folders: listFolders_(s) });
    }
    g.subs.sort(function (a, b) { return a.name.localeCompare(b.name, 'ar', { numeric: true }); });
    groups.push(g);
  }
  groups.sort(function (a, b) { return a.name.localeCompare(b.name, 'ar', { numeric: true }); });
  return { ok: true, updated: new Date().toISOString(), groups: groups };
}

function listFiles_(folder) {
  const out = [], it = folder.getFiles();
  while (it.hasNext()) {
    const f = it.next();
    if (f.isTrashed()) continue;
    out.push({ id: f.getId(), name: f.getName(), mime: f.getMimeType(), t: f.getDateCreated().getTime() });
  }
  out.sort(function (a, b) { return a.t - b.t; });
  return out;
}

function listFolders_(folder) {
  const out = [], it = folder.getFolders();
  while (it.hasNext()) { const f = it.next(); out.push({ id: f.getId(), name: f.getName() }); }
  return out;
}
