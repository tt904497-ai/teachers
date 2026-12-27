import sys,asyncio,subprocess,audio
from playwright.async_api import async_playwright
f,end,bpm,out=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':1080,'height':1920}); er=[]; g.on('pageerror',lambda e:er.append(str(e))); await g.goto(f'http://localhost:8300/promo/{f}.html'); await g.evaluate('document.fonts.ready'); await g.wait_for_timeout(1200)
        D=await g.evaluate('DUR'); sfx=await g.evaluate('SFX'); n=int(D*30); audio.make(sfx,D,end,f'/tmp/{f}.wav',bpm)
        q=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','19','-preset','veryfast','-pix_fmt','yuv420p',f'/tmp/{f}.tmp.mp4'],stdin=subprocess.PIPE)
        for i in range(n):
            await g.evaluate('t=>frame(t)',i/30); q.stdin.write(await g.screenshot(type='jpeg',quality=92))
        q.stdin.close(); q.wait(); print(f,n,'frames',er); await b.close()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',f'/tmp/{f}.tmp.mp4','-i',f'/tmp/{f}.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-16:TP=-1.5:LRA=9','-ar','48000','-c:a','aac','-b:a','160k','-shortest','-movflags','+faststart',out],check=True)
asyncio.run(main())
