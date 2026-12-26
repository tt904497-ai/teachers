"""موقع أحلام بواجهة «الاسم من الشواهد». يقرأ data.js المنشور ويغيّر الإعدادات والواجهة فقط، ولا يلمس الشواهد والنصوص."""
import json,re,os,sys,math,shutil,glob,hashlib
sys.path.insert(0,'/home/claude/ahl'); import name
from PIL import Image,ImageOps,ImageDraw,ImageStat
SRC='/home/claude/amal/prem/site/'; T='/home/claude/teachers/ahlam/'; OUT='/home/claude/ahl/www/teachers/ahlam/'; OLD='/home/claude/ahl/data.old.js'
if not os.path.exists(OLD): shutil.copy(T+'data.js',OLD)
os.makedirs(OUT+'fonts',exist_ok=True)
for f in ['app.js','app.css','mosaic.js','qrcode.js']: shutil.copy(SRC+f,OUT+f)
for f in glob.glob(SRC+'fonts/*'): shutil.copy(f,OUT+'fonts/')
for f in glob.glob(T+'fonts/*'): shutil.copy(f,OUT+'fonts/')
s=open(OLD).read(); m=re.match(r'const C=(\{.*?\});\n(const S0=.*)',s,re.S); C=json.loads(m.group(1)); rest=m.group(2)
F=json.loads(re.search(r'const F0=(\{.*?\});\nconst ICONS',rest,re.S).group(1))
if os.path.exists('/home/claude/ahl/patch.json'): # شهادات استُبدلت بنسخة مغطاة
    P=json.load(open('/home/claude/ahl/patch.json'))
    for v in F.values():
        for i,f in enumerate(v):
            if f.get('id') in P: v[i]=P[f['id']]
    rest=re.sub(r'const F0=\{.*?\};\nconst ICONS',lambda _:'const F0='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+';\nconst ICONS',rest,count=1,flags=re.S)
C.update(certs={'key':'growth','title':'التطوير المهني'},theme='nili',hero='name',tuck=True,say='من عملها يُفتح بضغطة',tags=['الكفايات اللغوية','القدرات (الجزء اللفظي)','الصف الثاني الثانوي','بكالوريوس لغة عربية','مدرب معتمد (TOT)'])
C['name']=name.outline(C['first'],SRC+'fonts/lalezar-arabic-400-normal.woff2')
# الصور المصغرة: صفحتان من صور درايف + الملفات المحلية + بطاقة مرسومة لما لا صورة له
slug=lambda f: f.get('s') or f.get('id') or re.sub(r'[^\w-]+','-',re.sub(r'/.*view.*$','',re.sub(r'^https?://www\.canva\.com/design/','canva-',f.get('src') or f.get('u') or f['t'])),flags=re.A)
O=json.loads(re.search(r'const F0=(\{.*?\});\nconst ICONS',open(OLD).read(),re.S).group(1)); order=[f['id'] for v in O.values() for f in v if f.get('id') and not f.get('nc')]
sh=[Image.open(p).convert('RGB') for p in ('/home/claude/ahl/g0.png','/home/claude/ahl/g1.png')]; z=sh[0].width/1920
def grid(i): p,j=divmod(i,140); x,y=j%20*96*z,j//20*128*z; return sh[p].crop((round(x)+1,round(y)+1,round(x+96*z)-1,round(y+128*z)-1))
KC={'pptx':'#2C4283','docx':'#3D4F86','pdf':'#21336A','canva':'#2C4283','img':'#3D4F86'}
def drawn(f):
    im=Image.new('RGB',(192,256),['#E3B54E','#F0CD7B','#D3A039'][len(f['t'])%3]); d=ImageDraw.Draw(im); d.rectangle((24,40,168,52),fill='#17264F'); d.rectangle((60,70,168,79),fill='#7D5A10'); d.rectangle((90,96,168,105),fill='#7D5A10'); return im
L=[f for v in F.values() for f in v]; w,h,cols=80,107,18; S=Image.new('RGB',(cols*w,math.ceil(len(L)/cols)*h),'white'); mp={}; st={}
for i,f in enumerate(L):
    p=f.get('th') or (f.get('src') if f.get('k')=='img' else None)
    if f.get('id') in order and not f.get('big'): im=grid(order.index(f['id'])); t='drive'
    elif p: q=(OUT if f.get('loc') else '/home/claude/ahlam-1448/')+p.lstrip('/').replace('teachers/ahlam/',''); im=Image.open(q).convert('RGB'); t='local'
    else: im=drawn(f); t='drawn'
    st[t]=st.get(t,0)+1; im=ImageOps.fit(im,(w,h),Image.LANCZOS,centering=(.5,.12)); S.paste(im,(i%cols*w,i//cols*h)); mp[slug(f)]=[i,round(ImageStat.Stat(im.convert('L')).mean[0])]
S.save(OUT+'mosaic.webp',quality=76,method=6); assert len(mp)==len(L),(len(mp),len(L)); C['tiles']=dict(w=w,h=h,cols=cols,m=mp); print(st,S.size,os.path.getsize(OUT+'mosaic.webp')//1024,'KB')
open(OUT+'data.js','w').write('const C='+json.dumps(C,ensure_ascii=False,separators=(',',':'))+';\n'+rest)
json.dump({k:v for k,v in C.items() if k not in('name','tiles')},open('/home/claude/ahl/config.json','w'),ensure_ascii=False,indent=1)
BG='#17264F'; shutil.copy(T+'manifest.webmanifest',OUT); [shutil.copy(T+x,OUT) for x in('og.jpg','icon-192.png','icon-512.png') if not os.path.exists(OUT+x)]
PL='<link rel="preload" href="%s" as="font" type="font/woff2" crossorigin>'
R=dict(C,bg=BG,herojs='mosaic.js',preload='<link rel="preload" href="mosaic.webp" as="image">\n'+PL%'fonts/lalezar-arabic-400-normal.woff2')
hh=open('/home/claude/ahl/index.tpl.html').read()
for k,v in R.items():
    if isinstance(v,str): hh=hh.replace('{{%s}}'%k,v)
assert '{{' not in hh,re.findall(r'\{\{.*?\}\}',hh)
hh=re.sub(r'((?:src|href)=")([a-z]+\.(?:js|css))(")',lambda x:x.group(1)+x.group(2)+'?v='+hashlib.md5(open(OUT+x.group(2),'rb').read()).hexdigest()[:8]+x.group(3),hh); open(OUT+'index.html','w').write(hh); print('ok')
