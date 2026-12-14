import sys,json
sys.argv=['x'];exec(open('/tmp/audit/run.py').read().split('res=[]')[0])
E=[('①명함',UR+'/card/my/'),('②모바일홈',UR+'/home/'),('③홍보 페이지',LF+'/poster/home.html'),('④카드',LF+'/card/home.html'),('⑤이야기방',UR+'/room/about/'),('⑥놀이',LF+'/nori/about/')]
J="""()=>{const L=document.querySelector('.lfi');const t=s=>(s||'').replace(/\\s+/g,' ').trim();const cs=e=>e?getComputedStyle(e).backgroundColor:'';
const go=[...L.querySelectorAll('a.go')];const h1=L.querySelector('h1');
return {title:t(h1&&h1.innerText),head:t((document.querySelector('.lfx-title,.lfx-t,header h1,#lfxTitle')||{}).innerText),
go:go.map(a=>t(a.innerText)+' ['+cs(a)+']'),mine:[...L.querySelectorAll('.mb .mr a')].map(a=>t(a.innerText)),
h2:[...L.querySelectorAll('h2')].map(x=>t(x.innerText)).join(' / '),
more:t((L.querySelector('.more')||{}).innerText),cnb:t((L.querySelector('.cnb em')||{}).innerText),
intro:window.LFIntro&&LFIntro.ver,frame:!!document.querySelector('.lfx-logo'),dock:!!document.querySelector('#lfxTab,.lfx-tab'),back:!!window.LFBack}}"""
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':412,'height':860});ctx.route('**/*',route)
    for n,u in E:
        pg=ctx.new_page();pg.goto(u);pg.wait_for_timeout(2500)
        try: print(n,json.dumps(pg.evaluate(J),ensure_ascii=False))
        except Exception as e: print(n,'ERR',str(e)[:100])
        pg.close()
    b.close()
