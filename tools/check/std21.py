# 총괄 점검기 · 표준 v2.1 전수(261213 · 총괄)
# 쓰는 법: python3 tools/check/std21.py <loveflow 경로> <uriyagi 경로> [출력.json]
# - 실주소(https://www.loveflow.ai.kr/… · https://uriyagi.kr/…)로 열되 요청은 로컬 파일로 돌려줌 → 틀(frame.js)이 실제 주소 기준으로 가름
# - 바깥 요청(글꼴 · 서버 · 통계)은 막음 · sessionStorage lf_from_hq=1 · lf_xmas_pop=1 (방문 통계에서 빠짐)
# - 「여권」 단독 걸림 중 그대로 둘 것: 도장 두 줄 「사랑흐름 / 여권」(여권 LOVE) · trust 부칙 옛 말 인용 · 손님 방 글(증명 · 여권 사진) · index_old · pptest 같은 옛 쪽
# - 보는 것: 화면 오류 · 손님 눈에 보이는 「여권」 단독 · 고객 결과물(lfx-own)인데 두 줄(lfOwnCr) 없음 · 고객 결과물 판정 목록
import asyncio, json, os, re, sys, mimetypes
from playwright.async_api import async_playwright

LF, UR = sys.argv[1], sys.argv[2]
OUT = sys.argv[3] if len(sys.argv) > 3 else '/tmp/std21.json'
HOST = {'www.loveflow.ai.kr': LF, 'loveflow.ai.kr': LF, 'uriyagi.kr': UR, 'www.uriyagi.kr': UR}
SKIP = re.compile(r'(^|/)(\.git|node_modules|tools|tpl|src|lab|draft|old|_)(/|$)')

def pages():
    for base, host in ((LF, 'www.loveflow.ai.kr'), (UR, 'uriyagi.kr')):
        for d, _, fs in os.walk(base):
            rel = os.path.relpath(d, base)
            if SKIP.search(rel.replace('\\', '/')):
                continue
            for f in fs:
                if f.endswith('.html'):
                    p = os.path.normpath(os.path.join(rel, f)).replace('\\', '/')
                    p = '' if p == 'index.html' else p
                    p = re.sub(r'(^|/)index\.html$', r'\1', p)
                    yield 'https://%s/%s' % (host, p)

def local(url):
    m = re.match(r'https?://([^/]+)(/[^?#]*)', url)
    if not m or m.group(1) not in HOST:
        return None
    path = m.group(2)
    fp = os.path.join(HOST[m.group(1)], path.lstrip('/'))
    if path.endswith('/') or os.path.isdir(fp):
        fp = os.path.join(fp, 'index.html')
    return fp if os.path.isfile(fp) else None

async def route(r):
    fp = local(r.request.url)
    if fp:
        ct = mimetypes.guess_type(fp)[0] or 'text/html'
        if fp.endswith('.js'): ct = 'application/javascript'
        await r.fulfill(path=fp, headers={'content-type': ct + ('; charset=utf-8' if ct.startswith(('text', 'application/javascript')) else '')})
    elif re.match(r'https?://(www\.)?(loveflow\.ai\.kr|uriyagi\.kr)/', r.request.url):
        await r.fulfill(status=404, body='')
    else:
        await r.abort()

JS = r"""() => {
  const t = document.body ? document.body.innerText : '';
  const hits = [];
  const re = /(.{0,8})여권/g; let m;
  while ((m = re.exec(t))) { const pre = m[1]; if (!/사랑흐름\s*$/.test(pre)) hits.push((pre + '여권' + t.substr(m.index + m[0].length, 6)).replace(/\s+/g, ' ')); }
  const leak = /-->|<!--/.test(t.slice(0, 600));
  return { leak: leak, own: document.documentElement.classList.contains('lfx-own'), cr: !!document.getElementById('lfOwnCr'), passport: hits.slice(0, 5), n: hits.length };
}"""

async def worker(b, q, res):
    while q:
        u = q.pop()
        ctx = await b.new_context(viewport={'width': 360, 'height': 740}, user_agent='Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')
        await ctx.add_init_script("try{sessionStorage.setItem('lf_from_hq','1');sessionStorage.setItem('lf_xmas_pop','1')}catch(e){}")
        await ctx.route('**/*', route)
        pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
        try:
            await pg.goto(u, wait_until='domcontentloaded', timeout=15000); await pg.wait_for_timeout(1200)
            r = await pg.evaluate(JS)
            if r.get('own') and not r.get('cr'):   # 서버를 기다리다 늦게 그려지는 화면(받는 화면 못 찾음 등) · 한 번 더
                await pg.wait_for_timeout(3500); r = await pg.evaluate(JS)
        except Exception as e:
            r = {'load': str(e)[:100]}
        r['err'] = errs[:3]; res[u] = r
        await ctx.close()

async def main():
    q = sorted(set(pages())); res = {}
    async with async_playwright() as p:
        b = await p.chromium.launch()
        await asyncio.gather(*[worker(b, q, res) for _ in range(3)])
        await b.close()
    json.dump(res, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    own = [u for u, r in res.items() if r.get('own')]
    print('화면', len(res), '· 고객 결과물', len(own))
    print('오류', sum(1 for r in res.values() if r.get('err') or r.get('load')))
    for u, r in res.items():
        if r.get('err') or r.get('load'): print('  오류', u, r.get('err') or r.get('load'))
    print('「여권」 단독', sum(1 for r in res.values() if r.get('n')))
    for u, r in res.items():
        if r.get('n'): print('  여권', u, r['n'], r['passport'][:3])
    print('화면에 코드 글자(-->) 보임', sum(1 for r in res.values() if r.get('leak')))
    for u, r in res.items():
        if r.get('leak'): print('  코드', u)
    print('고객 결과물인데 두 줄 없음', sum(1 for u in own if not res[u].get('cr')))
    for u in own:
        if not res[u].get('cr'): print('  두줄', u)

asyncio.run(main())
