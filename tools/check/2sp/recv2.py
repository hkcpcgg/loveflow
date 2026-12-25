import os, importlib.util
spec=importlib.util.spec_from_file_location('c2','/home/claude/loveflow/tools/check/2_check.py'); c2=importlib.util.module_from_spec(spec); spec.loader.exec_module(c2)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
  b=p.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'localhost'})
  for tn,tc in (('12/26 0:10','Date.UTC(2026,11,25,15,10)'),('1/16 0:10','Date.UTC(2027,0,15,15,10)')):
    for art in ('pn17','pb07'):
      ctx=b.new_context(viewport={'width':360,'height':740},is_mobile=True); ctx.add_init_script(c2.CLK%tc); ctx.route('**/script.google.com/**',c2.fake_card(art)); pg=ctx.new_page()
      pg.goto('http://localhost:8806/card/?c=chk0000002'); pg.wait_for_timeout(4500)
      en=pg.query_selector('#cenv .env')
      if en: en.click(); pg.wait_for_timeout(3000)
      g=pg.evaluate("(document.getElementById('giftBox')||{}).innerText||''")
      print(tn,art,'| 선물권 띠:',bool(g.strip()),'|',g.replace('\n',' / ')[:110],'| 끝 단추:',pg.evaluate("getComputedStyle(document.getElementById('mineB')).display"))
      if tn.startswith('12') and art=='pn17': pg.evaluate("document.getElementById('giftBox').scrollIntoView({block:'center'})"); pg.wait_for_timeout(500); pg.screenshot(path='recv_ny_1226.png')
      ctx.close()
  b.close()
