# 유료 기간 · 가게 소개 · 우리 가게 숫자 (261129) — 흉내 서버 :8766 · nori/t9
import asyncio, json, urllib.request, urllib.parse, datetime
from playwright.async_api import async_playwright
def setp(k, v): urllib.request.urlopen('http://localhost:8766/set?' + k + '=' + urllib.parse.quote(v)).read()
def kd(n): return (datetime.datetime.utcnow() + datetime.timedelta(hours=9, days=n)).strftime('%Y-%m-%d')
R = []
def ok(c, m): R.append(bool(c)); print(('✓ ' if c else '✗ ') + m)
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch()
        async def run(rec, name):
            setp('SHOP_101', json.dumps(rec))
            pg = await br.new_page(viewport={'width': 375, 'height': 667}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
            await pg.route('**/*', lambda r: r.abort() if ('googleapis' in r.request.url or 'gstatic' in r.request.url) else r.continue_())
            await pg.goto('http://localhost:8765/nori/t9/?c=101'); await pg.wait_for_timeout(1500)
            card = await pg.evaluate("()=>{var a=document.getElementById('nCard'); return a?[a.href,a.textContent]:null}")
            await pg.evaluate("window.postMessage({nori:'result',r:{game:'gl',gname:'공 굴리기',out:'win',win:true,lv:'cpu',sc:[1,0],opp:'다복 사장님'}},'*')"); await pg.wait_for_timeout(600)
            await pg.evaluate("document.querySelector('.menu [data-m=admin]').click()"); await pg.wait_for_timeout(300)
            await pg.fill('#aP', '123456'); await pg.click('[data-c=in]'); await pg.wait_for_timeout(1300)
            st = await pg.evaluate("(document.getElementById('nSt')||{}).textContent||''"); top = await pg.evaluate("(document.querySelector('.gs.on .sum')||{}).textContent||''")
            await pg.screenshot(path='shots/pay_' + name + '_rec.png')
            await pg.click('[data-t=shop]'); await pg.wait_for_timeout(500)
            shopTop = await pg.evaluate("(document.querySelector('.gs.on .sum')||{}).textContent||''")
            await pg.screenshot(path='shots/pay_' + name + '_shop.png')
            await pg.close(); return card, st, top, shopTop, errs
        c, st, top, sh, e = await run({'admin': '123456', 'staff': '1234', 'plan': 'paid', 'until': kd(10), 'card': 'C-1005'}, 'paid')
        ok(c and c[0] == 'https://uriyagi.kr/card/C-1005/' and '가게 소개' in c[1], '첫 화면 「가게 소개 ›」 → 명함 ' + str(c))
        ok('우리 가게 숫자' in st and '판' in st, '손님 기록 탭 우리 가게 숫자: ' + st[:60])
        ok('유료' in top and '10일 남았어요' in top, '30일 안쪽이면 손님 기록 탭 맨 위 남은 날 안내')
        ok('지금 유료' in sh and '10일 남았어요' in sh, '매장 탭 「지금 유료 · 날짜까지 · 남은 날」')
        c, st, top, sh, e2 = await run({'admin': '123456', 'staff': '1234', 'plan': 'paid', 'until': kd(-1), 'card': 'C-1005'}, 'ended')
        ok('유료 이용 기간이 지났어요' in top and '손님 놀이는 무료로 그대로' in top, '끝나면 손님 기록 탭 맨 위 안내')
        ok('유료 이용 기간이 지났어요' in sh and '상담하기' in sh, '매장 탭도 끝남 안내 · 상담하기')
        c, st, top, sh, e3 = await run({'admin': '123456', 'staff': '1234'}, 'free')
        ok(c is None, '명함 없으면 「가게 소개」 안 보임')
        ok('지금 무료' in sh and '알아보기' in sh, '무료 가게: 매장 탭 「지금 무료 · 알아보기 ›」')
        ok(not (e + e2 + e3), '화면 오류 0 ' + str((e + e2 + e3)[:2]))
        await br.close()
    print(sum(R), '/', len(R), '통과')
asyncio.run(main())
