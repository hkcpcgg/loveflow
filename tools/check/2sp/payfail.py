# ② 결제는 됐는데 저장·주소가 안 나올 때 — 손님이 보는 말
import os, json, importlib.util
spec=importlib.util.spec_from_file_location('c2','/home/claude/loveflow/tools/check/2_check.py'); c2=importlib.util.module_from_spec(spec); spec.loader.exec_module(c2)
from playwright.sync_api import sync_playwright
B='http://localhost:8806'
def toasts(pg,ms):
  out=set()
  for _ in range(ms//300):
    pg.wait_for_timeout(300)
    t=pg.evaluate("[...document.querySelectorAll('.toast,#toast,.lfpo .msg,.say7,#say7,[class*=toast]')].map(e=>e.innerText.trim()).filter(Boolean).join(' / ')")
    if t: out.add(t[:120])
  return out
with sync_playwright() as p:
  b=p.chromium.launch(proxy={'server':os.environ['HTTPS_PROXY'],'bypass':'localhost'})
  # ㄱ 토스에서 돌아왔는데 이 휴대폰에 주문 기록이 없음(카톡 안 창 → 바깥 브라우저로 돌아온 경우 꼴)
  ctx=b.new_context(viewport={'width':360,'height':740},is_mobile=True); pg=ctx.new_page()
  pg.goto(B+'/card/make.html?one=1&cpay=1&orderId=LFC-x&paymentKey=pk&amount=29900'); print('ㄱ 주문 기록 없음 →',toasts(pg,6000)); pg.screenshot(path='pf_a.png'); ctx.close()
  # ㄴ 승인은 됐는데 카드 서버 「유료 잇기」가 계속 실패
  ctx=b.new_context(viewport={'width':360,'height':740},is_mobile=True)
  pend={'kind':'card','oid':'LFC-t1','amount':29900,'items':[{'id':'chk0000001','k':'k'}],'at':0,'confirmed':True,'pk':'pk','am':29900}
  ctx.add_init_script("localStorage.setItem('lfPayPend',%s);"%json.dumps(json.dumps(pend)))
  def h(r):
    if r.request.method=='POST' and '"a":"pay"' in (r.request.post_data or ''): return r.fulfill(status=200,content_type='application/json',body='{"ok":false,"code":"x"}')
    return r.continue_()
  ctx.route('**/script.google.com/**',h); pg=ctx.new_page()
  pg.goto(B+'/card/make.html?one=1'); print('ㄴ 유료 잇기 실패 →',toasts(pg,20000)); pg.screenshot(path='pf_b.png'); ctx.close()
  b.close()
