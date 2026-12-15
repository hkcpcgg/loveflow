import sys; sys.path.insert(0,'/home/claude/chk'); sys.argv=['x']
src=open('/home/claude/chk/g4.py').read().split('\nrun();')[0]; exec(src)
S2='/home/claude/chk/tw_'
with sync_playwright() as p:
    b,c,pg=ctx(p,360,640); c.add_init_script(KK); c.add_init_script("try{localStorage.setItem('lfa2hs','1')}catch(e){}")
    hide="document.querySelectorAll('[id*=a2h],[class*=a2h],[id*=A2h]').forEach(e=>e.remove())"
    pg.goto(L+'/card/gift/'); pg.wait_for_timeout(900); pg.evaluate(hide); pg.screenshot(path=S2+'a2.png')
    pg.evaluate("document.getElementById('env').click()"); pg.wait_for_timeout(1500); pg.evaluate("window.scrollTo(0,330)"); pg.wait_for_timeout(300); pg.screenshot(path=S2+'a3.png')
    pg.click('#go'); pg.wait_for_timeout(2500); print('선물권 길 › 만들기',pg.url,'새 화면?',pg.evaluate('window.LF_ONE')); pg.screenshot(path=S2+'old.png')
    pg.evaluate('localStorage.clear()'); pg.goto('about:blank'); pg.goto(L+'/card/?c=testcard01'); pg.wait_for_timeout(2500); pg.screenshot(path=S2+'b2.png')
    pg.evaluate("document.getElementById('env').click()"); pg.wait_for_timeout(4000); pg.evaluate("document.querySelector('#giftBox').scrollIntoView({block:'end'});scrollBy(0,30)"); pg.wait_for_timeout(300); pg.screenshot(path=S2+'b3.png')
    pg.click('#giftBox .mk'); pg.wait_for_timeout(2500); print('카드 길 › 만들기',pg.url,'새 화면?',pg.evaluate('window.LF_ONE'))
    # 이미 쓴 휴대폰
    pg.evaluate("localStorage.setItem('lfPaidIds',JSON.stringify({abc:'ev:gift26'}))"); pg.goto(L+'/card/?c=testcard01'); pg.wait_for_timeout(2000); pg.evaluate("document.getElementById('env').click()"); pg.wait_for_timeout(4000); print('이미 쓴 분 칸:',pg.inner_text('#giftBox').replace('\n','|'))
    # 새 만들기
    pg.evaluate('localStorage.clear()'); pg.goto(L+'/card/make.html?one=1&ev=gift26'); pg.wait_for_timeout(2500); pg.screenshot(path=S2+'c1.png'); print('새 화면 글에 선물권:', '선물권' in pg.inner_text('body'))
    b.close()
