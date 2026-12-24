"""يبني بيانات الموقع: config.json + بيانات البنود -> site/data.js وخط الحرف وبيانات التطبيق."""
import json,re,subprocess,sys,os
C=json.load(open('config.json')); A='/home/claude/ahlam/'
if not os.path.exists(A+'defaults.json'): A='../'
d=json.load(open(A+'defaults.json')); P=json.load(open(A+'tpl_parts.json'))
# ملفات أكبر من حد معاينة درايف (big.txt: رقم ملف في كل سطر)
if os.path.exists('big.txt'):
    B=set(open('big.txt').read().split())
    for v in d['F'].values():
        for f in v:
            if f.get('id') in B: f['big']=1
# بنود لا تظهر صور ملفاتها في الواجهة (فيها بيانات شخصية مثل رقم الهوية)
for k in C.pop('nocover',[]):
    for f in d['F'].get(k,[]): f['nc']=1
C['script']=open(A+'script_url.txt').read().strip()
icons=json.load(open(A+'icons_ar.json')); used={s[3] for s in d['S']}|{g[2] for g in d['G']}|{'مستند','مجلد'}
icons={k:v for k,v in icons.items() if k in used}
js=('const C=%s;\nconst S0=%s;\nconst G0=%s;\nconst F0=%s;\nconst ICONS=%s;\n'%tuple(json.dumps(x,ensure_ascii=False,separators=(',',':')) for x in (C,d['S'],d['G'],d['F'],icons)))
js+=P['TXT']+'\nTXT.code='+open(A+'code_html.json').read()+';\n'
os.makedirs('site/fonts',exist_ok=True)
open('site/data.js','w').write(js)
subprocess.run(['pyftsubset','node_modules/@fontsource-variable/noto-naskh-arabic/files/noto-naskh-arabic-arabic-wght-normal.woff2','--text='+C['glyph'],'--flavor=woff2','--output-file=site/fonts/glyph.woff2'],check=True)
m={"name":"ملف إنجاز "+C['short'],"short_name":"إنجاز "+C['first'],"start_url":"./","scope":"./","display":"standalone","dir":"rtl","lang":"ar","background_color":"#17264F","theme_color":"#17264F","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]}
json.dump(m,open('site/manifest.webmanifest','w'),ensure_ascii=False)
h=open('index.tpl.html').read()
for k,v in C.items():
    if isinstance(v,str): h=h.replace('{{%s}}'%k,v)
assert '{{' not in h, re.findall(r'\{\{.*?\}\}',h)
open('site/index.html','w').write(h); print('ok',len(js))
