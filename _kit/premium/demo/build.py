"""يبني نسخة العرض في dsite/ من محرك site/ مع demo.js وdemo.css."""
import json,re,subprocess,shutil,os
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
A='/home/claude/ahlam/' if os.path.exists('/home/claude/ahlam/defaults.json') else '../'
URL='https://tt904497-ai.github.io/teachers/demo/'
C=dict(slug='demo',url=URL,first='نورة',rest='السالم',short='نورة السالم',role='معلمة الرياضيات',school='مدرسة الأفق الافتراضية',admin='يُكتب هنا اسم الإدارة',principal='يُكتب هنا اسم المديرة',year='1448هـ',glyph='π',glyphName='رمز باي',base='',script='',shelf=[['knowledge',0],['students',1],['achieve',0],['knowledge',3],['knowledge',1]])
d=json.load(open(A+'defaults.json')); T=json.load(open(A+'tpl_parts.json'))['TXT']
icons=json.load(open(A+'icons_ar.json')); used={s[3] for s in d['S']}|{g[2] for g in d['G']}|{'مستند','مجلد'}; icons={k:v for k,v in icons.items() if k in used}
shutil.rmtree('dsite',ignore_errors=True); shutil.copytree('site','dsite')
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
# النصوص العامة فقط؛ نصوص أحلام (السيرة والرؤية والمقدمة والخاتمة وأهداف المادة) تُستبدل في demo.js
drop=r"\n (cv|vision|intro|subjgoals|conclusion):`[\s\S]*?`,?(?=\n)"
T2=re.sub(drop,'',T)
js='const C=%s;\nconst S0=%s;\nconst G0=%s;\nconst F0={};\nconst ICONS=%s;\n'%(j(C),j(d['S']),j(d['G']),j(icons))+T2+'\nTXT.code='+open(A+'code_html.json').read()+';\n'
for w in ('أحلام','عبير بنت','المالكي','عسيري','العصر','تبوك','1SdMV','ahlam'): assert w not in js, w
open('dsite/data.js','w').write(js)
for f in ('demo.js','demo.css'): shutil.copy('demo/'+f,'dsite/'+f)
N='node_modules/'
def sub(src,t,out): subprocess.run(['pyftsubset',N+src,'--text='+t,'--flavor=woff2','--output-file=dsite/fonts/'+out],check=True)
sub('@fontsource-variable/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2','ض','glyph.woff2')
sub('@fontsource/noto-serif/files/noto-serif-greek-700-normal.woff2','π','glyph-pi.woff2'); sub('@fontsource/noto-serif/files/noto-serif-latin-700-normal.woff2','A','glyph-a.woff2')
css=open('dsite/app.css').read()
css=css.replace('@font-face{font-family:Glyph;src:url(fonts/glyph.woff2) format("woff2");font-weight:400 700}','@font-face{font-family:Glyph;src:url(fonts/glyph.woff2) format("woff2");font-weight:400 700;unicode-range:U+0600-06FF}@font-face{font-family:Glyph;src:url(fonts/glyph-pi.woff2) format("woff2");font-weight:400 700;unicode-range:U+0370-03FF}@font-face{font-family:Glyph;src:url(fonts/glyph-a.woff2) format("woff2");font-weight:400 700;unicode-range:U+0020-007F}')
assert 'glyph-pi' in css; open('dsite/app.css','w').write(css)
h=open('index.tpl.html').read()
for k,v in C.items():
    if isinstance(v,str): h=h.replace('{{%s}}'%k,v)
h=re.sub(r'<title>.*?</title>','<title>نسخة عرض: ملف إنجاز إلكتروني فاخر</title>',h)
h=re.sub(r'(<meta name="description" content=")[^"]*','\\1نسخة عرض تفاعلية من ملف الإنجاز الإلكتروني. اكتبي اسمك ومادتك وشاهدي ملفك.',h)
h=re.sub(r'(og:title" content=")[^"]*','\\1ملف إنجازك في موقع باسمك',h); h=re.sub(r'(og:description" content=")[^"]*','\\1اكتبي اسمك ومادتك وشاهدي ملفك قبل أن تطلبيه',h)
h=h.replace('<link rel="preload" href="fonts/glyph.woff2" as="font" type="font/woff2" crossorigin>\n','').replace('<link rel="stylesheet" href="app.css">','<link rel="stylesheet" href="app.css">\n<link rel="stylesheet" href="demo.css">').replace('<script src="app.js"></script>','<script src="demo.js"></script>\n<script src="app.js"></script>')
assert '{{' not in h and 'أحلام' not in h
open('dsite/index.html','w').write(h)
m=json.load(open('site/manifest.webmanifest')); m['name']='نسخة عرض ملف الإنجاز'; m['short_name']='ملف الإنجاز'; json.dump(m,open('dsite/manifest.webmanifest','w'),ensure_ascii=False)
print('ok')
