"""يبني نسخة عرض «الاسم من الشواهد» في nsite/ من محرك site/ مع demo.js وdemo.css. ثم art.py للصور."""
import json,re,shutil,os,hashlib
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..')
A='/home/claude/ahlam/' if os.path.exists('/home/claude/ahlam/defaults.json') else '../'
URL='https://tt904497-ai.github.io/teachers/demo-name/'; D='demo-name/'
C=dict(slug='demo-name',url=URL,first='لمى',rest='السالم',short='لمى السالم',role='معلمة اللغة العربية',school='مدرسة الأفق الافتراضية',admin='الإدارة العامة للتعليم بمنطقتك',principal='يُكتب هنا اسم المديرة',year='1448هـ',glyph='',glyphName='الاسم',base='',script='',theme='toot',hero='name',tuck='auto',hideEmpty=True,cvTitle='بطاقة المعلمة',shelfLead='مختارات من شواهد الملف.',shelf=[['booklet',0],['rules',0],['projects',0],['knowledge',1],['initiatives',1]])
C['tiles']=json.load(open(D+'tiles.json')) if os.path.exists(D+'tiles.json') else dict(w=96,h=128,cols=12,m={})
d=json.load(open(D+'structure.json')); T=json.load(open(A+'tpl_parts.json'))['TXT']
icons=json.load(open(A+'icons_ar.json')); used={s[3] for s in d['S']}|{g[2] for g in d['G']}|{'مستند','مجلد'}; icons={k:v for k,v in icons.items() if k in used}
shutil.rmtree('nsite',ignore_errors=True); shutil.copytree('site','nsite')
for f in ('letter.js','fonts/glyph.woff2','fonts/reem-kufi-arabic-wght-normal.woff2','fonts/reem-kufi-latin-wght-normal.woff2','data.js','mosaic.webp','og.jpg','index.html'):
    if os.path.exists('nsite/'+f): os.remove('nsite/'+f)
for x in ('p','t','d','v'): shutil.rmtree('nsite/'+x,ignore_errors=True)
j=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
# النصوص العامة فقط (الأهداف العامة والميثاق)؛ الباقي يُكتب في demo.js
T2='const TXT={\n'+',\n'.join(re.search(r"\n ((?:%s):`[\s\S]*?`)"%k,T).group(1) for k in ('edugoals','charter'))+'\n};'
js='const C=%s;\nconst S0=%s;\nconst G0=%s;\nconst F0={};\nconst ICONS=%s;\n'%(j(C),j(d['S']),j(d['G']),j(icons))+T2+'\n'
open('nsite/data.js','w').write(js)
for f in ('demo.js','demo.css'): shutil.copy(D+f,'nsite/'+f)
for f in [x for x in os.listdir(D) if x.startswith('mosaic-')]+['og.jpg','icon-192.png','icon-512.png']:
    if os.path.exists(D+f): shutil.copy(D+f,'nsite/'+f)
h=open('index.tpl.html').read(); C['bg']='#2B1029'; C['herojs']='mosaic.js'
PL='<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>'; C['preload']=PL%'fonts/lalezar-arabic-400-normal.woff2'
for k,v in C.items():
    if isinstance(v,str): h=h.replace('{{%s}}'%k,v)
h=re.sub(r'<title>.*?</title>','<title>نسخة عرض: ملف إنجاز باسمك من شواهدك</title>',h)
h=re.sub(r'(<meta name="description" content=")[^"]*','\\1نسخة عرض تفاعلية من ملف الإنجاز الإلكتروني: اسم المعلمة مرسوم من صور شواهدها. اكتبي اسمك وشاهدي ملفك.',h)
h=re.sub(r'(og:title" content=")[^"]*','\\1اسمك من شواهدك',h); h=re.sub(r'(og:description" content=")[^"]*','\\1ملف إنجاز إلكتروني يُرسم فيه اسمك من صور أعمالك. اكتبي اسمك وجرّبيه.',h)
h=h.replace('<link rel="stylesheet" href="app.css">','<link rel="stylesheet" href="app.css">\n<link rel="stylesheet" href="demo.css">').replace('<script src="app.js"></script>','<script src="demo.js"></script>\n<script src="app.js"></script>')
assert '{{' not in h, re.findall(r'\{\{.*?\}\}',h)
ver=lambda x:x.group(1)+x.group(2)+'?v='+hashlib.md5(open('nsite/'+x.group(2),'rb').read()).hexdigest()[:8]+x.group(3)
h=re.sub(r'((?:src|href)=")([a-z]+\.(?:js|css))(")',ver,h); open('nsite/index.html','w').write(h)
m={"name":"نسخة عرض ملف الإنجاز","short_name":"ملف الإنجاز","start_url":"./","scope":"./","display":"standalone","dir":"rtl","lang":"ar","background_color":C['bg'],"theme_color":C['bg'],"icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"}]}
json.dump(m,open('nsite/manifest.webmanifest','w'),ensure_ascii=False)
# لا أسماء ولا مدارس حقيقية
BAD=['أمل','الإيداء','الايداء','العوفي','المدينة المنورة','جحش','أحلام','عبير بنت','المالكي','عسيري','العصر','تبوك','1SdMV','1ptbtje','AKfycb','1a7713','ahlam','amal']
for f in ('index.html','data.js','demo.js','manifest.webmanifest'):
    s=open('nsite/'+f).read()
    for w in BAD: assert w not in s,(f,w,s[max(0,s.index(w)-30):s.index(w)+30])
print('ok',len(js))
