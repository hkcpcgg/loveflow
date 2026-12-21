# 2상품 점검기 v1 · 상품 공사 · 2026-12-21 (총괄-1221-08 · card_check.py 틀을 넓힘)
# 마음 카드 · 선물권 · 모바일 홍보 페이지 실주소를 휴대폰 390 으로 엶
# 볼 것 아홉: 처음 열기 · 다시 열기 · QR(홍보 페이지) · 카톡 미리보기 그림 · 부품 버전 · 금지 말 · 표준 밖 색 · © 줄 · 단추 가는 곳
# 쓰는 법: python3 tools/check/2_check.py [--proof] [--out 결과.json] [주소…]
#   --proof : 일부러 흠을 넣은 쪽(가짜 주소)을 돌려 아홉 다 빨간 불인지 먼저 증명
# 손님이 만든 카드 · 홍보 페이지는 기본 목록에 넣지 않음(열면 열어 본 횟수에 셀 수 있음 · 대표 결정 기다림)
import re, sys, json, time, io, urllib.request, urllib.parse
from playwright.sync_api import sync_playwright

LF = 'https://www.loveflow.ai.kr'
URI = 'https://uriyagi.kr'
CHROME = '/usr/bin/google-chrome'
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148'

PAGES = [  # (상품, 주소, 갈래)  갈래: screen 화면 · card 받은 카드 · poster 홍보 페이지 결과물
    ('마음 카드', LF + '/card/home.html', 'screen'),
    ('마음 카드', LF + '/card/make.html', 'screen'),
    ('마음 카드', LF + '/card/sample.html', 'screen'),
    ('마음 카드', LF + '/card/?c=ynjsn2cmdc', 'card'),          # 다복 견본 카드
    ('마음 카드', LF + '/c/?c=ynjsn2cmdc', 'card'),             # 카톡 미리보기 문(크리스마스)
    ('마음 카드', LF + '/c/n/?c=ynjsn2cmdc', 'card'),           # 카톡 미리보기 문(새해)
    ('마음 카드', LF + '/card/mine.html', 'screen'),
    ('선물권', LF + '/card/gift/', 'screen'),
    ('선물권', LF + '/card/gift/open/', 'screen'),
    ('홍보 페이지', LF + '/poster/home.html', 'screen'),
    ('홍보 페이지', LF + '/poster/make.html', 'screen'),
    ('홍보 페이지', LF + '/poster/?p=loveflow', 'poster'),
] + [('홍보 페이지', LF + '/poster/?p=ex' + k, 'poster') for k in
     ['class', 'exhibit', 'market', 'meet', 'notice', 'perform', 'recruit', 'shop']]

BAN = ['고치기', '고쳐', '한 판', '나도 만들기', '무료로 먼저', '브라우저', '디지털 마음카드', '단톡방에 올릴 내 말']
STD = {  # 사전 v1.3 2장 + 선물권 금빛 · 구리 + 상품 색 + 결과물 바탕색
    '#1e4a76', '#c9a96e', '#fffcf7', '#ffffff', '#2e3a46', '#4a525c', '#fee500', '#191919', '#7a3520', '#fbf1e6',
    '#5c4300', '#fff1bf', '#14593a', '#e3efe7', '#8e1b14', '#f8e4e1', '#4b33b0', '#2c6e91', '#2f7d4f', '#d46a1c',
    '#b3261e', '#b8860b', '#b5307a', '#4a5563', '#c9a24f', '#a7683d', '#173757', '#2b2f36', '#1e4b3c', '#5a2333',
    '#4a3628', '#22466b', '#373c45', '#28594a', '#682d3e', '#574233', '#f6f2eb', '#000000'}

_cache = {}
def fetch(url, override=None):
    if override and url in override: return 200, 'text/html', override[url].encode()
    if url in _cache: return _cache[url]
    try:
        r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=20)
        v = (r.status, r.headers.get('Content-Type', ''), r.read())
    except urllib.error.HTTPError as e: v = (e.code, '', b'')
    except Exception as e: v = (0, str(e)[:40], b'')
    _cache[url] = v; return v

def env_current():
    s, _, b = fetch(URI + '/card/env.js?t=%d' % time.time())
    m = re.search(r'card/env\.js · v([0-9.]+)', b.decode('utf-8', 'replace')); return m.group(1) if m else '?'

def og_check(html):
    m = re.search(r'property="og:image"\s+content="([^"]+)"', html)
    t = re.search(r'property="og:title"\s+content="([^"]*)"', html)
    if not m: return False, '카톡 미리보기 그림 없음(og:image)'
    s, ct, b = fetch(m.group(1))
    if s != 200 or 'image' not in ct: return False, f'카톡 미리보기 그림 안 열림({s} · {m.group(1)[-40:]})'
    try:
        from PIL import Image; w, h = Image.open(io.BytesIO(b)).size
    except Exception: return False, '카톡 미리보기 그림 깨짐'
    if not t or not t.group(1).strip(): return False, f'카톡 미리보기 제목 없음 · 그림 {w}×{h}'
    return True, f'카톡 미리보기 그림 {w}×{h} · 제목 「{t.group(1)[:24]}」'

def hexc(c):
    m = re.match(r'rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)', c or '')
    if not m or (m.group(4) is not None and float(m.group(4)) == 0): return None
    return '#%02x%02x%02x' % tuple(int(m.group(i)) for i in (1, 2, 3))

JS_COLLECT = r"""()=>{
 const vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'};
 const btn=[...document.querySelectorAll('button,a,[role=button],.btn')].filter(vis).filter(e=>e.getBoundingClientRect().height>=36);
 const cols=btn.filter(e=>!e.querySelector('img,canvas,video')&&getComputedStyle(e).backgroundImage==='none').map(e=>({t:(e.innerText||'').trim().replace(/\s+/g,' ').slice(0,16),bg:getComputedStyle(e).backgroundColor,frame:(()=>{let a=e;while(a&&a!==document.body&&a!==document.documentElement){if(/lfx|svc|lf-/.test((a.getAttribute('class')||'')+' '+(a.id||'')))return true;a=a.parentElement}return false})()}));
 const links=[...document.querySelectorAll('a[href]')].filter(vis).map(a=>({t:(a.innerText||'').trim().slice(0,16),h:a.href}));
 const txt=document.body?document.body.innerText:'';
 const over=document.documentElement.scrollWidth>window.innerWidth+2;
 return {cols,links,len:txt.replace(/\s/g,'').length,copy:txt.includes('©'),txt,over};}"""

def qr_check(pg, url):
    try:
        pg.evaluate("()=>{document.querySelectorAll('details').forEach(d=>d.open=true);document.querySelectorAll('.lff').forEach(e=>e.classList.add('on'));document.querySelectorAll('[hidden],.fold-body,.fd-b').forEach(e=>{e.hidden=false;e.style.display='block'})}")
        loc = pg.locator('[class*=qr] img, [class*=qr] canvas, [class*=qr] svg, img[src*="qr"], [id*=qr] img, [id*=qr] canvas, [id*=qr] svg').first
        if loc.count() == 0: return False, 'QR 없음'
        loc.scroll_into_view_if_needed(timeout=3000)
        png = loc.screenshot(timeout=5000)
        import cv2, numpy as np
        im = cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_COLOR)
        im = cv2.copyMakeBorder(cv2.resize(im, None, fx=3, fy=3, interpolation=cv2.INTER_NEAREST), 40, 40, 40, 40, cv2.BORDER_CONSTANT, value=(255, 255, 255))
        val, _, _ = cv2.QRCodeDetector().detectAndDecode(im)
        if not val: return False, 'QR 있음 · 읽히지 않음'
        a, b = urllib.parse.urlparse(val), urllib.parse.urlparse(url)
        same = a.netloc.replace('www.', '') == b.netloc.replace('www.', '') and a.path.rstrip('/') == b.path.rstrip('/') and a.query == b.query
        return same, ('QR 같은 주소' if same else f'QR 다른 주소({val[:50]})')
    except Exception as e:
        return False, 'QR 못 봄(' + str(e)[:40] + ')'

def run(pages, override=None):
    cur = env_current(); rows = []
    with sync_playwright() as p:
        br = p.chromium.launch(executable_path=CHROME, proxy={'server': 'http://127.0.0.1:42243'} if __import__('os').environ.get('HTTPS_PROXY') else None)
        for prod, url, kind in pages:
            ok, fail = [], []
            s, ct, b = fetch(url, override); html = b.decode('utf-8', 'replace')
            if s != 200: rows.append({'상품': prod, 'url': url, 'ok': [], 'fail': [f'주소 안 열림({s})']}); continue
            # 카톡 미리보기
            g, m = og_check(html); (ok if g else fail).append(m)
            # 부품 버전 · 부품 파일
            vs = set(re.findall(r'env\.js\?v=([0-9.]+)', html))
            if vs: (ok if vs <= {cur} else fail).append(f'봉투 부품(부르는 것 {",".join(sorted(vs))} · 지금 v{cur})')
            srcs = re.findall(r'<script[^>]+src="([^"]+)"|<link[^>]+href="([^"]+\.css[^"]*)"', html)
            miss = []
            for a1, a2 in srcs:
                if re.search(r"['+]", a1 or a2): continue
                u = urllib.parse.urljoin(url, a1 or a2)
                if fetch(u, override)[0] != 200: miss.append(u.split('/')[-1][:30])
            (fail if miss else ok).append('부품 파일 ' + (f'없음 {len(miss)}({", ".join(miss[:3])})' if miss else f'{len(srcs)}개 열림'))
            # 화면 · 처음 열기 · 다시 열기
            ctx = br.new_context(viewport={'width': 390, 'height': 844}, user_agent=UA, is_mobile=True, has_touch=True)
            if override:
                for k, v in override.items():
                    def mk(k, v): return (lambda u: u == k), (lambda r: r.fulfill(status=200, content_type='text/html', body=v))
                    ctx.route(*mk(k, v))
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(url, wait_until='commit', timeout=40000); pg.wait_for_timeout(7000)
            d1 = pg.evaluate(JS_COLLECT); e1 = list(errs)
            good1 = d1['len'] > 30 and not e1
            (ok if good1 else fail).append('처음 열기' + ('' if good1 else f'(글 {d1["len"]}자 · 오류 {e1[0][:50] if e1 else 0})'))
            (fail if d1['over'] else ok).append('가로 넘침 ' + ('있음' if d1['over'] else '0'))
            if kind == 'poster':
                q, qm = qr_check(pg, url); (ok if q else fail).append(qm)
            errs.clear(); pg.reload(wait_until='commit', timeout=40000); pg.wait_for_timeout(7000)
            d2 = pg.evaluate(JS_COLLECT)
            good2 = d2['len'] > 30 and not errs
            (ok if good2 else fail).append('다시 열기' + ('' if good2 else f'(글 {d2["len"]}자 · 오류 {errs[0][:50] if errs else 0})'))
            # 금지 말(보이는 글)
            bw = [w for w in BAN if w in d1['txt']]
            (fail if bw else ok).append('금지 말' + (f'({",".join(bw)})' if bw else ' 0'))
            # 표준 밖 색(단추 바탕)
            off = sorted({f'{c["t"] or "?"} {hexc(c["bg"])}' + (' 〔공통 틀〕' if c['frame'] else '') for c in d1['cols'] if hexc(c['bg']) and hexc(c['bg']) not in STD})
            (fail if off else ok).append('표준 밖 색' + (f' {len(off)}({"; ".join(off[:4])})' if off else ' 0'))
            # © 줄
            (ok if d1['copy'] else fail).append('© 줄 ' + ('있음' if d1['copy'] else '없음'))
            # 단추 가는 곳
            bad = []
            for l in d1['links']:
                h = l['h']
                if not h.startswith('http') or not re.search(r'loveflow\.ai\.kr|uriyagi\.kr', h): continue
                st = fetch(h.split('#')[0], override)[0]
                if st != 200: bad.append(f'{l["t"] or "?"}→{h.split("/", 3)[-1][:30]}({st})')
            (fail if bad else ok).append('단추 가는 곳 ' + (f'끊김 {len(bad)}({"; ".join(bad[:3])})' if bad else f'{len(d1["links"])}개'))
            ctx.close()
            rows.append({'상품': prod, 'url': url, 'ok': ok, 'fail': fail})
            print(('통과 ' if not fail else f'실패 {len(fail)} ') + url, flush=True)
        br.close()
    return rows

FLAW = '''<!doctype html><html><head><meta charset="utf-8">
<meta property="og:image" content="https://www.loveflow.ai.kr/__없는그림__.jpg"><meta property="og:title" content="">
<script src="https://uriyagi.kr/card/env.js?v=0.1"></script><script src="/__없는부품__.js"></script></head>
<body style="width:600px"><h1>흠 넣은 쪽</h1><p>여기서 고치기 하세요 나도 만들기 무료로 먼저 이 글은 서른 자를 넘기기 위한 글입니다.</p>
<a href="/__없는주소__.html" style="display:block;height:48px;background:#ff00ff">홍보 페이지 수정 ›</a>
<script>noSuchFn();</script></body></html>'''

if __name__ == '__main__':
    a = sys.argv[1:]; out = None
    if '--out' in a: i = a.index('--out'); out = a[i + 1]; del a[i:i + 2]
    if '--proof' in a:
        u = LF + '/poster/?p=__flaw__'
        rows = run([('증명', u, 'poster')], override={u: FLAW})
        need = ['카톡 미리보기', '봉투 부품', '부품 파일', '처음 열기', 'QR', '다시 열기', '금지 말', '표준 밖 색', '© 줄', '단추 가는 곳']
        got = [n for n in need if any(f.startswith(n) for f in rows[0]['fail'])]
        print(json.dumps({'잡음': got, '놓침': [n for n in need if n not in got], 'fail': rows[0]['fail']}, ensure_ascii=False, indent=1))
        sys.exit(0 if len(got) == len(need) else 1)
    pages = [('지정', x, 'poster' if '/poster/?p=' in x else 'screen') for x in a] or PAGES
    rows = run(pages)
    js = json.dumps(rows, ensure_ascii=False, indent=1)
    if out: open(out, 'w').write(js)
    print('실패 주소', sum(1 for r in rows if r['fail']), '/', len(rows))
