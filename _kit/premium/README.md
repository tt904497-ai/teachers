# النسخة الفاخرة من ملف الإنجاز

حرف المادة يُرسم من نقاط، وكل نقطة ملف حقيقي. المثال المنشور: `teachers/ahlam/`.

1. انسخ `_kit` لمجلد شغل، وجهّز بيانات المعلمة كالمعتاد (`build.py` يكتب `defaults.json`، و`script_url.txt` فيه `<exec>?root=<رقم فولدرها>`).
2. في `premium/`: عدّل `config.json` (الاسم، المدرسة، المديرة، `url`، `glyph` و`glyphName` حرف المادة، `base` مسار الملفات المحلية، `shelf` الأعمال البارزة: [مفتاح البند، ترتيب الملف]).
3. `npm i` ثم `python3 make.py` (يكتب site/data.js وindex.html وmanifest وخط الحرف).
4. شغّل خادمًا محليًا يعرض `site` على `/teachers/ahlam/` بمنفذ 8123 ثم `python3 art.py` (صورة المشاركة والأيقونات).
5. انسخ `site/` إلى `teachers/<الاسم>/` وادفع.
