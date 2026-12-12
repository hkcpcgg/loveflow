import sys,json
sys.argv=['x'];exec(open('/tmp/audit/run.py').read().split('res=[]')[0])
def gas(r):
    b=r.request.post_data or ''
    if 'recLfMine' in b: body={'status':'ok','id':'1','name':'황규찬','mk':'MK1','cards':[{'no':'C-1003','co':'복요리 맛집 다복','state':'열림','view':'https://uriyagi.kr/card/C-1003/','edit':'https://uriyagi.kr/card/pkg/edit/?no=C-1003','home':'https://uriyagi.kr/home/v/?c=C-1003'}],'rooms':[{'com':'R%d'%i,'name':n,'role':'admin' if i<2 else 'member','view':'https://uriyagi.kr/r','manage':'https://uriyagi.kr/m'} for i,n in enumerate(['공동체 기록 테스트','사랑흐름 우리 이야기','프로방스마을 복요리 맛집 다복 이야기','장파초등학교 동문이야기 방','규찬이의 사랑방','(견본) 문산 자전거 동호회','(견본) 평생학습관 수영 동호회','(견본) 주말 산행 모임'])]}
    elif 'mineNori' in b: body={'ok':True,'res':{'ok':True,'items':[{'t':'복요리 맛집 다복','s':'놀이 가게','u':'/nori/?c=1','m':'/nori/?c=1#admin'}]}}
    else: body={}
    r.fulfill(status=200,content_type='application/json',body=json.dumps(body))
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':412,'height':900});ctx.route('**/*',route);ctx.route('https://script.google.com/**',gas)
    errs=[];pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto(LF+'/mine/');pg.wait_for_timeout(1500);print('A',pg.locator('#KK').inner_text().replace('\n',' | '))
    pg.evaluate("localStorage.setItem('lf_mine_mk','MK1')");pg.reload();pg.wait_for_timeout(2000)
    print('B',pg.locator('#KK').inner_text().replace('\n',' | '))
    for k in ['card','home','room','nori','mcard']:
        print(k, pg.locator('.it[data-k="%s"] .my'%k).inner_text().replace('\n',' / '))
    print('box', pg.locator('#acctBox').count() and pg.locator('#acctBox').inner_text()[:120].replace('\n',' | '))
    pg.screenshot(path='/tmp/cons/mine3.png',full_page=True);print(errs);b.close()
