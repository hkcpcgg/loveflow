import json,sys,re
from playwright.sync_api import sync_playwright
LF='http://127.0.0.1:8765'; UR='http://127.0.0.1:8766'
SEEDS=[(LF,u) for u in ['/','/use/','/use/pack/','/card/home.html','/card/make.html','/card/mine.html','/card/sample.html','/card/gift/','/card/gift/send.html','/nori/about/','/nori/buy/','/nori/sample/','/nori/guide/','/poster/make.html','/card/poster-sample.html','/item/map/','/item/set/','/item/memoir/','/hanmadi/','/draw/','/compass.html','/guide/']]+\
 [(UR,u) for u in ['/card/my/','/card/new/','/card/hall/','/card/guide/','/home/','/home/hall/','/card/C-1003/','/card/C-1001/','/card/sample/free/','/card/sample/k/car/','/card/sample-v3/car/','/card/package/','/card/free/','/card/kook/']]
if len(sys.argv)>3: SEEDS=[x for x in SEEDS if x[1]==sys.argv[3]]
elif len(sys.argv)>1: SEEDS=SEEDS[int(sys.argv[1])::int(sys.argv[2])]
import os,mimetypes,urllib.parse
ROOT={'https://www.loveflow.ai.kr':'/home/claude/loveflow','https://loveflow.ai.kr':'/home/claude/loveflow','https://uriyagi.kr':'/home/claude/hkcpcgg/uriyagi','https://www.uriyagi.kr':'/home/claude/hkcpcgg/uriyagi'}
def route(r):
    u=r.request.url
    if u.startswith('http://127.0.0.1'): return r.continue_()
    for h,d in ROOT.items():
        if u.startswith(h+'/') or u==h:
            pth=urllib.parse.unquote(urllib.parse.urlparse(u).path)
            f=d+pth
            if f.endswith('/'): f+='index.html'
            if os.path.isdir(f): f+='/index.html'
            if os.path.isfile(f): return r.fulfill(path=f,content_type=mimetypes.guess_type(f)[0] or 'text/html')
            return r.fulfill(status=404,body='')
    return r.abort()
OBS="""(()=>{window.__m=[];new MutationObserver(ms=>{for(const m of ms){let t=m.type==='childList'?[...m.addedNodes].filter(n=>n.nodeType===1):[m.target.nodeType===1?m.target:m.target.parentElement];for(const e of t){if(e)window.__m.push(e)}}}).observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true,attributeFilter:['class','hidden','style','open']});})()"""
JUDGE="""(el)=>{const vh=innerHeight,top=60,bot=vh-90;const g=window.__g||el;const rel=x=>g.contains(x)||x.contains(g);let inV=0,off=0,offY=[];
for(const e of window.__m){if(!e.isConnected||rel(e))continue;if(e.closest&&e.closest('.lfi .swr,.swd,[class*=marq],[class*=tick]'))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.display==='none')continue;
if(cs.position==='fixed'||r.bottom>top&&r.top<bot)inV++;else{off++;offY.push(Math.round(r.top))}}
return {inV,off,offY:offY.slice(0,3),sy:scrollY}}"""
CANDS="""()=>{const out=[];const els=[...document.querySelectorAll('button,[role=button],summary,[data-c],[data-k],[onclick]')].filter(e=>!e.closest('a[href]')&&!e.closest('#lfFoot,.lf-foot,footer,nav,.lfdock,[class*=dock],[class*=menu],header,.swb'));
for(const e of els){const r=e.getBoundingClientRect();const cs=getComputedStyle(e);if(r.width<8||r.height<8||cs.visibility==='hidden'||cs.display==='none'||e.disabled)continue;const tx=(e.innerText||e.getAttribute('aria-label')||'').trim().replace(/\\s+/g,' ').slice(0,30);out.push(tx)}return out}"""
res=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':412,'height':860},service_workers='block'); ctx.route('**/*',route)
    for base,path in SEEDS:
        pg=ctx.new_page(); pg.on('dialog',lambda d:d.dismiss())
        try: pg.goto(base+path,wait_until='load',timeout=15000)
        except Exception as e: res.append({'p':path,'err':str(e)[:80]}); pg.close(); continue
        pg.wait_for_timeout(1200)
        try: cands=pg.evaluate(CANDS)
        except: cands=[]
        n=min(len(cands),28)
        for i in range(n):
            try:
                pg.goto(base+path,wait_until='load',timeout=15000); pg.wait_for_timeout(900)
                h=pg.evaluate_handle("i=>{const els=[...document.querySelectorAll('button,[role=button],summary,[data-c],[data-k],[onclick]')].filter(e=>!e.closest('a[href]')&&!e.closest('#lfFoot,.lf-foot,footer,nav,.lfdock,[class*=dock],[class*=menu],header,.swb')).filter(e=>{const r=e.getBoundingClientRect();const cs=getComputedStyle(e);return !(r.width<8||r.height<8||cs.visibility==='hidden'||cs.display==='none'||e.disabled)});return els[i]}",i)
                el=h.as_element()
                if not el: continue
                el.scroll_into_view_if_needed(); pg.wait_for_timeout(250)
                sy0=pg.evaluate('scrollY'); pg.evaluate(OBS); url0=pg.url; npages=len(ctx.pages)
                el.evaluate("e=>{const p=e.parentElement;window.__g=(p&&p.querySelectorAll(':scope>button,:scope>[role=button]').length>=2)?p:e;e.click()}"); pg.wait_for_timeout(900)
                if pg.url!=url0 or len(ctx.pages)>npages: continue
                j=pg.evaluate(JUDGE,el)
                moved=abs(j['sy']-sy0)>40
                if moved or j['inV']>0: continue
                kind='화면 밖에서만 바뀜' if j['off'] else '눌러도 화면 그대로'
                res.append({'p':(('LF' if base==LF else 'UR')+path),'b':cands[i],'k':kind,'y':j['offY']})
            except Exception as e:
                pass
        pg.close()
    b.close()
print(json.dumps(res,ensure_ascii=False))
