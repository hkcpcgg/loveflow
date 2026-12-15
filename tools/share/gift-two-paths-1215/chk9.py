import sys,os,re,json,mimetypes
from urllib.parse import urlparse,unquote
from playwright.sync_api import sync_playwright
LF='/home/claude/loveflow'; UR='/home/claude/uriyagi'
BAD=r'한 장(?!까지)|전단|고객께|1분(?!기)|사장님|고치기'
def route(r):
    u=urlparse(r.request.url); h=u.hostname or ''
    root={'www.loveflow.ai.kr':LF,'loveflow.ai.kr':LF,'uriyagi.kr':UR}.get(h)
    if not root:
        return r.abort() if u.scheme.startswith('http') else r.continue_()
    if r.request.method!='GET': return r.abort()
    p=root+unquote(u.path)
    if os.path.isdir(p): p=os.path.join(p,'index.html')
    elif not os.path.exists(p) and os.path.exists(p+'.html'): p+='.html'
    if not os.path.isfile(p): MISS.append(r.request.url); return r.fulfill(status=404,body='')
    r.fulfill(status=200,body=open(p,'rb').read(),content_type=(mimetypes.guess_type(p)[0] or 'application/octet-stream')+('; charset=utf-8' if p.endswith(('.html','.js','.css','.json')) else ''))
MISS=[]; ERR=[]
JS='''()=>{const w=innerWidth,o=[];document.querySelectorAll('body *').forEach(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(r.width&&s.visibility!='hidden'&&s.position!='fixed'&&r.right>w+1&&!e.closest('[style*="overflow"]'))o.push(e.tagName+'.'+e.className+':'+Math.round(r.right))});
return {sw:document.documentElement.scrollWidth,w,over:document.documentElement.scrollWidth>w?o.slice(0,4):[],img:[...document.images].filter(i=>i.complete&&!i.naturalWidth&&i.src).map(i=>i.src.slice(0,90)),two:[...document.querySelectorAll('button,a.big,a.ln,.nx a')].filter(b=>{const r=document.createRange();r.selectNodeContents(b);const t=[...b.childNodes].every(n=>n.nodeType==3);return t&&b.offsetWidth&&new Set([...r.getClientRects()].map(q=>Math.round(q.top))).size>1}).map(b=>b.textContent.trim().slice(0,30)),text:document.body.innerText}}'''
def look(pg,name,shot=None):
    d=pg.evaluate(JS); bad=sorted(set(re.findall(BAD,d['text'])))
    print(f"{name:34} 폭{d['sw']}/{d['w']} 넘침{d['over']} 깨진그림{d['img']} 두줄{d['two']} 금지{bad} 오류{ERR[:3]} 404{MISS[:3]}"); ERR.clear(); MISS.clear()
    if shot: pg.screenshot(path=shot)
    return d
def ctx(p,w=360,h=740):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome'); c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2,is_mobile=True,has_touch=True,service_workers='block',locale='ko-KR',user_agent=os.environ.get('UA') or None)
    c.route('**/*',route); pg=c.new_page(); pg.on('pageerror',lambda e:ERR.append(str(e)[:160])); return b,c,pg
