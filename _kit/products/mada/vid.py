import asyncio,base64,subprocess,sys
from playwright.async_api import async_playwright
O='/home/claude/three/out/mada/files/'; still=[float(a) for a in sys.argv[1:]]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); g=await b.new_page(viewport={'width':1100,'height':1150}); g.on('pageerror',lambda e:print('ERR',e)); await g.goto('http://localhost:8300/vid.html'); await g.evaluate("Promise.all([document.fonts.load('800 40px Baloo','اب12'),document.fonts.load('600 40px Baloo','اب12')])"); await g.wait_for_timeout(500)
        fr=lambda t: g.evaluate("t=>{frame(t);return document.getElementById('c').toDataURL('image/jpeg',.92).split(',')[1]}",t)
        if still:
            for i,t in enumerate(still): open(f'/tmp/v{i}.jpg','wb').write(base64.b64decode(await fr(t)))
        else:
            D=await g.evaluate('DUR'); f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','23','-preset','veryfast','-pix_fmt','yuv420p','-movflags','+faststart','/tmp/states.tmp.mp4'],stdin=subprocess.PIPE)
            for i in range(int(D*30)): f.stdin.write(base64.b64decode(await fr(i/30)))
            f.stdin.close(); f.wait(); open(O+'states.jpg','wb').write(base64.b64decode(await fr(2.0)))
        await b.close()
asyncio.run(main())
