/* std/check/ny27.js · v1 · 261225 · 총괄 · 새해 선물권(12/26 0시 ~ 1/28) 점검 — 시계를 돌려 크리스마스 · 새해 · 닫힌 뒤 세 때를 봄
   쓰는 법: node std/check/ny27.js  (loveflow 폴더 · 카드 저장 · 선물권 쓰기는 가짜 답 · 실제 장부에 안 남음) → 「틀림 0」 · 그림은 /tmp/w/shots */
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'); const ROOT = path.resolve(__dirname, '../..'), OUT = '/tmp/w/shots'; fs.mkdirSync(OUT, { recursive: true });
const L = 'https://www.loveflow.ai.kr', UA = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36';
const T = { x: '2026-12-25T23:50:00+09:00', n: '2026-12-26T01:00:00+09:00', z: '2027-01-29T00:10:00+09:00' }, TN = { x: '크리스마스(12/25 23:50)', n: '새해(12/26 01:00)', z: '닫힌 뒤(1/29 00:10)' };
let bad = 0; function ok(c, m) { if (!c) { bad++; } console.log((c ? '통과' : '✗ 틀림') + ' | ' + m); }
(async () => { const b = await chromium.launch();
  async function pg(when, ls) { const ctx = await b.newContext({ userAgent: UA, viewport: { width: 412, height: 900 }, serviceWorkers: 'block' });
    await ctx.addInitScript(([t, ls]) => { const D = Date, d = D.parse(t) - D.now(); class F extends D { constructor(...a) { if (a.length) { super(...a); } else { super(D.now() + d); } } static now() { return D.now() + d; } } window.Date = F; if (ls && !sessionStorage.getItem('_s')) { sessionStorage.setItem('_s', '1'); for (const k in ls) { localStorage.setItem(k, ls[k]); } } }, [T[when], ls || null]);
    const p = await ctx.newPage(); p.errs = []; p.posts = []; p.on('pageerror', e => p.errs.push(e.message));
    await p.route('**/*', r => { const u = new URL(r.request().url());
      if (u.hostname === 'www.loveflow.ai.kr') { let x = decodeURIComponent(u.pathname); if (x.endsWith('/')) { x += 'index.html'; } return r.fulfill({ path: path.join(ROOT, x) }).catch(() => r.abort()); }
      if (/script\.google|googleusercontent/.test(u.hostname)) { if (r.request().method() === 'POST') { const bd = r.request().postData() || ''; p.posts.push(bd); return r.fulfill({ contentType: 'application/json', body: /"a":"save"/.test(bd) ? '{"ok":true,"c":"tstabcdef2","k":"kkkkkkkkkkkkkkkk"}' : '{"ok":true}' }); }
        if (/a=evopen/.test(u.search)) { return r.fulfill({ contentType: 'text/javascript', body: u.searchParams.get('cb') + '({"ok":true,"open":' + (when !== 'z') + '})' }); } return r.continue(); }
      if (/uriyagi\.kr|fonts\.g|githubusercontent/.test(u.hostname)) { return r.continue(); } return r.abort(); });
    p.done = () => ctx.close(); return p; }
  const go = async (p, u, ms) => { await p.goto(L + u, { waitUntil: 'domcontentloaded' }); await p.waitForTimeout(ms || 3500); };
  const vis = p => p.evaluate(() => document.body.innerText);
  /* 1. 판정 */
  for (const [w, u, cat, want] of [['x', '/card/gift/?open=1&ev=gift26', 'xmas', true], ['x', '/card/home.html', 'xmas', true], ['x', '/card/home.html?ev=gift26', 'ny', false], ['x', '/card/home.html?sale=shop', 'xmas', false],
    ['n', '/card/home.html?ev=gift26', 'ny', true], ['n', '/card/home.html', 'ny', false], ['n', '/card/home.html?ev=gift26', 'xmas', false], ['n', '/card/home.html?sale=shop', 'ny', false], ['z', '/card/home.html?ev=gift26', 'ny', false]]) {
    const p = await pg(w); await go(p, u, 1800); const d = await p.evaluate(c => window.LFRoute ? LFRoute.decide('card', c) : null, cat); ok(d && d.free === want, '판정 · ' + TN[w] + ' · ' + u + ' · ' + (cat === 'ny' ? '새해 그림' : '크리스마스 그림') + ' › ' + (d ? (d.free ? '무료' : '유료') : '부품 없음')); await p.done(); }
  /* 2. 선물권 화면 */
  for (const w of ['x', 'n', 'z']) { for (const used of [0, 1]) { const p = await pg(w, used ? { lfPaidIds: '{"abc123def0":"ev:gift26"}' } : null); await go(p, '/card/gift/?open=1', 4000); const t = await vis(p);
    if (w === 'x') { ok(/크리스마스 카드 만들기/.test(t) && /12월 25일까지/.test(t) && !/새해|1월 28일/.test(t), '선물권 화면 · ' + TN[w] + (used ? ' · 만든 분' : ' · 처음') + ' · 크리스마스 그대로'); }
    if (w === 'n') { ok(/새해 카드 만들기/.test(t) && /1월 28일까지/.test(t) && !/크리스마스|12월 25일/.test(t), '선물권 화면 · ' + TN[w] + (used ? ' · 만든 분' : ' · 처음') + ' · 새해 말만'); }
    if (w === 'z') { ok(/기간이 끝났어요/.test(t) && !/무료로/.test(t), '선물권 화면 · ' + TN[w] + ' · 끝남 안내'); }
    ok(!p.errs.length, '  오류 0 ' + p.errs.join(' ')); if (!used) { await p.screenshot({ path: OUT + '/gift_' + w + '.png', fullPage: true });
      if (w !== 'z') { await p.click('.c1[data-m="many"]'); await p.waitForTimeout(300); const h = await p.evaluate(() => { window.__c = ''; LFSend.copy = s => { window.__c = s; }; document.querySelector('.sc').click(); return window.__c; }); ok(w === 'n' ? /open\/ny\/\?from=gift/.test(h) && /새해 카드/.test(h) : /gift\/open\/\?from=gift/.test(h) && /크리스마스/.test(h), '  단체 링크 복사 = ' + h.replace(/\n/g, ' ')); } }
    await p.done(); } }
  /* 봉투 */
  for (const w of ['x', 'n']) { const p = await pg(w); await go(p, '/card/gift/?f=' + encodeURIComponent('홍길동') + '&t=' + encodeURIComponent('김영희 님께'), 4500); await p.screenshot({ path: OUT + '/env_' + w + '.png' }); ok(!!(await p.$('#cenv')) && !p.errs.length, '봉투 · ' + TN[w]); await p.done(); }
  /* 3. 새 미리 보기 문 */
  { const p = await pg('n'); await go(p, '/card/gift/ny/?from=gift&f=A&t=B', 2000); ok(/\/card\/gift\/\?from=gift&f=A&t=B/.test(p.url()), '한 분 링크 문 › ' + p.url()); await go(p, '/card/gift/open/ny/?from=recv', 2000); ok(/\/card\/gift\/\?from=recv&open=1/.test(p.url()), '단체 링크 문 › ' + p.url()); await p.done(); }
  /* 4. 홈 작은 창 · 카드 홈 */
  for (const w of ['x', 'n', 'z']) { let p = await pg(w); await go(p, '/', 3500); const v = await p.evaluate(() => { const x = document.querySelector('#lfgp video'); return x ? x.getAttribute('src') : ''; }); ok(w === 'x' ? /promo\.mp4/.test(v) : w === 'n' ? /promo-ny/.test(v) : !v, '홈 작은 창 · ' + TN[w] + ' › ' + (v || '안 뜸')); await p.screenshot({ path: OUT + '/home_' + w + '.png' }); await p.done();
    p = await pg(w); await go(p, '/card/home.html', 3000); const t = await p.evaluate(() => document.getElementById('lfIntro').textContent + document.title); ok((w === 'x' ? /크리스마스 카드 만들기/.test(t) : /새해 카드 만들기/.test(t) && !/크리스마스|무료/.test(t)) && !p.errs.length, '카드 홈 · ' + TN[w] + ' ' + p.errs.join(' ')); await p.screenshot({ path: OUT + '/chome_' + w + '.png' }); await p.done(); }
  /* 5. 만들기 끝 상자 · 만든 뒤 */
  for (const [nm, w, u, want] of [['선물권 손님 · 새해 그림', 'n', '/card/make.html?ev=gift26&one=1&art=pn20', 1], ['그냥 온 분 · 새해 그림', 'n', '/card/make.html?art=pn20', 0], ['판매용 주소 · 새해 그림', 'n', '/card/make.html?sale=shop&art=pn20', 0], ['선물권 손님 · 크리스마스 그림', 'n', '/card/make.html?ev=gift26&one=1&art=pb05', 0], ['선물권 손님 · 새해 그림 · 닫힌 뒤', 'z', '/card/make.html?ev=gift26&one=1&art=pn20', 0], ['크리스마스 때 · 크리스마스 그림', 'x', '/card/make.html?ev=gift26&one=1&art=pb05', 1]]) {
    const p = await pg(w); await go(p, u, 7000); const r = await p.evaluate(async () => { SENT = [{ c: 'tstabcdef2', k: 'kkkkkkkkkkkkkkkk' }]; window.SENT = SENT; const box = document.getElementById('payOne'); let e = box; while (e && e !== document.body) { e.style.display = 'block'; e.hidden = false; e = e.parentElement; } payBox(); await new Promise(r => setTimeout(r, 4500)); return { go: !!document.getElementById('lfevGo'), t: box.innerText }; });
    ok(want ? r.go && (w === 'n' ? /1월 28일까지/ : /12월 25일까지/).test(r.t) && !/[0-9,]+원/.test(r.t) : !r.go && /[0-9,]+원|결제/.test(r.t), '7번 끝 상자 · ' + nm + ' › ' + (r.go ? '선물권 사용하기' : '결제') + ' · 오류 ' + p.errs.length);
    if (r.go) { const el = await p.$('#payOne'); await el.screenshot({ path: OUT + '/box_' + w + '.png' }).catch(() => { }); const q = await p.evaluate(async () => { document.getElementById('lfevGo').click(); await new Promise(r => setTimeout(r, 3000)); return { paid: localStorage.getItem('lfPaidIds') }; }); ok(/ev:gift26/.test(q.paid || '') && p.posts.some(x => /evtake/.test(x)), '  누르면 결제 없이 완성(가짜 답)'); }
    const dn = await p.evaluate(() => { const d = document.createElement('div'); d.innerHTML = '<div class="lfd"><div class="lfdg"></div><div class="mine"></div></div>'; document.body.appendChild(d); LFGift.box(d.querySelector('.lfdg'), 'done'); return d.innerText; });
    ok(want ? (w === 'n' ? /새해 카드 또 만들기/ : /크리스마스 카드 또 만들기/).test(dn) : (/art=pb05/.test(u) ? true : !/무료/.test(dn)), '  만든 뒤 상자 › ' + (dn.replace(/\s+/g, ' ').trim() || '무료 말 없음')); await p.done(); }
  /* 6. 받은 카드 상자 */
  for (const w of ['x', 'n']) { const p = await pg(w); await go(p, '/card/gift/?open=1', 2500); const t = await p.evaluate(() => { const d = document.createElement('div'); document.body.prepend(d); LFGift.box(d, 'recv'); return d.innerText; }); ok(w === 'n' ? /새해 카드/.test(t) && !/크리스마스/.test(t) : /크리스마스/.test(t), '받은 카드 상자 · ' + TN[w]); await p.done(); }
  console.log('틀림', bad); await b.close(); })();
