import asyncio,sys,os
from playwright.async_api import async_playwright
ts=[float(x) for x in sys.argv[1].split(',')] if len(sys.argv)>1 and sys.argv[1]!='all' else None
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch()
    c=await b.new_context(viewport={"width":360,"height":640},device_scale_factor=3)
    pg=await c.new_page()
    await pg.goto("http://localhost:8777/promo.html",wait_until="networkidle"); await pg.wait_for_timeout(500)
    if ts:
      for t in ts:
        await pg.evaluate(f"render({t})"); await pg.screenshot(path=f"test_{t}.jpg",type="jpeg",quality=92)
    else:
      os.makedirs("fr",exist_ok=True)
      N=int(12.5*30)
      for i in range(N):
        await pg.evaluate(f"render({i/30})"); await pg.screenshot(path=f"fr/{i:04d}.jpg",type="jpeg",quality=92)
    await b.close()
asyncio.run(main())
