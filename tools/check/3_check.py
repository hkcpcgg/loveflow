# 그때 그 놀이 점검 v1 · 3놀이 · 2026-12-21 (총괄-1221-08 · 틀은 card_check.py)
# 쓰는 법: python3 tools/check/3_check.py [--base=https://www.loveflow.ai.kr] [--json=out.json] [주소 …]
#   주소를 안 주면 실서버 놀이 주소 전부(아래 ADDRS)
#   빨간 불 증명(12/21 16:50): 저장소 사본에 흠 여섯(금지 말 · og:image 지움 · 없는 쪽 링크 · bet.js 옛 v · frame.js 뺌(© 없음) · 빨간 「신청 상담」 단추)을 넣고
#   사본을 python3 -m http.server 8802 로 띄워 --base=http://localhost:8802 로 돌림 → 여섯 모두 실패로 잡힘
# 보는 것: 단추 화면 안 · 처음 열기 · 다시 열기(폰 390 × 664 · 사파리 띠 있는 높이) · QR · 카톡 미리보기 그림 · 부품 버전 · 금지 말 · 표준 밖 색 · © 줄 · 단추가 가는 곳 · 화면 오류 · 가로 넘침
import re, sys, json, time
from collections import Counter
from urllib.parse import urljoin, urlparse, unquote
from playwright.sync_api import sync_playwright

BASE = 'https://www.loveflow.ai.kr'
PLAY = ['plane','skip','jachi','top','biseok','disc','ttang','jjim','tower','kite',
        'board','ski','pipe','tramp','neol','swing','vault','sled','rope','bob','srace','slalom','coaster','viking','flume','bike','dive']
ADDRS = ['/nori/', '/nori/?c=101', '/nori/about/', '/nori/all/', '/nori/sample/', '/nori/guide/', '/nori/buy/'] + [f'/nori/play/{k}/' for k in PLAY]
# 금지 말: card_check.py 와 같은 묶음(사전 1-4 · 실수 목록) — 「다복 사장님」은 견본 인물이라 뺌(총괄-1215-07 ⑤)
BAN = ['고치기','한 판','나도 만들기','무료로 먼저','전단지','성함','최고급','다운로드','주소 복사','사탕 하나','음료 한 잔']
# 표준 색(사전 2장): 남색 · 흰 · 투명 · 카카오 · 놀이 자홍 · 금 — 「신청 · 상담 · 시작 · 다시」 같은 화면 틀 단추에만 적용(놀이 판 안 단추 · 선수 옷 색은 놀이 그림이라 뺌)
OKCOL = {'#1e4a76','#ffffff','#fffcf7','#fee500','#b5307a','#c9a96e','transparent'}
FRAME_BTN = r'신청|상담|시작하기|처음으로|놀이 직접|소개로|전체 보기'
PARTS = r'(/(?:lf|nori/play)/[\w./-]+\.js)\?v=([\w.]+)'

FITJS="""()=>{const W=innerWidth,H=innerHeight,r=[];
 const vis=e=>{const s=getComputedStyle(e);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.05)return false;const b=e.getBoundingClientRect();return b.width>4&&b.height>4};
 let anc=e=>{for(let p=e.parentElement;p;p=p.parentElement){const s=getComputedStyle(p);if(s.display=='none'||s.visibility=='hidden'||+s.opacity<.05)return false}return true};
 document.querySelectorAll('button,[role=button],a.btn,.btn,input[type=button]').forEach(e=>{if(!vis(e)||!anc(e)||e.closest('[data-lf-cr],#lfOwnCr'))return;  /* © 줄 「사랑흐름 서비스」는 맨 끝 안내라 내려서 보는 것 */const b=e.getBoundingClientRect();
   const gone=q=>q.bottom<=0||q.top>=H||q.right<=0||q.left>=W;
   if(gone(b)){let p=e.parentElement,hid=false;while(p&&p!==document.body){const st=getComputedStyle(p);if((st.position=='fixed'||st.position=='absolute')&&gone(p.getBoundingClientRect())){hid=true;break}p=p.parentElement}if(hid)return}
   /* 옆으로 넘기는 줄(scroll-snap · 아래 점 버튼으로도 넘김)의 다음 쪽에 통째로 있는 것은 넘기면 닿음 — 반쯤 잘린 것은 그대로 실패 (261230 가게 모습) */
   if(b.left>=W||b.right<=0){let sn=false;for(let q=e.parentElement;q&&q!==document.body;q=q.parentElement){if(getComputedStyle(q).scrollSnapType.indexOf('x')===0){sn=true;break}}if(sn)return}
   const out=[];if(b.left<-2)out.push('왼'+Math.round(-b.left));if(b.right>W+2)out.push('오'+Math.round(b.right-W));
   /* 아래 · 위: 쪽 전체가 내려 보는 쪽(첫 화면 · 목록)은 손가락으로 내리면 닿으므로 괜찮음 — 단추를 가두는 칸(overflow)이 자르면 실패 */
   let clip=null;for(let q=e.parentElement;q&&q!==document.body&&q!==document.documentElement;q=q.parentElement){const st=getComputedStyle(q);if(st.overflowY!='visible'){const qr=q.getBoundingClientRect();if(b.bottom>qr.bottom+2||b.top<qr.top-2){clip=[q,qr];break}}}
   if(clip){out.push((b.bottom>clip[1].bottom?'아래':'위')+Math.round(b.bottom>clip[1].bottom?b.bottom-clip[1].bottom:clip[1].top-b.top)+(getComputedStyle(clip[0]).overflowY=='hidden'?' 잘림':' 안쪽을 내려야 보임'))}
   else{const pageScroll=document.documentElement.scrollHeight>H+2;if(!pageScroll){if(b.top<-2)out.push('위'+Math.round(-b.top));if(b.bottom>H+2)out.push('아래'+Math.round(b.bottom-H))}}
   if(out.length)r.push((e.innerText||e.getAttribute('aria-label')||e.id||e.className||'').trim().replace(/\\s+/g,' ').slice(0,16)+'('+out.join(',')+')')});
 return {bad:r,sw:document.documentElement.scrollWidth-W,sh:document.documentElement.scrollHeight-H}}"""

def hexcol(c):
    m = re.match(r'rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)', c or '')
    if not m: return c
    if m.group(4) is not None and float(m.group(4)) == 0: return 'transparent'
    return '#%02x%02x%02x' % tuple(int(m.group(i)) for i in (1,2,3))


def check(ctx, base, path, inject, seen_parts):
    url = base + path; ok = []; fail = []; errs = []; docs = []
    pg = ctx.new_page(); pg.on('pageerror', lambda e: errs.append(str(e)[:80]))
    def keep(r):  # 이 주소의 문서 응답 원문(다시 열린 것까지) — 화면이 나중에 넣은 meta 와 섞이지 않게
        if r.request.resource_type == 'document' and r.url.split('?')[0].split('#')[0] == url.split('?')[0]:
            try: docs.append(r.text())
            except Exception: pass
    pg.on('response', keep)
    resp = pg.goto(url, wait_until='domcontentloaded', timeout=45000); raw = resp.text() if resp else ''
    pg.wait_for_timeout(4000)
    try: pg.wait_for_load_state('networkidle', timeout=15000)  # 늘 새 화면이 다시 열기를 끝낼 때까지
    except Exception: pass
    raw = docs[-1] if docs else raw  # 마지막으로 받은 문서 원문
    pass
    # 1 처음 열기
    def opened():
        if '/nori/play/' in path: return pg.evaluate("()=>{const b=document.getElementById('btnStart');return !!b&&b.getBoundingClientRect().height>0}")
        if path.startswith('/nori/?') or path == '/nori/': return pg.evaluate("()=>document.querySelectorAll('a.g').length>5")
        return pg.evaluate("()=>document.body.innerText.trim().length>80")
    st = resp.status if resp else 0
    o1 = st == 200 and opened()
    (ok if o1 else fail).append('처음 열기' + ('' if o1 else f' 안 뜸(상태 {st})'))
    # 가로 넘침
    ov = pg.evaluate("()=>document.documentElement.scrollWidth-innerWidth")
    (ok if ov <= 1 else fail).append('가로 넘침 0' if ov <= 1 else f'가로 넘침 {ov}px')
    # 2 카톡 미리보기 그림
    m = re.search(r'<meta property="og:image" content="([^"]+)"', raw)
    if not m: fail.append('카톡 미리보기 그림 없음(og:image)')
    else:
        img = urljoin(url, m.group(1)); r = ctx.request.get(img)
        ct = r.headers.get('content-type', '')
        (ok if r.status == 200 and ct.startswith('image') else fail).append(f'카톡 미리보기 그림 {urlparse(img).path} {r.status}')
    t = re.search(r'<meta property="og:title" content="([^"]*)"', raw)
    (ok if t and t.group(1).strip() else fail).append('카톡 미리보기 제목' + (' 있음' if t and t.group(1).strip() else ' 없음'))
    # 3 부품 버전(같은 부품을 화면마다 다른 버전으로 부르면 실패 · 뒤에서 모아 셈)
    for f, v in re.findall(PARTS, raw): seen_parts.setdefault(f, []).append((path, v))
    # 4 금지 말(보이는 글)
    txt = pg.evaluate("()=>document.body.innerText")
    bw = [w for w in BAN if re.search(r'(?<![가-힣])' + re.escape(w), txt)]  # 「납작한 판」 같은 낱말 속은 빼고
    (fail if bw else ok).append('금지 말' + (f'({",".join(bw)})' if bw else ' 0'))
    # 5 표준 밖 색(화면 틀 단추)
    cols = pg.evaluate("""(re)=>[...document.querySelectorAll('a,button')].filter(e=>{const r=e.getBoundingClientRect();return r.height>20&&new RegExp(re).test(e.innerText)&&!e.closest('#board,.ncard,canvas')}).map(e=>[e.innerText.trim().slice(0,14),getComputedStyle(e).backgroundColor])""", FRAME_BTN)
    bad = [f'{n} {hexcol(c)}' for n, c in cols if hexcol(c) not in OKCOL]
    (fail if bad else ok).append('표준 밖 색' + (' ' + ' · '.join(bad) if bad else f' 0(틀 단추 {len(cols)})'))
    # 5-2 단추가 화면 안(261224 대표 「휴대폰에서 단추가 안으로 안 들어옴」) · 닫혀 화면 밖으로 내려간 창은 빼고
    fb = pg.evaluate(FITJS)['bad']
    (fail if fb else ok).append('단추 화면 안' + (' 밖: ' + ' · '.join(fb[:4]) if fb else ''))
    # 6 © 줄
    cp = '©' in txt or 'LFRI' in txt
    (ok if cp else fail).append('© 줄' + ('' if cp else ' 없음'))
    # 7 단추가 가는 곳(같은 누리집 · 우리 이야기)
    hrefs = pg.evaluate("()=>[...document.querySelectorAll('a[href]')].map(a=>a.href)")
    tgt = sorted({h.split('#')[0] for h in hrefs if urlparse(h).netloc in (urlparse(base).netloc, 'uriyagi.kr', 'www.loveflow.ai.kr') and urlparse(h).scheme.startswith('http')})
    broken = []
    for h in tgt:
        try:
            s = ctx.request.get(h, max_redirects=5).status
            if s >= 400: broken.append(f'{unquote(urlparse(h).path)} {s}')
        except Exception as e: broken.append(f'{urlparse(h).path} 못 엶')
    (fail if broken else ok).append('단추가 가는 곳' + (' ' + ' · '.join(broken) if broken else f' {len(tgt)}곳 열림'))
    # 8 QR
    if path.startswith('/nori/?') or path == '/nori/':
        fail.append('【확인 안 됨】 QR: 가게 QR은 관리자 창(로그인) 안에만 있음 · 이 점검기는 로그인 안 함')
    else: ok.append('QR 해당 없음(이 화면엔 QR 없음)')
    # 9 다시 열기
    pg.reload(wait_until='domcontentloaded'); pg.wait_for_timeout(3000)
    o2 = opened()
    (ok if o2 else fail).append('다시 열기' + ('' if o2 else ' 안 뜸'))
    if errs: fail.append('화면 오류 ' + errs[0])
    pg.close()
    return {'path': path, 'url': url, 'ok': ok, 'fail': fail}

def run(paths, base=BASE, inject=False):
    rows = []; parts = {}
    with sync_playwright() as p:
        b = p.chromium.launch()
        ctx = b.new_context(viewport={'width': 390, 'height': 664}, is_mobile=True, has_touch=True,
                            user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')
        ctx.add_init_script("try{sessionStorage.setItem('lf_from_hq','1')}catch(e){}")  # 점검이 손님 기록을 남기지 않게
        def block(route):  # 놀이 서버(Apps Script)에는 쓰지 않음 · 읽기만도 막음(손님 기록 0)
            route.abort()
        ctx.route(re.compile(r'script\.google(usercontent)?\.com'), block)
        for pa in paths:
            try: rows.append(check(ctx, base, pa, inject, parts))
            except Exception as e: rows.append({'path': pa, 'url': base + pa, 'ok': [], 'fail': ['점검 못 함 ' + str(e)[:80]]})
        b.close()
    for f, lst in parts.items():  # 부품 버전(?v= 꼬리표): 놀이 화면들 가운데 가장 높은 것과 다르게 부르면 옛 것이 남을 수 있어 실패
        def key(v): return [int(x) if x.isdigit() else x for x in re.split(r'[.]', v)]
        top = max((v for _, v in lst), key=key)
        for pa, v in lst:
            r = next(x for x in rows if x['path'] == pa)
            (r['ok'] if v == top else r['fail']).append(f'부품 {f.split("/")[-1]} v={v}' + ('' if v == top else f'(기준 v={top})'))
    return rows

if __name__ == '__main__':
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    opt = dict(a[2:].split('=', 1) if '=' in a else (a[2:], '1') for a in sys.argv[1:] if a.startswith('--'))
    r = run(args or ADDRS, opt.get('base', BASE), 'inject' in opt)
    out = json.dumps(r, ensure_ascii=False, indent=1)
    if 'json' in opt: open(opt['json'], 'w').write(out)
    for x in r: print(('통과 ' if not x['fail'] else '실패 ') + x['path'], '|', ' / '.join(x['fail']) or '-')
