import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(); pg=await b.new_page(viewport={'width':1920,'height':1080})
        errs=[]; pg.on('pageerror',lambda e:errs.append(str(e)))
        await pg.goto('file:///home/claude/ahlam/vid/page.html'); await pg.wait_for_timeout(500)
        n=await pg.evaluate('N')
        for i in range(n):
            await pg.evaluate(f'show({i})'); await pg.wait_for_timeout(80)
            await pg.screenshot(path=f'f{i:02d}.png')
        print(n,errs); await b.close()
asyncio.run(main())
