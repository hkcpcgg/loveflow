import os
from playwright.sync_api import sync_playwright
px=os.environ.get('HTTPS_PROXY'); B='https://www.loveflow.ai.kr'
P=['/poster/','/poster/make.html','/poster/home.html','/poster/loveflow.html','/card/poster-sample.html','/memoir/','/memoir/home.html','/memoir/ask.html','/memoir/book.html','/memoir/invite.html','/memoir/voice.html','/memoir/sign.html','/memoir/friends.html','/rec/','/rec/print.html','/card/gift/','/card/home.html','/card/mine.html','/card/sample.html']
with sync_playwright() as p:
  b=p.chromium.launch(proxy={'server':px})
  for u in P:
    ctx=b.new_context(viewport={'width':360,'height':740},is_mobile=True,ignore_https_errors=True); pg=ctx.new_page(); E=[]; bad=[]
    pg.on('pageerror',lambda e:E.append(str(e)[:80]))
    pg.on('response',lambda r: bad.append(f'{r.status} {r.url[-50:]}') if r.status>=400 and 'loveflow' in r.url else None)
    try:
      r=pg.goto(B+u,timeout=30000); pg.wait_for_timeout(3500)
      ov=pg.evaluate("document.documentElement.scrollWidth>innerWidth+2")
      bt=pg.evaluate("[...document.querySelectorAll('a,button')].filter(e=>e.offsetParent&&e.innerText.trim()).length")
      tl=pg.title()[:30]
      print(f'{u} | {r.status} | {tl} | 단추 {bt} | 옆넘침 {ov} | 오류 {E[:2]} | 빠진 파일 {bad[:3]}',flush=True)
      pg.screenshot(path='/home/claude/work/sm_'+u.strip('/').replace('/','_').replace('.html','')+'.png')
    except Exception as ex: print(u,'막힘',str(ex)[:80],flush=True)
    ctx.close()
  b.close()
