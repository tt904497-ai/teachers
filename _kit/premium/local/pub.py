import os,sys,json,shutil,io
from PIL import Image,ImageDraw,ImageOps
import pypdf,logging; logging.disable(50)
from spec import E,ALSO
OUT='build/files'; shutil.rmtree(OUT,ignore_errors=True)
for d in 'ptd': os.makedirs(f'{OUT}/{d}')
F={}; tot=0
for x in E:
    if 'id' in x: F.setdefault(x['leaf'],[]).append({k:x[k] for k in ('t','id','k','g') if x.get(k)}); continue
    key=x['key']; pages=[]
    for n,s in enumerate(x['src']):
        im=ImageOps.exif_transpose(Image.open(s)).convert('RGB'); W,H=im.size
        for b in x['mask'].get(n,[]):
            d=ImageDraw.Draw(im); q=[b[0]*W/100,b[1]*H/100,b[2]*W/100,b[3]*H/100]; d.rounded_rectangle(q,radius=min((q[3]-q[1])*.28,10),fill=x['col'] or (205,214,212))
        if x['rot']: im=im.rotate(x['rot'],expand=True)
        if x['crop']: c=x['crop']; W,H=im.size; im=im.crop((int(c[0]*W/100),int(c[1]*H/100),int(c[2]*W/100),int(c[3]*H/100)))
        mw=1600 if im.width>im.height else 1240
        if im.width>mw: im=im.resize((mw,round(im.height*mw/im.width)),Image.LANCZOS)
        pages.append(im)
    r={'t':x['t'],'k':x['k'],'s':'n'+key}
    if x['g']: r['g']=x['g']
    if x['mask']: r['note']='حُجب رقم الهوية الوطنية.' if x['leaf'] in ('growth','volunteer','committees') else 'حُجبت أسماء الطالبات حفاظًا على خصوصيتهن.'
    if x.get('note'): r['note']=x['note']
    if x['leaf']=='booklet': r['note']='مختارات من ست صفحات من الملزمة الأصلية.'
    for n,im in enumerate(pages): im.save(f'{OUT}/p/{key}-{n+1}.webp',quality=80,method=5)
    t=pages[0].copy(); t.thumbnail((640,640)); t.save(f'{OUT}/t/{key}.webp',quality=78,method=5); r['th']=f't/{key}.webp'
    if x['k']=='img': r['src']=f'p/{key}-1.webp'
    else:
        r['pg']=[[im.width,im.height] for im in pages]; r['p']=f'p/{key}'
        if x['pdf']:
            shutil.copy(x['pdf'],f'{OUT}/d/{key}.pdf')
            if x['links']:
                L=[]
                for n,p in enumerate(pypdf.PdfReader(x['pdf']).pages):
                    M=p.mediabox; w,h=float(M.width),float(M.height); seen={}
                    for a in p.get('/Annots') or []:
                        a=a.get_object(); A=a.get('/A'); u=A and A.get_object().get('/URI')
                        if not u: continue
                        X=[float(v) for v in a['/Rect']]; q=[max(0,min(X[0],X[2])),max(0,h-max(X[1],X[3])),min(w,max(X[0],X[2])),min(h,h-min(X[1],X[3]))]
                        L.append([n,*[round(v,1) for v in (q[0]/w*100,q[1]/h*100,(q[2]-q[0])/w*100,(q[3]-q[1])/h*100)],str(u)])
                r['ln']=L
        else: pages[0].save(f'{OUT}/d/{key}.pdf',save_all=True,append_images=pages[1:],quality=78,resolution=150)
        r['src']=f'd/{key}.pdf'
    F.setdefault(x['leaf'],[]).append(r)
im=Image.open('build/68.jpg'); im.thumbnail((640,640)); im.save(f'{OUT}/t/68.webp',quality=80); os.makedirs(f'{OUT}/v',exist_ok=True); shutil.copy('build/68.mp4',f'{OUT}/v/68.mp4')
F['scenes'].insert(0,{'t':'التواصل الإقناعي: مقطع «العبارة السحرية» من الدرس','k':'vid','s':'n68','src':'v/68.mp4','th':'t/68.webp','note':'المقطع معروض بلا صوت.'})
by={f['s']:f for v in F.values() for f in v if f.get('s')}
for k,n in ALSO: F.setdefault(k,[]).append({**{a:b for a,b in by['n'+n].items() if a!='g'},'x':1})
json.dump(F,open('build/files.json','w'),ensure_ascii=False)
for d in 'ptd': s=sum(os.path.getsize(f'{OUT}/{d}/{f}') for f in os.listdir(f'{OUT}/{d}')); print(d,len(os.listdir(f'{OUT}/{d}')),round(s/1e6,1),'MB')
print(sum(not f.get('x') for v in F.values() for f in v),'evidence', max((os.path.getsize(f'{OUT}/d/{f}'),f) for f in os.listdir(f'{OUT}/d')))
