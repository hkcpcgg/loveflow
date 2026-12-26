/* 자서전(memoir) 끝까지 점검 v1 · 2상품 · 2026-12-25 (총괄-1225-10 · 18)
   쓰는 법: NODE_PATH=$(npm root -g) node tools/check/2_memoir.js [--base=https://www.loveflow.ai.kr] [--server=/home/claude/loveflow-server] [--shots=폴더] [--json=out.json] [--fit] [--colors]
   · 화면 = 실서버(또는 --base) · 자서전 서버 = 진짜 Code.gs(loveflow-server/tools/gas.js 견본 시트 위에서 돌림) → 손님 자료 · 실서버 시트는 안 건드림
   · 물음 글은 견본(물음 1-1 …) · 받아쓰기 · 마이크는 가짜 · 방문 통계 막음 · 결제 안 봄 */
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const BASE = arg('base', 'https://www.loveflow.ai.kr'), SRV = arg('server', path.join(__dirname, '../../../loveflow-server')), SHOTS = arg('shots', '');
if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); }
const log = console.log; console.log = () => {}; const { g } = require(path.join(SRV, 'tools/memoir_a2_fixture.js'));
g.load([path.join(SRV, 'memoir/Era.gs'), path.join(SRV, 'memoir/EraData.gs')]);
const PP = 'LF-CHK01', SEC = arg('sec', '막음');   /* 실서버 「보안 설정」 = 막음(12/25 21:40 봄) */
g.run(`(function(){ var a=SpreadsheetApp.openById(QSHEET_ID).getSheetByName('A-01-ko');
  for (var s=1;s<=4;s++){ a.appendRow([9,'내가 더 하고 싶은 이야기','',s,'주머니'+s,'','','',1,'물음 9-'+s,'서술','','','','']); }
  열째_넣기(); QCLEAR();
  SpreadsheetApp.openById(ORDER_SHEET_ID).getSheetByName(ORDER_TAB).appendRow([new Date(),'토스','9','김시험','${PP}','발급완료','','79000','','MEMOIR','A-01','ko']);
  var hs=histSheet_(),hc=histCols_(hs),w=hs.getLastColumn(); for(var x=0;x<10;x++){ var l=[]; for(var y=0;y<w;y++){ l.push(''); } l[hc.pp]='${PP}'; l[hc.state]=ST_IDLE; if(hc.got!==undefined){ l[hc.got]=new Date(); } hs.appendRow(l); } })()`);
console.log = log;
/* 구글 시트처럼 한 칸 5만 자까지만 · 청소년 질문지(Y-E-01) 견본 · 글자 읽기(드라이브) 흉내 */
const PY = 'LF-CHKY1'; let OCR = '1974년 봄, 어머니가 심은 감나무를 못 잊어요.';
g.ctx.Drive = { Files: { create: () => { const d = g.ctx.DocumentApp.create('scan'); d.getBody().setText(OCR); return { id: d.getId() }; }, remove: () => { }, update: () => { } } };
{ const open0 = g.ctx.DocumentApp.openById; g.ctx.DocumentApp.openById = id => { const d = open0(id), b0 = d.getBody.bind(d); if (!d.__t) { d.__t = 1; d.getBody = () => Object.assign(b0(), { getText: () => d.paras.join('\n') }); } return d; }; }
g.run(`(function(){ var P=Object.getPrototypeOf(sheet_()), o=P.put; P.put=function(r,c,v){ if(typeof v==='string' && v.length>50000){ throw new Error('입력한 내용이 셀 하나에 최대 50000자를 초과했습니다.'); } return o.apply(this,arguments); };
  var q=SpreadsheetApp.openById(QSHEET_ID), a=q.getSheetByName('A-01-ko').getDataRange().getValues(), y=q.insertSheet('Y-E-01-ko'); a.forEach(function(r){ if(String(r[0])!=='9' && String(r[0])!=='10'){ y.appendRow(r); } });
  SpreadsheetApp.openById(ORDER_SHEET_ID).getSheetByName(ORDER_TAB).appendRow([new Date(),'기관','19','박청소','${PY}','발급완료','','0','','MEMOIR','Y-E-01','ko']);
  var hs=histSheet_(),hc=histCols_(hs),w=hs.getLastColumn(); for(var x=0;x<3;x++){ var l=[]; for(var z=0;z<w;z++){ l.push(''); } l[hc.pp]='${PY}'; l[hc.state]=ST_IDLE; if(hc.got!==undefined){ l[hc.got]=new Date(); } hs.appendRow(l); } })()`);
const RAW = (a, p) => g.run('route_(' + JSON.stringify(a) + ',' + JSON.stringify(p || {}) + ')');
const R = (a, p) => { g.run('SEC_FORCE_="관찰"'); try { return RAW(a, p); } finally { g.run('SEC_FORCE_=' + JSON.stringify(SEC)); } };   /* 점검기가 서버 자료를 들여다볼 때만 · 화면 요청은 RAW(막음 그대로) */
let DKS = {}; const keepDk = async p => { Object.assign(DKS, await p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^lf_dk_(LF-|role_)/.test(k)) { o[k] = localStorage.getItem(k); } } return o; })); };   /* 등록된 둘째 휴대폰 흉내(본인 카카오로 등록한 것과 같게) */
const HIT = [], BLOCK = new Set(), OK = [], BAD = [], SEE = []; let DOWN = null, br, sn = 0;
const chk = (c, m, why) => { (c ? OK : BAD).push(m + (c || !why ? '' : ' — ' + why)); return c; };
const AND = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';
async function phone(o) {
  o = o || {}; const c = await br.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, userAgent: o.ua || AND, ignoreHTTPSErrors: true, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul', permissions: ['microphone'] });
  if (!o.raw) { await c.addInitScript(d => { try { for (const k in d) { if (!localStorage.getItem(k)) { localStorage.setItem(k, d[k]); } } } catch (e) { } }, DKS); }
  await c.addInitScript(() => { function SR() { } SR.prototype.start = function () { window.__sr = this; this.onstart && this.onstart(); }; SR.prototype.stop = SR.prototype.abort = function () { const m = this; setTimeout(() => m.onend && m.onend(), 10); };
    window.__say = t => { const r = window.__sr; if (!r) { return false; } r.onresult({ resultIndex: 0, results: [Object.assign([{ transcript: t, confidence: .9 }], { isFinal: true })] }); return true; };
    window.SpeechRecognition = window.webkitSpeechRecognition = SR; navigator.share = d => { (window.__sh = window.__sh || []).push(d); return Promise.resolve(); }; });
  await c.route(/google-analytics|googletagmanager/, r => r.abort());
  await c.route(/script\.google(usercontent)?\.com/, async route => {
    const q = route.request(), u = new URL(q.url()), cb = u.searchParams.get('callback') || 'cb', post = q.method() === 'POST';
    const say = o2 => post ? route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify(o2) }) : route.fulfill({ status: 200, contentType: 'application/javascript', body: cb + '(' + JSON.stringify(o2) + ');' });
    if (/AKfycbyTroJx/.test(u.pathname)) { return say({ status: 'ok', memoir: true, items: ['memoir'] }); }
    if (!/AKfycbxJSELNi3T6/.test(u.pathname)) { BLOCK.add(u.searchParams.get('action') || u.searchParams.get('a') || (q.postData() || '').slice(0, 30)); return route.abort(); }
    let p = Object.fromEntries(u.searchParams); if (post) { try { p = JSON.parse(q.postData() || '{}'); } catch (e) { } }
    if (DOWN && DOWN.test(p.action)) { HIT.push([p.action, 'DOWN']); return DOWN.say ? say(DOWN.say) : route.abort(); }
    let out; try { out = RAW(String(p.action || ''), p); } catch (e) { out = { status: 'err', msg: 'EXC ' + e.message }; }
    HIT.push([p.action, out && out.status, (out && (out.reason || out.msg)) || '']); return say(out);
  }); return c;
}
async function open(c, u, w) { const p = await c.newPage(); p.E = []; p.B = []; p.on('pageerror', e => p.E.push(e.message.slice(0, 100))); p.on('dialog', d => { p.D = d.message(); d.accept(); }); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE)) { p.B.push(r.status() + ' ' + r.url().slice(-50)); } }); await p.goto(BASE + u, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(w || 3000); return p; }
const FIT = process.argv.includes('--fit') ? fs.readFileSync(path.join(__dirname, '2_fit.js'), 'utf8').replace(/^\/\*[\s\S]*?\*\//, '').trim() : '', FITS = [];
async function fit(p, n) { if (!FIT) { return; } const v0 = p.viewportSize(); for (const w of [360, 375, 390, 412, 430]) { await p.setViewportSize({ width: w, height: v0.height }); await p.waitForTimeout(250); for (const k of [1, 1.3, 2]) { const r = await p.evaluate('(' + FIT + ')(' + k + ',' + w + ')').catch(e => ['재지 못함 ' + e.message.slice(0, 60)]); FITS.push([n, w, k * 100 | 0, r]); if (SHOTS && w === 360 && k > 1) { await p.waitForTimeout(150); await p.screenshot({ path: SHOTS + '/글씨' + (k * 100 | 0) + '_' + n + '.png' }); } } await p.evaluate('(' + FIT + ')(0)').catch(() => { }); } await p.setViewportSize(v0); await p.waitForTimeout(300); }
function colSay() { if (!COL) { return; } const k = Object.keys(COL.out); console.log('== 색 · 화면 ' + COL.n + ' · 표준 밖 ' + k.length); k.forEach(c => console.log('  ✗ ' + c + ' · ' + COL.out[c].length + '화면 · ' + COL.out[c].slice(0, 4).join(' · '))); }
function fitSay() { if (!FIT) { return; } for (const k of [100, 130, 200]) { const M = {}; FITS.filter(x => x[2] === k).forEach(x => (x[3] || []).forEach(t => { const q = x[0] + ' › ' + t.replace(/ \d+/g, ''); (M[q] = M[q] || []).push(x[1]); })); const L = Object.keys(M); console.log('== 글씨 ' + k + '% · 화면 ' + new Set(FITS.map(x => x[0])).size + ' × 폭 5 · 걸린 것 ' + L.length); L.forEach(q => console.log('  ✗ ' + q + ' [' + (M[q].length === 5 ? '모든 폭' : M[q].join()) + ']')); } }
/* --colors = 화면마다 쓰인 색을 모아 표준 사전(std/dictionary.md 2장 · 2-1) 밖의 색을 적음(card_check.py 와 같은 읽는 법) */
const COL = process.argv.includes('--colors') ? { js: /COLORS_JS = r"""([\s\S]*?)"""/.exec(fs.readFileSync(path.join(__dirname, 'card_check.py'), 'utf8'))[1], ok: (s => { const a = s.indexOf('## 2. 색'); return new Set((s.slice(a, s.indexOf('## 3.', a)).match(/#[0-9A-Fa-f]{6}\b/g) || []).map(x => x.toUpperCase()).concat('#000000')); })(fs.readFileSync(path.join(__dirname, '../../std/dictionary.md'), 'utf8')), out: {}, n: 0 } : null;
async function colors(p, n) { if (!COL) { return; } COL.n++; const o = await p.evaluate('(' + COL.js + ')()').catch(() => ({})); for (const c in o) { if (!COL.ok.has(c)) { (COL.out[c] = COL.out[c] || []).push(n); } } }
const shot = async (p, n) => { await colors(p, n); await fit(p, n); if (SHOTS) { sn++; await p.screenshot({ path: SHOTS + '/' + String(sn).padStart(2, '0') + '_' + n + '.png' }); } };
const body = p => p.evaluate(() => document.body.innerText);
const BAN = ['포스터', '전단지', '성함', '최고급', '다운로드', '주소 복사', '무료로 먼저'];
async function common(p, tag) { const t = await body(p), r = BAN.filter(w => t.includes(w)).map(w => '금지 말 「' + w + '」'); if (!t.includes('©')) { r.push('© 줄 없음'); } const ov = await p.evaluate(() => document.documentElement.scrollWidth) - p.viewportSize().width; if (ov > 1) { r.push('옆 넘침 ' + ov); } if (p.E.length) { r.push('화면 오류 ' + p.E[0]); } if (p.B.length) { r.push('빠진 파일 ' + p.B[0]); } chk(!r.length, '20 화면 네 가지(금지 말 · © · 넘침 · 오류) ' + tag, r.join(' / ')); }
const gather = t => R('a2Gather', { passport: PP, trip: t });
const srvAns = t => { const o = {}; ((gather(t) || {}).stories || []).forEach(s => (s.items || []).forEach(x => { o[x.id] = x.a; })); return o; };
let T1 = 0, T10 = 0, KEY = '';

async function start_() {
  const c = await phone(); let p = await open(c, '/memoir/home.html', 2500);
  await p.fill('#hmIn', 'zz'); await p.click('.door button'); await p.waitForTimeout(400); chk(/다시 확인/.test(await p.innerText('#hmNote')), '1 틀린 여권번호 「' + (await p.innerText('#hmNote')) + '」');
  await p.fill('#hmIn', PP); await p.click('.door button'); await p.waitForTimeout(3500); await shot(p, '내이야기목록'); await common(p, '내 이야기 목록');
  chk(/첫 이야기를 시작합니다/.test(await body(p)) && (await body(p)).includes(PP), '2 여권번호로 내 이야기 목록 열림');
  await p.locator('.st.new button:has-text("열기")').first().click(); await p.waitForTimeout(5000); await shot(p, '시작확인');
  await p.locator('#rtGate .season', { hasText: '이 이야기 시작하기' }).click(); await p.waitForURL(/ask\.html/, { timeout: 15000 }); await p.waitForTimeout(4500);
  T1 = parseInt(new URL(p.url()).searchParams.get('trip'), 10); chk(T1 > 0 && /어디서부터 떠올려 볼까요/.test(await body(p)), '3 첫 이야기 열기 › 쓰는 화면(편 ' + T1 + ')'); await shot(p, '쓰기첫화면'); await keepDk(p); return { c, p };
}
async function write({ c, p }) {
  const era = p.locator('#a2era0 button'); SEE.push('시대 기억 물음 단추 ' + await era.count());
  await p.click('.door:has-text("정든 곳")'); await p.waitForTimeout(400); await p.click('.ent:has-text("살던 곳")'); await p.waitForTimeout(600);
  const id1 = await p.evaluate(() => (document.getElementById('q') || {}).innerText); await shot(p, '물음'); await common(p, '물음 화면');
  chk(await p.isDisabled('#a2nx'), '4 답을 안 쓰면 「다음」 잠김');
  await p.fill('#ans', '앞에 개울이 흐르던 마을이었어요. "감나무" 집 & <마당>'); await p.waitForTimeout(300); await p.click('#a2nx'); await p.waitForTimeout(1500);
  let s = srvAns(T1); const k1 = Object.keys(s)[0]; chk(k1 && s[k1] === '앞에 개울이 흐르던 마을이었어요. "감나무" 집 & <마당>', '5 물음 답 저장 — 서버에 글자 그대로', JSON.stringify(s));
  if (await p.locator('#a2fa').count()) { await p.fill('#a2fa', '한 걸음 더 쓴 글'); await p.click('#a2fx'); await p.waitForTimeout(1200); }
  // 5초 쉬면 저절로
  await p.fill('#ans', '쓰다가 멈춘 글'); await p.waitForTimeout(6500); s = srvAns(T1); chk(Object.values(s).includes('쓰다가 멈춘 글'), '6 쓰다가 5초 쉬면 저절로 서버에 저장');
  // 끊겼을 때
  DOWN = /^a2Save$/; await p.fill('#ans', '인터넷이 끊겼을 때 쓴 글'); await p.click('#a2nx'); await p.waitForTimeout(1500); const lost = !Object.values(srvAns(T1)).includes('인터넷이 끊겼을 때 쓴 글'); DOWN = null;
  await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000); chk(lost && Object.values(srvAns(T1)).includes('인터넷이 끊겼을 때 쓴 글'), '7 인터넷이 끊긴 채 쓴 글 — 다시 들어오면 서버로 보냄');
  await shot(p, '다시들어옴'); chk(/이어 쓰기/.test(await body(p)), '8 다시 들어오면 「이어 쓰기」');
  // 말로 쓰기
  await p.click('#a2v .b.pri'); await p.waitForTimeout(600); if (await p.locator('.ex button:has-text("나중에 하기")').isVisible().catch(() => false)) { await p.click('.ex button:has-text("나중에 하기")', { timeout: 3000 }).catch(() => { }); await p.waitForTimeout(900); }
  const q1 = await p.innerText('#q'); await p.click('#a2tk'); await p.waitForTimeout(2300); await shot(p, '녹음중'); await p.evaluate(() => window.__say('마당에 감나무가 있었어요')); await p.waitForTimeout(300); await p.click('#tkDone2'); await p.waitForTimeout(2500);
  const tv = await p.inputValue('#ans'), rows = g.run('talkTab_().rows.length'); chk(/마당에 감나무가 있었어요/.test(tv) && Object.values(srvAns(T1)).some(x => /마당에 감나무/.test(x)), '9 말로 쓰기 › 받아쓴 글이 그 물음 칸에 · 서버 저장', q1 + ' / ' + tv); chk(rows > 0, '10 녹음 목소리도 서버에(' + rows + '줄)'); await shot(p, '받아쓴글');
  await p.click('#rvbtn'); let tw = 0; while (tw < 12 && !/여덟 이야기 차례로/.test(await body(p))) { await p.waitForTimeout(500); tw++; } SEE.push('「쓴 글 보기」 누른 뒤 뜨기까지 ' + tw / 2 + '초'); const rv = await body(p); chk(/개울이 흐르던/.test(rv) && /마당에 감나무/.test(rv), '11 물음 화면 위 「쓴 글 보기」 단추 › 쓴 글 모두 보임', '6초를 기다려도 그대로 · 화면 오류 ' + (p.E[0] || '0') + ' · ' + rv.replace(/\s+/g, ' ').slice(60, 110)); await shot(p, '쓴글보기'); p.E = []; await common(p, '쓴 글 보기'); await c.close();
}
async function other() {
  { const c0 = await phone({ raw: true }), q = await open(c0, '/memoir/home.html?id=' + PP, 4500); await shot(q, '등록안된휴대폰'); const t = await body(q); chk(!/개울이 흐르던|쓰는 중/.test(t) && await q.locator('.door a:has-text("이 휴대폰 등록")').count() && /이 휴대폰 등록/.test(t) && !/구매해 주세요|기록이 없어요/.test(t), '12-0 번호만 아는 다른 휴대폰 › 이야기가 안 보이고 등록 안내(「구매해 주세요」 아님)', t.replace(/\s+/g, ' ').slice(0, 220)); const q2 = await open(c0, '/memoir/book.html?id=' + PP + '&trip=' + T1, 4500); chk(await q2.isVisible('#bookWrap a:has-text("이 휴대폰 등록")') && !/개울이 흐르던/.test(await q2.evaluate(() => document.body.textContent)), '12-1 책 주소를 바꿔 넣어도 안 보임 · 등록 단추'); await shot(q2, '등록안된휴대폰책'); const q3 = await open(c0, '/memoir/ask.html?id=' + PP + '&trip=' + T1, 5000); await shot(q3, '등록안된휴대폰쓰기'); const t3 = await body(q3); chk(!/개울이 흐르던/.test(t3) && /등록해 주세요/.test(t3) && !/더 구매해/.test(t3), '12-2 쓰는 화면도 등록 안내', t3.replace(/\s+/g, ' ').slice(0, 200)); await c0.close(); }
  const c = await phone(); const p = await open(c, '/memoir/home.html?id=' + PP, 3500); chk(/쓰는 중/.test(await body(p)), '12 다른 휴대폰 › 목록에 「쓰는 중」'); await p.click('.st.ing button.go'); await p.waitForTimeout(6000);
  await p.click('text=쓴 글 보기 >> visible=true'); await p.waitForTimeout(800); const t = await body(p); chk(/개울이 흐르던/.test(t) && /인터넷이 끊겼을/.test(t) && /마당에 감나무/.test(t), '13 다른 휴대폰에서 쓰던 글 모두 보임'); await shot(p, '다른휴대폰');
  await p.locator('.it:has-text("개울이 흐르던") button:has-text("수정")').click(); await p.waitForTimeout(500); await p.fill('#ans', '앞에 개울이 흐르던 마을(수정)'); await p.click('#a2nx'); await p.waitForTimeout(1500); chk(Object.values(srvAns(T1)).includes('앞에 개울이 흐르던 마을(수정)'), '14 쓴 글 수정 › 서버도 바뀜'); await c.close();
  const k = await phone({ ua: AND + ' KAKAOTALK 10.8.0' }); const q = await open(k, '/memoir/ask.html?id=' + PP + '&trip=' + T1 + '&kk=0', 6000); await q.locator('#a2v .b.pri').click(); await q.waitForTimeout(600); chk(!(await q.isVisible('#a2tk')) && await q.isVisible('#ans'), '15 카톡 안에서는 녹음 단추를 안 보임 · 글로 쓰기는 됨(흉내)'); await k.close();
}
async function sign() {
  const c = await phone(); const p = await open(c, '/memoir/ask.html?id=' + PP + '&trip=' + T1, 6000);
  await p.locator('text=쓴 글 보기 >> visible=true').first().click(); await p.waitForTimeout(900); const sb = p.locator('#a2sg'), way = await sb.count(); let went = false;
  if (way) { await sb.scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await shot(p, '이름남기기단추'); await sb.click(); await p.waitForURL(/sign\.html/, { timeout: 12000 }).then(() => { went = true; }, () => { }); }
  chk(went && p.url().includes('trip=' + T1), '16-0 서른 물음 전에도 「쓴 글 보기」 › 「이름 남기기」 › 서명 화면', way ? '눌러도 ' + p.url() : '단추 없음(서른 물음부터 나옴)');
  const s = await open(c, '/memoir/sign.html?id=' + PP + '&trip=' + T1, 4000); await shot(s, '서명'); await common(s, '이름 남기기');
  if (await s.locator('.vskip:visible').count()) { await s.locator('.vskip:visible').first().click(); await s.waitForTimeout(400); }
  await s.check('#ckFact'); await s.fill('#nameIn', '김시험'); await s.locator('#sig').scrollIntoViewIfNeeded(); await s.waitForTimeout(1200); await s.locator('.lfhw-lock').click(); await s.waitForTimeout(300); const b = await s.locator('#sig').boundingBox();
  await s.mouse.move(b.x + 40, b.y + 40); await s.mouse.down(); for (let i = 0; i < 12; i++) { await s.mouse.move(b.x + 40 + i * 14, b.y + 40 + (i % 2 ? 30 : 0)); } await s.mouse.up(); await s.waitForTimeout(400);
  await s.click('#btnDone', { timeout: 6000 }); await s.waitForTimeout(600); if (await s.isVisible('#sgAsk')) { await s.click('#sgAsk button:has-text("맞아요")'); } await s.waitForTimeout(5000); await shot(s, '완성');
  const m = R('getMemoir', { passport: PP }), t = (m.trips || []).find(x => x.trip === T1) || {}; chk(await s.isVisible('#donePanel') && t.signed, '16 이름 · 손 서명 › 「한 편이 완성됐어요」 · 서버에 완성', JSON.stringify(t).slice(0, 160)); await s.close();
  const k = await open(c, '/memoir/book.html?id=' + PP + '&trip=' + T1, 5000); const bt = await k.evaluate(() => document.body.textContent); await shot(k, '책'); await common(k, '완성된 기록');
  chk(/개울이 흐르던 마을\(수정\)/.test(bt) && /마당에 감나무/.test(bt) && /한 걸음 더 쓴 글|쓰다가|인터넷이 끊겼을/.test(bt) && /김시험/.test(bt), '17 완성된 기록(책)에 쓴 글 · 이름');
  const h = await open(c, '/memoir/home.html?id=' + PP, 3500); chk(/완성 ✓/.test(await body(h)), '18 목록에 「완성 ✓」'); await c.close();
  const n = await phone(), x = await open(n, '/memoir/book.html?id=LF-ZZZZ9&trip=1', 4000); const xt = await x.evaluate(() => document.body.textContent); chk(!/개울이 흐르던/.test(xt), '19 다른 여권번호로는 안 보임'); await n.close();
}
g.run('SEC_FORCE_=' + JSON.stringify(SEC));
const PIC = '/tmp/2memoir_photo.jpg';
async function picMake() { if (fs.existsSync(PIC)) { return; } const c = await br.newContext({ viewport: { width: 1200, height: 900 } }), p = await c.newPage(); await p.setContent('<canvas id=c width=1200 height=900></canvas>'); await p.evaluate(() => { const x = document.getElementById('c').getContext('2d'); for (let i = 0; i < 2600; i++) { x.fillStyle = `hsl(${(i * 47) % 360},60%,${30 + i % 50}%)`; x.fillRect((i * 97) % 1200, (i * 61) % 900, 46, 34); } x.fillStyle = '#fff'; x.fillRect(200, 300, 800, 200); x.fillStyle = '#111'; x.font = '60px sans-serif'; x.fillText('1974년 봄 감나무', 240, 420); }); await p.screenshot({ path: PIC, type: 'jpeg', quality: 90 }); await c.close(); }
async function paper() {   /* 종이 글 올리기 — 사진 › 돌리기 · 자르기 › 글자 옮기기 › 비교 › 올리기 */
  await picMake(); const c = await phone(); const p = await open(c, '/memoir/ask.html?id=' + PP + '&trip=' + T1, 6000); await p.locator('text=쓴 글 보기 >> visible=true').first().click(); await p.waitForTimeout(800);
  await p.locator('.it button:has-text("수정")').first().click(); await p.waitForTimeout(700); const before = await p.inputValue('#ans');
  await p.locator('button:visible:has-text("사진으로 옮기기")').first().click(); await p.waitForTimeout(500); await shot(p, '종이올리기'); await common(p, '사진으로 옮기기 창'); chk(await p.isDisabled('#scImgB'), '40 확인 체크 앞은 사진 고르기 잠김'); await p.check('#scAg'); await p.setInputFiles('#scImg', PIC); await p.waitForTimeout(1200); await shot(p, '종이자르기'); await p.click('button:has-text("오른쪽으로")'); await p.waitForTimeout(300); await p.click('button:has-text("왼쪽으로")'); await p.waitForTimeout(300); await p.click('button:has-text("글자 옮기기")'); await p.waitForTimeout(2500); await shot(p, '종이비교');
  chk((await p.inputValue('#scTx').catch(() => '')) === OCR && /<mark[ >]/.test(await p.innerHTML('#scMk').catch(() => '')), '41 글자 옮긴 뒤 원본과 비교 · 뜻 바뀌기 쉬운 곳 표시', (await body(p)).slice(-200)); chk(await p.isDisabled('#scUp'), '42 확인 체크 앞은 「올리기」 잠김'); await p.check('#scOk'); await p.click('#scUp'); await p.waitForTimeout(800); const af = await p.inputValue('#ans'); chk(af.includes(OCR) && af.startsWith(before.trim()), '43 옮긴 글이 쓰던 글 뒤에 이어짐', af);
  await p.click('#a2nx'); await p.waitForTimeout(1800); chk(Object.values(srvAns(T1)).some(x => x.includes(OCR)), '44 옮긴 글이 서버에 저장'); OCR = ''; await p.locator('button:visible:has-text("사진으로 옮기기")').first().click().catch(() => { }); await p.waitForTimeout(400); if (await p.locator('#scAg').count()) { await p.check('#scAg'); await p.setInputFiles('#scImg', PIC); await p.waitForTimeout(900); await p.click('button:has-text("글자 옮기기")'); await p.waitForTimeout(2000); chk(/글자를 찾지 못했어요/.test(await body(p)), '45 글자가 없는 사진 › 안내'); await shot(p, '글자없는사진'); } OCR = '1974년 봄, 어머니가 심은 감나무를 못 잊어요.'; await c.close();
}
async function voice() {   /* 목소리 › 책 QR › 듣는 화면 */
  const c = await phone(); const p = await open(c, '/memoir/sign.html?id=' + PP + '&trip=' + T1, 4000); await p.locator('#vcCard').scrollIntoViewIfNeeded(); await p.check('#vcAg'); await p.waitForTimeout(300); await p.click('#vcB'); await p.waitForTimeout(3500); await shot(p, '목소리녹음'); const sb = p.locator('#vcCard button:visible').first(); await sb.click(); await p.waitForTimeout(1200); await shot(p, '목소리확인'); const sv = p.locator('#vcCard button:visible', { hasText: /남기기|담기|저장|올리기|이대로/ }).first(); SEE.push('목소리 확인 화면 단추: ' + (await p.locator('#vcCard button:visible').allInnerTexts()).join(' / ')); await sv.click(); await p.waitForTimeout(4000); await shot(p, '목소리저장'); chk(/목소리를 남겼어요/.test(await p.innerText('#vcCard')), '50 목소리 남기기 › 저장', (await p.innerText('#vcCard')).slice(0, 120)); await p.close();
  const k = await open(c, '/memoir/book.html?id=' + PP + '&trip=' + T1, 6000); const q = k.locator('.vqr').first(); chk(await q.count() > 0, '51 책에 목소리 QR'); if (await q.count()) { await k.evaluate(() => document.documentElement.style.setProperty('--bkzoom', '1')); await q.scrollIntoViewIfNeeded(); await k.waitForTimeout(500); const f = '/tmp/2memoir_qr.png', im = q.locator('img:visible,canvas:visible').first(); const src = await im.evaluate(e => e.tagName === 'IMG' ? e.src : e.toDataURL()); fs.writeFileSync(f, Buffer.from(src.split(',')[1], 'base64')); let u = ''; try { u = String(require('child_process').execFileSync('python3', ['-c', 'import cv2,sys;i=cv2.imread(sys.argv[1]);i=cv2.copyMakeBorder(cv2.resize(i,None,fx=3,fy=3,interpolation=0),40,40,40,40,cv2.BORDER_CONSTANT,value=(255,255,255));print(cv2.QRCodeDetector().detectAndDecode(i)[0])', f])).trim(); } catch (e) { u = 'cv2 없음'; } chk(/^https:\/\/www\.loveflow\.ai\.kr\/v\/\?k=[a-z0-9]{10}$/.test(u), '52 QR 을 읽으면 우리 주소 /v/?k=', u); await k.evaluate(() => { try { bkFit(); } catch (e) { } }); await k.waitForTimeout(300); await shot(k, '책QR');
    const c2 = await phone(), v = await open(c2, '/v/?' + u.split('?')[1], 3000); await shot(v, 'QR듣기'); chk(/김시험 선생님의 목소리/.test(await body(v)) && await v.isVisible('#pb'), '53 QR 로 연 분 › 듣기 단추', (await body(v)).slice(0, 120)); await v.click('#pb'); await v.waitForTimeout(1200); chk(await v.evaluate(() => { const a = document.getElementById('au'); return a.duration > 1 || a.currentTime > 0; }), '54 누르면 소리가 남'); await common(v, 'QR 듣는 화면'); const w = await open(c2, '/v/?k=zzzzzzzzzz', 2500); chk(/목소리를 찾지 못했어요/.test(await body(w)), '55 없는 열쇠 › 안내'); await c2.close(); }
  await c.close();
}
async function youth() {   /* 청소년 질문지 · 사진 올리기(여덟 칸 화면) */
  await picMake(); const c = await phone(); let p = await open(c, '/memoir/home.html?id=' + PY, 3500); await shot(p, '청소년목록'); await common(p, '청소년 목록'); await p.locator('.st.new button:has-text("열기"), .st button:has-text("열기")').first().click(); await p.waitForTimeout(5000); await shot(p, '청소년시작'); const go = p.locator('#rtGate .season:visible, button:visible, a.season:visible').filter({ hasText: /시작하기/ }).first(); if (!/ask\.html/.test(p.url())) { SEE.push('청소년 시작 화면 단추: ' + (await p.locator('.season:visible,button:visible').allInnerTexts()).join(' / ').slice(0, 300)); await go.click({ timeout: 4000 }).catch(() => { }); await p.waitForURL(/ask\.html/, { timeout: 12000 }).catch(() => { }); }
  await p.waitForTimeout(4500); chk(/ask\.html/.test(p.url()), '60 청소년 › 쓰는 화면까지', p.url()); await keepDk(p); const TY = parseInt(new URL(p.url()).searchParams.get('trip'), 10) || 1; await shot(p, '청소년쓰기'); const t = await body(p); chk(!/선생님/.test(t), '61 청소년 화면에 「선생님」 없음', (t.match(/.{0,20}선생님.{0,20}/) || [''])[0]); await common(p, '청소년 쓰는 화면');
  const ans = p.locator('#ans'); if (await p.locator('button:visible:has-text("직접 입력")').count()) { await p.locator('button:visible:has-text("직접 입력")').first().click(); await p.waitForTimeout(900); } if (!(await ans.isVisible())) { SEE.push('청소년 쓰는 화면 단추: ' + (await p.locator('button:visible').allInnerTexts()).join(' / ').slice(0, 300)); } await ans.fill('운동장에서 처음 골을 넣은 날이에요'); await p.waitForTimeout(7000); await shot(p, '청소년답');
  if (await p.isVisible('#pbtn')) { await p.locator('#pbtn').scrollIntoViewIfNeeded(); await p.click('#pbtn'); await p.waitForTimeout(400); chk(/먼저 체크해 주세요/.test(await body(p)), '62 체크 앞에 사진을 누르면 안내'); await p.check('#pokChk'); await p.setInputFiles('#pfile', PIC); await p.waitForTimeout(3500); await shot(p, '청소년사진'); const px = await p.evaluate(() => Object.values(photos).map(x => (x || '').length)); SEE.push('휴대폰이 보낸 사진 글자 수 ' + px.join()); const bk = R('getBook', { passport: PY, trip: TY }), ph = (bk.photos || []).filter(Boolean); chk(ph.length === 1, '63 올린 사진이 서버(책 자료)에 담김', '사진 ' + ph.length + ' · 서버 답 ' + JSON.stringify(HIT.filter(x => x[0] === 'savePhoto').slice(-1))); chk(ph.length === 1 || !/올렸어요|담았어요|1\/3/.test(await body(p)), '64 못 담았으면 「올렸다」고 하지 않음', '화면 말: ' + (await p.innerText('#phint').catch(() => '')).slice(0, 80) + ' / ' + (await p.innerText('#pbtn').catch(() => '')));
    await p.locator('button:visible:has-text("지금 저장")').first().click(); await p.waitForTimeout(3000); chk(JSON.stringify(R('getBook', { passport: PY, trip: TY })).includes('처음 골을 넣은'), '64-0 「지금 저장」 › 쓴 글이 서버에', (await body(p)).slice(-160)); await p.waitForTimeout(500);
    DOWN = /^savePhoto$/; await p.setInputFiles('#pfile', []); await p.setInputFiles('#pfile', PIC); await p.waitForTimeout(3000); await shot(p, '사진못담음'); chk(/담지 못했어요/.test(await body(p)), '64-1 인터넷이 끊겨 못 담으면 알려 주고 「사진 다시 보내기」'); DOWN = null; if (await p.locator('button:has-text("사진 다시 보내기")').count()) { await p.click('button:has-text("사진 다시 보내기")'); await p.waitForTimeout(3000); const n2 = (R('getBook', { passport: PY, trip: TY }).photos || []).filter(Boolean).length; chk(n2 === 2, '64-2 다시 보내면 둘 다 서버에', String(n2)); }
    const c2 = await phone(), b = await open(c2, '/memoir/book.html?id=' + PY + '&trip=' + TY, 5500); await shot(b, '청소년책'); chk(await b.evaluate(() => [...document.querySelectorAll('#bookWrap .photoimg img')].some(i => i.naturalWidth > 100)), '65 다른 휴대폰에서 연 책에 사진이 실림'); if (/function bigSave_/.test(fs.readFileSync(path.join(SRV, 'memoir/Code.gs'), 'utf8'))) { const W = await b.evaluate(() => [...document.querySelectorAll('#bookWrap .photoimg img')].filter(i => i.offsetWidth || i.naturalWidth).map(i => i.naturalWidth)); SEE.push('책 사진 폭 ' + W.join()); chk(W.length >= 1 && W.every(x => x >= 1200), '65-1 책에 큰 사진이 실림(폭 1200 원본 그대로)', W.join()); chk(HIT.some(x => x[0] === 'getPhoto' && x[1] === 'ok'), '65-2 큰 사진은 기기 열쇠를 거쳐 받음'); await p.bringToFront(); await p.locator('#pprev button').first().click(); await p.waitForTimeout(1500); const b9 = R('getBook', { passport: PY, trip: TY }); chk(!b9.photos[0] && !!b9.photos[1] && b9.photoBig.join() === '0,1,0', '65-3 화면에서 뺀 사진은 서버에서도 빠짐', JSON.stringify(b9.photoBig)); DOWN = null; } const bt = await b.evaluate(() => { const w = document.getElementById('bookWrap'); return w ? w.textContent : ''; }); chk(/처음 골을 넣은 날/.test(bt) && !/선생님/.test(bt), '66 청소년 책 — 쓴 글 · 「선생님」 없음', (bt.match(/.{0,20}선생님.{0,20}/) || [''])[0]); await c2.close(); } else { SEE.push('사진 단추 안 보임'); }
  await c.close();
}
async function friends() {
  const c = await phone(); let p = await open(c, '/memoir/ritual.html?id=' + PP + '&open=9', 5000); const b = p.locator('#rtGate .season', { hasText: '시작하기' }); if (await b.count()) { await b.first().click(); } await p.waitForURL(/friends\.html/, { timeout: 15000 }); await p.waitForTimeout(4500);
  T10 = parseInt(new URL(p.url()).searchParams.get('trip'), 10); await shot(p, '열째'); await common(p, '나를 기억하는 사람들');
  await p.locator('.relg button').first().click(); await p.waitForTimeout(300); await p.fill('#toIn', '큰누나'); await p.fill('#frIn', '김시험'); await p.click('#mkBtn'); await p.waitForTimeout(2000); await shot(p, '초대장');
  const kt = await p.inputValue('#kt'); KEY = (/invite\.html\?k=([a-f0-9]{32})/.exec(kt) || [])[1]; chk(!!KEY && /큰누나 님/.test(kt), '21 초대장 만들기 › 보낼 글 + 그분만의 링크');
  await p.locator('.made button:has-text("보내기")').first().click(); const sh = await p.evaluate(() => (window.__sh || [])[0]); chk(sh && sh.url.endsWith(KEY), '22 카카오톡 · 문자로 보내기 = 그 링크');
  // 받은 분
  const f = await phone(); let i = await open(f, '/memoir/invite.html?k=' + KEY, 3500); await shot(i, '받은초대장'); await common(i, '받은 초대장'); chk(/김시험 님이 보내신 초대장/.test(await body(i)) && await i.isDisabled('#go1'), '23 받은 분 › 초대장 열림 · 만 14세 확인 앞은 잠김');
  await i.check('#ag'); await i.click('#go1'); await i.waitForTimeout(400); await i.click('button:has-text("들려주기")'); await i.waitForTimeout(400); await i.fill('#nmIn', '김누나'); await i.fill('#shIn', '큰누나'); await i.click('#q2 .h'); await i.waitForTimeout(300); await i.fill('#ta2', '함께 감을 따던 날이 떠올라요'); 
  await i.reload({ waitUntil: 'domcontentloaded' }); await i.waitForTimeout(3500); await i.check('#ag'); await i.click('#go1'); await i.waitForTimeout(300); await i.click('button:has-text("들려주기")'); await i.waitForTimeout(400); chk((await i.inputValue('#nmIn')) === '김누나' && (await i.inputValue('#ta2')) === '함께 감을 따던 날이 떠올라요', '24 받은 분이 쓰다 나갔다 다시 와도 그대로');
  await shot(i, '들려주기'); if (await i.isDisabled('#go3')) { await i.locator('#relChips button').first().click(); await i.waitForTimeout(300); } await i.click('#go3'); await i.waitForTimeout(400); chk(await i.isDisabled('#go4'), '25 싣기 동의 앞은 보내기 잠김'); await i.check('#agr'); await i.click('#go4'); await i.waitForTimeout(2500); await shot(i, '고마워요');
  chk(/고마워요/.test(await body(i)) && R('memGet', { key: KEY }).state === '받음', '26 받은 분 보내기 › 「고마워요」 · 서버에 받음'); await f.close();
  // 쓴 분
  await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(6000); chk(/새로 온 글/.test(await body(p)), '27 쓴 분 화면에 「새로 온 글」'); await p.click('.sbtn:has-text("읽기")'); await p.waitForTimeout(1200); chk(/함께 감을 따던 날/.test(await body(p)), '28 받은 글 읽기'); await p.locator('.pick input').first().check(); await p.waitForTimeout(1500); chk(R('memList', { passport: PP, trip: T10 }).picked === 1, '29 결과물에 싣기'); await shot(p, '받은글');
  await p.locator('.sec .h').first().click(); await p.waitForTimeout(300); await p.fill('#ta0_0', '누나는 늘 먼저 손을 내밀었다'); await p.locator('.sec.open button:has-text("저장")').click(); await p.waitForTimeout(1500); const bk = JSON.stringify(R('getBook', { passport: PP, trip: T10 })); chk(/늘 먼저 손을 내밀었다/.test(bk), '30 내가 쓰는 칸 저장 › 서버에');
  DOWN = /^saveSection$/; DOWN.say = { status: 'err', msg: '지금은 담아 둘 수 없어요.' }; if (!(await p.isVisible('#ta0_1'))) { await p.locator('.sec .h').first().click(); await p.waitForTimeout(300); } await p.fill('#ta0_1', '서버가 못 받은 글'); await p.locator('.sec.open button:has-text("저장")').click(); await p.waitForTimeout(500); const lie = await p.innerText('#ok0').catch(() => ''); DOWN = null; await shot(p, '서버거절');
  chk(!/담았어요/.test(lie), '31 서버가 못 담았을 때 「담았어요」라고 하지 않음', '서버가 거절해도 「' + lie + '」');
  const bb = await open(c, '/memoir/book.html?id=' + PP + '&trip=' + T10, 5000); chk(/함께 감을 따던 날/.test(await bb.evaluate(() => document.body.textContent)), '32 책에 받은 글이 실림'); await shot(bb, '열째책');
  // 단톡방
  await p.reload({ waitUntil: 'domcontentloaded' }); await p.waitForTimeout(5000); await p.fill('#gName', '우리 가족'); await p.click('#gBtn'); await p.waitForTimeout(1800); const gk = (/\?g=([a-f0-9]{32})/.exec(await p.inputValue('#gkt').catch(() => '')) || [])[1]; const f2 = await phone(); const j = await open(f2, '/memoir/invite.html?g=' + gk, 3000); await j.check('#ag'); await j.fill('#gNm', '김조카'); await j.click('#gGo'); await j.waitForTimeout(4000); chk(!!gk && /\?k=[a-f0-9]{32}/.test(j.url()) && !j.url().includes(KEY), '33 단톡방 초대장 › 들어온 분마다 자기 칸'); await f2.close(); await c.close();
}
(async () => {
  br = await chromium.launch({ proxy: process.env.HTTPS_PROXY ? { server: process.env.HTTPS_PROXY, bypass: 'localhost,127.0.0.1' } : undefined, args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] });
  let st; for (const [n, f] of [['시작', async () => { st = await start_(); }], ['쓰기', () => write(st)], ['다른 휴대폰', other], ['종이 글', paper], ['서명 · 책', sign], ['목소리 · QR', voice], ['청소년 · 사진', youth], ['초대 · 받기', friends]]) { try { await f(); } catch (e) { DOWN = null; BAD.push('「' + n + '」 도중 멈춤 — ' + String(e.message).split('\n').slice(0, 3).join(' ').slice(0, 260)); } }
  await br.close(); const err = HIT.filter(x => x[1] !== 'ok' && x[1] !== 'DOWN').map(x => x.join(' ')); SEE.push('서버가 ok 아닌 답: ' + ([...new Set(err)].join(' · ') || '없음'), '막은 요청: ' + ([...BLOCK].join(' · ') || '없음'));
  colSay(); fitSay(); console.log('된다', OK.length, '· 안 된다', BAD.length); BAD.forEach(x => console.log('✗', x)); OK.forEach(x => console.log('○', x)); SEE.forEach(x => console.log('·', x));
  if (arg('json')) { fs.writeFileSync(arg('json'), JSON.stringify({ ok: OK, fail: BAD, see: SEE }, null, 1)); }
})();
