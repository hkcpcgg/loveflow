import sys,json; sys.path.insert(0,'/home/claude/chk')
import chk9; from chk9 import *
S='/home/claude/chk/g4_'; L='https://www.loveflow.ai.kr'; MINE=[False]
R0=chk9.route
def rt(r):
    u=r.request.url
    if 'script.google.com' in u and r.request.method=='GET':
        q=dict(x.split('=',1) for x in urlparse(u).query.split('&') if '=' in x)
        if q.get('a')=='evopen': d={'ok':True,'open':True}
        elif q.get('a')=='get': d={'ok':True,'mine':MINE[0],'card':{'to':'이수진 님','from':'김지훈 드림','greeting':'이수진 님께,\n올 한 해 고마웠어요.\n따뜻한 성탄 보내세요.','art':'pa01','date':'2026년 12월 15일','buttons':[]}}
        elif 'price' in u: d={'ok':True,'price':29900,'won':29900}
        else: d={'ok':True}
        s=json.dumps(d,ensure_ascii=False); cb=q.get('cb') or q.get('callback')
        return r.fulfill(status=200,body=(f'{cb}({s})' if cb else s),content_type='application/javascript' if cb else 'application/json',headers={'access-control-allow-origin':'*'})
    return R0(r)
chk9.route=rt
KK="window.__S=[];window.Kakao={_i:false,isInitialized(){return this._i},init(){this._i=true},Share:{sendDefault(o){window.__S.push(o)}}};"
def run(when=None,tag=''):
    with sync_playwright() as p:
        b,c,pg=ctx(p); c.add_init_script(KK)
        if when: pg.clock.install(time=when)
        pg.goto(L+'/card/gift/?from=recv'); pg.wait_for_timeout(700) if not when else pg.clock.run_for(900)
        pg.evaluate("document.getElementById('env').click()"); (pg.clock.run_for(1500) if when else pg.wait_for_timeout(1500)); look(pg,tag+'선물권',S+tag+'1.png'); pg.screenshot(path=S+tag+'1f.png',full_page=True)
        print('  ',pg.inner_text('#vp')[-230:].replace('\n',' | '))
        if not when:
            pg.click('#gShare .kk'); print('  카톡:',json.dumps(pg.evaluate('__S.pop()'),ensure_ascii=False)[:420])
        for m in ([False,True]):
            MINE[0]=m; pg.goto('about:blank'); pg.goto(L+'/card/?c=testcard01'); (pg.clock.run_for(2500) if when else pg.wait_for_timeout(2500))
            pg.evaluate("document.getElementById('env').click()"); (pg.clock.run_for(4000) if when else pg.wait_for_timeout(4000))
            look(pg,tag+('만든 분' if m else '받은 분')); n='3' if m else '2'
            pg.screenshot(path=S+tag+n+'f.png',full_page=True)
            print('  ',pg.evaluate("[getComputedStyle(document.getElementById('mineB')).display,document.querySelector('#giftBox')?.innerText,document.querySelector('.lfdg')?.innerText].join(' / ')").replace('\n','|'))
            if not m and not when:
                pg.locator('#giftBox').scroll_into_view_if_needed(); pg.evaluate("document.querySelector('#giftBox').scrollIntoView({block:'end'});scrollBy(0,120)"); pg.wait_for_timeout(300); pg.screenshot(path=S+'2.png')
                pg.click('#giftBox .kk'); print('  카톡:',pg.evaluate("__S.pop()")['content']['link'])
                pg.click('#giftBox .mk'); pg.wait_for_timeout(2500); print('  만들기:',pg.url, pg.evaluate("localStorage.getItem('lf_event')"), pg.evaluate("document.getElementById('lfevTop')?.innerText"))
            if m and not when:
                pg.evaluate("document.querySelector('.lfdg')?.scrollIntoView({block:'center'})"); pg.wait_for_timeout(300); pg.screenshot(path=S+'3.png')
        pg.goto(L+'/card/gift/send.html'); (pg.clock.run_for(500) if when else pg.wait_for_timeout(500)); look(pg,tag+'보내는 글',S+tag+'4.png')
        b.close()
run(); run('2026-12-26T00:05:00+09:00','끝_')
