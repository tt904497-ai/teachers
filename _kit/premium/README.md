# النسخة الفاخرة من ملف الإنجاز

حرف المادة يُرسم من نقاط، وكل نقطة ملف حقيقي. المثال المنشور: `teachers/ahlam/`.

1. انسخ `_kit` لمجلد شغل، وجهّز بيانات المعلمة كالمعتاد (`build.py` يكتب `defaults.json`، و`script_url.txt` فيه `<exec>?root=<رقم فولدرها>`).
2. في `premium/`: عدّل `config.json` (الاسم، المدرسة، المديرة، `url`، `glyph` و`glyphName` حرف المادة، `base` مسار الملفات المحلية، `shelf` الأعمال البارزة: [مفتاح البند، ترتيب الملف]).
3. `npm i` ثم `python3 make.py` (يكتب site/data.js وindex.html وmanifest وخط الحرف).
4. شغّل خادمًا محليًا يعرض `site` على `/teachers/ahlam/` بمنفذ 8123 ثم `python3 art.py` (صورة المشاركة والأيقونات).
5. انسخ `site/` إلى `teachers/<الاسم>/` وادفع.

**فحص المعاينات:** انسخ `check.html` مؤقتًا داخل مجلد الموقع وافتحه بعد النشر؛ يعرض ملفات الأوفيس الأكبر من حد معاينة درايف. ضع أرقامها في `big.txt` وأعد `make.py`، ثم احذف الصفحة.

## نسخة العرض (teachers/demo)
معلمة ومدرسة افتراضيتان، و253 شاهدًا تجريبيًا تُرسم داخل الصفحة (demo.js)، بلا أي ملفات أو أسماء حقيقية.
- البناء: `python3 demo/build.py` ثم `python3 demo/art.py`، والناتج في `dsite/`.
- رابط مخصص: `teachers/demo/#for/<الاسم>/<المادة>/<اللون>`؛ المواد: math arabic science english islamic social digital art kids، والألوان: nili zumurrud annab layl.
- أشكال رموز المواد (`SHAPES`) والألوان (`THEME` وdemo.css) تصلح لمواقع المعلمات الحقيقية أيضًا.

## شواهد محلية (local) – مثال: teachers/amal
لما الملفات ما تكونش على درايف المعلمة (زي OneDrive الوزارة): الصفحات تتحول صور webp داخل مجلد الموقع، ومعاها PDF للتنزيل.
- `local/spec.py`: كل شاهد: البند، العنوان، صفحاته، وأماكن التغطية (أسماء الطالبات، رقم الهوية) بنسب مئوية. `local/pub.py` يطلع `build/files` و`files.json`، و`local/data.py` يبني `data.json` (البنود + النصوص) و`structure.json` لفولدر الدرايف.
- `config.json`: `data` مسار data.json، و`theme` (nili/zumurrud/annab/layl)، و`hideEmpty` يخفي البند الفارغ لحد ما المعلمة ترفع فيه، و`certs` و`shelfLead` و`cvTitle` و`say` للعناوين.
- الملف الذي فيه تغطية ينزل PDF من الصور المغطاة، مش الأصل.

## واجهة «الاسم من الشواهد» (hero: name)
- في config.json: `"hero":"name"` و`"theme":"toot"`، ومعهما `"tuck":true` لو النصف الأيمن من الاسم ليس فيه حرف نازل تحت السطر (مثل أمل)، فيدخل النص تحت الاسم ويكبر الاسم.
- `make.py` يستدعي `name.py`: يرسم الاسم من خط ليلزار ويبني `mosaic.webp` من الصور المصغرة المحلية (يحتاج `pip install uharfbuzz fonttools brotli pillow`). ملفات درايف تُحمَّل صورها وقت العرض.
- بدون `hero` يعمل الموقع بحرف المادة كما كان. موقع أمل الإيداء أول موقع بهذه الواجهة.

## نسخة عرض «الاسم من الشواهد» (teachers/demo-name)
نفس تصميم `hero:"name"` بمعلمة ومدرسة افتراضيتين و114 شاهدًا مرسومًا داخل الصفحة. أي اسم يُكتب في «جرّبيه باسمك» يتكوّن من صور الشواهد.
- البناء: `python3 demo-name/build.py`، ثم خادم على 8123 يخدم `nsite/` في `/teachers/demo-name/`، ثم `tiles.py` ثم `build.py` ثم `art.py` ثم `build.py`، وانسخ `nsite/` إلى `teachers/demo-name/`.
- `mosaic.js` بدون `C.name` يرسم الاسم من خط ليلزار في المتصفح، و`tuck:"auto"` يضع النص تحت الاسم إذا سمح شكله.
- رابط مخصص: `teachers/demo-name/#for/<الاسم>/<المادة>/<اللون>`؛ الألوان: toot nili zumurrud annab layl.
