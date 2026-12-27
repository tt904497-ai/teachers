import sys,asyncio,subprocess,audio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for f,end,bpm,out in (('f1',22.7,100,'فيديو ملف المدرسة.mp4'),('f2',26,108,'فيديو صفحة المادة.mp4'),('f3',23.6,104,'فيديو ملف نافس.mp4')):
            g=await b.new_page(viewport={'width':1080,'height':1920}); await g.goto(f'http://localhost:8300/promo/{f}.html'); await g.wait_for_timeout(700); D=await g.evaluate('DUR'); audio.make(await g.evaluate('SFX'),D,end,f'/tmp/{f}.wav',bpm); await g.close()
            subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/{f}.tmp.mp4','-i',f'/tmp/{f}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',out],check=True)
        await b.close()
asyncio.run(main())
