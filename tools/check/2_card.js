/* 마음 카드(card) 끝까지 점검 v1.3 · 2상품 · 2026-12-27 겨울 그림 열넷(68 · 69) 더함 · v1.2 · 2026-12-27 선물권 카드를 나중에 수정해 저장(55 · 66) 더함 · v1.1 · 2026-12-26 새 무료 기준(대표 12/25 22:41 · gift-door-1226) · v1 2026-12-25 (대표 12/25 19:47 「ok」 1번)
   쓰는 법: NODE_PATH=$(npm root -g) node tools/check/2_card.js --code=<마음카드 Code.gs 23판> [--base=https://www.loveflow.ai.kr] [--server=loveflow-server 폴더] · --base 를 안 주면 이 폴더가 아니라 실제 사이트를 봄 · [--shots=폴더] [--json=out.json] [--at=2026-12-26T01:00:00+09:00] [--fit]
   · 화면 = 실서버(또는 --base) · 카드 서버 = 진짜 Code.gs 를 견본 시트 위에서 돌림(tools/gas.js) → 손님 자료 · 실서버 시트 · 선물권 수는 안 건드림
   · ★ 저장소 loveflow-server/card/Code.gs 는 10판이라 쓰지 않음 · 드라이브 「서버원본_①마음카드_v23_…」 을 받아 --code 로 줌
   · 결제 서버 값은 29,900 으로 흉내(판매 중) · 실제 결제 · 카톡 · 방문 통계 안 함 */
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const BASE = arg('base', 'https://www.loveflow.ai.kr'), SRV = arg('server', path.join(__dirname, '../../../loveflow-server')), CODE = arg('code', ''), SHOTS = arg('shots', ''), AT = arg('at', '');
if (!CODE) { console.log('--code=<마음카드 Code.gs 23판> 이 있어야 해요'); process.exit(2); }
if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); }
console.log('보는 곳: ' + BASE + ' · 서버 ' + CODE);
const SH = AT ? Date.parse(AT) - Date.now() : 0;
const g = require(path.join(SRV, 'tools/gas.js')).makeGas({ props: { LF_EV_gift26_END: '2027-01-16T00:00:00+09:00' } });
g.ctx.UrlFetchApp = { fetch: () => ({ getResponseCode: () => 200, getContentText: () => 'cb({"status":"ok","card":29900,"poster":0})' }) };
g.load([CODE]);
if (SH) { g.run('(function(){var o=Date.now;Date.now=function(){return o()+' + SH + '};})()'); }
const GET = q => { g.ctx.__e = { parameter: q }; return g.run('doGet(__e)').getContent(); };
const POST = s => { g.ctx.__e = { postData: { contents: s } }; return g.run('doPost(__e)').getContent(); };
const row = id => JSON.parse(g.run('(function(){var t=cardTab_(),r=cardFind_(t,"' + id + '");return JSON.stringify(r?cardRow_(t,r):null)})()'));
const count = () => g.run('cardTab_().sh.getLastRow()-1');
const OK = [], BAD = [], SEE = [], HIT = [], BLOCK = new Set(); let br, sn = 0, DOWN = null;
const chk = (c, m, why) => { (c ? OK : BAD).push(m + (c || !why ? '' : ' — ' + why)); return !!c; };
const AND = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';
async function phone(o) {
  o = o || {}; const c = await br.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, userAgent: o.ua || AND, ignoreHTTPSErrors: true, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
  await c.addInitScript(d => { if (d) { const o1 = Date.now; Date.now = () => o1() + d; } navigator.share = x => { (window.__sh = window.__sh || []).push(x); return Promise.resolve(); };
    let KK; const wrap = k => { if (k && k.Share && !k.__w) { k.__w = 1; ['sendDefault', 'sendCustom', 'sendScrap'].forEach(n => { k.Share[n] = x => { (window.__kk = window.__kk || []).push(x); }; }); } };
    window.__wrapK = () => { try { if (window.Kakao) { if (Kakao.isInitialized && !Kakao.isInitialized()) { Kakao.init('0c7493c2a8668712a43ccb9cf17387c8'); } wrap(window.Kakao); } } catch (e) { } }; }, SH);
  await c.route(/google-analytics|googletagmanager/, r => r.abort());
  await c.route(/script\.google(usercontent)?\.com/, async rt => {
    const q = rt.request(), u = new URL(q.url()), post = q.method() === 'POST', H = { 'access-control-allow-origin': '*' };
    if (/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip/.test(u.pathname)) { const cb = u.searchParams.get('callback') || 'cb'; return rt.fulfill({ contentType: 'application/javascript', headers: H, body: cb + '({"status":"ok","card":29900,"poster":0,"price":29900})' }); }
    if (!/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA/.test(u.pathname)) { BLOCK.add(u.searchParams.get('action') || (q.postData() || '').slice(0, 40)); return rt.abort(); }
    let a = u.searchParams.get('a'), out; if (post) { try { a = JSON.parse(q.postData() || '{}').a; } catch (e) { } }
    if (DOWN && DOWN.test(a)) { HIT.push([a, 'DOWN']); return rt.abort(); }
    try { out = post ? POST(q.postData()) : GET(Object.fromEntries(u.searchParams)); } catch (e) { out = JSON.stringify({ ok: false, code: 'EXC', msg: e.message }); }
    HIT.push([a, String(out).slice(0, 90)]); return rt.fulfill({ contentType: /^\s*\{/.test(out) ? 'application/json' : 'application/javascript', headers: H, body: out });
  }); return c;
}
async function open(c, u, w) { if (/^\/card\/make\.html/.test(u) && !/[?&](edit|cpay|ev|sale|plain)=/.test(u)) { u += (u.includes('?') ? '&' : '?') + 'ev=gift26'; }   /* v1.1 새 기준(대표 12/25 22:41): 무료 점검은 선물 주소로 들어감 · ?plain=1 = 그냥 온 분 */ const p = await c.newPage(); p.E = []; p.B = []; p.on('pageerror', e => p.E.push(e.message.slice(0, 120))); p.on('dialog', d => { p.D = d.message(); d.accept(); }); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE)) { p.B.push(r.status() + ' ' + r.url().slice(-60)); } }); await p.goto(BASE + u, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(w || 3000); return p; }
const FIT = process.argv.includes('--fit') ? fs.readFileSync(path.join(__dirname, '2_fit.js'), 'utf8').replace(/^\/\*[\s\S]*?\*\//, '').trim() : '', FITS = [];
async function fit(p, n) { if (!FIT) { return; } const v0 = p.viewportSize(); for (const w of [360, 375, 390, 412, 430]) { await p.setViewportSize({ width: w, height: v0.height }); await p.waitForTimeout(250); for (const k of [1, 1.3, 2]) { const r = await p.evaluate('(' + FIT + ')(' + k + ',' + w + ')').catch(e => ['재지 못함 ' + e.message.slice(0, 60)]); FITS.push([n, w, k * 100 | 0, r]); if (SHOTS && w === 360 && k > 1) { await p.waitForTimeout(150); await p.screenshot({ path: SHOTS + '/글씨' + (k * 100 | 0) + '_' + n + '.png' }); } } await p.evaluate('(' + FIT + ')(0)').catch(() => { }); } await p.setViewportSize(v0); await p.waitForTimeout(300); }
function fitSay() { if (!FIT) { return; } for (const k of [100, 130, 200]) { const M = {}; FITS.filter(x => x[2] === k).forEach(x => (x[3] || []).forEach(t => { const q = x[0] + ' › ' + t.replace(/ \d+/g, ''); (M[q] = M[q] || []).push(x[1]); })); const L = Object.keys(M); console.log('== 글씨 ' + k + '% · 화면 ' + new Set(FITS.map(x => x[0])).size + ' × 폭 5 · 걸린 것 ' + L.length); L.forEach(q => console.log('  ✗ ' + q + ' [' + (M[q].length === 5 ? '모든 폭' : M[q].join()) + ']')); } }
const shot = async (p, n) => { await fit(p, n); if (SHOTS) { sn++; await p.screenshot({ path: SHOTS + '/' + String(sn).padStart(2, '0') + '_' + n + '.png' }); } };
const body = p => p.evaluate(() => document.body.innerText);
const BAN = ['성함', '최고급', '다운로드', '주소 복사', '무료로 먼저', '고쳐 쓰기'];
async function common(p, tag) { const t = await body(p), r = BAN.filter(w => t.includes(w)).map(w => '금지 말 「' + w + '」'); const ov = await p.evaluate(() => document.documentElement.scrollWidth) - p.viewportSize().width; if (ov > 1) { r.push('옆 넘침 ' + ov); } if (p.E.length) { r.push('화면 오류 ' + p.E[0]); } if (p.B.length) { r.push('빠진 파일 ' + p.B[0]); } if (/undefined|NaN|\[object/.test(t)) { r.push('깨진 글자'); } chk(!r.length, '공통 ' + tag, r.join(' · ')); }
const H = async (p, k) => { await p.click('#oR [data-s="' + k + '"] .oH'); await p.waitForTimeout(1100); const n = p.locator('.oSq .n'); if (await n.count()) { await n.click(); await p.waitForTimeout(1100); } };   /* 이름만 적으면 뜨는 손글씨 창은 「손글씨 없이 계속하기」 */
const keys = p => p.evaluate(() => JSON.parse(localStorage.getItem('lfCardKeys') || '{}'));
async function part(n, f) { try { return await f(); } catch (e) { BAD.push(n + ' 도중 멈춤 — ' + String(e.message).split('\n')[0].slice(0, 200)); } }
async function sigDraw(p) {
  const s = p.locator('#oR [data-s=sig] .pad'); await s.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); const lk = p.locator('.lfhw-lock:visible'); if (await lk.count()) { await lk.first().click(); await p.waitForTimeout(300); }
  const b = await s.locator('canvas').first().boundingBox(); await p.mouse.move(b.x + 30, b.y + 40); await p.mouse.down(); for (let i = 0; i < 12; i++) { await p.mouse.move(b.x + 30 + i * 12, b.y + 40 + (i % 2 ? 30 : 0)); } await p.mouse.up(); await p.waitForTimeout(500);
}
/* 만들기 — 7번 상자가 뜰 때까지 */
async function make(p, o) {
  if (o.art) { await p.click('#oR .oC button:has-text("' + o.group + '")'); await p.waitForTimeout(500); await p.locator('#oA button').nth(o.art).click(); await p.waitForTimeout(400); }
  await H(p, 'who'); await p.fill('#allName', o.to); await p.waitForTimeout(300); await H(p, 'msg');
  if (o.msg) { await p.locator('#oR [data-s=msg] .oGr .oP').first().click(); await p.waitForTimeout(300); await p.fill('#msg', o.msg); await p.locator('#oR [data-s=msg] .oGr .oP:has-text("저장")').click(); await p.waitForTimeout(400); }
  await H(p, 'sig'); if (o.from) { await p.fill('#from', o.from); } if (o.sig) { await sigDraw(p); }
  await H(p, 'biz'); if (o.biz) { await o.biz(p); } await H(p, 'env'); await p.waitForTimeout(900);
}
let C1 = '', K1 = '', ART1 = '', PK1 = ''; const MSG1 = '메리 "크리스마스" & <행복>\n둘째 줄이에요.';

async function making() {
  const c = await phone(), p = await open(c, '/card/make.html', 4500); await common(p, '만들기 1번'); await shot(p, '만들기1');
  await make(p, { group: '크리스마스', art: 2, to: '어머니께', msg: '어머니,\n' + MSG1, from: '황시험', sig: 1, biz: async q => { const f = q.locator('#lfBiz input:visible'); SEE.push('사업장 칸 ' + await f.count()); if (await f.count() >= 3) { await f.nth(0).fill('시험 꽃집'); await f.nth(1).fill('010-1234-5678'); await f.nth(2).fill('서울 중구 세종대로 110'); await q.waitForTimeout(500); } } });
  await shot(p, '봉투보기'); const before = count(); DOWN = /^save$/; await H(p, 'send'); await p.waitForTimeout(3000); chk(/저장하지 못했어요/.test(await body(p)) && count() === before, '1 인터넷이 끊기면 「저장하지 못했어요」 · 「다시 하기」 보임', (await p.innerText('#oR [data-s=send]')).slice(0, 80)); await shot(p, '저장실패'); DOWN = null;
  await p.locator('#oR [data-s=send] button:has-text("다시 하기")').click(); await p.waitForSelector('#lfevGo', { timeout: 15000 }).catch(() => { }); await p.waitForTimeout(800); await shot(p, '7번상자');
  const k = await keys(p); C1 = Object.keys(k)[0]; K1 = k[C1]; const r = row(C1) || {}; ART1 = r['그림']; PK1 = r['꾸러미'];
  chk(count() === before + 1 && r['받는 분'] === '어머니께', '2 다시 하기 › 서버에 한 장 저장(' + r['그림'] + ')', JSON.stringify({ n: count(), to: r['받는 분'] }));
  chk(r['인사말'] === '어머니,\n' + MSG1, '3 인사말 글자 그대로(따옴표 · & · < >)', JSON.stringify(r['인사말'])); chk(r['보내는 분'] === '황시험 드림' && !!r['서명 손글씨'] || !!r['손글씨 내 이름'], '4 이름 · 서명 저장', JSON.stringify(Object.keys(r).filter(x => /손글씨|서명/.test(x)).map(x => [x, !!r[x]])));
  chk(/tel/.test(r['단추']) && /map/.test(r['단추']), '5 전화 · 내비 단추 저장', r['단추']);
  const bx = await p.innerText('#oR [data-s=send]'); chk(/선물권 사용하기/.test(bx) && !/[0-9,]{3,}\s*원/.test(bx), '6 7번 상자 = 「선물권 사용하기」 · 값 말 없음', bx.slice(0, 120)); await common(p, '만들기 7번');
  const s = await phone(), q0 = await open(s, '/card/?c=' + C1, 3500); chk(/카드를 준비하고 있어요/.test(await body(q0)), '7 보내기 전에는 받는 분께 「카드를 준비하고 있어요」'); await shot(q0, '보내기전받는분'); await s.close();
  await p.click('#lfevGo'); await p.waitForTimeout(3500); await shot(p, '보내기단추'); chk(row(C1)['등급'] === '유료', '8 「선물권 사용하기」 › 서버에 완성', row(C1)['등급']); chk(g.run('evCount_(evTab_(),"gift26")') === 1, '8-1 선물권 한 장으로 셈');
  const st = await p.innerText('#oR [data-s=send]'); chk(/여러 명에게 보내기/.test(st) && /한 명에게 보내기/.test(st), '9 보내기 단추 둘', st.slice(0, 120));
  await p.locator('button:has-text("여러 명에게 보내기")').click(); await p.waitForTimeout(600); const sh = await p.evaluate(() => (window.__sh || [])[0]); chk(sh && sh.text.includes('/c/?' + C1), '10 여러 명에게 보내기 › 짧은 주소', JSON.stringify(sh)); SEE.push('여러 명 글: ' + JSON.stringify(sh && sh.text));
  await p.waitForTimeout(5200); await p.evaluate(() => window.__wrapK()); await p.locator('button:has-text("한 명에게 보내기")').click(); await p.waitForTimeout(5000); const kk = await p.evaluate(() => JSON.stringify(window.__kk || [])); chk(kk.includes('/card/?c=' + C1) , '11 한 명에게 보내기 › 카톡에 그 카드 주소', kk.slice(0, 200) || '안 열림');
  await p.locator('button:has-text("내 카드 보기")').click(); await p.waitForTimeout(1500); await shot(p, '내카드보기'); chk(/어머니께/.test(await p.innerText('.oMl')), '12 만든 화면의 「내 카드 보기」에 보임');
  // 만든 화면에서 바로 수정 → 같은 번호
  const n1 = count(); await p.locator('.oBk button:has-text("카드 수정하기")').click(); await p.waitForTimeout(700); await p.click('#oR [data-s=msg] .oH'); await p.waitForTimeout(900); await p.locator('#oR [data-s=msg] .oGr .oP').first().click(); await p.waitForTimeout(300); await p.fill('#msg', '어머니,\n바로 고친 글'); await p.locator('#oR [data-s=msg] .oGr .oP:has-text("저장")').click(); await p.waitForTimeout(400);
  await p.click('#oR [data-s=send] .oH'); await p.waitForTimeout(5000); await shot(p, '바로수정뒤'); chk(count() === n1 && row(C1)['인사말'] === '어머니,\n바로 고친 글', '13 보낸 뒤 바로 수정 › 같은 카드에 저장(새 카드 안 생김)', count() + '/' + n1 + ' ' + row(C1)['인사말']);
  const s2 = await p.innerText('#oR [data-s=send]'); chk(/여러 명에게 보내기/.test(s2) && !/선물권 사용하기/.test(s2), '14 수정 뒤 다시 보내기 단추(선물권을 또 묻지 않음)', s2.slice(0, 120)); await common(p, '보낸 뒤'); return c;
}
async function recv() {
  const c = await phone(), p = await open(c, '/c/?' + C1, 6000); chk(p.url().includes(C1) && /\/card\//.test(p.url()), '20 짧은 주소 /c/? 로 카드 열림', p.url()); await shot(p, '짧은주소'); const t = await body(p); chk(/바로 고친 글/.test(t), '20-1 여러 명 주소 = 카드가 바로 보임', t.slice(0, 80));
  const q = await open(c, '/card/?c=' + C1, 5000); await shot(q, '받은봉투'); if (await q.locator('#cenv').count()) { await q.mouse.click(180, 420); await q.waitForTimeout(4500); } else if (await q.isVisible('#env').catch(() => false)) { await q.click('#env'); await q.waitForTimeout(1500); }
  await shot(q, '받은카드'); const b = await body(q); chk(/바로 고친 글/.test(b) && /황시험 드림/.test(b) && await q.isVisible('#cardWrap'), '21 봉투 누르면 카드 · 고친 글 · 보낸 분', b.slice(0, 120)); chk(await q.evaluate(() => { const i = document.querySelector('#date .frm img'); return !!i && i.naturalWidth > 5; }), '22 서명 그림 보임'); chk(await q.evaluate(() => { const i = document.querySelector('#pic img'); return !!i && i.naturalWidth > 50; }), '23 카드 그림 보임');
  const L = await q.evaluate(() => [...document.querySelectorAll('#btns a')].map(a => a.getAttribute('href') + '|' + a.innerText.trim())); SEE.push('받은 단추 ' + L.join(' , ')); chk(L.some(x => x.startsWith('tel:01012345678') || x.startsWith('tel:010-1234-5678')) && L.some(x => /map/.test(x)), '24 전화 · 내비 단추', L.join(' , '));
  chk(!(await q.isVisible('#mineBox')) && !(await q.isVisible('#lfDone')), '25 만든 분 칸은 받는 분께 안 보임'); await common(q, '받은 카드');
  await q.click('#reEnv'); await q.waitForTimeout(1200); chk(await q.locator('#cenv').count() > 0 || await q.isVisible('#envBox'), '26 「봉투 다시 열어 보기」'); if (await q.locator('#cenv').count()) { await q.mouse.click(180, 420); await q.waitForTimeout(4500); }
  await q.click('#repBtn'); await q.click('#repNo'); await q.click('#repBtn'); await q.fill('#repWhy', '시험'); await q.click('#repGo'); await q.waitForTimeout(700); chk(/신고가 접수됐어요/.test(await q.innerText('#toast')) && row(C1)['상태'] === '신고됨', '27 신고 › 접수', row(C1)['상태']); chk(Number(row(C1)['열어 본 횟수']) >= 2 && row(C1)['처음 열어 본 때'], '28 열어 본 때 남음');
  const r = await open(c, '/card/?c=zzzzzzzz', 3000); chk(/카드를 찾을 수 없어요/.test(await body(r)), '29 없는 번호 › 안내'); await c.close();
}
async function again(c) {   /* 만든 휴대폰 — 화면을 닫고 다시 */
  let p = await open(c, '/card/make.html', 4500); const t = await body(p); SEE.push('보낸 뒤 만들기를 다시 열면: ' + (await p.innerText('#oOld')).slice(0, 40)); chk(!/바로 고친 글/.test(t) || /새로 만들기/.test(t), '30 만들기를 다시 열면 새 카드(또는 「새로 만들기」)'); await p.close();
  p = await open(c, '/card/mine.html', 4000); await shot(p, '내카드'); const m = await body(p); chk(/어머니께/.test(m) && /완성/.test(m) && /처음 열어 보셨어요/.test(m), '31 내 카드 › 받는 분 · 완성 · 열어 본 때', m.slice(0, 200)); await common(p, '내 카드');
  await p.locator('.lfm button:has-text("보내기")').first().click(); await p.waitForTimeout(300); chk(await p.isVisible('.sh .l') && (await p.getAttribute('.sh .m', 'href')).includes(C1), '32 내 카드 › 보내기 › 카카오톡 · 문자 · 링크 복사');
  await p.locator('.lfm a:has-text("수정")').first().click(); await p.waitForTimeout(6500); await shot(p, '수정첫화면'); await common(p, '수정 화면'); const S = await p.evaluate(() => ({ to: $('allName').value, msg: $('msg').value, from: $('from').value, art: ST.cover != null && ART[ST.cover] ? ART[ST.cover].k : ST.cover, sig: !!ST.hw.sig, att: ST.att.join(), tel: ST.av.tel, place: ST.av.place, pk: JSON.stringify(ST.pack) }));
  chk(S.msg === '어머니,\n바로 고친 글' && S.art === ART1 && S.sig && /tel/.test(S.att) && /map/.test(S.att) && S.from === '황시험' && JSON.parse(S.pk).env === JSON.parse(PK1).env, '33 수정 열면 그림 · 글 · 서명 · 단추 · 봉투 그대로', JSON.stringify(S));
  // 끝까지 넘겨 저장
  let n = 0, saw = []; while (n++ < 26) { const a = await p.evaluate(() => { const v = e => e && e.offsetParent && !e.disabled && getComputedStyle(e).visibility !== 'hidden'; const s = document.getElementById('sendBtn'); if (v(s)) { return 'SEND'; } const all = [...document.querySelectorAll('button')].filter(v); const b = all.filter(x => /^(다음|건너뛰기|그대로|수정한 카드|봉투|보기)|다음 ›|다음$/.test(x.innerText.trim()))[0]; return b ? (b.setAttribute('data-chk', '1'), b.innerText.trim()) : all.map(x => x.innerText.trim()).filter(Boolean).slice(-12).join('/'); }); saw.push(a); if (a === 'SEND') { break; } const b = p.locator('[data-chk="1"]'); if (!(await b.count())) { break; } await b.first().click(); await p.waitForTimeout(700); await noHand(p); await p.evaluate(() => document.querySelectorAll('[data-chk]').forEach(e => e.removeAttribute('data-chk'))); }
  SEE.push('수정 화면 넘긴 차례(' + saw.length + '): ' + saw.join(' › ').slice(0, 400)); await shot(p, '수정끝화면'); { const w = await body(p); chk(!/[0-9,]{3,}\s*원/.test(w), '33-1 수정 화면에 값 말 없음', (w.match(/.{0,30}[0-9,]{3,}\s*원.{0,10}/) || [''])[0]); }
  { const kp = await p.evaluate(() => $('msg').value); chk(kp === '어머니,\n바로 고친 글', '33-2 「다음」만 눌러 넘겨도 쓴 인사말 그대로', kp); } await p.evaluate(() => { document.getElementById('msg').value = '어머니,\n다시 열어 고친 글'; }); const n0 = count(); if (await p.isVisible('#done')) { await p.click('#done'); await p.waitForTimeout(3500); await shot(p, '수정미리보기'); if (await p.isVisible('text=바로 보기')) { await p.click('text=바로 보기'); await p.waitForTimeout(2500); } } if (await p.isVisible('#sendBtn')) { await p.click('#sendBtn'); await p.waitForTimeout(4500); } await shot(p, '수정저장');
  const r = row(C1); chk(count() === n0 && r['인사말'] === '어머니,\n다시 열어 고친 글', '34 다시 열어 수정 › 같은 번호에 저장', r['인사말']); chk(r['받는 분'] === '어머니께' && r['그림'] === ART1 && r['등급'] === '유료' && /tel/.test(r['단추']) && /map/.test(r['단추']) && JSON.parse(r['꾸러미']).env === JSON.parse(PK1).env, '35 수정 뒤에도 받는 분 · 그림 · 단추 · 봉투 · 완성 그대로', JSON.stringify([r['받는 분'], r['그림'], r['등급'], r['단추'], r['꾸러미']])); const e = await p.innerText('#sendp').catch(() => ''); chk(!/29,900/.test(e) && /보내기|링크 복사|카카오톡/.test(e), '36 수정 저장 뒤 보내기 상자(결제 말 없음)', e.slice(-200)); SEE.push('수정 저장 뒤 상자: ' + e.replace(/\s+/g, ' ').slice(0, 200)); await common(p, '수정 저장 뒤'); await c.close();
}
async function others() {
  const bad = JSON.parse(POST(JSON.stringify({ a: 'save', c: C1, k: 'wrongwrongwrong1', card: { greeting: '남이 바꿈', art: 'pb01' } }))); chk(bad.code === 'key' && !/남이/.test(row(C1)['인사말']), '40 남의 열쇠로는 저장 안 됨', JSON.stringify(bad));
  const o = JSON.parse(GET({ a: 'get', cid: C1, k: 'wrong' })); chk(!o.mine && !JSON.stringify(o).includes(K1), '41 답에 고침열쇠가 안 나옴');
  const c = await phone(), p = await open(c, '/card/make.html?edit=' + C1, 3500); await shot(p, '남이수정'); chk(!/다시 열어 고친 글/.test(await p.evaluate(() => $('msg').value)), '42 다른 휴대폰에서 수정 주소를 열어도 내용이 안 채워짐'); SEE.push('남이 수정 주소를 열면: ' + (await p.evaluate(() => (document.querySelector('.toast') || {}).innerText || ''))); await c.close();
}
const noHand = async p => { const n = p.locator('.oSq .n'); if (await n.count()) { await n.click(); await p.waitForTimeout(700); } };   /* 수정 화면의 손글씨 권하는 창도 「손글씨 없이 계속하기」(운영-1229-03 ⑤) */
async function resave(c, id, nm) {   /* v1.2 선물권 카드를 행사 주소 없이(내 카드 › 수정) 다시 열어 저장 — 같은 번호 · 결제 상자 없음 */
  const n0 = count(), e = await open(c, '/card/make.html?edit=' + id, 7000); const t = await e.evaluate(() => { const m = $('msg'); m.value = m.value + '\n나중에 고친 줄'; return LFPayOne.paidIds()[SENT[0].c]; }); let i = 0; while (i++ < 14 && await e.isVisible('#wzNext')) { await e.click('#wzNext'); await e.waitForTimeout(600); await noHand(e); }
  await e.click('#done'); await e.waitForTimeout(3500); if (await e.isVisible('text=바로 보기')) { await e.click('text=바로 보기'); await e.waitForTimeout(3000); } await e.click('#sendBtn', { timeout: 9000 }).catch(() => { }); await e.waitForTimeout(5000); await shot(e, nm + '_다시저장');
  const bx = await e.innerText('#sendp').catch(() => ''); chk(count() === n0 && /나중에 고친 줄/.test(row(id)['인사말']), nm + ' — 나중에 수정해도 같은 번호에 저장(' + t + ')', n0 + ' › ' + count() + ' ' + row(id)['인사말']); chk(!/29,900/.test(bx) && /링크 복사|카카오톡/.test(bx), nm + ' — 수정 뒤 결제 상자 없음', bx.replace(/\s+/g, ' ').slice(0, 160)); await e.close();
}
async function newyear() {
  const c = await phone(), p = await open(c, '/card/make.html?art=pn13&from=naver', 4500); await shot(p, '새해그림으로들어옴'); SEE.push('그림 들고 온 첫 화면에 보이는 것: ' + await p.evaluate(() => (document.getElementById('oE').hidden ? '카드' : '봉투') + ' / ' + document.querySelector('.oS.on').dataset.s));
  chk(await p.evaluate(() => { const f = document.querySelector('#full .pic img'); return !!(f && f.offsetParent && /pn13|13/.test(f.src)); }), '50 새해 그림 단추로 들어오면 고른 그림이 먼저 보임(마케-1225-08 ⑤)', '봉투만 보임');
  await p.fill('#allName', '회원 여러분께'); await p.waitForTimeout(300); await H(p, 'msg'); await H(p, 'sig'); await p.fill('#from', '시험 모임'); await H(p, 'biz'); await H(p, 'env'); await p.waitForTimeout(800); await H(p, 'send'); await p.waitForSelector('#lfevGo', { timeout: 15000 }).catch(() => { }); const bx = await p.innerText('#oR [data-s=send]'); chk(/선물권 사용하기/.test(bx) && !/29,900/.test(bx), '51 새해 카드도 무료', bx.slice(0, 120));
  await p.click('#lfevGo'); await p.waitForTimeout(3000); const id = Object.keys(await keys(p))[0]; await p.locator('button:has-text("여러 명에게 보내기")').click(); await p.waitForTimeout(600); const sh = await p.evaluate(() => (window.__sh || [])[0]); chk(sh && sh.text.includes('/c/n/?' + id), '52 새해 카드 여러 명 주소 = /c/n/', JSON.stringify(sh)); const r = row(id); chk(!/크리스마스|성탄|메리/.test(r['인사말']) && /받으세요/.test(r['인사말']), '53 새해 인사말', r['인사말']);
  const q = await open(c, '/c/n/?' + id, 6000); chk(/시험 모임/.test(await body(q)), '54 /c/n/ 로 새해 카드 열림', q.url()); await resave(c, id, '55 새해 카드'); await c.close();
}
async function winter() {   /* v1.3 「동양풍」 · 「귀여운」 겨울 그림 — 새해 글 · 새해 카톡 문 · 줄무늬 없음 · 크리스마스 갈래는 성탄 글 그대로 */
  const BADW = /성탄|크리스마스|메리|산타/, c = await phone(), p = await open(c, '/card/make.html', 4500); let n = 0; const bad = [];
  for (const g of ['동양풍', '귀여운']) { await p.click('#oR .oC button:has-text("' + g + '")'); await p.waitForTimeout(500); const k = await p.locator('#oA button').count(); for (let i = 0; i < k; i++) { await p.locator('#oA button').nth(i).evaluate(x => x.click()); await p.waitForTimeout(80); n++; const r = await p.evaluate(() => [ART[ST.cover].k, GRE.map(x => x[1]).concat(msgFor(recipients()[0] || { to: '' }))]); if (r[1].some(x => BADW.test(x))) { bad.push(r[0]); } } }
  chk(n >= 14 && !bad.length, '68 겨울 그림 ' + n + '장 › 인사말에 성탄 말 없음', bad.join()); await p.click('#oR .oC button:has-text("크리스마스")'); await p.waitForTimeout(500); await p.locator('#oA button').nth(1).click(); await p.waitForTimeout(300); chk(await p.evaluate(() => GRE.some(x => /성탄/.test(x[1]))), '69 크리스마스 갈래를 고르면 성탄 글 그대로');
  await p.click('#oR .oC button:has-text("동양풍")'); await p.waitForTimeout(500); await p.locator('#oA button').nth(4).click(); await H(p, 'who'); await p.fill('#allName', '회원 여러분께'); await H(p, 'msg'); await H(p, 'sig'); await p.fill('#from', '시험 모임'); await H(p, 'biz'); await H(p, 'env'); await p.waitForTimeout(800); await H(p, 'send'); await p.waitForSelector('#lfevGo', { timeout: 20000 }).catch(() => { }); await p.click('#lfevGo'); await p.waitForTimeout(3000); const id = Object.keys(await keys(p))[0], r = row(id);
  chk(!BADW.test(r['인사말']) && /새해 복/.test(r['인사말']) && !/holly|gift-1|check-|tree|santa/.test(r['꾸러미']), '68-1 저장된 글 · 봉투 · 우표도 새해', r['인사말'] + ' ' + r['꾸러미']); await p.locator('button:has-text("여러 명에게 보내기")').click(); await p.waitForTimeout(600); const sh = await p.evaluate(() => (window.__sh || [])[0]); chk(sh && sh.text.includes('/c/n/?' + id), '68-2 여러 명 주소 = 새해 미리 보기(/c/n/)', JSON.stringify(sh));
  const c2 = await phone(), q = await open(c2, '/card/?c=' + id + '&open=1', 6000); await shot(q, '겨울그림받음'); chk(await q.evaluate(() => document.getElementById('frame').classList.contains('plain')), '68-3 받는 화면에 크리스마스 줄무늬 없음'); await c2.close(); await resave(c, id, '68-4 겨울 그림 카드'); await c.close();
}
async function photo() {
  const c = await phone(), p = await open(c, '/card/make.html', 4500), f = '/tmp/2card_photo.jpg'; if (!fs.existsSync(f)) { const s = await c.newPage(); await s.setContent('<div style="width:360px;height:500px;background:linear-gradient(#2a6,#fc6);font:40px sans-serif">시험</div>'); await s.screenshot({ path: f, type: 'jpeg' }); await s.close(); }
  await p.setInputFiles('#fileP', f); await p.waitForTimeout(2500); await shot(p, '내사진'); const cr = p.locator('button:visible', { hasText: /이대로|사용|확인|완료/ }); if (await cr.count()) { SEE.push('사진 고른 뒤 단추: ' + await cr.first().innerText()); }
  await H(p, 'who'); await p.fill('#allName', '민수에게'); await H(p, 'msg'); await H(p, 'sig'); await p.fill('#from', '엄마'); await H(p, 'biz'); await H(p, 'env'); await p.waitForTimeout(800); await H(p, 'send'); await p.waitForSelector('#lfevGo', { timeout: 20000 }).catch(() => { }); await p.click('#lfevGo'); await p.waitForTimeout(3000); const id = Object.keys(await keys(p))[0], r = row(id); chk(r && r['그림'] === 'photo' && r['사진'], '60 내 사진 카드 저장', JSON.stringify([r && r['그림'], !!(r && r['사진'])]));
  const c2 = await phone(), q = await open(c2, '/card/?c=' + id + '&open=1', 6000); await shot(q, '내사진받음'); chk(await q.evaluate(() => { const i = document.querySelector('#pic img'); return !!i && i.naturalWidth > 100; }), '61 받는 분께 내 사진 보임'); chk(/민수/.test(await body(q)), '61-1 받는 분 이름');
  chk(!/성탄|크리스마스|메리|산타/.test(r['인사말']) && /새해 복 많이 받으세요/.test(r['인사말']), '61-2 내 사진 카드도 새해 인사말', r['인사말']); const pk0 = r['꾸러미'] || JSON.stringify(r); chk(!/holly|gift-1|check-/.test(pk0) && !(await q.evaluate(() => !!document.querySelector('.xmas'))), '61-3 내 사진 카드에 크리스마스 봉투 · 줄무늬 없음', pk0.slice(0, 200)); await c2.close();
  const e = await open(c, '/card/make.html?edit=' + id, 7000); const to = await e.evaluate(() => ({ to: $('allName').value, t3: ST.tone3, r: RCP().to, ph: (MX.photo || '').length > 1000 })); chk(to.r === '민수에게' && to.ph, '62 「민수에게」 사진 카드를 수정으로 열어도 부르는 말 · 사진 그대로', JSON.stringify(to)); let i = 0; while (i++ < 14 && await e.isVisible('#wzNext')) { await e.click('#wzNext'); await e.waitForTimeout(600); await noHand(e); } await shot(e, '이름만적은카드수정'); chk(await e.isVisible('#done'), '63 서명 없이 이름만 적은 카드도 수정을 끝까지', await e.evaluate(() => (document.querySelector('.toast') || {}).innerText || '')); await resave(c, id, '66 내 사진 카드'); await c.close();
}
async function move() {
  const a = JSON.parse(POST(JSON.stringify({ a: 'mvput', keys: { [C1]: K1 }, cards: { [C1]: K1 }, card: { [C1]: K1 } }))); SEE.push('옮기기 번호 답 ' + JSON.stringify(a).slice(0, 100));
  const c = await phone(); const s = await open(c, '/card/move.html', 2500); await s.evaluate(([i, k]) => localStorage.setItem('lfCardKeys', JSON.stringify({ [i]: k })), [C1, K1]); await s.reload(); await s.waitForTimeout(2500); await shot(s, '옮기기'); await s.click('#putBtn'); await s.waitForTimeout(1500); const no = ((await body(s)).match(/\b(\d{3}\s?\d{3})\b/) || [])[1]; chk(!!no, '70 옮기기 번호 받음(진짜 서버 코드)', (await body(s)).slice(0, 200));
  const c2 = await phone(), n = await open(c2, '/card/move.html', 2500); const ip = n.locator('#mIn'); await ip.fill(String(no || '').replace(/\s/g, '')); await n.click('#mGo'); await n.waitForTimeout(2000); chk((await keys(n))[C1] === K1, '71 새 휴대폰에 카드 옮겨짐'); await c.close(); await c2.close();
}
async function buttons() {   /* 만들기 화면의 나머지 단추 */
  const c = await phone(), p = await open(c, '/card/make.html', 4500); const V = f => p.evaluate(f);
  for (const t of ['동양풍', '귀여운', '새해', '크리스마스']) { await p.click('#oR .oC button:has-text("' + t + '")'); await p.waitForTimeout(500); if (!(await V(() => document.querySelectorAll('#oA button').length))) { chk(false, '90 갈래 「' + t + '」'); } } const wide = await V(() => [...document.querySelectorAll('#oA img')].length); chk(wide > 30, '90 갈래 넷 › 그림이 바뀜(크리스마스 ' + wide + '장)');
  const x0 = await V(() => oA.scrollLeft); await p.click('.oSl .oAn.r'); await p.waitForTimeout(900); chk(await V(() => oA.scrollLeft) > x0, '91 다음 그림 화살표');
  await p.locator('#oA button').nth(1).click(); await p.waitForTimeout(300); await p.click('#oR [data-s="env"] .oH'); await p.waitForTimeout(500); chk(/부터 해 주세요/.test(await V(() => (document.querySelector('.toast') || {}).innerText || '')), '92 건너뛰어 누르면 먼저 할 것을 말해 줌');
  await H(p, 'who'); const wr = [];   /* 98 직접 적은 받는 분과 인사말이 맞는지(운영-1228-29 ④) */
  for (const [n, ok] of [['할머니께', /건강|고맙|감사/], ['장모님께', /고맙|건강/], ['어머니께', /고맙|건강/], ['아들에게', /곁에/], ['여보에게', /곁에/], ['민수에게', /곁에/], ['선생님께', /선생님, /], ['학부모님께', /학부모님/], ['고객님께', /저희를 찾아/]]) {
    await p.fill('#allName', n); await p.waitForTimeout(150); const m = await V(() => document.getElementById('msg').value.split('\n').slice(1).join(' ')); if (!ok.test(m) || (!/고객/.test(n) && /저희를 찾아/.test(m)) || /엄마 아빠/.test(m)) { wr.push(n + ' › ' + m); }
  }
  chk(!wr.length, '98 받는 분을 직접 적어도 인사말이 맞음', wr.join(' / '));
  await p.click('#oR [data-s=who] button:has-text("고객님께")'); await p.waitForTimeout(400); await H(p, 'msg'); const g2 = p.locator('#oR [data-s=msg] .oGr'); const ng = await g2.count(); if (ng > 1) { await g2.nth(1).click(); await p.waitForTimeout(400); } SEE.push('고객께 인사말 ' + ng + '벌');
  await p.locator('#oR [data-s=msg] .oGr.sel .oP').first().click(); await p.waitForTimeout(300); await p.fill('#msg', '사랑하는 우리 고객님께\n제가 직접 적은 첫 줄이에요.'); await p.locator('#oR [data-s=msg] .oGr .oP:has-text("저장")').click(); await p.waitForTimeout(500); chk(/^사랑하는 우리 고객님께/.test(await V(() => document.querySelector('#full .bd p').textContent)), '93 직접 적은 첫 줄이 카드에 그대로', await V(() => document.querySelector('#full .bd p').textContent)); await shot(p, '직접적은첫줄');
  await H(p, 'sig'); await p.fill('#from', '가'); await sigDraw(p); chk(await V(() => !!ST.hw.sig), '94 서명 그려짐'); await p.click('#clr'); await p.waitForTimeout(400); chk(await V(() => !ST.hw.sig), '95 「지우기」'); await sigDraw(p); await p.click('#undo'); await p.waitForTimeout(700); SEE.push('한 획 지우기 뒤 서명 ' + await V(() => !!ST.hw.sig)); await p.click('#oR [data-s=sig] button:has-text("목소리")'); await p.waitForTimeout(400); chk(await p.isVisible('#recBtn'), '96 「목소리」 누르면 녹음 단추가 열림'); await shot(p, '서명칸');
  await H(p, 'biz'); await p.click('button:has-text("예약 · 카톡 · 사진 더 넣기")'); await p.waitForTimeout(500); const at = await p.locator('#att .attc:visible').count(); SEE.push('더 넣기 칸 ' + at + ': ' + (await p.innerText('#att')).replace(/\s+/g, ' ').slice(0, 200)); chk(at > 0, '97 더 넣기 칸 열림'); await shot(p, '더넣기');
  const bk = p.locator('#att .attc:has-text("예약")'); if (await bk.count()) { await bk.locator('.h').click(); await p.waitForTimeout(400); await p.click('#oR [data-s=env] .oH'); await p.waitForTimeout(900); await p.click('#oR [data-s=send] .oH'); await p.waitForTimeout(900); chk(/칸을 채워 주세요/.test(await V(() => (document.querySelector('.toast') || {}).innerText || '')), '98 고른 칸을 비우면 말없이 빠지지 않고 알려 줌'); await p.waitForTimeout(400); const iv = bk.locator('input:visible').first(); if (await iv.count()) { await iv.fill('naver.me/abcd'); await p.waitForTimeout(400); } }
  await p.click('#oR [data-s=env] .oH'); await p.waitForTimeout(900); const e0 = await V(() => JSON.stringify(ST.pack)); await p.click('#oE .oAn.r'); await p.waitForTimeout(500); const e1 = await V(() => JSON.stringify(ST.pack)); await p.click('#oE .oAn.l'); await p.waitForTimeout(500); chk(e0 !== e1 && (await V(() => JSON.stringify(ST.pack))) === e0, '99 봉투 바꾸기 › 다음 · 앞으로 되돌아옴');
  await p.goBack(); await p.waitForTimeout(900); chk(/make/.test(p.url()) && await V(() => document.querySelector('.oS.on').dataset.s) === 'biz', '100 휴대폰 뒤로 가기 = 앞 칸', p.url());
  await p.reload(); await p.waitForTimeout(5000); const ak = await p.locator('.oAsk .y').count(); if (ak) { await p.click('.oAsk .y'); await p.waitForTimeout(700); } chk((ak || /만들던 카드를 이어서/.test(await p.innerText('#oOld'))) && await V(() => $('allName').value) !== '', '101 나갔다 다시 들어오면 이어 만들기' + (ak ? '(선물 주소 › 「내가 만든 카드로 보내기」)' : '')); await shot(p, '이어만들기'); await H(p, 'env'); await H(p, 'send'); await p.waitForSelector('#lfevGo', { timeout: 15000 }).catch(() => { }); const id = Object.keys(await keys(p))[0], r = row(id) || {}; chk(/^사랑하는 우리 고객님께/.test(r['인사말'] || '') && /naver\.me/.test(r['단추'] || ''), '102 이어 만든 카드 저장 — 첫 줄 · 예약 단추 그대로', JSON.stringify([r['인사말'], r['단추']]));
  await p.click('#lfevGo'); await p.waitForTimeout(3000); const e = await open(c, '/card/make.html?edit=' + id, 6500); chk(/^사랑하는 우리 고객님께/.test(await e.evaluate(() => msgFor(recipients()[0]))), '103 직접 적은 첫 줄 — 수정으로 열어도 그대로', await e.evaluate(() => msgFor(recipients()[0]))); const b2 = await e.evaluate(() => { $('allName').value = '단골 손님'; return msgFor(recipients()[0]); }); SEE.push('수정에서 받는 분을 바꾸면 첫 줄: ' + b2.split('\n')[0]); await c.close();
}
async function payfail() {   /* 결제는 됐는데 카드가 안 붙을 때(돈 · 결제 창은 안 씀 · 흉내) */
  const c = await phone(), a = await open(c, '/card/make.html?cpay=1&orderId=LF-CARD-CHKAAAA00001&paymentKey=pk&amount=29900', 4500); await shot(a, '결제정보없음'); const t = await body(a); chk(/결제 정보를 찾지 못했어요/.test(t) && /LF-CARD-CHKAAAA00001/.test(t) && await a.isVisible('#payHold [data-a=ask]'), '85 결제 기록이 없을 때 — 주문번호 · 카카오톡 단추가 남아 있음', t.slice(0, 120)); await a.waitForTimeout(4000); chk(await a.isVisible('#payHold'), '86 상자가 저절로 사라지지 않음'); await a.close(); await c.close();
  const s = JSON.parse(POST(JSON.stringify({ a: 'save', card: { greeting: '결제 시험', art: 'pb01', to: '가' } }))), c2 = await phone(), pend = { kind: 'card', oid: 'LF-CARD-CHKBBBB00002', amount: 29900, items: [{ id: s.c, k: s.k }], at: 0, confirmed: true, pk: 'pk', am: 29900, extra: { sent: [{ c: s.c, k: s.k, to: '가', nm: '가', url: 'https://www.loveflow.ai.kr/card/?c=' + s.c }] } };
  await c2.addInitScript(x => { if (!sessionStorage.getItem('chk1')) { sessionStorage.setItem('chk1', '1'); localStorage.setItem('lfPayPend', x); } }, JSON.stringify(pend)); DOWN = /^pay$/; const b = await open(c2, '/card/make.html', 5000); chk(/결제가 완료됐어요/.test(await body(b)), '87 붙이는 동안 「결제가 완료됐어요 · 준비하고 있어요」'); await b.waitForTimeout(13000); await shot(b, '결제안붙음'); const u = await body(b); chk(/다시 결제하지 마시고/.test(u) && /LF-CARD-CHKBBBB00002/.test(u) && await b.isVisible('#payHold [data-a=again]'), '88 끝내 안 붙으면 주문번호 · 다시 해 보기 · 카카오톡으로 알리기', u.slice(-200));
  DOWN = null; g.run('cardWrite_(cardTab_(),cardFind_(cardTab_(),"' + s.c + '"),{"등급":"유료","주문번호":"LF-CARD-CHKBBBB00002"})'); await b.click('#payHold [data-a=again]'); await b.waitForTimeout(9000); await shot(b, '결제다시붙음'); chk(await b.evaluate(() => document.querySelector('.oS.on').dataset.s === 'send') && !(await b.isVisible('#payHold').catch(() => false)) && /여러 명에게 보내기|링크 복사/.test(await body(b)), '89 「다시 해 보기」 › 붙으면 보내기 단추', (await body(b)).slice(0, 160)); await c2.close();
}
async function full() {
  g.run('PropertiesService.getScriptProperties().setProperty("LF_EV_gift26_MAX","' + g.run('evCount_(evTab_(),"gift26")') + '")'); const c = await phone(), p = await open(c, '/card/make.html', 4500); await make(p, { to: '고객님께', from: '시험' }); await H(p, 'send'); await p.waitForTimeout(6000); await shot(p, '선물권다참'); const t = await p.innerText('#oR [data-s=send]');
  chk(!/29,900|카드 결제/.test(t), '80 선물권 수가 다 찼을 때 결제로 떨어지지 않음', '선물권으로 온 분인데 결제 상자가 나옴: ' + t.replace(/\s+/g, ' ').slice(0, 160)); g.run('PropertiesService.getScriptProperties().deleteProperty("LF_EV_gift26_MAX")'); await c.close();
}
async function paid() {   /* v1.1 그냥 온 분 · 판매 주소 = 결제 상자(누르지 않음) */
  for (const [n, q] of [['그냥 온 분', '?plain=1'], ['판매 주소', '?sale=shop']]) {
    const c = await phone(), p = await open(c, '/card/make.html' + q, 4500), t0 = await body(p); chk(!/선물권으로 만들어요/.test(t0), '110 ' + n + ' › 첫 화면에 「선물권으로 만들어요 · 무료」 없음');
    await make(p, { to: '고객님께', from: '시험' }); await H(p, 'send'); await p.waitForTimeout(6000); await shot(p, '결제상자_' + n); const t = await p.innerText('#oR [data-s=send]');
    chk(/29,900원/.test(t) && !/선물권 사용하기/.test(t), '111 ' + n + ' › 7번 상자 = 29,900원 결제', t.replace(/\s+/g, ' ').slice(0, 160)); await c.close();
  }
}
(async () => {
  br = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined, args: ['--autoplay-policy=no-user-gesture-required'] });
  const c = await part('만들기', making); if (C1) { await part('받기', recv); if (c) { await part('다시 열기', () => again(c)); } await part('남', others); }
  await part('새해', newyear); await part('겨울 그림', winter); await part('내 사진', photo); if (C1) { await part('옮기기', move); } await part('단추', buttons); await part('결제 안 붙음', payfail); await part('그냥 온 분', paid); await part('다 참', full);
  await br.close(); console.log('== ' + BASE + (AT ? ' · 시계 ' + AT : '') + ' · 서버 ' + g.run('CARD_VER') + '판 견본'); BAD.forEach(x => console.log('✗ ' + x)); OK.forEach(x => console.log('○ ' + x)); SEE.forEach(x => console.log('· ' + x)); if (BLOCK.size) { console.log('· 막은 다른 서버 부름: ' + [...BLOCK].join(' , ')); }
  fitSay(); console.log('된다 ' + OK.length + ' · 안 된다 ' + BAD.length); if (arg('json', '')) { fs.writeFileSync(arg('json'), JSON.stringify({ base: BASE, ok: OK, bad: BAD, see: SEE, hit: HIT }, null, 1)); } process.exit(BAD.length ? 1 : 0);
})();
