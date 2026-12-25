# 총괄-1225-10 ③④ — 가지 ny27-all-1225 를 여러 시각으로 돌려 무료/유료 판정과 7번 상자 확인
import sys, os, importlib.util
spec=importlib.util.spec_from_file_location('c2','/home/claude/loveflow/tools/check/2_check.py'); c2=importlib.util.module_from_spec(spec); spec.loader.exec_module(c2)
from playwright.sync_api import sync_playwright
px=os.environ.get('HTTPS_PROXY'); B='http://localhost:8806'
TIMES=[('12/25 23:50','Date.UTC(2026,11,25,14,50)'),('12/26 0:10','Date.UTC(2026,11,25,15,10)'),('1/15 23:50','Date.UTC(2027,0,15,14,50)'),('1/16 0:10','Date.UTC(2027,0,15,15,10)')]
CASES=[('?one=1&ev=gift26&art=pn17','선물권·새해'),('?one=1&art=pn17','그냥·새해'),('?one=1&sale=shop1&art=pn17','판매주소·새해'),('?one=1&ev=gift26&art=pb07','선물권·크리스마스')]
def H0(pg,k): pg.click('#oR [data-s="%s"] .oH'%k); pg.wait_for_timeout(800)
with sync_playwright() as p:
  b=p.chromium.launch(proxy={'server':px,'bypass':'localhost'})
  for tn,tc in TIMES:
    for q,tag in CASES:
      ctx=b.new_context(viewport={'width':360,'height':740},is_mobile=True,ignore_https_errors=True)
      ctx.add_init_script(c2.CLK%tc); ctx.route('**/script.google.com/**',c2.fake_save); pg=ctx.new_page(); E=[]; pg.on('pageerror',lambda e:E.append(str(e)[:70]))
      pg.goto(B+'/card/make.html'+q); pg.wait_for_timeout(3500)
      fr=pg.evaluate("(function(){try{var d=LFRoute.decide('card',nyArt()?'ny':'xmas');return (d.free?'무료':'유료')+'/'+d.why}catch(e){return ''+e}})()")
      try:
        H0(pg,'who'); pg.fill('#oR [data-s=who] input[placeholder*="홍길동"]','김정훈 대표님께'); H0(pg,'msg'); H0(pg,'sig'); pg.fill('#from','사랑흐름 대표 황규찬'); H0(pg,'biz'); H0(pg,'env'); H0(pg,'send'); pg.wait_for_timeout(6000)
        t=pg.evaluate("(document.querySelector('#oR [data-s=send]')||{}).innerText||''")
        box='결제 29,900' if '29,900원' in t else ('선물권 사용' if '선물권 사용하기' in t else t[:50].replace('\n','/'))
        ln=[x for x in ('선물권은 새해 그림만 돼요','선물권은 크리스마스 그림만 돼요','12월 25일까지','1월 15일까지','1월 31일까지') if x in t]
      except Exception as ex: box='막힘:'+str(ex)[:60]; ln=[]
      print(f'{tn} | {tag} | 판정 {fr} | 7번 {box} | 글 {ln} | 오류 {E}',flush=True)
      ctx.close()
  b.close()
