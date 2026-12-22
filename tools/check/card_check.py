# 사랑흐름 명함 점검 v1.1 · 5운영 · 2026-12-21 · W-R5-1221-01 · 총괄-1221-06 · 07
#  v1.1: 「연락처 저장」도 명함 뜸으로 셈(C-1002 · 총괄-1221-06 ①) · 열람 횟수(recCardHit) · GA 는 보내지 않음(매일 점검이 손님 숫자를 안 바꿈)
#        · 손님에게 나간 선물 열쇠 주소는 열지 않음(대표 16:29 ㄷ · /g/ 는 글만 받아 미리보기 그림만 봄)
#        · 더한 칸: 표준 밖 색 · 사랑흐름 표시 · © 줄 · QR 이 가리키는 주소(우리 주소인지)
#        · --prove : 흠 넣기 증명(바른 견본 하나 + 흠 하나씩)
# (이전) v1 · 총괄 · 2026-12-21
# 쓰는 법: python3 card_check.py <기준 저장소 폴더> <명함 번호들...>  (기본: 실서버 uriyagi.kr)
import re, sys, json, time, urllib.request
from playwright.sync_api import sync_playwright
BASE = 'https://uriyagi.kr'
PALETTE = set('#14593A #173757 #191919 #1E4A76 #1E4B3C #22466B #28594A #2B2F36 #2C6E91 #2E3A46 #2F7D4F #2F8C57 #373C45 #4A3628 #4A525C #4A5563 #4B33B0 #574233 #5A2333 #5C4300 #682D3E #7A3520 #8E1B14 #A7683D #B3261E #B5307A #B8860B #C9A24F #C9A96E #D46A1C #E3EFE7 #E8781F #F6F2EB #F8E4E1 #FBF1E6 #FEE500 #FFF1BF #FFFCF7 #FFFFFF #000000'.split())   # std/dictionary.md 2장 색 + 검정
BLOCK = re.compile(r'google-analytics\.com|googletagmanager\.com|analytics\.google\.com')
COLORS_JS = r"""()=>{const o={};const hx=c=>{const m=c.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);if(!m||(m[4]!==undefined&&+m[4]<0.05))return null;return '#'+[m[1],m[2],m[3]].map(x=>(+x).toString(16).padStart(2,'0')).join('').toUpperCase()};for(const e of document.querySelectorAll('body *')){if(e.closest('svg,canvas,img,video,iframe'))continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;const s=getComputedStyle(e);if(s.visibility==='hidden'||s.display==='none'||+s.opacity===0)continue;const own=[...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());const cs=[s.backgroundColor];if(own)cs.push(s.color);if(parseFloat(s.borderTopWidth)>0)cs.push(s.borderTopColor);for(const c of cs){const h=hx(c);if(h)o[h]=(o[h]||0)+1}}return o}"""
def guard(route):
    rq = route.request
    if BLOCK.search(rq.url) or 'recCardHit' in (rq.post_data or ''): return route.abort()
    return route.continue_()
BAN = ['고치기','한 판','나도 만들기','무료로 먼저','전단지','성함','최고급','다운로드','주소 복사']
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent':'Mozilla/5.0'}), timeout=20).read().decode('utf-8','replace')
def og(html):
    m = re.search(r'og:image" content="([^"]+)', html); return m.group(1) if m else ''
def kind(u):
    return '봉투 그림' if '/card/gift/' in u and 'og.png' in u else ('사진' if u else '없음')
def env_current():
    m = re.search(r'card/env\.js · v([0-9.]+)', get(BASE+'/card/env.js?t=%d'%time.time())); return m.group(1) if m else '?'
def run(nos, base=BASE, page_html=None, mutate=None):
    rows = []; cur = env_current()
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width':390,'height':844}, user_agent='Mozilla/5.0 (iPhone)'); ctx.route('**/*', guard)
        for no in nos:
            url = f'{base}/card/C-{no}/'; gurl = f'{base}/g/{no}/'
            fails = []; ok = []
            html = page_html(no) if page_html else get(url)
            if mutate:
                html = mutate(html); ctx.unroute(url); ctx.route(url, lambda r, _q=None, h=html: r.fulfill(status=200, content_type='text/html; charset=utf-8', body=h))
            # 1 미리보기 그림
            k1 = kind(og(html))
            try: k2 = kind(og(get(gurl)))
            except Exception: k2 = None
            if k2 is None: ok.append(f'미리보기 그림(명함 주소 {k1} · 짧은 주소 없음)')
            else: (ok if k1 == k2 else fails).append(f'미리보기 그림(명함 주소 {k1} · 짧은 주소 {k2})')
            # 2 봉투 부품 이름
            vs = set(re.findall(r'env\.js\?v=([0-9.]+)', html))
            (ok if vs <= {cur} else fails).append(f'봉투 부품 이름(부르는 것 {",".join(sorted(vs)) or "없음"} · 지금 v{cur})')
            # 3 금지 말
            txt = re.sub(r'<script.*?</script>|<style.*?</style>|<[^>]+>', ' ', html, flags=re.S)
            bw = [w for w in BAN if w in txt]
            (fails if bw else ok).append('금지 말' + (f'({",".join(bw)})' if bw else ' 0'))
            # 4 처음 열기 · 다시 열기 · 5 QR (손님 화면)
            pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            if page_html: pg.set_content(html)
            else: pg.goto(url, wait_until='domcontentloaded')
            pg.wait_for_timeout(9000)
            def openenv():
                b = pg.locator('text=바로 보기')
                had = b.count()>0 and b.first.is_visible()
                if had:
                    b.first.click(); pg.wait_for_timeout(2500)
                return had
            def shown():
                return pg.evaluate("()=>/연락처(에)? ?저장/.test(document.body.innerText)")
            env1 = openenv()
            unclaimed = pg.evaluate("()=>document.body.innerText.includes('아직 받지 않은 명함')")
            first = shown()
            qr = pg.evaluate("()=>{const q=document.querySelector('.lk-qr, [class*=qr] canvas, [class*=qr] img');if(!q)return '없음';const s=getComputedStyle(q.closest('.lk-qr')||q);return (s.display!=='none'&&s.visibility!=='hidden'&&q.getBoundingClientRect().height>0)?'보임':'숨김'}")
            if not page_html:
                pg.reload(wait_until='domcontentloaded'); pg.wait_for_timeout(9000)
                env2 = openenv(); again = shown()
            else: again = first
            ok.append('봉투 ' + ('있음' if env1 else '없음'))
            if unclaimed:
                ok.append('주인 받기 전 화면(안내 뜸)'); fails.append('【확인 안 됨】 받는 분 화면 · 처음 열기 · 다시 열기 · QR: 선물 열쇠가 든 주소가 있어야 시험됨')
            else:
                (ok if first else fails).append('처음 열기' + ('' if first else ' 명함 안 뜸'))
                (ok if again else fails).append('다시 열기' + ('' if again else ' 명함 안 뜸'))
                (ok if qr == '보임' else fails).append(f'QR 손님 화면 {qr}')
            # 6 표준 밖 색 · 7 사랑흐름 표시 · 8 © 줄 · 9 QR 이 가리키는 주소
            cols = pg.evaluate(COLORS_JS); off = sorted([(n, c) for c, n in cols.items() if c not in PALETTE], reverse=True)
            (fails if off else ok).append('표준 밖 색' + (f'({len(off)}가지 · ' + ' '.join(c for _, c in off[:3]) + ')' if off else ' 0'))
            body = pg.inner_text('body')
            (ok if re.search(r'사랑흐름|LoveFlow', body) else fails).append('사랑흐름 표시' + ('' if re.search(r'사랑흐름|LoveFlow', body) else ' 안 보임'))
            cr = '©' in body and bool(re.search(r'무단 복제|Unauthorized', body))
            (ok if cr else fails).append('© 줄' + ('' if cr else ' 없음'))
            if qr == '보임':
                try:
                    import numpy as np, cv2
                    q = pg.locator('.lk-qr, [class*=qr] canvas, [class*=qr] img').first
                    im0 = cv2.imdecode(np.frombuffer(q.screenshot(), np.uint8), cv2.IMREAD_COLOR); t = ''
                    for fx in (1, 2, 3):   # v1.1 261222 · 크기마다 읽히는 배율이 달라 셋을 해 봄(C-1005)
                        t, _, _ = cv2.QRCodeDetector().detectAndDecode(im0 if fx == 1 else cv2.resize(im0, None, fx=fx, fy=fx, interpolation=cv2.INTER_NEAREST))
                        if t: break
                    if not t: fails.append('QR 안 읽힘')
                    else: (ok if re.match(r'https?://(www\.)?(uriyagi\.kr|loveflow\.ai\.kr)/', t) else fails).append('QR 주소 ' + t[:40])
                except Exception as e: fails.append('QR 읽기 오류 ' + str(e)[:40])
            if errs: fails.append('화면 오류 ' + errs[0][:60])
            pg.close()
            rows.append({'no': f'C-{no}', 'url': url, 'ok': ok, 'fail': fails, 'env': env1})
        b.close()
    return rows
FAULTS = {   # 흠 넣기 증명 — 이름: (잡혀야 할 칸 머리말, 고치는 법)
 '바른 견본': (None, lambda h: h),
 '처음 열기': ('처음 열기', lambda h: h.replace('<head>', '<head><script>window.addEventListener("load",()=>{document.body.innerHTML="<p>빈 화면</p>"})</script>', 1)),
 '봉투 부품 이름': ('봉투 부품 이름', lambda h: re.sub(r'env\.js\?v=[0-9.]+', 'env.js?v=3.12', h, 1)),
 '금지 말': ('금지 말', lambda h: h.replace('</body>', '<p>나도 만들기</p></body>', 1)),
 '표준 밖 색': ('표준 밖 색', lambda h: h.replace('</body>', '<p style="color:#FF00AA">견본 글</p></body>', 1)),
 '사랑흐름 표시': ('사랑흐름 표시', lambda h: h.replace('</head>', '<script>addEventListener("load",()=>setTimeout(()=>{const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode())n.nodeValue=n.nodeValue.replace(/사랑흐름|LoveFlow/gi,"")},5000))</script></head>', 1)),
 '© 줄': ('© 줄', lambda h: h.replace('</head>', '<script>addEventListener("load",()=>setTimeout(()=>{const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode())n.nodeValue=n.nodeValue.replace(/©/g,"")},5000))</script></head>', 1)),
 'QR 숨김': ('QR 손님 화면', lambda h: h.replace('</head>', '<style>.lk-qr,[class*=qr]{display:none!important}</style></head>', 1)),
}
def prove(no='1017', base_file=None):
    # 바른 견본 = base_file(고친 가지의 그 명함 화면) 이 있으면 그것 · 없으면 실서버 화면. 흠 칸이 견본과 달라져야(새로 실패) 잡힌 것
    out = []; base = open(base_file, encoding='utf-8').read() if base_file else None; b0 = None
    for name, (want, f) in FAULTS.items():
        r = run([no], mutate=(lambda h, f=f: f(base if base else h)))[0]; heads = [x for x in r['fail'] if not x.startswith('【확인 안 됨】')]
        if want is None: b0 = set(heads); good = True
        else:
            new = [x for x in heads if x.startswith(want) and x not in (b0 or set())]
            good = bool(new)
        out.append({'흠': name, '맞음': good, '실패 칸': heads}); print(('○' if good else '✕'), name, heads, flush=True)
    return out
if __name__ == '__main__':
    if sys.argv[1:2] == ['--prove']:
        r = prove(*(sys.argv[2:4] or [])); print(json.dumps(r, ensure_ascii=False, indent=1)); sys.exit(0 if all(x['맞음'] for x in r) else 1)
    nos = sys.argv[1:] or ['1001','1002','1003','1004','1005','1006','1007','1008','1009','1010','1014','1015','1016','1017','1018']
    r = run(nos); print(json.dumps(r, ensure_ascii=False, indent=1))
