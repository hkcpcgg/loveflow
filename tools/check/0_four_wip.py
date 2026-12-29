import asyncio,glob,sys
from playwright.async_api import async_playwright
exe=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux*/chrome')[0]
W=int(sys.argv[1]) if len(sys.argv)>1 else 412;Hh=int(sys.argv[2]) if len(sys.argv)>2 else 780
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path=exe,args=['--no-sandbox','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']);c=await b.new_context(viewport={'width':W,'height':Hh},is_mobile=True,has_touch=True,permissions=['microphone']);g=await c.new_page();g.set_default_timeout(6000);errs=[]
    g.on('pageerror',lambda e:errs.append(str(e)[:200]))
    async def rt(r):
      u=r.request.url
      if '127.0.0.1' in u: await r.continue_()
      elif 'uriyagi.kr/card/env.js' in u: await r.fulfill(path='/tmp/env.js',content_type='text/javascript')
      elif 'uriyagi.kr/card/parts.js' in u: await r.fulfill(path='/tmp/parts.js',content_type='text/javascript')
      else: await r.abort()
    await g.route('**/*',rt)
    n=0
    async def shot():
      nonlocal n; n+=1; await g.wait_for_timeout(1300); await g.screenshot(path=f'/tmp/f{n}.png')
      ov=await g.evaluate("document.documentElement.scrollWidth-innerWidth")
      if ov>0: print('옆 넘침',n,ov)
    H=lambda k:g.locator(f'#oR [data-s={k}] .oH').click()
    await g.goto('http://127.0.0.1:8114/card/make.html?ev=gift26&one=1&way=recv',wait_until='domcontentloaded');await g.wait_for_timeout(3000)
    await shot()
    await g.locator('#oA button').nth(1).click(); await H('who'); await shot()
    print('인사말 가림(받는 분 전)',await g.locator('#oR [data-s=who] .oGr:visible').count())
    await H('sig'); await g.wait_for_timeout(400); print('받는 분 없이 넘어가나:',await g.locator('.oS.on').get_attribute('data-s'))
    await g.fill('#allName','할머니께'); await shot(); print('인사말',(await g.locator('.oGr.sel').inner_text())[:60])
    await g.locator('.oGr').nth(1).click(); await H('sig'); await shot()
    await H('env'); await g.wait_for_timeout(500); print('이름 없이:',await g.locator('.oS.on').get_attribute('data-s'))
    await g.fill('#from','홍길동'); await H('env'); await g.wait_for_timeout(500); print('손글씨 권함',await g.locator('.oSq').count()); await g.click('.oSq .n'); await shot()
    await g.locator('.oX button').nth(0).click(); await shot()
    await g.click('#recBtn'); await g.wait_for_timeout(2500)
    await g.locator('#oR [data-s=env] .oN').click(); await g.wait_for_timeout(300); print('녹음 중 보내기 막음:',await g.locator('.oS.on').get_attribute('data-s'))
    await g.click('#recBtn'); await shot(); print('목소리',await g.evaluate("(MX.voice||'').length"),await g.locator('.oX').inner_text())
    await g.locator('.oX button').nth(1).click(); await g.wait_for_timeout(900)
    I=g.locator('#lfBiz input:visible'); await I.nth(0).fill('복요리 맛집 다복'); await I.nth(1).fill('031-948-2714'); await I.nth(2).fill('경기 파주시 탄현면 매봉길 17-13'); await shot(); print(await g.locator('.oX').inner_text(), await g.input_value('#from'))
    await g.locator('.oX button').nth(2).click(); await shot(); print('사진칸 보임',await g.locator('.photos2:visible').count())
    await g.locator('.oX button').nth(2).click(); await g.wait_for_timeout(400)
    await g.locator('#oR [data-s=env] .oN').click(); await g.wait_for_timeout(4000); await shot(); print('보내기',(await g.locator('#oR [data-s=send]').inner_text())[:260].replace('\n',' / '))
    await g.locator('.oBk button').nth(1).click(); await g.wait_for_timeout(900); print('수정하기 ›',await g.locator('.oS.on').get_attribute('data-s')); await shot()
    for k in ('who','sig','env'): await H(k); await g.wait_for_timeout(700)
    await g.go_back(); await g.wait_for_timeout(700); print('뒤로 ›',await g.locator('.oS.on').get_attribute('data-s'))
    await H('env'); await g.wait_for_timeout(500); await g.locator('#oR [data-s=env] .oN').click(); await g.wait_for_timeout(3000); print('다시 보내기 ›',await g.locator('.oS.on').get_attribute('data-s'))
    print('오류',errs,'화면',n); await b.close()
asyncio.run(main())
