import asyncio
from playwright.async_api import async_playwright
from PIL import Image
import shutil,os
shutil.copy('demo/art.tpl.html','dsite/_art.html')
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1200,'height':1200}); await pg.goto('http://127.0.0.1:8123/teachers/demo/_art.html'); await pg.wait_for_function("document.title==='ok'"); await pg.wait_for_timeout(500)
        await pg.locator('#og').screenshot(path='dsite/og.jpg',type='jpeg',quality=88); await pg.locator('#ic').screenshot(path='dsite/icon-512.png'); await b.close()
asyncio.run(main()); Image.open('dsite/icon-512.png').convert('RGB').resize((192,192),Image.LANCZOS).save('dsite/icon-192.png'); os.remove('dsite/_art.html')
