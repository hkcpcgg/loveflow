/* 유료 길 끝까지 점검 v1 · 2번 상품창 · 2026-12-27 (대표 12/27 22:47 유료 판매 준비) — 마음 카드 · 모바일 홍보 페이지
   쓰는 법: NODE_PATH=$(npm root -g) node tools/check/2_pay.js --code=<마음카드 Code.gs> --server=<loveflow-server> [--base=https://www.loveflow.ai.kr] [--poster=9900] [--shots=폴더] [--occ = 생일 · 축하 · 감사 카드만]
   · 화면 = 실제 사이트(또는 --base) · 카드 서버 = 진짜 Code.gs 를 견본 시트 위에서 · 토스 창과 결제 서버는 흉내(돈 안 나감 · 실제 자료 안 건드림)
   · 보는 것: 결제 전에는 남에게 안 열림 › 결제 창에 간 값 · 이름 › 돌아와 열림 › 수정해도 결제 상자 없음 › 취소하고 돌아옴 › 환불되면 다시 막힘 */
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const BASE = arg('base', 'https://www.loveflow.ai.kr'), SRV = arg('server', path.join(__dirname, '../../../loveflow-server')), CODE = arg('code', path.join(SRV, 'card/Code.gs')), SHOTS = arg('shots', ''), PP = +arg('poster', '9900');
if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); }
const PAID = {}, PRICE = () => 'cb({"status":"ok","card":29900,"poster":' + PP + '})';
const g = require(path.join(SRV, 'tools/gas.js')).makeGas({ props: { LF_EV_gift26_END: '2027-01-16T00:00:00+09:00' } });
g.ctx.UrlFetchApp = { fetch: u => { const o = (/orderId=([A-Z0-9-]+)/.exec(u) || [])[1]; return { getResponseCode: () => 200, getContentText: () => /op=info/.test(u) ? 'cb(' + JSON.stringify(PAID[o] ? { status: 'ok', state: PAID[o].state, item: PAID[o].item } : { status: 'none' }) + ')' : PRICE() }; } };
g.load([CODE]);
const GET = q => { g.ctx.__e = { parameter: q }; return g.run('doGet(__e)').getContent(); }, POST = s => { g.ctx.__e = { postData: { contents: s } }; return g.run('doPost(__e)').getContent(); };
const OK = [], BAD = [], SEE = []; let br, sn = 0, CANCEL = false, SLOWP = 0, NOANS = false, DOWNPAY = false; const chk = (c, m, w) => { (c ? OK : BAD).push(m + (c || w === undefined ? '' : ' — ' + String(w).replace(/\s+/g, ' ').slice(0, 260))); return !!c; };
async function phone() {
  const c = await br.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, ignoreHTTPSErrors: true, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul' }); c.RQ = [];
  await c.addInitScript(() => { navigator.share = x => { (window.__sh = window.__sh || []).push(x); return Promise.resolve(); }; });
  await c.route(/google-analytics|googletagmanager/, r => r.abort());
  await c.exposeBinding('__toss', (s, rq) => { c.RQ.push(rq); return CANCEL; });
  await c.route(/js\.tosspayments\.com/, r => r.fulfill({ contentType: 'text/javascript', body: 'window.TossPayments=function(k){window.__ck=k;return {payment:function(){return {requestPayment:function(q){__toss(JSON.parse(JSON.stringify(q))).then(function(x){location.href=x?q.failUrl+"&code=PAY_PROCESS_CANCELED":q.successUrl+"&paymentKey=pk1&orderId="+q.orderId+"&amount="+q.amount.value});return new Promise(function(){})}}}}};' }));
  await c.route(/script\.google(usercontent)?\.com/, async rt => {
    const q = rt.request(), u = new URL(q.url()), H = { 'access-control-allow-origin': '*' };
    if (/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip/.test(u.pathname)) {
      const cb = u.searchParams.get('callback') || 'cb', o = u.searchParams.get('orderId'); let a = PRICE().slice(3, -1);
      if (NOANS && u.searchParams.get('paymentKey')) { return rt.abort(); }
      if (u.searchParams.get('paymentKey')) { if (SLOWP) { await new Promise(z => setTimeout(z, SLOWP)); } const it = /POSTER/.test(o) ? 'poster' : 'card', want = it === 'card' ? 29900 : PP; if (+u.searchParams.get('amount') === want) { PAID[o] = { state: '승인', item: it }; a = '{"status":"ok"}'; } else { a = '{"status":"err","msg":"금액이 달라요"}'; } }
      return rt.fulfill({ contentType: 'application/javascript', headers: H, body: cb + '(' + a + ')' });
    }
    if (!/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA/.test(u.pathname)) { return rt.abort(); }
    if (DOWNPAY && /"a":"pay"/.test(q.postData() || '')) { return rt.abort(); }
    let out; try { out = q.method() === 'POST' ? POST(q.postData()) : GET(Object.fromEntries(u.searchParams)); } catch (e) { out = JSON.stringify({ ok: false, code: 'EXC', msg: e.message }); }
    return rt.fulfill({ contentType: /^\s*\{/.test(out) ? 'application/json' : 'application/javascript', headers: H, body: out });
  }); return c;
}
async function open(c, u, w) { const p = await c.newPage(); p.E = []; p.on('pageerror', e => p.E.push(e.message.slice(0, 120))); await p.goto(BASE + u, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(w || 3000); return p; }
const body = p => p.evaluate(() => document.body.innerText), shot = async (p, n) => { if (SHOTS) { await p.screenshot({ path: SHOTS + '/' + String(++sn).padStart(2, '0') + '_' + n + '.png' }); } };
const over = p => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
async function part(n, f) { try { return await f(); } catch (e) { BAD.push(n + ' 도중 멈춤 — ' + String(e.message).split('\n')[0].slice(0, 200)); } }
const noHand = async p => { const n = p.locator('.oSq .n'); if (await n.count()) { await n.click(); await p.waitForTimeout(700); } };   /* 수정 화면의 손글씨 권하는 창 */
const { go: H } = require('./2_step.js');
/* 결제 상자 채우고 누르기 */
async function pay(p, box, way) {
  const b = p.locator(box); await b.locator('button.go').waitFor({ timeout: 20000 }); if (way) { await b.locator('.pw button[data-p="' + way + '"]').click(); await p.waitForTimeout(300); }
  const lim = b.locator('.payLim'); chk(await lim.count() === 1 && await lim.isVisible() && /환불이 제한돼요/.test(await lim.innerText()), '결제 단추 위에 환불이 제한되는 때 한 줄', String(await lim.count()));
  const ag = b.locator('input.ag'); if (await ag.isVisible()) { await b.locator('button.go').click(); await p.waitForTimeout(300); chk(!(await p.locator('#lfpoLv.on').count()), '동의 안 하면 결제 창으로 안 감'); await ag.check(); }
  await b.locator('button.go').click(); await p.waitForTimeout(400); chk(/이메일/.test(await b.innerText()) && !(await p.locator('#lfpoLv.on').count()), '이메일이 비면 그 자리에서 알림');
  await b.locator('#lfemId').fill('test'); const s = b.locator('.lfem select'); if (await s.count()) { await s.selectOption({ index: 1 }); } await b.locator('button.go').click(); await p.waitForTimeout(500); await shot(p, '결제창가기전'); await p.click('#lfpoGo'); await p.waitForTimeout(9000);
}
async function cardMake(c) { const p = await open(c, '/card/make.html', 4500); await H(p, 'who'); await p.fill('#allName', '고객님께'); await H(p, 'msg'); await H(p, 'sig'); await p.fill('#from', '다복'); await H(p, 'biz'); await H(p, 'env'); await p.waitForTimeout(800); await H(p, 'send'); await p.waitForSelector('#payOne button.go', { timeout: 20000 }); return p; }
const cid = p => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lfCardKeys') || '{}')).pop());
async function see(u, w) { const c = await phone(), q = await open(c, u, w || 6500), t = await body(q); q.T = t; return q; }
async function card(way) {
  const T = '카드 · ' + (way === 'TRANSFER' ? '계좌이체' : '카드 결제'), c = await phone(); let p = await cardMake(c); const id = await cid(p); let q = await see('/card/?c=' + id + '&open=1'); chk(/준비하고 있어요/.test(q.T), T + ' 1 결제 전에 남이 열면 안 열림', q.T); await shot(q, '카드_결제전남'); await q.context().close();
  if (way) { CANCEL = true; await pay(p, '#payOne', way); CANCEL = false; chk(/완료되지 않았어요|끝나지 않았어요/.test(await body(p)) || await p.locator('#payOne button.go').count(), T + ' 2 결제 창에서 취소하고 돌아오면 카드가 남고 다시 결제할 수 있음', (await body(p)).slice(0, 200)); await shot(p, '카드_취소뒤'); await p.click('.oBk button:has-text("앞 화면")').catch(() => { }); await H(p, 'send'); await p.waitForTimeout(6000); chk(await p.locator('#payOne button.go:visible').count() === 1 && await cid(p) === id, T + ' 2-1 취소 뒤 다시 「카드 완성하기」를 누르면 같은 카드로 다시 결제'); await p.close(); p = await open(c, '/card/make.html?edit=' + id + '&pay=1', 9000); if (await p.isVisible('text=바로 보기')) { await p.click('text=바로 보기'); await p.waitForTimeout(3500); } }
  await pay(p, '#payOne', way); const rq = c.RQ[c.RQ.length - 1] || {}; chk(rq.amount && rq.amount.value === 29900 && rq.method === (way || 'CARD') && /^LF-CARD-/.test(rq.orderId), T + ' 3 토스에 29,900원 · 고른 방법으로 감', JSON.stringify(rq)); SEE.push('토스 이름 「' + rq.orderName + '」');
  await shot(p, '카드_결제뒤'); const t = await body(p); chk(/여러 명에게 보내기|링크 복사/.test(t) && !(await p.locator('#payOne button.go:visible').count()), T + ' 4 돌아오면 보내기 단추', t.slice(0, 200)); q = await see('/card/?c=' + id + '&open=1'); chk(/다복/.test(q.T) && !/준비하고 있어요/.test(q.T), T + ' 5 결제 뒤 남이 열면 카드가 보임', q.T); await q.context().close();
  const e = await open(c, '/card/make.html?edit=' + id, 7000); for (let i = 0; i < 14 && await e.isVisible('#wzNext'); i++) { await e.click('#wzNext'); await e.waitForTimeout(600); await noHand(e); } await e.click('#done'); await e.waitForTimeout(3500); if (await e.isVisible('text=바로 보기')) { await e.click('text=바로 보기'); await e.waitForTimeout(3000); } await e.click('#sendBtn', { timeout: 9000 }).catch(() => { }); await e.waitForTimeout(5000);
  chk(!/29,900/.test(await e.innerText('#sendp').catch(() => '')) && await cid(e) === id, T + ' 6 결제한 카드를 수정해도 결제 상자 없음 · 같은 카드'); PAID[rq.orderId].state = '결제취소'; g.run('payRecheck_()'); q = await see('/card/?c=' + id + '&open=1'); chk(/준비하고 있어요/.test(q.T), T + ' 7 환불되면 새벽 정리 뒤 다시 막힘', q.T); chk(!p.E.length && !e.E.length, T + ' 8 화면 오류 없음', p.E.concat(e.E).join()); await q.context().close(); await c.close();
}
/* 결제 확인이 늦을 때 · 돈은 나갔는데 서버에 못 이었을 때 */
async function slow() {
  const c = await phone(), p = await cardMake(c), b = p.locator('#payOne'); await b.locator('#lfemId').fill('test'); const s = b.locator('.lfem select'); if (await s.count()) { await s.selectOption({ index: 1 }); } SLOWP = 7000; await b.locator('button.go').click(); await p.waitForTimeout(500); await p.click('#lfpoGo'); await p.waitForTimeout(5500); chk(/결제를 확인하고 있어요/.test(await body(p)), '늦음 1 카드 › 확인하는 동안 「결제를 확인하고 있어요」', (await body(p)).slice(0, 160)); await shot(p, '카드_확인중'); await p.waitForTimeout(8000); SLOWP = 0; chk(/여러 명에게 보내기/.test(await body(p)) && !(await p.locator('#payHold').count()), '늦음 2 카드 › 끝나면 보내기 단추', (await body(p)).slice(0, 160)); await c.close();
  if (!(PP > 0)) { return; } const c2 = await phone(), q = await open(c2, '/poster/make.html', 3500); await posterFill(q); DOWNPAY = true; await pay(q, '#payOne', ''); await q.waitForTimeout(16000); const t = await body(q); await shot(q, '홍보_못이음'); chk(!(await q.locator('#lockT').isVisible()), '늦음 3-1 홍보 › 그때 「결제하면 주소와 QR이 나와요」가 안 보임'); chk(/다시 결제하지 마시고/.test(t) && /LF-POSTER-/.test(t) && !(await q.locator('#payOne button.go').count()), '늦음 3 홍보 › 돈은 나갔는데 못 이었으면 주문번호가 남고 다시 결제 단추 없음', t.slice(0, 220)); DOWNPAY = false; await q.reload(); await q.waitForTimeout(6000); chk(await q.isVisible('#ownBar .m-go'), '늦음 4 홍보 › 다시 열면 저절로 이어져 공개', (await body(q)).slice(0, 200)); await c2.close();
  const c4 = await phone(), w = await open(c4, '/poster/make.html', 3500); await posterFill(w); NOANS = true; await pay(w, '#payOne', ''); await w.waitForTimeout(4000); const tw = await body(w); await shot(w, '홍보_확인늦음'); chk(/결제 확인이 늦어지고 있어요/.test(tw) && !(await w.locator('#payOne button.go').count()) && !(await w.locator('#lockT').isVisible()), '늦음 5 홍보 › 확인이 늦으면 결제 단추 없음(두 번 결제 막기)', tw.slice(0, 260)); NOANS = false; await w.reload(); await w.waitForTimeout(7000); chk(await w.isVisible('#ownBar .m-go'), '늦음 6 홍보 › 다시 열면 이어서 확인하고 공개', (await body(w)).slice(0, 200)); await c4.close();
}
async function posterFill(p) {
  await p.waitForTimeout(500); await p.evaluate(() => { S.kind = 'shop'; S.art = 'none'; S.p = { title: '새해맞이 떡국 잔치', intro: '함께 나눠요', host: '다복', tel: '031-123-4567', telOn: true }; fillFields(); show('prev'); }); await p.waitForTimeout(1200); await p.click('#nextBtn'); await p.waitForTimeout(3500);
}
const pid = p => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem('lfPosterKeys') || '{}')).pop());
async function poster() {
  const c = await phone(); let p = await open(c, '/poster/make.html', 3500); await posterFill(p); const id = await pid(p); await p.waitForTimeout(1500); await shot(p, '홍보_결제전'); const t0 = await body(p);
  if (!(PP > 0)) { chk(/링크 복사/.test(t0) && !(await p.locator('#payOne button.go').count()), '홍보 · 값 0 이면 전처럼 바로 나옴', t0.slice(0, 200)); const q0 = await see('/poster/?p=' + id); chk(/떡국 잔치/.test(q0.T), '홍보 · 값 0 이면 누구나 열림', q0.T); await q0.context().close(); await c.close(); return; }
  chk(!(await p.isVisible('#doneUrl')) && !(await p.isVisible('#ownBar .m-go')) && !(await p.isVisible('#bigQr')) && !(await p.locator('#done button:visible', { hasText: /링크 복사|공유하기|QR 내려받기/ }).count()), '홍보 1 결제 전에는 주소 · QR · 공유가 안 나옴', t0.slice(0, 250)); chk(/9,900원/.test(await p.innerText('#payOne')) && /부가세 포함/.test(await p.innerText('#payOne')), '홍보 2 결제 상자 9,900원 · 부가세 포함', await p.innerText('#payOne')); chk(await over(p) <= 0, '홍보 2-1 옆 넘침 없음');
  let q = await see('/poster/?p=' + id, 4500); chk(/준비하고 있어요/.test(q.T) && !/떡국/.test(q.T), '홍보 3 결제 전에 남이 열면 안 열림', q.T); await shot(q, '홍보_결제전남'); await q.context().close();
  q = await open(c, '/poster/?p=' + id, 4500); await shot(q, '홍보_결제전나'); chk(/떡국 잔치/.test(await body(q)) && await q.isVisible('#upBar') && !(await q.locator('#acts button:visible, #mine button:visible', { hasText: /공유하기|QR/ }).count()) && !(await q.isVisible('#ownBar .m-go')), '홍보 4 만든 분은 미리 보기 · 「지금은 나만 볼 수 있어요」 · 공유 없음', (await body(q)).slice(0, 200)); await p.close(); await q.click('#upBar a').catch(() => { }); await q.waitForTimeout(5000); chk(await q.locator('#payOne button.go').count() === 1, '홍보 5 나중에 다시 와도 「결제하고 공개하기」로 결제 상자'); p = q;
  const e0 = await open(c, '/poster/make.html?p=' + id, 4000); await e0.evaluate(() => { S.p.title = '떡국 잔치 바꿈'; fillFields(); show('prev'); }); await e0.waitForTimeout(800); await e0.click('#nextBtn'); await e0.waitForTimeout(3500); chk(!(await e0.isVisible('#doneUrl')) && !(await e0.isVisible('#ownBar .m-go')) && await e0.locator('#payOne button.go').count() === 1, '홍보 6 결제 전에 수정해도 잠긴 그대로'); await e0.close();
  CANCEL = true; await pay(p, '#payOne', ''); CANCEL = false; await shot(p, '홍보_취소뒤'); chk(!(await p.isVisible('#doneUrl')) && !(await p.isVisible('#ownBar .m-go')) && await p.locator('#payOne button.go:visible').count() === 1, '홍보 7 취소하고 돌아오면 잠긴 그대로 · 다시 결제할 수 있음', (await body(p)).slice(0, 200));
  await pay(p, '#payOne', ''); const rq = c.RQ[c.RQ.length - 1] || {}; chk(rq.amount && rq.amount.value === PP && /^LF-POSTER-/.test(rq.orderId) && /홍보 페이지/.test(rq.orderName), '홍보 8 토스에 9,900원 · 「모바일 홍보 페이지」', JSON.stringify(rq)); await shot(p, '홍보_결제뒤'); chk(await p.isVisible('#ownBar .m-go') && await p.locator('#ownBar .m-rw:has-text("QR 내려받기")').count() === 1 && await p.locator('#ownBar .m-rw:has-text("링크 복사")').count() === 1 && !(await p.isVisible('#lockBox')) && !(await p.locator('#payOne button.go').count()), '홍보 9 결제하면 그 자리에 주소 · QR · 공유', (await body(p)).slice(0, 250));
  q = await see('/poster/?p=' + id, 4500); chk(/떡국 잔치 바꿈/.test(q.T) && !(await q.locator('#upBar').count()), '홍보 10 결제 뒤 남이 열면 보임', q.T); await q.context().close();
  const c3 = await phone(); await c3.addInitScript(x => localStorage.setItem('lfPosterKeys', x), await p.evaluate(() => localStorage.getItem('lfPosterKeys'))); const e = await open(c3, '/poster/make.html?p=' + id, 4000); await e.evaluate(() => { S.p.title = '다른 휴대폰에서 바꿈'; fillFields(); show('prev'); }); await e.waitForTimeout(800); await e.click('#nextBtn'); await e.waitForTimeout(4000); chk(await e.isVisible('#ownBar .m-go') && !(await e.locator('#payOne button.go').count()), '홍보 11 결제한 것을 다른 휴대폰에서 수정해도 결제 상자 없음', (await body(e)).slice(0, 200)); await c3.close();
  PAID[rq.orderId].state = '결제취소'; g.run('payRecheck_()'); q = await see('/poster/?p=' + id, 4500); chk(/준비하고 있어요/.test(q.T), '홍보 12 환불되면 새벽 정리 뒤 다시 막힘', q.T); await q.context().close(); chk(!p.E.length, '홍보 13 화면 오류 없음', p.E.join()); await c.close();
}
/* 생일 · 축하 · 감사 카드(--occ 로 이것만) — 인사말 · 우표 · 봉투 · 저장된 마음 · 결제 이름 · 받은 카드 · 수정 */
async function occs() {
  const SEA = /새해|성탄|크리스마스|연말|한 해|올해|겨울/, c0 = await phone(), a = await open(c0, '/card/make.html', 4500), O = await a.evaluate(() => OCC), n = Object.values(O).reduce((s, x) => s + Object.values(x).reduce((t, y) => t + y.length, 0), 0); await c0.close();
  chk(n === 55 && !SEA.test(JSON.stringify(O)), '때 1 인사말 55가지 · 철 말 없음', n);
  for (const [k, nm, word] of [['bday', '생일', /생일|생신|뜻깊은 날/], ['joy', '축하', /축하/], ['grat', '감사', /감사|고맙|고마/]]) {
    const c = await phone(), p = await open(c, '/card/make.html' + (k === 'joy' ? '?occ=joy' : ''), 4500);
    await H(p, 'who'); await p.fill('#allName', '고객님께'); let bad = '';
    await H(p, 'msg'); if (k !== 'joy') { const s0 = await p.innerText('#oOcc'); chk(/새해/.test(s0), '때 · ' + nm + ' 0 처음에는 새해가 골라져 있음', s0); await p.click('#oOcc [data-o="' + k + '"]'); await p.waitForTimeout(600); }
    chk(await p.getAttribute('#oOcc [data-o="' + k + '"]', 'aria-pressed') === 'true', '때 · ' + nm + ' 1 고르면 표시됨'); await shot(p, '때_' + k + '_인사말'); chk(await over(p) <= 0, '때 · ' + nm + ' 1-1 옆 넘침 없음');
    for (const w of ['고객님께', '회원 여러분께', '거래처 대표님께', '직원 여러분께', '부모님께', '친구 민수에게']) { await H(p, 'who'); await p.fill('#allName', w); await H(p, 'msg'); const m = await p.evaluate(() => document.getElementById('msg').value), L = await p.locator('#oR [data-s="who"] .oGr').allInnerTexts(); if (L.length < 3 || L.some(x => SEA.test(x) || !word.test(x)) || SEA.test(m)) { bad += w + ': ' + L.join(' | ') + ' / '; } }
    chk(!bad, '때 · ' + nm + ' 2 받는 분을 바꿔도 ' + nm + ' 말', bad);
    chk(await p.isVisible('#oOccH') && /내 사진/.test(await p.innerText('#oOccH')), '때 · ' + nm + ' 3 새해 그림이면 내 사진을 권함');
    await p.setInputFiles('#fileP', path.join(__dirname, '../../card/og.jpg')); await p.waitForTimeout(1500); await H(p, 'who'); await p.fill('#allName', '어머니께'); await H(p, 'msg'); chk(!(await p.isVisible('#oOccH')), '때 · ' + nm + ' 4 내 사진이면 권하는 줄 없음');
    const PK = await p.evaluate(() => { const o = { e: {}, s: {} }, k0 = ST.pack; for (let i = 0; i < 400; i++) { ST.pack = packRand(); const q = packOut(); o.e[q.env] = 1; o.s[q.stamp] = 1; } ST.pack = k0; return [Object.keys(o.e), Object.keys(o.s)]; }); chk(PK[0].length > 20 && !PK[0].some(x => /^(night|holly|gift|check)-/.test(x)) && !PK[1].some(x => !/^(magpie|gyul|hanok|dongbaek)$/.test(x)), '때 · ' + nm + ' 4-1 봉투를 400번 바꿔도 겨울밤 · 성탄 봉투와 소나무 우표 안 나옴', JSON.stringify(PK));
    const ms = await p.evaluate(() => document.getElementById('msg').value); await H(p, 'sig'); await p.fill('#from', '다복'); await H(p, 'biz'); await H(p, 'env'); await p.waitForTimeout(800); await shot(p, '때_' + k + '_봉투'); await H(p, 'send'); await p.waitForSelector('#payOne button.go', { timeout: 20000 }); await shot(p, '때_' + k + '_결제');
    const id = await cid(p), key = await p.evaluate(x => JSON.parse(localStorage.getItem('lfCardKeys'))[x], id), get = () => JSON.parse(GET({ a: 'get', cid: id, k: key, pv: '1' }).replace(/^[^({]*\(/, '').replace(/\);?$/, '')).card || {}, d = get();
    chk(d.mood === k && d.way === 'basic' && d.pack && !/^ny|snowman|tree|bell|sled|candle|yeontan|bungeo|pine/.test(d.pack.stamp) && !/^(night|holly|gift|check)-/.test(d.pack.env), '때 · ' + nm + ' 5 저장된 마음 · 테두리 · 우표에 철 없음', JSON.stringify([d.mood, d.way, d.pack]));
    const t = await p.innerText('#payOne'); chk(/29,900/.test(t) && !SEA.test(t), '때 · ' + nm + ' 6 값 그대로 · 결제 상자에 새해 말 없음', t.slice(0, 200));
    if (k === 'bday') {
      await pay(p, '#payOne', ''); const rq = c.RQ[c.RQ.length - 1] || {}; chk(rq.amount && rq.amount.value === 29900 && !SEA.test(rq.orderName || ''), '때 · 생일 7 결제 창 이름에 새해 없음', JSON.stringify(rq)); const q = await see('/card/?c=' + id + '&open=1'); await shot(q, '때_받은카드'); const body1 = ms.split('\n').pop(); chk(q.T.replace(/\s+/g, '').includes(body1.replace(/\s+/g, '').slice(0, 14)) && await q.evaluate(() => document.getElementById('frame').classList.contains('plain')), '때 · 생일 8 받은 카드에 생일 말 · 성탄 테두리 없음', q.T.slice(0, 260)); await q.context().close();
      const e = await open(c, '/card/make.html?edit=' + id, 7000); chk(await e.evaluate(() => document.getElementById('msg').value) === ms, '때 · 생일 9 수정으로 열어도 글 그대로', await e.evaluate(() => document.getElementById('msg').value)); for (let i = 0; i < 14 && await e.isVisible('#wzNext'); i++) { await e.click('#wzNext'); await e.waitForTimeout(600); await noHand(e); } await e.click('#done'); await e.waitForTimeout(3500); if (await e.isVisible('#pvOk').catch(() => false)) { await e.click('#pvOk'); await e.waitForTimeout(3000); }
      const d2 = get(); chk(d2.mood === 'bday' && d2.greeting === d.greeting && d2.pack.stamp === d.pack.stamp && await cid(e) === id && !/29,900/.test(await e.innerText('#sendp').catch(() => '')), '때 · 생일 10 수정해 저장해도 생일 그대로 · 결제 상자 없음', JSON.stringify([d2.mood, d2.pack, d2.greeting])); chk(!e.E.length, '때 · 생일 11 수정 화면 오류 없음', e.E.join());
    }
    chk(!p.E.length, '때 · ' + nm + ' 12 화면 오류 없음', p.E.join()); await c.close();
  }
  /* 운영-1227-17 ③ — 크리스마스 화면의 단추로 들어가면 성탄 말(새해 말로 열리면 안 됨) */
  const cx = await phone(), x = await open(cx, '/card/christmas/', 2500), LK = await x.evaluate(() => [...new Set([...document.querySelectorAll('a[href*="make.html"]')].map(a => a.getAttribute('href')))]); await cx.close(); chk(LK.length > 0, '크리스마스 화면에 만들기 단추 있음');
  for (const l of LK) { const cy = await phone(), y = await open(cy, l, 4500), m = await y.evaluate(() => document.getElementById('msg').value); chk(/성탄|크리스마스/.test(m) && !/새해 복/.test(m), '크리스마스 화면 단추 ' + l + ' › 성탄 말', m); await cy.close(); }
  const c5 = await phone(), b = await open(c5, '/card/make.html', 4500); await H(b, 'who'); await b.fill('#allName', '고객님께'); await H(b, 'msg'); await b.click('#oOcc [data-o="bday"]'); await b.waitForTimeout(400); await b.click('#oOcc [data-o=""]'); await b.waitForTimeout(500); chk(/새해/.test(await b.evaluate(() => document.getElementById('msg').value)), '때 13 다시 「새해」를 누르면 새해 말로 돌아옴', await b.evaluate(() => document.getElementById('msg').value)); await c5.close();
}
(async () => {
  br = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined });
  if (process.argv.includes('--occ')) { await part('때', occs); } else {
  if (!process.argv.includes('--only-poster')) { await part('카드', () => card('')); await part('카드 계좌이체', () => card('TRANSFER')); } await part('홍보', poster); if (!process.argv.includes('--only-poster')) { await part('늦음', slow); } }
  await br.close();
  console.log('== ' + BASE + ' · 카드 서버 ' + g.run('CARD_VER') + '판 견본 · 홍보 값 ' + PP); BAD.forEach(x => console.log('✗ ' + x)); OK.forEach(x => console.log('○ ' + x)); SEE.forEach(x => console.log('· ' + x)); console.log('된다 ' + OK.length + ' · 안 된다 ' + BAD.length); process.exit(BAD.length ? 1 : 0);
})();
