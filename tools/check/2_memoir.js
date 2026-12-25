/* 자서전(memoir) 끝까지 점검 v1 · 2상품 · 2026-12-25 (총괄-1225-10 · 18)
   쓰는 법: NODE_PATH=$(npm root -g) node tools/check/2_memoir.js [--base=https://www.loveflow.ai.kr] [--server=/home/claude/loveflow-server] [--shots=폴더] [--json=out.json]
   · 화면 = 실서버(또는 --base) · 자서전 서버 = 진짜 Code.gs(loveflow-server/tools/gas.js 견본 시트 위에서 돌림) → 손님 자료 · 실서버 시트는 안 건드림
   · 물음 글은 견본(물음 1-1 …) · 받아쓰기 · 마이크는 가짜 · 방문 통계 막음 · 결제 안 봄 */
'use strict';
const path = require('path'), fs = require('fs'), { chromium } = require('playwright');
const arg = (k, d) => { const a = process.argv.find(x => x.startsWith('--' + k + '=')); return a ? a.slice(k.length + 3) : d; };
const BASE = arg('base', 'https://www.loveflow.ai.kr'), SRV = arg('server', path.join(__dirname, '../../../loveflow-server')), SHOTS = arg('shots', '');
if (SHOTS) { fs.mkdirSync(SHOTS, { recursive: true }); }
const log = console.log; console.log = () => {}; const { g } = require(path.join(SRV, 'tools/memoir_a2_fixture.js'));
g.load([path.join(SRV, 'memoir/Era.gs'), path.join(SRV, 'memoir/EraData.gs')]);
const PP = 'LF-CHK01';
g.run(`(function(){ var a=SpreadsheetApp.openById(QSHEET_ID).getSheetByName('A-01-ko');
  for (var s=1;s<=4;s++){ a.appendRow([9,'내가 더 하고 싶은 이야기','',s,'주머니'+s,'','','',1,'물음 9-'+s,'서술','','','','']); }
  열째_넣기(); QCLEAR();
  SpreadsheetApp.openById(ORDER_SHEET_ID).getSheetByName(ORDER_TAB).appendRow([new Date(),'토스','9','김시험','${PP}','발급완료','','79000','','MEMOIR','A-01','ko']);
  var hs=histSheet_(),hc=histCols_(hs),w=hs.getLastColumn(); for(var x=0;x<10;x++){ var l=[]; for(var y=0;y<w;y++){ l.push(''); } l[hc.pp]='${PP}'; l[hc.state]=ST_IDLE; if(hc.got!==undefined){ l[hc.got]=new Date(); } hs.appendRow(l); } })()`);
console.log = log;
const R = (a, p) => g.run('route_(' + JSON.stringify(a) + ',' + JSON.stringify(p || {}) + ')');
const HIT = [], BLOCK = new Set(), OK = [], BAD = [], SEE = []; let DOWN = null, br, sn = 0;
const chk = (c, m, why) => { (c ? OK : BAD).push(m + (c || !why ? '' : ' — ' + why)); return c; };
const AND = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Mobile Safari/537.36';
async function phone(o) {
  o = o || {}; const c = await br.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true, userAgent: o.ua || AND, ignoreHTTPSErrors: true, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul', permissions: ['microphone'] });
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
    let out; try { out = R(String(p.action || ''), p); } catch (e) { out = { status: 'err', msg: 'EXC ' + e.message }; }
    HIT.push([p.action, out && out.status, (out && (out.reason || out.msg)) || '']); return say(out);
  }); return c;
}
async function open(c, u, w) { const p = await c.newPage(); p.E = []; p.B = []; p.on('pageerror', e => p.E.push(e.message.slice(0, 100))); p.on('dialog', d => { p.D = d.message(); d.accept(); }); p.on('response', r => { if (r.status() >= 400 && r.url().startsWith(BASE)) { p.B.push(r.status() + ' ' + r.url().slice(-50)); } }); await p.goto(BASE + u, { waitUntil: 'domcontentloaded', timeout: 45000 }); await p.waitForTimeout(w || 3000); return p; }
const FIT = process.argv.includes('--fit') ? fs.readFileSync(path.join(__dirname, '2_fit.js'), 'utf8').replace(/^\/\*[\s\S]*?\*\//, '').trim() : '', FITS = [];
async function fit(p, n) { if (!FIT) { return; } const v0 = p.viewportSize(); for (const w of [360, 375, 390, 412, 430]) { await p.setViewportSize({ width: w, height: v0.height }); await p.waitForTimeout(250); for (const k of [1, 1.3, 2]) { const r = await p.evaluate('(' + FIT + ')(' + k + ',' + w + ')').catch(e => ['재지 못함 ' + e.message.slice(0, 60)]); FITS.push([n, w, k * 100 | 0, r]); if (SHOTS && w === 360 && k > 1) { await p.waitForTimeout(150); await p.screenshot({ path: SHOTS + '/글씨' + (k * 100 | 0) + '_' + n + '.png' }); } } await p.evaluate('(' + FIT + ')(0)').catch(() => { }); } await p.setViewportSize(v0); await p.waitForTimeout(300); }
function fitSay() { if (!FIT) { return; } for (const k of [100, 130, 200]) { const M = {}; FITS.filter(x => x[2] === k).forEach(x => (x[3] || []).forEach(t => { const q = x[0] + ' › ' + t.replace(/ \d+/g, ''); (M[q] = M[q] || []).push(x[1]); })); const L = Object.keys(M); console.log('== 글씨 ' + k + '% · 화면 ' + new Set(FITS.map(x => x[0])).size + ' × 폭 5 · 걸린 것 ' + L.length); L.forEach(q => console.log('  ✗ ' + q + ' [' + (M[q].length === 5 ? '모든 폭' : M[q].join()) + ']')); } }
const shot = async (p, n) => { await fit(p, n); if (SHOTS) { sn++; await p.screenshot({ path: SHOTS + '/' + String(sn).padStart(2, '0') + '_' + n + '.png' }); } };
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
  T1 = parseInt(new URL(p.url()).searchParams.get('trip'), 10); chk(T1 > 0 && /어디서부터 떠올려 볼까요/.test(await body(p)), '3 첫 이야기 열기 › 쓰는 화면(편 ' + T1 + ')'); await shot(p, '쓰기첫화면'); return { c, p };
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
  let st; for (const [n, f] of [['시작', async () => { st = await start_(); }], ['쓰기', () => write(st)], ['다른 휴대폰', other], ['서명 · 책', sign], ['초대 · 받기', friends]]) { try { await f(); } catch (e) { DOWN = null; BAD.push('「' + n + '」 도중 멈춤 — ' + String(e.message).split('\n').slice(0, 3).join(' ').slice(0, 260)); } }
  await br.close(); const err = HIT.filter(x => x[1] !== 'ok' && x[1] !== 'DOWN').map(x => x.join(' ')); SEE.push('서버가 ok 아닌 답: ' + ([...new Set(err)].join(' · ') || '없음'), '막은 요청: ' + ([...BLOCK].join(' · ') || '없음'));
  fitSay(); console.log('된다', OK.length, '· 안 된다', BAD.length); BAD.forEach(x => console.log('✗', x)); OK.forEach(x => console.log('○', x)); SEE.forEach(x => console.log('·', x));
  if (arg('json')) { fs.writeFileSync(arg('json'), JSON.stringify({ ok: OK, fail: BAD, see: SEE }, null, 1)); }
})();
