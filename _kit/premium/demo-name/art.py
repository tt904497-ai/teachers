"""صورة المشاركة والأيقونات (بعد tiles.py وbuild.py، والخادم على 8123)."""
import os,shutil
from playwright.sync_api import sync_playwright
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..'); shutil.copy('demo-name/art.tpl.html','nsite/_art.html')
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':1200,'height':1200}); g.goto('http://127.0.0.1:8123/teachers/demo-name/_art.html'); g.wait_for_function("document.title==='ok'")
    g.locator('#og').screenshot(path='demo-name/og.jpg',type='jpeg',quality=88); g.locator('#ic').screenshot(path='demo-name/icon-512.png'); b.close()
os.remove('nsite/_art.html'); im=Image.open('demo-name/icon-512.png').convert('RGB'); im.save('demo-name/icon-512.png'); im.resize((192,192),Image.LANCZOS).save('demo-name/icon-192.png')
