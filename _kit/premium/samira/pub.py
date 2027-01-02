import os,sys,json,shutil,io,subprocess
from PIL import Image,ImageDraw,ImageOps
import pypdf,logging; logging.disable(50)
from spec import E
OUT='build/files'; shutil.rmtree(OUT,ignore_errors=True)
for d in 'ptdv': os.makedirs(f'{OUT}/{d}')
F={}; tot=0
for x in E:
    if 'id' in x: F.setdefault(x['leaf'],[]).append({k:x[k] for k in ('t','id','k','g') if x.get(k)}); continue
    key=x['key']; pages=[]
    if 'vid' in x:
        shutil.copy(x['vid'],f'{OUT}/v/{key}.mp4'); subprocess.run(['ffmpeg','-v','error','-nostdin','-y','-ss',str(x['at']),'-i',x['vid'],'-frames:v','1','/tmp/vt.png'],check=True)
        im=Image.open('/tmp/vt.png').convert('RGB'); im.thumbnail((640,640)); im.save(f'{OUT}/t/{key}.webp',quality=80)
        r={'t':x['t'],'k':'vid','s':'n'+key,'src':f'v/{key}.mp4','th':f't/{key}.webp'}
        if x.get('g'): r['g']=x['g']
        if x.get('note'): r['note']=x['note']
        F.setdefault(x['leaf'],[]).append(r); continue
    for n,s in enumerate(x['src']):
        im=ImageOps.exif_transpose(Image.open(s)).convert('RGB'); W,H=im.size
        for b in x['mask'].get(n,[]):
            d=ImageDraw.Draw(im); q=[b[0]*W/100,b[1]*H/100,b[2]*W/100,b[3]*H/100]; d.rounded_rectangle(q,radius=min((q[3]-q[1])*.28,10),fill=x['col'] or (205,214,212))
        if W<500: im=im.resize((W*3,H*3),Image.LANCZOS)
        if x['rot']: im=im.rotate(x['rot'],expand=True)
        if x['crop']: c=x['crop']; W,H=im.size; im=im.crop((int(c[0]*W/100),int(c[1]*H/100),int(c[2]*W/100),int(c[3]*H/100)))
        mw=1600 if im.width>im.height else 1240
        if im.width>mw: im=im.resize((mw,round(im.height*mw/im.width)),Image.LANCZOS)
        pages.append(im)
    r={'t':x['t'],'k':x['k'],'s':'n'+key}
    if x['g']: r['g']=x['g']
    if x.get('note'): r['note']=x['note']
    for n,im in enumerate(pages if not x.get('same') else []): im.save(f'{OUT}/p/{key}-{n+1}.webp',quality=80,method=5)
    t=pages[0].copy(); t.thumbnail((640,640)); t.save(f'{OUT}/t/{key}.webp',quality=78,method=5); r['th']=f't/{key}.webp'
    if x['k']=='img': r['src']=f'p/{key}-1.webp'
    else:
        r['pg']=[[im.width,im.height] for im in pages]; r['p']=f"p/{x.get('same',key)}"
        if x['pdf']:
            shutil.copy(x['pdf'],f'{OUT}/d/{key}.pdf')
            if x.get('links',1):
                L=[]
                rd=pypdf.PdfReader(x['pdf']); at={p.indirect_reference.idnum:i for i,p in enumerate(rd.pages)}
                for n,p in enumerate(rd.pages):
                    M=p.mediabox; w,h=float(M.width),float(M.height); seen={}
                    for a in p.get('/Annots') or []:
                        a=a.get_object(); A=a.get('/A'); u=A and A.get_object().get('/URI')
                        if not u:
                            D=A and A.get_object().get('/D')
                            if not isinstance(D,list) or getattr(D[0],'idnum',None) not in at: continue
                            u=f'#p{at[D[0].idnum]+1}'
                        X=[float(v) for v in a['/Rect']]; q=[max(0,min(X[0],X[2])),max(0,h-max(X[1],X[3])),min(w,max(X[0],X[2])),min(h,h-min(X[1],X[3]))]
                        L.append([n,*[round(v,1) for v in (q[0]/w*100,q[1]/h*100,(q[2]-q[0])/w*100,(q[3]-q[1])/h*100)],str(u)])
                if L: r['ln']=L
        else: pages[0].save(f'{OUT}/d/{key}.pdf',save_all=True,append_images=pages[1:],quality=78,resolution=150)
        r['src']=f'd/{key}.pdf'
        if x.get('doc'): os.remove(f'{OUT}/d/{key}.pdf'); r['src']=f'd/{key}.docx'; shutil.copy(x['doc'],f'{OUT}/{r["src"]}')
    F.setdefault(x['leaf'],[]).append(r)
json.dump(F,open('build/files.json','w'),ensure_ascii=False)
for d in 'ptdv': s=sum(os.path.getsize(f'{OUT}/{d}/{f}') for f in os.listdir(f'{OUT}/{d}')); print(d,len(os.listdir(f'{OUT}/{d}')),round(s/1e6,1),'MB')
print(sum(not f.get('x') for v in F.values() for f in v),'evidence', max((os.path.getsize(f'{OUT}/d/{f}'),f) for f in os.listdir(f'{OUT}/d')))
