# 모바일 홍보 페이지(poster) 끝까지 점검 v1 · 2상품 · 2026-12-25 (총괄-1225-10 · 틀은 2_check.py)
# v1.1 261230 만든 분 화면이 공통 구성(poster/own.js · 우리 이야기 card/mini.js)으로 바뀐 것에 맞춤 · 부품을 못 받았을 때(32) 더함 · --uri=<uriyagi 받은 폴더> 를 주면 부품을 그 폴더 것으로
# 쓰는 법: python3 tools/check/2_poster.py [--uri=폴더] [--base=https://www.loveflow.ai.kr] [--json=out.json] [--shots=폴더] [--prove]
#   만들기 › 명함 불러오기 › 저장 › 공유 › 받은 분 열기 › 수정 › 옮기기 · 인쇄 QR 까지 한 줄로 돌림
# 서버는 흉내(loveflow-server card/Code.gs 의 posterClean_ · posterSave_ · posterGet_ 규칙을 그대로 옮김) — 진짜 홍보 페이지를 만들지 않음
#   script.google.com 으로 가는 것 가운데 흉내에 없는 것은 모두 막음(막은 것은 끝에 적음) · 방문 통계도 막음
# 결제는 값이 0(지금 서버 값 poster 0)일 때로 돌림 · 실제 휴대폰 카톡은 【대표 화면에서만】
import re, sys, json, os, time, base64
from urllib.parse import urlparse, parse_qs
from playwright.sync_api import sync_playwright

BASE = 'https://www.loveflow.ai.kr'
SITE = 'https://www.loveflow.ai.kr/poster/'
BAN = ['포스터', '전단지', '고치기', '한 판', '성함', '최고급', '다운로드', '주소 복사']
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
AND = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36'
CLK = "Date.now=(()=>{const o=Date.now,d=%s-o();return()=>o()+d})();"
SHARE = "window.__sh=[];navigator.share=d=>{window.__sh.push(d);return Promise.resolve()};"
CARDS = 'AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA'; URI = 'AKfycbyxGWMrhY9Ffihk56ve'; PAYS = 'AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip'
SLOW = "(()=>{const f=window.fetch;window.fetch=(...a)=>{const d=window.__slow||0;return d?new Promise(r=>setTimeout(r,d)).then(()=>f(...a)):f(...a)}})();"


def colors_ok():
    try:
        sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); from std_colors import palette
        return set(c.lower() for c in palette())
    except Exception:
        return None


class Fake:
    """서버 흉내 — 저장 · 꺼내 보기 · 사진 · 신고 · 옮기기 · 명함 찾기 · 명함 글자 읽기"""
    def __init__(s): s.db = {}; s.n = 0; s.fail = 0; s.log = []; s.blocked = []; s.mv = {}; s.tel4 = '2714'

    @staticmethod
    def clean(p):
        def t(v, n): return re.sub(r'[\x00-\x08\x0b\x0c\x0e-\x1f]', '', '' if v is None else str(v)).strip()[:n]
        def day(v): v = t(v, 10); return v if re.match(r'^\d{4}-\d{2}-\d{2}$', v) else ''
        def url(v):
            v = t(v, 300)
            if not v: return ''
            if not re.match(r'^https?://', v, re.I): v = 'https://' + v
            return v if re.match(r'^https?://[^\s"\'<>]+\.[^\s"\'<>]+$', v, re.I) else ''
        tel = re.sub(r'[^\d+\-]', '', t(p.get('tel'), 20)); art = str(p.get('art') or '')
        if not (art in ('my', 'none') or re.match(r'^pick-[a-z0-9-]{1,20}$', art)): art = 'none'
        return dict(kind=p.get('kind') or '', title=t(p.get('title'), 40), intro=t(p.get('intro'), 80), date=day(p.get('date')), dateEnd=day(p.get('dateEnd')),
                    time=t(p.get('time'), 30), place=t(p.get('place'), 40), addr=t(p.get('addr'), 100), host=t(p.get('host'), 40), who=t(p.get('who'), 40),
                    apply=t(p.get('apply'), 80), more=t(p.get('more'), 300), art=art, tel=tel, telOn=bool(p.get('telOn') and tel), smsOn=bool(p.get('smsOn') and tel),
                    mapOn=bool(p.get('mapOn') and (t(p.get('addr'), 100) or t(p.get('place'), 40))), applyUrl=url(p.get('applyUrl')), home=url(p.get('home')))

    def answer(s, u, m, body):
        q = {k: v[0] for k, v in parse_qs(urlparse(u).query).items()}
        try: b = json.loads(body or '{}') if m == 'POST' else {}
        except Exception: b = {}
        a = b.get('a') or b.get('action') or q.get('a') or q.get('action') or ''
        if CARDS in u:
            if a == 'ping': return {'ok': True, 'ver': '23', 'poster': True}
            if a == 'psave':
                s.log.append(b)
                if s.fail: s.fail -= 1; return 'ABORT'
                p = s.clean(b.get('poster') or {}); med = b.get('media') or {}
                if not p['title']: return {'ok': False, 'code': 'title', 'msg': '제목을 적어 주세요.'}
                if b.get('p'):
                    r = s.db.get(b['p'])
                    if not r: return {'ok': False, 'code': 'none'}
                    if b.get('k') != r['k']: return {'ok': False, 'code': 'key'}
                    pid = b['p']
                else:
                    s.n += 1; pid = 'chkposter%d' % s.n; r = s.db[pid] = {'k': 'key%d' % s.n, 'photo': '', 'opens': 0, 'state': ''}
                r['p'] = p
                if 'photo' in med: r['photo'] = med['photo']
                elif p['art'] != 'my': r['photo'] = ''
                return {'ok': True, 'p': pid, 'k': r['k'], 'url': SITE + '?p=' + pid}
            if a == 'pget':
                r = s.db.get(q.get('p', ''))
                if not r: return {'ok': False, 'code': 'none'}
                if r['state']: return {'ok': False, 'code': r['state']}
                mine = q.get('k') == r['k']
                if not mine and q.get('pv') != '1': r['opens'] += 1
                o = {'ok': True, 'p': q['p'], 'poster': dict(r['p']), 'has': {'photo': bool(r['photo'])}}
                if mine: o.update(mine=True, opens=r['opens'])
                return o
            if a == 'pmedia':
                r = s.db.get(q.get('p', '')); return {'ok': True, 'data': r['photo']} if r and r['photo'] else {'ok': False, 'code': 'empty'}
            if a == 'preport': s.log.append(b); return {'ok': True}
            if a == 'mvput': s.mv['314159'] = {'cards': b.get('cards') or {}, 'posters': {k: v for k, v in (b.get('posters') or {}).items()}}; return {'ok': True, 'm': '314159', 'sec': 600}
            if a == 'mvget': d = s.mv.pop(b.get('m'), None); return dict(ok=True, **d) if d else {'ok': False, 'code': 'none'}
        if URI in u:
            if a == 'recBizFind':
                return {'status': 'ok', 'items': [{'name': '다복', 'owner': '유형숙', 'id': 'C-9999'}] if b.get('name') == '다복' and b.get('owner') == '유형숙' else []}
            if a == 'recBizPick':
                if b.get('tel4') != s.tel4: return {'status': 'no', 'left': 4}
                return {'status': 'ok', 'biz': {'id': 'C-9999', 'name': '다복', 'owner': '유형숙', 'tel': '031-948-2714', 'addr': '경기 파주시 탄현면 매봉길 17-13', 'book': 'https://naver.me/chk', 'card': 'https://uriyagi.kr/card/C-9999/'}}
            if a == 'recCardOcr':
                s.log.append({'a': a}); return {'status': 'ok', 'read': 1, 'fields': {'co': '한빛상회', 'name': '김한빛', 'tel': '031-111-2222', 'mobile': '', 'addr': '경기 파주시 문산읍 1', 'mail': '', 'web': 'www.hanbit.kr'}}
            if a == 'recCardGet': return {'status': 'ok', 'tel': '031-777-7777'}
        if PAYS in u and (q.get('op') == 'price'): return {'status': 'ok', 'card': 29900, 'poster': 0}
        return None

    def route(s, route):
        r = route.request; u = r.url; ans = s.answer(u, r.method, r.post_data)
        if ans == 'ABORT': route.abort(); return
        if ans is None: s.blocked.append((parse_qs(urlparse(u).query).get('action') or parse_qs(urlparse(u).query).get('a') or [(r.post_data or '')[:40]])[0]); route.abort(); return
        cb = parse_qs(urlparse(u).query).get('callback'); j = json.dumps(ans)
        route.fulfill(status=200, content_type='application/javascript' if cb else 'application/json', headers={'Access-Control-Allow-Origin': '*'}, body=f'{cb[0]}({j})' if cb else j)


class T:
    def __init__(s, b, base, shots): s.b = b; s.base = base; s.shots = shots; s.ok = []; s.bad = []; s.see = []; s.f = Fake(); s.cok = colors_ok(); s.n = 0
    def chk(s, c, m, why=''): (s.ok if c else s.bad).append(m + ('' if c or not why else f' — {why}')); return c
    def ctx(s, ua=UA, when=None, w=360, h=740):
        c = s.b.new_context(viewport={'width': w, 'height': h}, is_mobile=True, has_touch=True, user_agent=ua, ignore_https_errors=True, accept_downloads=True, locale='ko-KR', timezone_id='Asia/Seoul')
        if when: c.add_init_script(CLK % when)
        c.add_init_script(SHARE); c.add_init_script(SLOW); c.route('**/script.google.com/**', s.f.route)
        U = next((a[6:] for a in sys.argv if a.startswith('--uri=')), '')
        if U: c.route('https://uriyagi.kr/card/mini.js*', lambda r: r.fulfill(status=200, content_type='application/javascript', body=open(U + '/card/mini.js', encoding='utf-8').read()))
        c.route(re.compile(r'google-analytics|googletagmanager|analytics\.google'), lambda r: r.abort())
        return c
    def page(s, c, path, wait=2500):
        pg = c.new_page(); pg.E = []; pg.B = []
        pg.on('pageerror', lambda e: pg.E.append(str(e)[:90]))
        pg.on('response', lambda r: pg.B.append(f'{r.status} {r.url[-50:]}') if r.status >= 400 and urlparse(r.url).netloc == urlparse(s.base).netloc else None)
        pg.goto(s.base + path, wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(wait); return pg
    def shot(s, pg, name, full=False):
        if '--fit' in sys.argv: s.fit(pg, name)
        if s.shots: s.n += 1; pg.screenshot(path=f'{s.shots}/{s.n:02d}_{name}.png', full_page=full)
    FITS = []
    def fit(s, pg, name):   # 휴대폰 크기 · 큰 글씨(2_fit.js) — 폭 다섯 × 글씨 셋
        J = re.sub(r'^/\*.*?\*/', '', open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '2_fit.js'), encoding='utf-8').read(), count=1, flags=re.S).strip(); v = pg.viewport_size
        for w in (360, 375, 390, 412, 430):
            pg.set_viewport_size({'width': w, 'height': v['height']}); pg.wait_for_timeout(250)
            for k in (1, 1.3, 2):
                try: r = pg.evaluate(f'({J})({k},{w})')
                except Exception as e: r = ['재지 못함 ' + str(e)[:60]]
                T.FITS.append((name, w, int(k * 100), r))
                if s.shots and w == 360 and k > 1: pg.wait_for_timeout(150); pg.screenshot(path=f'{s.shots}/글씨{int(k * 100)}_{name}.png')
            pg.evaluate(f'({J})(0)')
        pg.set_viewport_size(v); pg.wait_for_timeout(300)
    @staticmethod
    def fit_say():
        for k in (100, 130, 200):
            M = {}
            for n, w, kk, r in T.FITS:
                if kk == k:
                    for t in r or []: M.setdefault(n + ' › ' + re.sub(r' \d+', '', t), []).append(w)
            print(f'== 글씨 {k}% · 화면 {len(set(x[0] for x in T.FITS))} × 폭 5 · 걸린 것 {len(M)}')
            for q, L in M.items(): print('  ✗', q, '[모든 폭]' if len(set(L)) == 5 else sorted(set(L)))
    def common(s, pg, tag, foot=True):
        t = pg.evaluate('document.body.innerText'); r = []
        r += [f'금지 말 「{w}」' for w in BAN if w in t]
        if foot and '©' not in t: r.append('© 줄 없음')
        ov = pg.evaluate('document.documentElement.scrollWidth') - pg.viewport_size['width']
        if ov > 1: r.append(f'옆 넘침 {ov}px')
        if pg.E: r.append(f'화면 오류 {pg.E[0]}')
        if pg.B: r.append(f'빠진 파일 {pg.B[0]}')
        if s.cok:
            cs = pg.evaluate("""()=>{const o=new Set();document.querySelectorAll('button,a,.btn,[role=button]').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const s=getComputedStyle(e);(e.innerText.trim()&&!(e.querySelector('svg,img')&&s.color==='rgb(0, 0, 238)')?[s.backgroundColor,s.color]:[s.backgroundColor]).forEach(c=>{const m=c.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?/);if(m&&!(m[4]!==undefined&&+m[4]===0))o.add('#'+[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''))})});return [...o]}""")
            x = [c for c in cs if c not in s.cok]
            if x: r.append('표준 밖 색 ' + ' '.join(x[:4]))
        s.chk(not r, f'23 화면 다섯 가지(금지 말 · © · 넘침 · 오류 · 색) {tag}', ' / '.join(r))


def step(pg): return pg.evaluate('S.step')
def nxt(pg): pg.click('#nextBtn'); pg.wait_for_timeout(350)
def val(pg, i): return pg.evaluate(f"document.getElementById('{i}').value")
def to(pg, n):
    for _ in range(14):
        if step(pg) == n: return True
        nxt(pg)
    return False
def own(pg, name):   # 관리를 펼치고 그 줄을 누름
    if not pg.is_visible('.lfminib .m-pn.on'): pg.click('.lfminib [data-p=m]'); pg.wait_for_timeout(700)
    pg.click(f'.lfminib .m-rw:has-text("{name}")')
def durl(pg): return pg.evaluate("document.getElementById('doneUrl').textContent")
def toast(pg): return pg.evaluate("(document.getElementById('toast').classList.contains('on')?document.getElementById('toast').textContent:'')")
def qr_read(png):
    import cv2, numpy as np
    im = cv2.imdecode(np.frombuffer(png, np.uint8), cv2.IMREAD_COLOR)
    im = cv2.copyMakeBorder(im, 40, 40, 40, 40, cv2.BORDER_CONSTANT, value=(255, 255, 255))
    for k in (1, 2, 3):
        t = cv2.QRCodeDetector().detectAndDecode(cv2.resize(im, None, fx=k, fy=k, interpolation=cv2.INTER_NEAREST))[0]
        if t: return t
    return ''
def dock(pg, sel='#dock'): return pg.evaluate(f"[...document.querySelectorAll('{sel} a')].map(a=>a.getAttribute('aria-label')+'='+a.getAttribute('href'))")
def photo_file():
    import cv2, numpy as np
    im = np.zeros((3000, 2250, 3), np.uint8); im[:] = (60, 140, 220); cv2.circle(im, (1100, 1400), 700, (40, 200, 90), -1)
    im = cv2.add(im, np.random.default_rng(1).integers(0, 40, im.shape, np.uint8)); p = '/tmp/chk_photo.jpg'; cv2.imwrite(p, im); return p


def entrance(t):
    c = t.ctx(); pg = t.page(c, '/poster/home.html', 4000)
    ex = pg.evaluate("[...new Set([...document.querySelectorAll('a[href*=\"p=ex\"]')].map(a=>a.getAttribute('href')))]"); mk = pg.evaluate("[...document.querySelectorAll('a[href*=\"/poster/make.html\"]')].filter(a=>a.offsetParent).map(a=>a.innerText.trim())")
    t.chk(len(ex) >= 8 and mk, f'1 입구: 견본 {len(ex)} · 만들기 단추 {mk[:3]}'); t.common(pg, '입구'); t.shot(pg, '입구'); pg.close()
    bad = []
    for k in 'perform shop class meet market exhibit recruit notice'.split():
        pg = t.page(c, '/poster/?p=ex' + k, 1300 if k != 'shop' else 4000); x = pg.evaluate("(document.querySelector('.pt')||{}).innerText||''")
        if not x or pg.E or pg.B: bad.append(k)
        if k == 'shop': t.common(pg, '견본')
        pg.close()
    t.chk(not bad, '2 견본 여덟 장 열림', ','.join(bad)); c.close()
    for lab, w in (('오늘', None), ('1월 말', 'Date.UTC(2027,0,31,3)')):
        c = t.ctx(when=w); old = []
        for k in 'perform shop class meet market exhibit recruit notice'.split():
            pg = t.page(c, '/poster/?p=ex' + k, 1300)
            if pg.evaluate("document.getElementById('stage').classList.contains('is-past')"): old.append(k)
            pg.close()
        t.chk(not old, f'2-1 견본이 「지난 행사」로 보이지 않음({lab})', f'{len(old)}장 지남: ' + ' '.join(old)); c.close()


def make_all(t):
    """명함 불러오기 길로 끝까지 + 내 사진"""
    c = t.ctx(); c.grant_permissions(['clipboard-read', 'clipboard-write'], origin='{0.scheme}://{0.netloc}'.format(urlparse(t.base))); pg = t.page(c, '/poster/make.html', 3500)
    t.shot(pg, '1갈래'); t.common(pg, '만들기 첫 화면')
    names = set(pg.evaluate("[...document.querySelectorAll('#kinds button b')].map(b=>b.innerText)")); pg.click('#kindsPg button[data-d="1"]'); names |= set(pg.evaluate("[...document.querySelectorAll('#kinds button b')].map(b=>b.innerText)"))
    pg.click('#kindsPg button[data-d="-1"]'); t.chk(len(names) == 8, f'3 갈래 {len(names)}')
    pg.click('#kinds button[data-k="shop"]'); pg.wait_for_timeout(400); t.chk(step(pg) == 'art' and pg.evaluate('S.art') == 'pick-shop', '4 갈래 누르면 그림으로 · 그 갈래 그림이 골라져 있음')
    with pg.expect_file_chooser(timeout=8000) as fc: pg.click('button[data-a="my"]')
    fc.value.set_files(photo_file()); pg.wait_for_timeout(2500)
    ph = pg.evaluate('S.photo.length'); dim = pg.evaluate("[document.getElementById('phImg').naturalWidth,document.getElementById('phImg').naturalHeight]")
    t.chk(ph > 1000 and max(dim) == 1600, f'5 내 사진 올리기 2250×3000 → {dim[0]}×{dim[1]} · {round(ph/1024)}KB'); t.shot(pg, '2그림')
    nxt(pg); pg.wait_for_timeout(500); t.shot(pg, '3기본정보')
    b3 = pg.evaluate("[...document.querySelectorAll('#bizBox .c3 b')].map(b=>b.childNodes[0].textContent)"); t.chk(b3 == ['명함으로 입력하기', '내 명함에서 불러오기', '직접 적기'], f'6 채우기 셋 {b3}')
    pg.click('#bizBox [data-a=open]'); pg.fill('#bizBox .qn', '없는집'); pg.fill('#bizBox .qo', '아무개'); pg.click('#bizBox [data-a=find]'); pg.wait_for_timeout(700)
    m0 = pg.evaluate("(document.querySelector('#bizBox .ms')||{}).innerText||''")
    pg.fill('#bizBox .qn', '다복'); pg.fill('#bizBox .qo', '유형숙'); pg.click('#bizBox [data-a=find]'); pg.wait_for_timeout(700); pg.fill('#bizBox .t4', '0000'); pg.click('#bizBox [data-a=pick]'); pg.wait_for_timeout(700)
    m1 = pg.evaluate("(document.querySelector('#bizBox .ms')||{}).innerText||''"); t.shot(pg, '3명함찾기')
    t.chk('찾지 못했어요' in m0 and '맞지 않아요' in m1, f'7 명함 불러오기 틀렸을 때 말 「{m0[:22]}…」 「{m1[:30]}」')
    pg.fill('#bizBox .t4', '2714'); pg.click('#bizBox [data-a=pick]'); pg.wait_for_timeout(1800)
    g = [val(pg, 'f-' + k) for k in ('host', 'tel', 'addr', 'applyUrl')]
    t.chk(step(pg) == 'ok' and g == ['다복', '031-948-2714', '경기 파주시 탄현면 매봉길 17-13', 'https://naver.me/chk'], f'8 명함 불러오기 › 「이대로 쓸까요?」에 상호 · 전화 · 내비 · 예약 채움', str((step(pg), g)))
    t.shot(pg, '4이대로'); t.common(pg, '이대로 쓸까요'); pg.fill('#f-home', 'uriyagi.kr/home/C-1003'); nxt(pg)
    nxt(pg); t.chk(step(pg) == 'title' and '행사 이름' in toast(pg), f'9 제목 비우면 안 넘어감 「{toast(pg)}」')
    pg.fill('#f-title', '개업 1주년 <할인> 행사'); nxt(pg); pg.fill('#f-intro', '고마운 이웃과 함께해요'); nxt(pg)
    pg.fill('#f-date', '2027-01-10'); pg.fill('#f-dateEnd', '2027-01-09'); nxt(pg); t.chk(step(pg) == 'when' and '앞서' in toast(pg), f'10 끝 날짜가 앞서면 안 넘어감 「{toast(pg)}」')
    pg.fill('#f-dateEnd', '2027-01-12'); pg.fill('#f-time', '오전 10시부터'); pg.wait_for_timeout(700)
    # 만들다 나갔다 다시 들어오기
    pg.reload(wait_until='domcontentloaded'); pg.wait_for_timeout(3000)
    t.chk(step(pg) == 'when' and val(pg, 'f-title') == '개업 1주년 <할인> 행사' and val(pg, 'f-time') == '오전 10시부터' and pg.evaluate('S.photo.length') == ph and pg.is_visible('#resumeNote'), '11 만들다 나갔다 다시 들어오면 그 화면 · 글 · 사진 그대로'); t.shot(pg, '5다시들어옴')
    cr = pg.evaluate("[...document.querySelectorAll('header,nav,[class*=lfx],[id*=lfx]')].map(e=>e.innerText).join(' ')"); t.chk('› 날짜' in cr and not pg.is_visible('#path'), '11-1 다시 들어왔을 때 위 띠 이름 = 지금 화면(날짜)', re.sub(r'\s+', ' ', cr)[:60])
    nxt(pg); t.chk(val(pg, 'f-addr2') == '경기 파주시 탄현면 매봉길 17-13', '12 장소 화면 주소 = 명함 주소'); pg.fill('#f-place', '다복 매장'); nxt(pg)
    pg.fill('#f-more', '🍲 전 메뉴 10% 할인\n시식 나눔'); nxt(pg); pg.fill('#f-who', '누구나'); nxt(pg); pg.fill('#f-apply', '예약 단추'); nxt(pg); pg.wait_for_timeout(500)
    tx = pg.evaluate("document.getElementById('prev').textContent"); nd = pg.evaluate("document.querySelectorAll('#prevDock span').length")
    t.chk(all(x in tx for x in ['개업 1주년 <할인> 행사', '1.10', '오전 10시부터', '다복 매장', '전 메뉴 10% 할인', '누구나']) and nd == 5, f'13 미리 보기에 넣은 것 모두 · 아래 단추 {nd}'); t.shot(pg, '6미리보기', True); t.common(pg, '미리 보기')
    # 저장 안 될 때
    t.f.fail = 1; pg.click('#nextBtn'); pg.wait_for_timeout(1200); ms = toast(pg)
    t.chk('쓰던 내용은 그대로' in ms and pg.is_enabled('#nextBtn') and pg.evaluate("!!localStorage.getItem('lfPosterDraft')") and not pg.is_visible('#hWait'), f'14 저장 안 되면 「{ms[:28]}…」 · 단추 다시 살아남 · 쓰던 것 남음')
    # 기다리는 동안 하트
    pg.evaluate('window.__slow=1500'); pg.click('#nextBtn'); pg.wait_for_timeout(500); hw = pg.evaluate("document.getElementById('hWait').classList.contains('on')&&document.querySelector('#hWait .ht').innerText"); dis = pg.is_disabled('#nextBtn'); pg.wait_for_timeout(2500); pg.evaluate('window.__slow=0')
    t.chk(hw and dis, f'15 저장 기다림 하트 「{hw}」 · 두 번 눌림 막음')
    sv = t.f.log[-1]; pid = 'chkposter1'; url = SITE + '?p=' + pid
    t.chk(pg.is_visible('#done') and durl(pg) == url and sv['media']['photo'].startswith('data:image/jpeg') and len(t.f.db) == 1, f'16 저장 › 주소 「{durl(pg)}」 · 하나만 만들어짐', str(len(t.f.db)))
    t.shot(pg, '7다만듦', True); t.common(pg, '다 만든 화면')
    pg.wait_for_timeout(1500); t.see.append('결제 상자(값 0): ' + ('안 뜸' if not pg.inner_text('#payOne').strip() else pg.inner_text('#payOne')[:40]))
    rows = pg.evaluate("[...document.querySelectorAll('.lfminib .m-go,.lfminib [data-p],.lfminib .m-rw span,.lfminif .f-l button')].map(b=>b.childNodes[0].textContent)")
    t.chk(rows == ['내 홍보 페이지 보내기', '내 홍보 페이지 관리 ▾', '홍보 페이지 수정', '링크 복사', 'QR 내려받기', '만든 홍보 페이지 ▾', '함께하는 비즈니스 도구 ▾'] and pg.is_visible('#doneP .pt') and not pg.is_visible('#urlBox') and not pg.is_visible('#myBox'), '17 다 만든 화면 = 홍보 페이지 › 보내기 › 관리 › 맨 아래 한 줄', str(rows))
    pg.click('.lfminif .f-l button >> nth=0'); pg.wait_for_timeout(500); t.chk(pg.is_visible('#myList a') and pg.is_visible('text=다른 기기로 옮기기'), '17-1 맨 아래 「만든 홍보 페이지」를 펼치면 목록 · 옮기기'); t.shot(pg, '7펼침', True); pg.click('.lfminif .f-l button >> nth=0')
    with pg.expect_download(timeout=8000) as d: own(pg, 'QR 내려받기')
    raw = open(d.value.path(), 'rb').read(); import struct; w = struct.unpack('>I', raw[16:20])[0]
    t.chk(qr_read(raw) == url, f'18 인쇄 QR 파일(png {w}×{w}) 을 읽으면 그 주소 · 이름 「{d.value.suggested_filename}」')
    pg.wait_for_timeout(500); pg.click('.lfminib .m-go'); pg.wait_for_timeout(300); sh = pg.evaluate('window.__sh'); own(pg, '링크 복사'); pg.wait_for_timeout(400); cp = pg.evaluate('navigator.clipboard.readText()')
    t.chk(sh and sh[0]['url'] == url and '개업 1주년' in sh[0]['title'] and cp == url and '복사했어요' in toast(pg), f'19 공유하기 = 「{sh[0]["title"] if sh else ""}」 + 주소 · 링크 복사 = 주소')
    t.see.append(f'카드 장부 이음(bcard) 보냄 {bool(sv["poster"].get("bcard"))} · 서버에 남음 {"bcard" in t.f.db[pid]["p"]}')
    # 만든 분이 다시
    pg.click('#doneP'); pg.wait_for_timeout(2500); t.chk(pg.is_visible('#own .m-go') and '열어 본 횟수' in pg.inner_text('#ownT') and not pg.is_visible('#mine') and not pg.is_visible('#acts'), '20 만든 휴대폰에서 열면 홍보 페이지 › 열어 본 횟수 › 보내기 › 관리'); t.common(pg, '만든 분 화면'); pg.click('.lfminib [data-p=m]'); pg.wait_for_timeout(700); t.shot(pg, '8만든분보기', True)
    receive(t, pid)
    # 수정
    own(pg, '홍보 페이지 수정'); pg.wait_for_timeout(3000); s0 = step(pg); pg.fill('#f-title', '개업 1주년 행사(시간 바뀜)'); nxt(pg); to(pg, 'when'); pg.fill('#f-time', '오전 11시부터'); to(pg, 'prev'); pg.wait_for_timeout(300)
    pin = pg.evaluate("!!document.querySelector('#prev .pa-photo img')"); pg.click('#nextBtn'); pg.wait_for_timeout(1500)
    r = t.f.db[pid]
    t.chk(s0 == 'title' and len(t.f.db) == 1 and r['p']['time'] == '오전 11시부터' and r['photo'] and r['p']['tel'] == '031-948-2714' and durl(pg) == url and pin, '21 수정 › 같은 주소 · 바꾼 것만 바뀜 · 사진 그대로', str((s0, len(t.f.db), r['p']['time'], bool(r['photo']), pin)))
    nopart(t, c, pid)
    move(t, c, pid); pg.close(); c.close()


def receive(t, pid):
    c = t.ctx(AND); pg = t.page(c, f'/poster/?p={pid}', 3500); tx = pg.evaluate("document.body.textContent"); dk = dock(pg); t.shot(pg, '9받은분', True); t.common(pg, '받은 분 화면')
    want = ['전화=tel:0319482714', '문자=sms:0319482714', '홈=#', '예약 · 신청=#']
    t.chk('개업 1주년 <할인> 행사' in tx and pg.evaluate("(document.querySelector('.pa-photo img')||{}).naturalWidth||0") > 0 and all(w in dk for w in want) and any(x.startswith('내비=https://map.kakao.com/link/search/') for x in dk), f'22-1 받은 분: 제목 · 사진 · 아래 단추 {[x.split("=")[0] for x in dk]}', str(dk))
    t.chk(not pg.is_visible('#mine') and not pg.is_visible('#own') and pg.is_visible('#acts'), '22-2 받은 분에게 수정 단추 안 보임')
    n = pg.locator('.lff-h, .lff button, [data-fold] button').count()
    qs = pg.evaluate("(()=>{const q=document.querySelector('.pq .qr svg');return q?q.outerHTML:''})()")
    p2 = c.new_page(); p2.set_content('<div id=q style="width:260px;height:260px;background:#fff">' + qs.replace('<svg', '<svg width=260 height=260', 1) + '</div>'); q = qr_read(p2.locator('#q').screenshot()); p2.close(); t.chk(q == SITE + '?p=' + pid, '22-3 받은 분 화면 속 QR 도 그 주소', q)
    for lab, dest in (('예약 · 신청', 'https://naver.me/chk'), ('홈', 'https://uriyagi.kr/home/C-1003')):
        pg.click(f'#dock a[aria-label="{lab}"]'); pg.wait_for_timeout(300); msg = pg.inner_text('#outP'); o = pg.evaluate('OUT')
        pg.evaluate("window.__op=[];window.open=u=>{window.__op.push(u)};0"); pg.click('#outGo'); got = pg.evaluate('window.__op')
        t.chk(got == [dest], f'22-4 {lab} › 안내 › {dest}', str(got))
    pg.click('#acts >> text=공유하기'); t.chk(pg.evaluate('window.__sh.length&&window.__sh[0].url') == SITE + '?p=' + pid, '22-5 받은 분이 다시 공유 = 같은 주소')
    pg.click('#acts >> text=신고'); pg.fill('#repWhy', '시험'); pg.click('#sheetRep >> text=신고 >> nth=-1'); pg.wait_for_timeout(700); t.chk(t.f.log[-1].get('a') == 'preport' and '접수' in toast(pg), f'22-6 신고 「{toast(pg)}」')
    pg.close(); pg = t.page(c, f'/poster/make.html?p={pid}', 2500); t.chk('이 휴대폰에서 만든 홍보 페이지가 아니에요' in pg.inner_text('#wiz'), '22-7 남의 휴대폰에서 수정 주소를 열면 막힘 · 옮기기 번호 안내'); t.shot(pg, '10남의휴대폰'); c.close()
    c = t.ctx(when='Date.UTC(2027,0,13,3)'); pg = t.page(c, f'/poster/?p={pid}', 2500); t.chk(pg.is_visible('#pastNote') and not any('예약' in x for x in dock(pg)), '22-8 날짜 지나면 「지난 행사」 · 예약 단추 내려감'); t.shot(pg, '11지난행사', True); c.close()
    c = t.ctx(); r = t.f.db[pid]; out = []
    for code, w in (('hidden', '볼 수 없는'), ('expired', '보관 기간')):
        r['state'] = code; pg = t.page(c, f'/poster/?p={pid}', 1800); out.append(w in pg.inner_text('#err')); pg.close()
    r['state'] = ''; pg = t.page(c, '/poster/?p=zzzzzzzz', 1800); out.append('찾지 못했어요' in pg.inner_text('#err')); t.chk(all(out), '22-9 가림 · 보관 끝 · 없는 주소 말', str(out)); c.close()


def nopart(t, c, pid):
    """공통 부품을 못 받았을 때 = 앞의 단추가 그대로 · 결제 전 = 보낼 단추 없음"""
    c.route('https://uriyagi.kr/card/mini.js*', lambda r: r.abort()); pg = t.page(c, '/poster/?p=' + pid, 2500)
    t.chk(pg.is_visible('#mine') and pg.is_visible('#editBtn') and pg.is_visible('#acts') and not pg.is_visible('#own'), '32 부품을 못 받으면 앞의 수정 · QR · 공유 단추가 그대로'); pg.close()
    c.unroute('https://uriyagi.kr/card/mini.js*')
    U = next((a[6:] for a in sys.argv if a.startswith('--uri=')), '')
    if U: c.route('https://uriyagi.kr/card/mini.js*', lambda r: r.fulfill(status=200, content_type='application/javascript', body=open(U + '/card/mini.js', encoding='utf-8').read()))
    pg = t.page(c, '/poster/?p=' + pid, 2500); pg.evaluate("DATA.unpaid=true;paint()"); pg.wait_for_timeout(500)
    r = pg.evaluate("[...document.querySelectorAll('.lfminib .m-rw span')].map(b=>b.childNodes[0].textContent)")
    t.chk(not pg.is_visible('.lfminib .m-go') and r == ['홍보 페이지 수정', '다른 기기로 옮기기'], '33 결제 전에는 보내기 · 링크 · QR 없음', str(r)); pg.close()


def move(t, c, pid):
    pg = t.page(c, '/card/move.html', 2000); hv = pg.inner_text('#have'); pg.click('#putBtn'); pg.wait_for_timeout(900); code = pg.inner_text('#code'); t.common(pg, '다른 기기로 옮기기'); t.shot(pg, '12옮기기'); pg.close()
    c2 = t.ctx(AND); pg = t.page(c2, '/card/move.html#get', 2000); pg.fill('#mIn', code); pg.click('#mGo'); pg.wait_for_timeout(900); ok = pg.is_visible('#gotBox'); pg.close()
    pg = t.page(c2, f'/poster/make.html?p={pid}', 3000); t.chk(ok and val(pg, 'f-title') == '개업 1주년 행사(시간 바뀜)', f'24 다른 기기로 옮기기(번호 {code}) › 새 휴대폰에서 수정 열림'); pg.close(); c2.close()


def scan_way(t):
    """명함 사진 길 · 직접 적기 길"""
    c = t.ctx(); pg = t.page(c, '/poster/make.html', 3000); pg.click('#kinds button[data-k="perform"]'); nxt(pg); pg.wait_for_timeout(400)
    pg.click('#bizBox [data-a=scan]'); pg.wait_for_selector('.ups', timeout=15000); pg.click('#upsAg'); pg.wait_for_timeout(300); pg.click('.ups-cf .y'); t.shot(pg, '13명함사진')
    with pg.expect_file_chooser() as fc: pg.click('.ups [data-a=alb]')
    fc.value.set_files(photo_file()); pg.wait_for_selector('.ups [data-a=ok]', timeout=15000); t.shot(pg, '14읽은칸'); pg.fill('.ups input[data-k=co]', '한빛 상회'); pg.click('.ups [data-a=ok]'); pg.wait_for_timeout(1800)
    g = [val(pg, 'f-' + k) for k in ('host', 'tel', 'addr')]
    t.chk(step(pg) == 'ok' and g == ['한빛 상회', '031-111-2222', '경기 파주시 문산읍 1'], '25 명함 사진 › 읽기 › 틀린 칸 수정 › 채움', str((step(pg), g)))
    t.chk('hanbit' in val(pg, 'f-home'), '26 명함에서 읽은 홈페이지도 채움', f'명함에 www.hanbit.kr 있는데 홈페이지 칸 「{val(pg, "f-home")}」'); c.close()
    c = t.ctx(); pg = t.page(c, '/poster/make.html', 3000); pg.click('#kinds button[data-k="perform"]'); nxt(pg); pg.wait_for_timeout(300)
    pg.click('#bizBox [data-a=scan]'); pg.wait_for_selector('.ups', timeout=15000); pg.click('.ups [data-a=self]'); pg.wait_for_timeout(900)
    t.chk(step(pg) == 'ok', '27 명함 사진 창 「직접 적을게요」 › 적는 화면으로', f'창만 닫히고 그대로 「{step(pg)}」 화면')
    if step(pg) == 'biz': pg.click('#bizBox [data-a=skip]'); pg.wait_for_timeout(500)
    t.chk(step(pg) == 'ok', '28 「직접 적기」 › 적는 화면으로'); c.close()


def links(t):
    """손님이 링크를 붙여 넣는 꼴 — 미리 보기에 보인 단추가 만든 뒤에도 있나"""
    for name, v in (('https 없이', 'naver.me/abc'), ('네이버 공유 글째', '[네이버 예약] 다복 https://naver.me/abc'), ('낱말만', '네이버예약')):
        c = t.ctx(); pg = t.page(c, '/poster/make.html', 2500); pg.click('#kinds button[data-k="shop"]'); to(pg, 'ok'); pg.fill('#f-applyUrl', v); pg.fill('#f-tel', '031-1-2'); nxt(pg)
        if step(pg) == 'ok': t.chk('확인' in toast(pg), f'29 예약 링크 「{name}」 › 그 자리에서 알려 줌 「{toast(pg)}」'); c.close(); continue
        pg.fill('#f-title', '링크 시험'); to(pg, 'prev')
        pv = pg.evaluate("!!document.querySelector('#prevDock .bk')"); pg.click('#nextBtn'); pg.wait_for_timeout(1200); said = toast(pg); pid = 'chkposter%d' % t.f.n; pg.close()
        pg = t.page(c, f'/poster/?p={pid}', 2200); rv = any('예약' in x for x in dock(pg))
        t.chk(pv == rv, f'29 예약 링크 「{name}」 미리 보기 {"있음" if pv else "없음"} = 만든 뒤 {"있음" if rv else "없음"}', '미리 보기에 있던 예약 단추가 말없이 사라짐'); c.close()


def draft_edit(t):
    """사진 있는 홍보 페이지를 수정하다 나갔다 다시 들어오기"""
    c = t.ctx(); pid = 'chkposter1'; c.add_init_script("localStorage.setItem('lfPosterKeys',JSON.stringify({chkposter1:{k:'%s',t:'x',at:1}}))" % t.f.db[pid]['k'])
    pg = t.page(c, f'/poster/make.html?p={pid}', 2500); pg.fill('#f-title', '다시 고침'); pg.wait_for_timeout(800); had = pg.evaluate("(JSON.parse(localStorage.getItem('lfPosterDraft_chkposter1')||'{}').photo||'').length")
    pg.reload(wait_until='domcontentloaded'); pg.wait_for_timeout(2500); to(pg, 'prev'); pg.wait_for_timeout(300); im = pg.evaluate("!!document.querySelector('#prev .pa-photo img')"); pg.click('#nextBtn'); pg.wait_for_timeout(1200)
    t.chk(im and t.f.db[pid]['photo'] and t.f.db[pid]['p']['title'] == '다시 고침', '30 사진 있는 것을 수정하다 다시 들어와도 사진 그대로', f'미리 보기 사진 {im} · 저장된 사진 {bool(t.f.db[pid]["photo"])}'); c.close()


def og(t):
    c = t.ctx(); r = c.request.get(t.base + '/poster/?p=chkposter1'); h = r.text(); g = lambda k: (re.search(r'og:%s" content="([^"]+)' % k, h) or [0, ''])[1]
    t.chk('/poster/' in g('image'), f'31 카톡 미리 보기 그림이 홍보 페이지 것', f'지금 「{g("title")}」 · 그림 {g("image")}(마음 카드 그림)'); t.see.append(f'카톡 미리 보기 제목은 누가 만들어도 「{g("title")}」 — 손님 제목 · 사진은 안 나옴'); c.close()


def run(base=BASE, shots=''):
    px = os.environ.get('HTTPS_PROXY')
    if shots: os.makedirs(shots, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch(proxy={'server': px, 'bypass': 'localhost,127.0.0.1'} if px else None); t = T(b, base, shots)
        for fn in (entrance, make_all, scan_way, links, draft_edit, og):
            try: fn(t)
            except Exception as e: t.bad.append(f'{fn.__name__} 도중 멈춤 — {type(e).__name__} {str(e)[:260]}')
        b.close()
    t.see.append('막은 서버 요청: ' + (' · '.join(sorted(set(t.f.blocked))) or '없음'))
    return {'ok': t.ok, 'fail': t.bad, 'see': t.see}


def prove():
    # 사본에 흠 여섯을 넣어 로컬 8804 로 띄움 → 흠마다 실패가 떠야 함
    import shutil, subprocess
    src = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); dst = '/tmp/prove2p'
    shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst, ignore=shutil.ignore_patterns('.git', 'node_modules'))
    def sub(f, a, b):
        p = os.path.join(dst, f); x = open(p, encoding='utf-8').read(); assert a in x, (f, a[:40]); open(p, 'w', encoding='utf-8').write(x.replace(a, b, 1))
    sub('poster/make.html', "put('f-tel',info.tel);", '')                                  # 8 명함 전화 안 채움
    sub('poster/make.html', "q.addData(DONE); q.make();", "q.addData(L.SITE); q.make();")   # 18 인쇄 QR 주소 틀림
    sub('poster/make.html', "url:DONE}", "url:L.SITE}")                                     # 19 공유 주소 틀림
    sub('poster/make.html', "if(EDIT){ body.p=EDIT;", "if(false){ body.p=EDIT;")            # 21 수정이 새것을 만듦
    sub('poster/index.html', "if(p.applyUrl&&!past)", "if(p.applyUrl)")                     # 22-8 지난 행사 예약
    sub('poster/index.html', '<div class="acts" id="acts"></div>', '<div class="acts" id="acts"></div><p>전단지</p>')   # 23 금지 말
    srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8804'], cwd=dst, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(2)
    try: r = run('http://localhost:8804')
    finally: srv.terminate()
    got = [x.split(' ')[0] for x in r['fail']]
    print('빨간 불 증명:', ' · '.join(f'{k} {"잡힘" if k in got else "놓침"}' for k in ('8', '18', '19', '21', '22-8', '23'))); return r


if __name__ == '__main__':
    arg = lambda k, d='': next((a.split('=', 1)[1] for a in sys.argv if a.startswith(f'--{k}=')), d)
    r = prove() if '--prove' in sys.argv else run(arg('base', BASE), arg('shots'))
    print('된다', len(r['ok']), '· 안 된다', len(r['fail']))
    for x in r['fail']: print('✗', x)
    for x in r['ok']: print('○', x)
    for x in r['see']: print('·', x)
    if '--fit' in sys.argv: T.fit_say()
    if arg('json'): json.dump(r, open(arg('json'), 'w'), ensure_ascii=False, indent=1)
