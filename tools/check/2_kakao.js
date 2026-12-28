// 카카오톡 안에서 선물로 온 분과 결제로 온 분의 길(2번 상품창 · 261228 · 운영-1228-21 ③ · 25) — node tools/check/2_kakao.js [--base=]
const { chromium } = require('playwright'), B = (process.argv.find(x => x.startsWith('--base=')) || '--base=https://www.loveflow.ai.kr').slice(7), UA = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36;KAKAOTALK 2410930';
let ok = 0, no = 0; const chk = (c, n, d) => { c ? ok++ : no++; console.log((c ? '○ ' : '✗ ') + n + (c ? '' : ' — ' + (d || ''))); };
(async () => {
  const b = await chromium.launch({ proxy: process.env.HTTPS_PROXY && !/localhost/.test(B) ? { server: process.env.HTTPS_PROXY } : undefined });
  const ctx = async (at) => { const c = await b.newContext({ viewport: { width: 360, height: 780 }, userAgent: UA, isMobile: true, hasTouch: true, serviceWorkers: 'block', ignoreHTTPSErrors: true, locale: 'ko-KR' }); await c.route(/google-analytics|googletagmanager|script\.google/, r => r.abort());
    if (at) { await c.addInitScript(t => { const O = Date, off = t - O.now(); class D extends O { constructor(...a) { if (a.length) super(...a); else super(O.now() + off); } static now() { return O.now() + off; } } window.Date = D; }, at); } return c; };
  const see = async (p) => { await p.waitForTimeout(2600); return p.evaluate(() => ({ out: !!document.getElementById('lfKkOut') || !!window.__lfOut, free: window.LFRoute ? LFRoute.decide('card').free : null, at: location.pathname + location.search })).catch(e => ({ out: 'x', at: p.url() })); };
  const one = async (u, wantOut, wantFree, nm, at) => { const c = await ctx(at), p = await c.newPage(); await p.goto(B + u, { waitUntil: 'domcontentloaded' }); const r = await see(p); chk(r.out === wantOut && (wantFree === null || r.free === null || r.free === wantFree), nm, JSON.stringify(r)); await c.close(); };
  /* 선물로 옴 — 그대로 */
  for (const [u, n] of [['/card/gift/?from=friend', '선물권 화면'], ['/card/gift/open/?from=kakao', '선물권 여는 문'], ['/card/gift/open/ny/?from=kakao', '새해 선물권 여는 문'], ['/card/make.html?ev=gift26&one=1&way=gift', '선물권 › 만들기'], ['/card/make.html?from=card', '받은 카드 › 만들기'], ['/card/home.html?from=recv', '받은 카드 › 카드 홈'], ['/newyear/?ev=gift26', '새해 그림(선물 표시)'], ['/newyear/?from=kakao', '새해 그림(카톡 글 꼬리표)'], ['/newyear/?from=kprof', '새해 그림(프로필 꼬리표)']]) { await one(u, false, /gift\//.test(u) ? null : true, '선물 · ' + n + ' › 카톡 안에서 그대로'); }
  /* 결제로 옴 — 전처럼 넘김 */
  for (const [u, n] of [['/card/make.html', '만들기'], ['/card/home.html', '카드 홈'], ['/card/home.html?from=pop', '메인 작은 창 › 카드 홈'], ['/newyear/', '새해 그림'], ['/newyear/?from=blog2', '새해 그림(블로그 새 꼬리표)'], ['/card/make.html?sale=shop', '판매용 주소'], ['/card/mine.html', '내 카드(표시 없음)']]) { await one(u, true, false, '결제 · ' + n + ' › 바깥으로 넘김'); }
  /* 끝까지 걷기 — 같은 창에서 이어짐 */
  { const c = await ctx(), p = await c.newPage(); await p.goto(B + '/card/gift/open/ny/?from=kakao', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(3500); const a = p.getByText('바로 보기').first(); if (await a.count() && await a.isVisible()) { await a.click(); await p.waitForTimeout(1500); } await p.locator('#meGo').click(); let r = await see(p); chk(!r.out && r.free && /make\.html/.test(r.at), '걷기 1 여는 문 › 선물권 › 「새해 카드 만들기」', JSON.stringify(r));
    await p.reload({ waitUntil: 'domcontentloaded' }); r = await see(p); chk(!r.out && r.free, '걷기 2 새로 고침', JSON.stringify(r));
    for (const u of ['/card/mine.html', '/card/make.html?edit=abcdef123456', '/card/make.html', '/card/home.html', '/newyear/', '/card/sign.html']) { await p.goto(B + u, { waitUntil: 'domcontentloaded' }); r = await see(p); chk(!r.out, '걷기 3 이어서 ' + u, JSON.stringify(r)); }
    await p.goto(B + '/newyear/', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500); const h = await p.locator('a.mk').first().getAttribute('href'); chk(/ev=gift26/.test(h || ''), '걷기 4 새해 그림에서 고른 그림도 선물 길', h); await c.close(); }
  { const c = await ctx(), p = await c.newPage(); await p.goto(B + '/card/make.html?sale=shop&kk=0', { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(1500); await p.goto(B + '/card/make.html', { waitUntil: 'domcontentloaded' }); const r = await see(p); chk(r.out === true && !r.free, '판매용으로 온 창은 이어서도 결제 · 넘김', JSON.stringify(r)); await c.close(); }
  /* 기간 끝 */
  await one('/card/make.html?ev=gift26&one=1', false, true, '1월 15일 23시 59분 · 그대로', Date.UTC(2027, 0, 15, 14, 58, 0)); await one('/card/make.html?ev=gift26&one=1', true, false, '1월 16일 0시 1분 · 결제 길로 넘김', Date.UTC(2027, 0, 15, 15, 1, 0));
  console.log('된다 ' + ok + ' · 안 된다 ' + no); await b.close(); process.exit(no ? 1 : 0);
})();
