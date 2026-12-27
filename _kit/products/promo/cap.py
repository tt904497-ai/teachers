# لقطات حقيقية من المواقع تُستخدم داخل الجوال في الفيديوهات
import asyncio
from playwright.async_api import async_playwright
B='http://localhost:8300/teachers/'
from PIL import Image,ImageDraw
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2.5); g=await c.new_page(); hide='#bar,.role,.back{display:none!important}body{padding-bottom:0!important}*{outline:none!important}'
        async def sc(n): await g.screenshot(path=f'cap/{n}.png')
        async def go(u): await g.goto('about:blank'); await g.goto(B+u); await g.add_style_tag(content=hide); await g.wait_for_timeout(500)
        # المدرسة: المسؤولة تضيف
        await go('madrasa/edit/#mujtama'); await g.add_style_tag(content='body{padding-bottom:900px!important}dialog{margin-top:26px!important}'); await g.evaluate("window.scrollTo(0,document.querySelectorAll('.oi')[1].getBoundingClientRect().top-118)"); await g.wait_for_timeout(200); await sc('m1'); print('btn',await g.evaluate("(()=>{const r=document.querySelectorAll('.oi')[1].querySelector('[data-add]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()"))
        await g.click('[data-add="1"]'); await g.wait_for_timeout(200); open('/tmp/r.pdf','wb').write(b'%PDF-1.4\n'); await g.set_input_files('[type=file]',{'name':'تقرير ورشة التقويم.pdf','mimeType':'application/pdf','buffer':b'%PDF-1.4'}); await g.wait_for_timeout(200); await sc('m2'); print('sub',await g.evaluate("(()=>{const r=document.querySelector('[type=submit]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()"))
        await g.click('[type=submit]'); await g.wait_for_selector('[data-del]'); await g.evaluate("window.scrollTo(0,document.querySelectorAll('.oi')[1].getBoundingClientRect().top+scrollY-118)"); await g.wait_for_timeout(300); await sc('m3')
        await go('madrasa/#malaf/salama'); await sc('m4')
        # المادة: المعلمة تنشر
        await go('mada/edit/'); await sc('d1'); print('pub',await g.evaluate("(()=>{const r=document.querySelector('[data-pub]').getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()")); await g.click('[data-pub]'); await g.wait_for_selector('.sw:not(.off)'); await g.wait_for_timeout(300); await sc('d2'); await go('mada/'); await sc('d3')
        q=await b.new_page(viewport={'width':794,'height':1123},device_scale_factor=1.5); await q.goto(B+'mada/poster/'); await q.add_style_tag(content='.bar{display:none}body{padding:0!important}.wrap{width:794px!important}'); await q.evaluate("dispatchEvent(new Event('resize'))"); await q.wait_for_timeout(400); await q.screenshot(path='cap/poster.png')
        await q.goto(B+'mada/files/'); await b.close()
asyncio.run(main())
ims=[Image.open(f'cap/{n}.png').convert('RGB').resize((280,606)) for n in ('m1','m2','m3','m4','d1','d2','d3')]; c=Image.new('RGB',(290*7+440,606)); [c.paste(i,(k*290,0)) for k,i in enumerate(ims)]; c.paste(Image.open('cap/poster.png').convert('RGB').resize((428,606)),(290*7,0)); c.save('/home/claude/three/shots/cap.png')
