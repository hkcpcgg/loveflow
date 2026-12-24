# 3놀이 · 놀이판 안 단추 화면 안 점검(전수) · 261224 · 대표 12:45 「휴대폰에서 단추가 안으로 안 들어옴」
# 쓰는 법: python3 tools/check/3_fit.py https://www.loveflow.ai.kr 360x640,375x553,390x664,412x740 [놀이 쉼표] [결과.json] [--shot]
# 놀이판(/nori/?c=101) 놀이 전부를 차례로 열어 · 시작 전 · 시작 뒤 · 끝 창(.done · #pEnd)에서 단추가 화면 밖이면 적음 · 서버 요청은 막음(손님 기록 0) · 한 크기 약 12분
# 단추가 화면 안에 있는지 · 놀이판 안(/nori/?c=101) 놀이 전부 × 휴대폰 크기
import sys, json, re, time
from playwright.sync_api import sync_playwright
BASE=sys.argv[1]; SIZES=[tuple(map(int,s.split('x'))) for s in sys.argv[2].split(',')]; ONLY=sys.argv[3].split(',') if len(sys.argv)>3 and sys.argv[3] else None
OUT=sys.argv[4] if len(sys.argv)>4 else '3_fit_out.json'
JS="""()=>{const W=innerWidth,H=innerHeight,r=[];
 const vis=e=>{const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.05)return false;const b=e.getBoundingClientRect();return b.width>4&&b.height>4};
 let anc=e=>{for(let p=e.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.05)return false}return true};
 document.querySelectorAll('button,[role=button],a.btn,.btn,input[type=button]').forEach(e=>{if(!vis(e)||!anc(e))return;const b=e.getBoundingClientRect();
   const gone=q=>q.bottom<=0||q.top>=H||q.right<=0||q.left>=W;
   if(gone(b)){let p=e.parentElement,hid=false;while(p&&p!==document.body){const st=getComputedStyle(p);if((st.position=='fixed'||st.position=='absolute')&&gone(p.getBoundingClientRect())){hid=true;break}p=p.parentElement}if(hid)return}
   const out=[];if(b.left<-2)out.push('왼'+Math.round(-b.left));if(b.right>W+2)out.push('오'+Math.round(b.right-W));if(b.top<-2)out.push('위'+Math.round(-b.top));if(b.bottom>H+2)out.push('아래'+Math.round(b.bottom-H));
   if(out.length)r.push((e.innerText||e.getAttribute('aria-label')||e.id||e.className||'').trim().replace(/\\s+/g,' ').slice(0,16)+'('+out.join(',')+')')});
 return {bad:r,sw:document.documentElement.scrollWidth-W,sh:document.documentElement.scrollHeight-H}}"""
def frame_of(pg):
    for f in pg.frames:
        if f!=pg.main_frame and (f.url=='about:srcdoc' or '/nori/play/' in f.url): return f
    return None
def start(f):
    for sel in ['#btnStart','text=/^(시작|시작하기|놀이 시작|해 볼까요|시작!)/']:
        try:
            l=f.locator(sel).first
            if l.count() and l.is_visible(): l.click(timeout=2500); f.page.wait_for_timeout(900); break
        except Exception: pass
    for _ in range(2):
        try:
            l=f.locator('text=/^시작!?$/').first
            if l.count() and l.is_visible(): l.click(timeout=2000); f.page.wait_for_timeout(900)
        except Exception: pass
res=[]
SHOT='--shot' in sys.argv
with sync_playwright() as p:
    b=p.chromium.launch()
    for (w,h) in SIZES:
        ctx=b.new_context(viewport={'width':w,'height':h},is_mobile=True,has_touch=True,device_scale_factor=2)
        pass  # 본부 띠가 붙으면 손님 화면보다 좁아짐 · 서버 요청은 아래에서 막음
        ctx.route(re.compile(r'script\.google'),lambda r:r.abort())
        pg=ctx.new_page(); pg.goto(BASE+'/nori/?c=101',wait_until='domcontentloaded'); pg.wait_for_timeout(2500)
        tiles=pg.evaluate("()=>[...document.querySelectorAll('.g[data-go],a.g[href^=\"/nori/play/\"]')].map(e=>e.dataset.go||e.getAttribute('href').split('/')[3])")
        tiles=list(dict.fromkeys(tiles))
        for k in tiles:
            if ONLY and k not in ONLY: continue
            row={'k':k,'size':f'{w}x{h}'}
            try:
                pg.goto(BASE+'/nori/?c=101',wait_until='domcontentloaded'); pg.wait_for_timeout(1500)
                sel=f'.g[data-go="{k}"]' if len(k)==2 else f'a.g[href^="/nori/play/{k}/"]'
                pg.evaluate("s=>document.querySelector(s).click()",sel); pg.wait_for_timeout(2500)
                f=frame_of(pg)
                if not f: row['err']='창 안 열림'; res.append(row); continue
                row['a']=f.evaluate(JS); start(f); pg.wait_for_timeout(1500)
                row['b']=f.evaluate(JS)
                n=f.evaluate("()=>{let n=0;document.querySelectorAll('#pEnd,.end,[id*=nd]').forEach(e=>{if(/^(pEnd|end|endBox|pnEnd)$/i.test(e.id)||e.classList.contains('end')){e.classList.remove('hidden');e.hidden=false;if(getComputedStyle(e).display=='none')e.style.display='block';n++}});document.querySelectorAll('.done').forEach(e=>{e.classList.add('on');n++});return n}")
                pg.wait_for_timeout(500); row['c']=f.evaluate(JS) if n else None
                row['outer']=pg.evaluate(JS)
                if SHOT: pg.screenshot(path=f'3_fit_{k}_{w}x{h}.png')
            except Exception as e: row['err']=str(e)[:100]
            res.append(row); print(row['size'],k,(row.get('a') or {}).get('bad'),(row.get('b') or {}).get('bad'),(row.get('c') or {}).get('bad') if row.get('c') else '-',row.get('err',''),flush=True)
        ctx.close()
    b.close()
json.dump(res,open(OUT,'w'),ensure_ascii=False,indent=0)
