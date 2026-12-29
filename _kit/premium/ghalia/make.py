"""يبني بيانات الموقع: config.json + بيانات البنود -> site/data.js وخط الحرف وبيانات التطبيق."""
import json,re,subprocess,sys,os,shutil
C=json.load(open('config.json')); A='/home/claude/ahlam/'
if not os.path.exists(A+'defaults.json'): A='../'
# config.data: ملف بيانات خاص بالمعلمة {S,G,F,TXT} بدل بيانات أحلام
own=C.pop('data',None)
if own: d=json.load(open(own))
else: d=json.load(open(A+'defaults.json'))
P=json.load(open(A+'tpl_parts.json'))
C['theme']=C.get('theme','nili'); BG={'nili':'#17264F','zumurrud':'#0E3D37','annab':'#4B1629','layl':'#34234F','toot':'#2B1029'}[C['theme']]
# ملفات أكبر من حد معاينة درايف (big.txt: رقم ملف في كل سطر)
if os.path.exists('big.txt'):
    B=set(open('big.txt').read().split())
    for v in d['F'].values():
        for f in v:
            if f.get('id') in B: f['big']=1
# بنود لا تظهر صور ملفاتها في الواجهة (فيها بيانات شخصية مثل رقم الهوية)
for k in C.pop('nocover',[]):
    for f in d['F'].get(k,[]): f['nc']=1
C['script']=C.get('script') or open(A+'script_url.txt').read().strip()
# hero: letter = حرف المادة من النقاط، name = الاسم الأول من صور الشواهد
C.setdefault('hero','letter'); nm=C['hero']=='name'
if nm: import name; C['name']=name.outline(C['first']); C['tiles']=json.load(open('/home/claude/ghal/build/tiles.json')); shutil.copy('/home/claude/ghal/build/mosaic.webp','site/mosaic.webp')
icons=json.load(open(A+'icons_ar.json')); used={s[3] for s in d['S']}|{g[2] for g in d['G']}|{'مستند','مجلد'}
icons={k:v for k,v in icons.items() if k in used}
js=('const C=%s;\nconst S0=%s;\nconst G0=%s;\nconst F0=%s;\nconst ICONS=%s;\n'%tuple(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in (C,d['S'],d['G'],d['F'],icons)))
js+=('const TXT=%s;\n'%json.dumps(d['TXT'],ensure_ascii=False)) if own else P['TXT']+'\nTXT.code='+open(A+'code_html.json').read()+';\n'
os.makedirs('site/fonts',exist_ok=True)
open('site/data.js','w').write(js)
subprocess.run(['pyftsubset','node_modules/@fontsource-variable/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2','--text='+C['glyph'],'--flavor=woff2','--output-file=site/fonts/glyph.woff2'],check=True)
m={"name":"ملف إنجاز "+C['short'],"short_name":"إنجاز "+C['first'],"start_url":"./","scope":"./","display":"standalone","dir":"rtl","lang":"ar","background_color":BG,"theme_color":BG,"icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
json.dump(m,open('site/manifest.webmanifest','w'),ensure_ascii=False)
PL='<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>'
C['preload']='<link rel="preload" href="mosaic.webp" as="image">\n'+PL%'fonts/lalezar-arabic-400-normal.woff2' if nm else PL%'fonts/reem-kufi-arabic-wght-normal.woff2'+'\n'+PL%'fonts/glyph.woff2'; C['herojs']='mosaic.js' if nm else 'letter.js'
h=open('index.tpl.html').read()
for k,v in C.items():
    if isinstance(v,str): h=h.replace('{{%s}}'%k,v)
h=h.replace('{{bg}}',BG); assert '{{' not in h, re.findall(r'\{\{.*?\}\}',h)
import hashlib
def ver(x):
    f=x.group(2); return x.group(1)+f+'?v='+hashlib.md5(open('site/'+f,'rb').read()).hexdigest()[:8]+x.group(3)
h=re.sub(r'((?:src|href)=")([a-z]+\.(?:js|css))(")',ver,h) # رقم نسخة لكل ملف حتى لا يخلط المتصفح القديم بالجديد
open('site/index.html','w').write(h); print('ok',len(js))
