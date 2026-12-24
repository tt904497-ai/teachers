import asyncio
from playwright.async_api import async_playwright
from PIL import Image
import shutil,os
import json; C=json.load(open('config.json')); open('site/_art.html','w').write(open('art.tpl.html').read().replace('{{theme}}',C.get('theme','nili')).replace('{{hero}}',C.get('hero','letter')).replace('{{herojs}}','mosaic.js' if C.get('hero')=='name' else 'letter.js'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1200,'height':1200}); await pg.goto('http://127.0.0.1:8123/teachers/'+C['slug']+'/_art.html'); await pg.wait_for_function("document.title==='ok'"); await pg.wait_for_timeout(500)
        await pg.locator('#og').screenshot(path='site/og.jpg',type='jpeg',quality=88); await pg.locator('#ic').screenshot(path='site/icon-512.png'); await b.close()
asyncio.run(main()); Image.open('site/icon-512.png').convert('RGB').resize((192,192),Image.LANCZOS).save('site/icon-192.png'); os.remove('site/_art.html')
