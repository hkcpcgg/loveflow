/* ★ 현재 버전 ▶ std/check/banner.js · v1 · 270102 · 2번 상품창 · [대표 1/2 12:14 · 12:51] 메인 배너 시험: 목록(lf/banner.json)이 맞는가, 실제로 걸리는가
   쓰는 법: node std/check/banner.js (이 시험이 든 폴더를 봄 · 서버와 바깥 주소는 막음) · 틀리면 실패로 끝남
   ① 칸이 다 있고 날짜가 맞는지 · 영상과 그림 파일이 있는지 · 개수는 안 막음(대표 1/2 15:55 「한도를 두지 말라고 · 100개로」 · MAX 100)  ② 갈 곳이 정해 둔 곳인지(꼬리표로 새 길을 내지 않음)  ③ 누구나 보는 메인이라 무료 · 선물권 · 값이 없는지
   ④ 화면 넷(320 · 360 · 390 · 1366)에서 차례마다 그 버튼이 그 갈 곳으로 · 글이 안 잘림 · 눌러서 재생 창이 뜸  ⑤ 끝 날이 지난 것은 빠지고, 하나나 둘만 남아도, 모두 끝나도 오류가 없는지
   ⑥ 큰 창(?nypop=1)을 닫은 뒤에도 배너가 제대로 뜨는지
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { chromium } = require('playwright'), path = require('path'), fs = require('fs'), ROOT = process.env.LF_ROOT || path.resolve(__dirname, '../..'), L = 'https://www.loveflow.ai.kr';
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
const MAX = 100, GO = [/^\/newyear\/\?from=popvideo$/, /^https:\/\/work\.loveflow\.ai\.kr\/intro\/$/, /^https:\/\/uriyagi\.kr\/card\/my\/$/, /^\/(card\/home\.html|use\/|use\/all\/|nori\/(#g=tk)?|item\/[a-z]+\/)$/];   /* 상품의 원래 첫 화면만. 새로 잇는 곳은 여기에 더하고 검수를 받음 */
let bad = 0; const say = (ok, t) => { if (!ok) { bad++; } console.log((ok ? '통과' : '✗ 틀림') + ' | ' + t); };
(async () => {
  const A = JSON.parse(fs.readFileSync(path.join(ROOT, 'lf/banner.json'), 'utf8')).items, D = x => x === undefined || (/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\+09:00$/.test(x) && Date.parse(x) > 0);
  const has = u => u && u[0] === '/' && fs.existsSync(path.join(ROOT, u.split('?')[0]));
  A.forEach(x => { const w = [];
    if (!/^[a-z0-9]{2,20}$/.test(x.id || '') || A.filter(y => y.id === x.id).length > 1) { w.push('id 는 영문 소문자와 숫자로 하나씩만'); } if (!/^\d번$/.test(x.by || '')) { w.push('by 에 만든 창 번호'); } if (!x.name) { w.push('name 이 빔'); }
    if (!has(x.video) || fs.statSync(path.join(ROOT, x.video.split('?')[0])).size > 8e6) { w.push('영상이 없거나 8MB 넘음'); } if (!has(x.poster)) { w.push('첫 그림이 없음'); } if (!D(x.from) || !D(x.to)) { w.push('날짜 꼴은 2027-02-08T00:00:00+09:00'); }
    if (!!x.btn !== !!x.go) { w.push('btn 과 go 는 함께'); } if (x.go && !GO.some(r => r.test(x.go))) { w.push('정해 두지 않은 갈 곳 ' + x.go); } if (/무료|선물|[0-9,]+원/.test((x.name || '') + (x.btn || ''))) { w.push('메인에는 무료 · 선물권 · 값을 안 적음'); } if ((x.btn || '').length > 6) { w.push('버튼 글은 여섯 글자까지(작은 휴대폰에서 옆 글과 붙음)'); }
    say(!w.length, '목록 ' + x.id + (w.length ? ' · ' + w.join(' · ') : ' · ' + x.name)); });
  const live = t => A.filter(x => !(x.from && t < Date.parse(x.from)) && !(x.to && t >= Date.parse(x.to)));
  const T = [Date.now()].concat(...A.map(x => [x.from, x.to])).map(x => typeof x === 'number' ? x : x ? Date.parse(x) + 6e4 : 0).filter(x => x >= Date.now() - 1e3).filter((x, i, a) => a.indexOf(x) === i);
  T.forEach(t => say(live(t).length <= MAX, new Date(t + 324e5).toISOString().slice(5, 16).replace('T', ' ') + ' 에 걸리는 것 ' + live(t).length + '개(한도 없음) · ' + live(t).map(x => x.id).join(' ')));
  if (bad) { console.log('틀림 ' + bad + ' › 목록부터 고칠 것'); process.exit(1); }
  const b = await chromium.launch();
  const open = async (w, h, t, list, u) => { const c = await b.newContext({ viewport: { width: w, height: h }, isMobile: w < 700, hasTouch: w < 700, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
    await c.addInitScript(t => { const D = Date, d = t - D.now(); window.Date = class extends D { constructor(...a) { if (a.length) { super(...a); } else { super(D.now() + d); } } static now() { return D.now() + d; } }; }, t);
    const p = await c.newPage(); p.E = []; p.on('pageerror', e => p.E.push(e.message));
    await c.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== 'www.loveflow.ai.kr') { return r.abort(); } let f = decodeURIComponent(u.pathname); if (list && f === '/lf/banner.json') { return r.fulfill({ json: { items: list } }); } if (f.endsWith('/')) { f += 'index.html'; } const x = path.join(ROOT, f); if (!fs.existsSync(x) || fs.statSync(x).isDirectory()) { return r.fulfill({ status: 404, body: '' }); } return r.fulfill({ body: fs.readFileSync(x), contentType: TYPE[path.extname(x)] || 'application/octet-stream' }); });
    await p.goto(L + (u || '/'), { waitUntil: 'domcontentloaded' }); await p.waitForSelector('#lfxpMini.on', { timeout: 9000 }).catch(() => { }); await p.waitForTimeout(500); return p; };
  const now = p => p.evaluate(() => { const m = document.querySelector('#lfxpMini'); if (!m) { return null; } const a = m.querySelector('.mk'), f = m.querySelector('.ft'), r = m.getBoundingClientRect(); const c = [...m.querySelectorAll('.it')].find(e => /translate3d\(0%|translate3d\(-0%/.test(e.style.transform)); return { name: c && c.querySelector('img').alt, btn: getComputedStyle(a).visibility === 'hidden' ? '' : a.textContent, go: a.getAttribute('href'), over: f.scrollWidth - f.clientWidth, gap: a.textContent ? a.getBoundingClientRect().left - m.querySelector('.td').getBoundingClientRect().right : 9, out: r.left < 0 || r.top < 0 || r.right > innerWidth || r.bottom > innerHeight, n: m.querySelectorAll('.dt b').length }; });
  for (const [w, h] of [[320, 568], [360, 640], [390, 844], [1366, 768]]) { const p = await open(w, h, Date.now()), W = live(Date.now()), seen = {}, er = [];
    for (let i = 0; i < W.length; i++) { const s = await now(p); if (!s) { er.push('창이 안 뜸'); break; } const x = W.find(y => y.name === s.name); if (!x) { er.push('모르는 영상 ' + s.name); break; } seen[x.id] = 1; if (x.btn ? s.btn !== x.btn + ' ›' || s.go !== x.go : s.btn) { er.push(x.id + ' 버튼이 ' + s.btn + ' › ' + s.go); } if (s.over > 0 || s.gap < 2) { er.push(x.id + ' 아래 줄이 겹치거나 넘침 ' + s.over + ' · ' + Math.round(s.gap)); } if (s.out) { er.push('창이 화면 밖'); }
      await p.evaluate(() => document.querySelector('#lfxpMini .st').click()); await p.waitForTimeout(400); const v = await p.evaluate(() => { const v = document.querySelector('#lfxpMini video'); return v && v.getAttribute('src'); }); if (v !== x.video) { er.push(x.id + ' 재생 창이 안 뜸 ' + v); } await p.evaluate(() => document.querySelector('#lfxpMini .x').click()); await p.waitForTimeout(250);
      if (W.length > 1) { await p.evaluate(() => document.querySelector('#lfxpMini .nx').click()); await p.waitForTimeout(1250); } }
    say(!er.length && Object.keys(seen).length === W.length && !p.E.length, '폭 ' + w + ' · 영상 ' + Object.keys(seen).length + '개 모두 제 버튼으로' + (er.length ? ' · ' + er.join(' · ') : '') + (p.E[0] ? ' · 오류 ' + p.E[0] : '')); await p.context().close(); }
  for (const t of T.slice(1)) { const p = await open(390, 844, t), s = await now(p), n = live(t).length; say((n ? s && s.n === (n > 1 ? n : 0) : !s) && !p.E.length, new Date(t + 324e5).toISOString().slice(5, 16).replace('T', ' ') + ' 화면 · ' + (n ? n + '개' : '안 뜸') + (p.E[0] ? ' · 오류 ' + p.E[0] : '')); await p.context().close(); }
  for (const n of [0, 1, 2]) { const p = await open(390, 844, Date.now(), A.slice(0, n)); let s = await now(p), ok = n ? !!s : !s; if (n === 2) { const a = s.name; await p.evaluate(() => document.querySelector('#lfxpMini .nx').click()); await p.waitForTimeout(1250); s = await now(p); ok = ok && s.name !== a && s.n === 2; } say(ok && !p.E.length, '목록이 ' + n + '개일 때' + (p.E[0] ? ' · 오류 ' + p.E[0] : '')); await p.context().close(); }
  /* ⑥ 큰 창(?nypop=1)을 닫은 뒤에도 배너가 제대로 · 오류 없음(5운영-0102-14) */
  { const p = await open(390, 844, Date.now(), 0, '/?nypop=1'); await p.waitForSelector('#lfxp.on', { timeout: 9000 }).catch(() => { }); await p.evaluate(() => { const x = document.querySelector('#lfxpClose'); if (x) { x.click(); } }); await p.waitForTimeout(2500); const s = await now(p), W = live(Date.now()); say(!p.E.length && (W.length ? s && W.some(x => x.name === s.name) : !s), '큰 창을 닫은 뒤' + (s ? ' · ' + s.name : ' · 배너 없음') + (p.E[0] ? ' · 오류 ' + p.E[0] : '')); await p.context().close(); }
  await b.close(); console.log('틀림 ' + bad); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ Error ' + e.message.split('\n')[0]); process.exit(1); });
