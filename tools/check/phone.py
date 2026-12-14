# 휴대폰 화면 그대로 찍기 (261214 · 총괄) — 크롬 창이 360 폭으로 안 줄어드는 문제 대신
# 쓰는 법:
#   python3 tools/check/phone.py <loveflow 경로> <uriyagi 경로> <출력 폴더> <주소> [주소 …]
#   옵션(주소 앞에): --kakao  카톡 안 브라우저로 흉내(KAKAOTALK)
#                   --wide=412  넓이 바꾸기(기본 360 · 높이 740)
#                   --full  화면 끝까지 길게 한 장
#                   --click="단추 글자"  그 글자가 든 단추 · 링크를 한 번 누른 뒤 찍기(여러 번 줄 수 있음 · 차례대로)
# 하는 일: 실주소(https://www.loveflow.ai.kr/… · https://uriyagi.kr/…)로 열되 요청은 두 저장소 파일로 돌려줌(틀이 실제 주소 기준으로 가름)
#          · 바깥 요청(서버 · 글꼴 · 통계)은 막음 → 서버 자료로 그려지는 부분은 비어 보일 수 있음
#          · 방문 통계에서 빠지게 lf_from_hq=1 · 화면마다 그림 파일 + 화면 오류 줄
import asyncio, os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
sys.argv = [sys.argv[0]] + sys.argv[1:]
LF, UR, SHOTS = sys.argv[1], sys.argv[2], sys.argv[3]
args = sys.argv[4:]
src = open(os.path.join(here, 'std21.py'), encoding='utf-8').read().split('async def worker')[0]
_keep = sys.argv[:]; sys.argv = ['std21', LF, UR]; exec(src); sys.argv = _keep
from playwright.async_api import async_playwright

PHONE = 'Mozilla/5.0 (Linux; Android 14; SM-S921N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'
KAKAO = PHONE + ' KAKAOTALK 10.9.0'

async def main():
    os.makedirs(SHOTS, exist_ok=True)
    kakao = '--kakao' in args; full = '--full' in args
    wide = int(next((a.split('=')[1] for a in args if a.startswith('--wide=')), 360))
    clicks = [a.split('=', 1)[1].strip('"') for a in args if a.startswith('--click=')]
    urls = [a for a in args if not a.startswith('--')]
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for n, u in enumerate(urls, 1):
            ctx = await b.new_context(viewport={'width': wide, 'height': 740}, device_scale_factor=2, is_mobile=True, has_touch=True, user_agent=KAKAO if kakao else PHONE)
            await ctx.add_init_script("try{sessionStorage.setItem('lf_from_hq','1')}catch(e){}")
            await ctx.route('**/*', route)
            pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
            await pg.goto(u, wait_until='domcontentloaded', timeout=20000); await pg.wait_for_timeout(2500)
            for c in clicks:
                try:
                    await pg.get_by_text(c, exact=False).first.click(timeout=4000); await pg.wait_for_timeout(1800)
                except Exception as e:
                    errs.append('누르기 못 함: ' + c)
            name = '%02d_%s%s.png' % (n, re.sub(r'[^0-9A-Za-z가-힣]+', '_', u.split('//', 1)[-1])[:60], '_kakao' if kakao else '')
            await pg.screenshot(path=os.path.join(SHOTS, name), full_page=full)
            print(name, '오류', len(errs), errs[:3])
            await ctx.close()
        await b.close()

asyncio.run(main())
