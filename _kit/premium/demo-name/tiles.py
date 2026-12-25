"""يصوّر الشواهد التجريبية لكل مادة ويجمعها في mosaic-<المادة>.webp + tiles.json. يحتاج خادمًا على 8123 يخدم nsite في /teachers/demo-name/."""
import json,math,os
from playwright.sync_api import sync_playwright
from PIL import Image,ImageStat
os.chdir(os.path.dirname(os.path.abspath(__file__))); W,H,N=96,128,12
JS="""async ([w,h,n])=>{ const u=uniq(); await document.fonts.load('40px Lalezar','ملف'); const d=document.createElement('div'); d.id='sheet'; d.style.cssText=`position:absolute;left:0;top:0;z-index:99;direction:ltr;display:grid;grid-template-columns:repeat(${n},${w*3}px);grid-auto-rows:${h*3}px;background:#fff`; document.body.append(d);
 d.innerHTML=u.map(a=>`<span class="dc" style="position:relative;display:block;overflow:hidden">${DEMO.doc(a)}</span>`).join(''); arabize(d); await new Promise(r=>setTimeout(r,1200));
 d.querySelectorAll('.sl[class*=" t"]').forEach(e=>{ const k=h*3/600; e.style.left=(e.classList.contains('t3')?0:w*3-800*k)+'px'; });
 d.querySelectorAll('.ce h3').forEach(e=>{ if(!e.textContent.includes('الطالبة')) e.innerHTML='<i style="display:block;width:300px;height:22px;margin:22px auto;background:currentColor;box-shadow:none;opacity:.75"></i>'; });
 return u.map(a=>slug(a.f)); }"""
with sync_playwright() as p:
    b=p.chromium.launch(); m={}; er=[]; base=None
    for sj in 'arabic math science english islamic social digital art kids'.split():
        g=b.new_page(viewport={'width':N*W*3,'height':1000}); g.on('pageerror',lambda e:er.append(str(e))); g.goto('http://127.0.0.1:8123/teachers/demo-name/#for/%D9%84%D9%85%D9%89/'+sj+'/toot'); g.wait_for_timeout(900)
        ids=g.evaluate(JS,[W,H,N]); base=base or ids; assert ids==base and len(set(ids))==len(ids); g.locator('#sheet').screenshot(path='/tmp/sheet.png'); g.close()
        S=Image.open('/tmp/sheet.png').convert('RGB').resize((N*W,math.ceil(len(ids)/N)*H),Image.LANCZOS)
        if not m:
            for i,k in enumerate(ids): m[k]=[i,round(ImageStat.Stat(S.crop((i%N*W,i//N*H,i%N*W+W,i//N*H+H)).convert('L')).mean[0])]
            S.save('/home/claude/dn/sheet.jpg',quality=88)
        S.save('mosaic-%s.webp'%sj,quality=78,method=6); print(sj,len(ids),os.path.getsize('mosaic-%s.webp'%sj)//1024,'KB')
    b.close(); print(er)
json.dump(dict(w=W,h=H,cols=N,m=m),open('tiles.json','w'),separators=(',',':'))
