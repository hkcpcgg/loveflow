# 마음 카드(2027 새해) 점검 21가지 v1 · 2상품 · 2026-12-24 (총괄-1224-02 · 틀은 3_check.py)
#   v2 · 2026-12-25 · 무료 기준을 대표 12/25 17:57 「어느 경로로 들어오든 지금은 무료」(총괄-1225-21 · 22)로 — 1/15 밤 12시까지 모든 문 · 모든 그림 무료(12 · 15 · 17번)
#   v3 · 2026-12-26 · 새 무료 기준(대표 12/25 22:41 · 총괄-1225-29) — 선물 주소(?ev=gift26)만 무료 · 그냥 온 분 · 판매 주소는 결제(10 · 12 · 17번)
# 쓰는 법: python3 tools/check/2_check.py [--base=https://www.loveflow.ai.kr] [--json=out.json] [--arts=pn01,pn40,pn77]
#   빨간 불 증명: --prove  (저장소 사본에 흠을 넣어 로컬로 띄우고 같은 점검을 돌림 → 흠마다 실패가 떠야 함)
# 받는 화면(13~15)과 7번 상자(12)는 서버 저장을 흉내 냄(진짜 카드를 만들지 않음) — 카톡 안 열림 · 실제 결제창은 【대표 화면에서만】
import re, sys, json, os, time, urllib.request
from playwright.sync_api import sync_playwright

BASE = 'https://www.loveflow.ai.kr'
ARTS = ['pn01', 'pn17', 'pn40', 'pn69', 'pn77']
BAN = ['고치기', '한 판', '나도 만들기', '무료로 먼저', '전단지', '성함', '최고급', '다운로드', '주소 복사']
XMAS = ['산타', '성탄', '크리스마스', '🎄']
NYSTAMP = {'nysheep', 'nysun', 'nyyeon', 'nyjeongmi'}
NYX = {'gift', 'holly', 'check'}
UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
FREE_END = 1800025200000   # 2027-01-16 0시(한국) · 대표가 끝날을 바꾸면 여기도 — 화면 값이 아니라 이 날로 견줌(화면이 잘못 닫히면 실패가 떠야 함)
NY_FROM = 1798210800000   # 2026-12-26 0시(한국)
CLK = "Date.now=(()=>{const o=Date.now,d=%s-o();return()=>o()+d})();"


def http(url, binary=False):
    r = urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': UA}), timeout=30)
    b = r.read(); return (r.status, b if binary else b.decode('utf-8', 'replace'))


def colors_ok():
    try:
        sys.path.insert(0, os.path.dirname(__file__)); from std_colors import palette   # 5운영 색 사전(std-colors-1224)
        return set(c.lower() for c in palette())
    except Exception:
        return None


def fake_save(route):
    if route.request.method == 'POST' and '"a":"save"' in (route.request.post_data or '').replace(' ', ''):
        route.fulfill(status=200, content_type='application/json', headers={'Access-Control-Allow-Origin': '*'},
                      body=json.dumps({'ok': True, 'c': 'chk0000001', 'k': 'k', 'url': BASE + '/card/?c=chk0000001'}))
    else:
        route.continue_()


def fake_card(art):
    def h(route):
        u = route.request.url
        if 'a=get' in u and 'chk0000002' in u:
            route.fulfill(status=200, content_type='application/json', headers={'Access-Control-Allow-Origin': '*'}, body=json.dumps({
                'ok': True, 'c': 'chk0000002', 'card': {'mood': 'newyear', 'to': '김정훈 대표님께', 'tone': '공손', 'art': art,
                'greeting': '김정훈 대표님께\n지난 한 해 고마웠습니다.\n새해 복 많이 받으세요.', 'date': '2026년 12월 24일', 'from': '사랑흐름 대표 황규찬 드림',
                'buttons': [], 'video': '', 'bgm': '', 'pack': {'env': 'kraft-1', 'stamp': 'nysheep', 'post': 'd261224', 'chop': 'lf', 'seal': 'wax', 'sound': 'ding2'}}, 'hands': {}}))
        else:
            route.continue_()
    return h


def page_common(pg, res, tag, cok, errs, bad):
    txt = pg.evaluate("document.body.innerText")
    for w in BAN:
        if w in txt: res['fail'].append(f'18 금지 말 「{w}」({tag})')
    if '©' not in txt and 'LFRI' not in txt: res['fail'].append(f'20 © 줄 없음({tag})')
    ov = pg.evaluate("document.documentElement.scrollWidth") - pg.viewport_size["width"]
    if ov > 1: res['fail'].append(f'21 가로 넘침 {ov}px({tag})')
    if cok is not None:
        cs = pg.evaluate("""()=>{const o=new Set();document.querySelectorAll('button,a,.btn,[role=button]').forEach(e=>{const r=e.getBoundingClientRect();if(!r.width||!r.height)return;const s=getComputedStyle(e);[s.backgroundColor,s.color].forEach(c=>{const m=c.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?/);if(m&&!(m[4]!==undefined&&+m[4]===0))o.add('#'+[1,2,3].map(i=>(+m[i]).toString(16).padStart(2,'0')).join(''))})});return [...o]}""")
        out = [c for c in cs if c not in cok]
        if out: res['fail'].append(f'19 표준 밖 색 {len(out)}({", ".join(out[:4])} · {tag})')


def make_flow(b, base, art, res, cok):
    ctx = b.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, user_agent=UA, ignore_https_errors=True)
    ctx.add_init_script(CLK % 'Date.UTC(2026,11,26,1)'); ctx.route('**/script.google.com/**', fake_save)
    pg = ctx.new_page(); errs = []; bad = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:80]))
    pg.on('response', lambda r: bad.append(r.url) if r.status >= 400 and 'loveflow' in r.url else None)
    pg.goto(f'{base}/card/make.html?one=1&ev=gift26&art={art}', wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(4500)
    def H(k):
        pg.click('.oS.on .oNx'); pg.wait_for_timeout(900)   # 하던 칸의 「다음」
        n = pg.locator('.oSq .n')   # 이름만 적으면 뜨는 손글씨 창은 「손글씨 없이 계속하기」
        if n.count(): n.click(); pg.wait_for_timeout(900)
    won = []; xm = []; lines = []; inf = 0
    def look(step):
        nonlocal inf
        t = pg.evaluate("[...document.querySelectorAll('#oR [data-s]')].filter(e=>e.querySelector('.oB')&&e.querySelector('.oB').offsetHeight).map(e=>e.innerText).join(' ')+' '+(document.getElementById('oG')&&!document.getElementById('oG').hidden?document.getElementById('oG').innerText:'')")
        if re.search(r'[0-9,]+\s*원', t): won.append(step)
        body = pg.evaluate("[...document.querySelectorAll('#oR [data-s]')].filter(e=>e.dataset.s!=='art').map(e=>e.innerText).join(' ')")
        for w in XMAS:
            if w in body: xm.append(f'{step}:{w}')
        two = pg.evaluate("""()=>[...document.querySelectorAll('#oR button, .lfpo button')].filter(b=>b.offsetParent&&b.offsetWidth&&!b.classList.contains('oH')&&!b.classList.contains('oNx')).filter(b=>{const r=document.createRange();r.selectNodeContents(b);const ys=[...r.getClientRects()].filter(x=>x.width>1).map(x=>x.top+x.height/2).sort((a,b)=>a-b);const lh=parseFloat(getComputedStyle(b).fontSize)||14;return ys.length>1&&ys[ys.length-1]-ys[0]>lh*0.9}).map(b=>b.innerText.trim().slice(0,16))""")
        lines.extend(two)
        inf = max(inf, pg.evaluate("[...document.querySelectorAll('*')].filter(e=>e.offsetParent&&getComputedStyle(e).animationIterationCount==='infinite').length"))
    look('1')
    H('who'); look('2')
    rc = pg.evaluate("(document.querySelector('#oR [data-s=who] input')||{}).value||''")
    pg.fill('#oR [data-s=who] input[placeholder*="홍길동"]', '김정훈 대표님께'); pg.wait_for_timeout(300)
    look('3')
    gr = pg.evaluate("[...document.querySelectorAll('#oR [data-s=who] textarea')].map(e=>(e.value||'').trim()).filter(Boolean)")
    gr += pg.evaluate("((window.MOOD||[]).find(m=>m.k==='newyear')||{c:[]}).c.map(x=>x+'.')")   # 말투마다 끝인사(편하게 · 공손)
    try: gr.append(pg.evaluate("nyText('메리 크리스마스! 늘 고마워요.')"))
    except Exception: pass
    H('sig'); fr = pg.evaluate("(document.getElementById('from')||{}).value||''"); look('4')
    pg.fill('#from', '사랑흐름 대표 황규찬'); H('env'); pg.wait_for_timeout(1200); pg.locator('.oX button').nth(1).click(); pg.wait_for_timeout(600); look('5'); pg.locator('.oX button').nth(1).click(); look('6')
    pk = pg.evaluate("JSON.stringify(window.ST&&ST.pack||{})"); pk = json.loads(pk)
    envsrc = pg.evaluate("[...document.scripts].map(s=>s.src).filter(s=>/card\\/env\\.js/.test(s))[0]||''")
    mo = pg.evaluate("[...document.scripts].map(s=>s.src).filter(s=>/make-one\\.js/.test(s))[0]||''")
    H('send'); pg.wait_for_timeout(9000)
    box = pg.evaluate("""()=>{const go=document.querySelector('.lfpo button.go');const s=document.querySelector('#oR [data-s=send]');
      return {t:s?s.innerText:'', go:go?go.innerText.trim():'', h:go?Math.round(go.getBoundingClientRect().height):0, pw:[...document.querySelectorAll('.lfpo .pw button')].map(b=>b.innerText.trim())}}""")
    page_common(pg, res, f'만들기 {art}', cok, errs, bad)
    r = res
    (r['fail'] if won else r['ok']).append(f'1 보내기 앞 「원」 {"있음 " + ",".join(won) if won else "0"}({art})')
    (r['fail'] if xm else r['ok']).append(f'2 크리스마스 말 {"있음 " + ",".join(xm) if xm else "0"}({art})')
    badg = [g for g in gr if ('복 많이 받' in g and not g.rstrip().endswith('새해 복 많이 받으세요.')) or '받아' in g]
    (r['fail'] if badg else r['ok']).append(f'3 인사말 끝 {"틀림 " + "|".join(x[-20:] for x in badg[:2]) if badg else "모두 받으세요."}({art})')
    lines = sorted(set(lines)); (r['fail'] if lines else r['ok']).append(f'4 두 줄 단추 {len(lines)}{(" " + ",".join(lines[:4])) if lines else ""}({art})')
    (r['fail'] if (rc or fr) else r['ok']).append(f'5 이름 칸 기본값 {"있음 " + rc + "/" + fr if (rc or fr) else "없음"}({art})')
    (r['fail'] if inf else r['ok']).append(f'6 끝없이 도는 것 {inf}({art})')
    e7 = pk.get('stamp') in NYSTAMP and pk.get('chop') == 'lf' and not any(pk.get('env', '').startswith(x) for x in NYX)
    (r['ok'] if e7 else r['fail']).append(f'7 봉투 우표 {pk.get("stamp")} · 도장 {pk.get("chop")} · 봉투 {pk.get("env")}({art})')
    try:
        ev = re.search(r'card/env\.js · v([0-9.]+)', http(envsrc)[1]).group(1) if envsrc else '?'
    except Exception:
        ev = '?'
    (r['ok'] if ev in ('3.19', '3.20', '3.21') else r['fail']).append(f'8 봉투 부품 원본 v{ev}({art})')
    free = pg.evaluate("Date.now()") < FREE_END; won7 = re.search(r'[0-9,]{3,}\s*원', box['t'])
    if free: ok12 = '선물권 사용하기' in box['go'] and not won7 and '\n' not in box['go'] and 50 <= box['h'] <= 58 and not box['pw']
    else: ok12 = '29,900원' in box['t'] and box['go'] and '\n' not in box['go'] and 50 <= box['h'] <= 58 and any('카드' in x for x in box['pw']) and any('계좌' in x for x in box['pw'])
    (r['ok'] if ok12 else r['fail']).append(f'12 끝 상자 {"무료" if free else "결제"} 「{box["go"]}」 높이 {box["h"]} · 값 말 {won7.group(0) if won7 else "0"}({art} · 저장 흉내)')
    try:
        mtxt = http(mo)[1]; (r['ok'] if "'/c/n/?'" in mtxt else r['fail']).append('11 새해 카드 여러 명 보내기 주소 = /c/n/ 짧은 주소 하나(코드)')
    except Exception:
        r['fail'].append('11 make-one 못 읽음')
    if errs: r['fail'].append(f'21 JS 오류 {len(errs)}({art}: {errs[0]})')
    if bad: r['fail'].append(f'21 404 {len(bad)}({art}: {bad[0][-60:]})')
    ctx.close()


def receive(b, base, res, cok):
    ctx = b.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, user_agent=UA, ignore_https_errors=True)
    ctx.route('**/script.google.com/**', fake_card('pn17'))
    pg = ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:80]))
    seen = []
    for i, tag in enumerate(['처음 열기', '같은 폰 다시 열기', '받은 뒤 열기']):
        pg.goto(f'{base}/card/?c=chk0000002', wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(5000)
        try:
            en = pg.query_selector('#cenv .env') or pg.query_selector('#env')
            if en and en.is_visible(): en.click(); pg.wait_for_timeout(3500)
        except Exception: pass
        ok = pg.evaluate("(document.getElementById('msg')||{}).innerText||''")
        seen.append((tag, '새해 복 많이 받으세요' in ok))
    bad = [t for t, v in seen if not v]
    (res['fail'] if bad else res['ok']).append(f'13 받는 화면 카드 뜸 {"안 뜸 " + ",".join(bad) if bad else "처음 · 다시 · 받은 뒤 모두"}(흉내 카드)')
    txt = pg.evaluate("document.body.innerText")
    mk = re.findall(r'[^\n]{0,8}카드 만들기[^\n]{0,4}', txt)
    (res['fail'] if ('나도' in txt or not mk) else res['ok']).append(f'14 끝 단추 {"「나도」 있음" if "나도" in txt else ("「카드 만들기」" if mk else "「카드 만들기」 못 찾음")}')
    now = pg.evaluate("Date.now()"); want = now < FREE_END   # 무료 기간이면 받은 카드에 선물권 띠
    band = '선물권이 왔어요' in txt; xp = now >= NY_FROM and (pg.evaluate("!!document.querySelector('.xpop,#xmasPop,[id*=xmas]')") or ('크리스마스' in pg.evaluate("(document.getElementById('giftBox')||{}).innerText||''")))
    (res['ok'] if (band == want) and not xp else res['fail']).append(f'15 받은 카드 선물권 띠 {"있음" if band else "없음"}(무료 기간 {"안" if want else "뒤"}) · 새해 기간 크리스마스 말 {"있음" if xp else "0"}')
    page_common(pg, res, '받는 화면', cok, errs, [])
    if errs: res['fail'].append(f'21 JS 오류(받는 화면: {errs[0]})')
    ctx.close()


def switch1226(b, base, res):
    for when, q, tag in (('Date.UTC(2026,11,26,1)', '', '12/26 그냥 온 분'), ('Date.UTC(2026,11,26,1)', '&ev=gift26', '12/26 선물권'), ('Date.UTC(2026,11,26,1)', '&sale=shop', '12/26 판매 주소'), ('Date.UTC(2026,11,24,5)', '', '12/24 그냥 온 분'), ('Date.UTC(2027,0,15,16)', '', '1/16 그냥 온 분'), ('Date.UTC(2027,0,15,16)', '&ev=gift26', '1/16 선물권')):
        ctx = b.new_context(viewport={'width': 360, 'height': 740}, is_mobile=True, user_agent=UA, ignore_https_errors=True)
        ctx.add_init_script(CLK % when); pg = ctx.new_page()
        pg.goto(f'{base}/card/make.html?one=1{q}', wait_until='domcontentloaded', timeout=45000); pg.wait_for_timeout(4500)
        if tag == '12/26 그냥 온 분':
            sel = pg.evaluate("[...document.querySelectorAll('#oR [data-s=art] button.sel')].map(b=>b.innerText.trim()).join()")
            cov = pg.evaluate("(window.ART&&window.ST&&ART[ST.cover]||{}).k||''")
            okk = '새해' in sel and (cov.startswith('pn') or cov in ('sunrise', 'bok'))
            (res['ok'] if okk else res['fail']).append(f'16 12/26 첫 갈래 「{sel}」 · 첫 그림 {cov}')
        want = tag in ('12/26 선물권', '12/24 그냥 온 분'); got = []
        for g in ('새해', '크리스마스'):
            pg.click(f'#oR [data-s=art] button:has-text("{g}")'); pg.wait_for_timeout(400); pg.locator('#oA button').nth(1).click(); pg.wait_for_timeout(500)
            line = pg.evaluate("(document.getElementById('oG')&&!document.getElementById('oG').hidden)?document.getElementById('oG').innerText:''"); no = pg.evaluate("(document.querySelector('.oNy')&&!document.querySelector('.oNy').hidden)?document.querySelector('.oNy').innerText:''")
            if ('무료' in line) != want or (want and no): got.append(f'{g} 「{line}」 {no}')
        (res['fail'] if got else res['ok']).append(f'17 {tag} › 새해 · 크리스마스 그림 {"무료 줄 있음" if want else "무료 줄 없음"}' + (' 틀림 ' + ' / '.join(got) if got else ''))
        ctx.close()


def static(base, res):
    try:
        aj = http(base + '/card/art.js?t=%d' % time.time())[1]
        ks = sorted(set(int(x) for x in re.findall(r"k:'pn(\d+)'", aj)))
        bad = []
        from io import BytesIO
        from PIL import Image
        for m in re.finditer(r"k:'pn(\d+)',n:'[^']*',img:'([^']+)',th:'([^']+)'", aj):
            for u, sz in ((m.group(2), (900, 1350)), (m.group(3), (240, 360))):
                try:
                    st, b = http(base + u, True)
                    if st != 200 or Image.open(BytesIO(b)).size != sz: bad.append(u)
                except Exception:
                    bad.append(u)
        (res['fail'] if bad or len(ks) < 77 else res['ok']).append(f'9 새해 그림 {len(ks)}장 · 그림 · 썸네일 크기 {"틀림 " + str(len(bad)) + " " + ",".join(bad[:3]) if bad else "모두 200 · 900×1350 · 240×360"}')
    except Exception as e:
        res['fail'].append(f'9 art.js 못 읽음 {e}')
    try:
        h = http(base + '/c/n/?c=chk')[1]
        img = re.search(r'og:image" content="([^"]+)', h); d = re.search(r'og:description" content="([^"]+)', h)
        st = http(img.group(1).replace('https://www.loveflow.ai.kr', base), True)[0] if img else 0
        hv = re.sub(r'<!--.*?-->', '', h, flags=re.S); badw = [w for w in ('12월 25일', '크리스마스') if w in hv]
        (res['ok'] if img and 'og-ny' in img.group(1) and st == 200 and not badw else res['fail']).append(f'10 /c/n/ 미리보기 {img.group(1)[-24:] if img else "없음"} {st} · 「{d.group(1) if d else ""}」{" · 말 " + ",".join(badw) if badw else ""}')
    except Exception as e:
        res['fail'].append(f'10 /c/n/ 못 읽음 {e}')


def run(base=BASE, arts=ARTS):
    res = {'ok': [], 'fail': []}; cok = colors_ok()
    if cok is None: res['ok'].append('19 색 사전(std_colors.py) 아직 main 에 없음 — 색 점검 건너뜀 【확인 안 됨】')
    px = os.environ.get('HTTPS_PROXY')
    with sync_playwright() as p:
        b = p.chromium.launch(proxy={'server': px, 'bypass': 'localhost,127.0.0.1'} if px else None)
        static(base, res)
        for a in arts: make_flow(b, base, a, res, cok)
        receive(b, base, res, cok)
        switch1226(b, base, res)
        b.close()
    return res


def prove():
    # 저장소 사본에 흠 아홉을 넣고 로컬 8803 으로 띄워 같은 점검을 돌림 — 흠마다 실패가 떠야 함
    import shutil, subprocess
    src = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..')); dst = '/tmp/prove2'
    shutil.rmtree(dst, ignore_errors=True); shutil.copytree(src, dst, ignore=shutil.ignore_patterns('.git', 'node_modules'))
    def sub(f, a, b):
        t = open(os.path.join(dst, f), encoding='utf-8').read(); assert a in t, (f, a[:30]); open(os.path.join(dst, f), 'w', encoding='utf-8').write(t.replace(a, b, 1))
    sub('card/make-one.js', "if (nyArt() && !free7()) { g.hidden = true; g.textContent = '';", "if (nyArt() && !free7()) { g.hidden = false; g.textContent = '새해 카드 · 29,900원';")   # 흠 1(흠 12 와 함께 — 결제로 닫힌 때 값 띠)
    sub('card/make.html', "c:['새해 복 많이 받으세요','새해 복 많이 받으세요']", "c:['새해 복 많이 받으세요','새해 복 많이 받아']")   # 흠 3
    sub('card/make.html', 'var NYD=null;function nyPack(){', 'var NYD=null;function nyPack(){return;')   # 흠 7
    os.remove(os.path.join(dst, 'card/open/og-ny.jpg'))   # 흠 10
    os.remove(os.path.join(dst, 'card/img/ny/ny_50.jpg'))   # 흠 9
    sub('card/index.html', "&& window.LFGift && LFGift.box('giftBox','recv')", "&& false")   # 흠 15
    sub('lf/route.js', "end: '2027-01-16T00:00:00+09:00', doors: 'ev'", "end: '2026-12-26T00:00:01+09:00', doors: 'ev'")   # 흠 12 · 17 행사가 일찍 닫힘
    sub('card/make-one.js', "var NYF = window.LF_NYON && Date.now()", "var NYF = false && Date.now()")   # 흠 16
    sub('card/make.html', '</body>', '<p style="display:none">x</p><div>전단지</div></body>')   # 흠 18
    srv = subprocess.Popen(['python3', '-m', 'http.server', '8803'], cwd=dst, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(2)
    try:
        r = run('http://localhost:8803', ['pn17'])
    finally:
        srv.terminate()
    want = {'1': '흠1 값 띠', '3': '흠3 받아', '7': '흠7 봉투', '9': '흠9 그림 빠짐', '10': '흠10 og-ny 빠짐', '12': '흠12 무료가 일찍 닫힘', '17': '흠17 무료 줄', '15': '흠15 선물권 띠', '16': '흠16 12/26 전환', '18': '흠18 금지 말'}
    got = {x.split(' ')[0] for x in r['fail']}
    print('빨간 불 증명:', ' · '.join(f'{v} {"잡힘" if k in got else "놓침"}' for k, v in want.items()))
    return r


if __name__ == '__main__':
    if '--prove' in sys.argv:
        r = prove()
        for x in r['fail']: print('✗', x)
        sys.exit(0)
    base = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--base=')), BASE)
    arts = next((a.split('=', 1)[1].split(',') for a in sys.argv if a.startswith('--arts=')), ARTS)
    out = next((a.split('=', 1)[1] for a in sys.argv if a.startswith('--json=')), '')
    r = run(base, arts)
    print('통과', len(r['ok']), '· 실패', len(r['fail']))
    for x in r['fail']: print('✗', x)
    for x in r['ok']: print('○', x)
    if out: json.dump(r, open(out, 'w'), ensure_ascii=False, indent=1)
