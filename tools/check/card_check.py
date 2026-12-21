# 사랑흐름 명함 점검 v1 · 총괄 · 2026-12-21
# 쓰는 법: python3 card_check.py <기준 저장소 폴더> <명함 번호들...>  (기본: 실서버 uriyagi.kr)
import re, sys, json, time, urllib.request
from playwright.sync_api import sync_playwright
BASE = 'https://uriyagi.kr'
BAN = ['고치기','한 판','나도 만들기','무료로 먼저','전단지','성함','최고급','다운로드','주소 복사']
def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent':'Mozilla/5.0'}), timeout=20).read().decode('utf-8','replace')
def og(html):
    m = re.search(r'og:image" content="([^"]+)', html); return m.group(1) if m else ''
def kind(u):
    return '봉투 그림' if '/card/gift/' in u and 'og.png' in u else ('사진' if u else '없음')
def env_current():
    m = re.search(r'card/env\.js · v([0-9.]+)', get(BASE+'/card/env.js?t=%d'%time.time())); return m.group(1) if m else '?'
def run(nos, base=BASE, page_html=None):
    rows = []; cur = env_current()
    with sync_playwright() as p:
        b = p.chromium.launch(); ctx = b.new_context(viewport={'width':390,'height':844}, user_agent='Mozilla/5.0 (iPhone)')
        for no in nos:
            url = f'{base}/card/C-{no}/'; gurl = f'{base}/g/{no}/'
            fails = []; ok = []
            html = page_html(no) if page_html else get(url)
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
                return pg.evaluate("()=>document.body.innerText.includes('연락처에 저장')")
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
            if errs: fails.append('화면 오류 ' + errs[0][:60])
            pg.close()
            rows.append({'no': f'C-{no}', 'url': url, 'ok': ok, 'fail': fails, 'env': env1})
        b.close()
    return rows
if __name__ == '__main__':
    nos = sys.argv[1:] or ['1001','1002','1003','1004','1005','1006','1007','1008','1009','1010','1014','1015','1016','1017','1018']
    r = run(nos); print(json.dumps(r, ensure_ascii=False, indent=1))
