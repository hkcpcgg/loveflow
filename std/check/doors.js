/* ★ 현재 버전 ▶ std/check/doors.js · v1 · 261231 · 0번 총괄창 · [대표 12/31 19:39 「재발 방지 대책을 세우셔 가지고」] 문 시험: 어느 문으로 들어와도 첫 화면이 하나인가
   쓰는 법: node std/check/doors.js (이 시험이 든 폴더를 봄 · 서버와 바깥 주소는 막음) · 틀리면 실패로 끝남
   ① 문 표(std/doors.json)의 문을 모두 열어 첫 화면과 무료 · 결제를 견줌  ② 제자리에 있어야 하는 것이 끌려가지 않는지  ③ 실제 버튼을 눌러 같은 화면인지
   ④ 첫 화면 › 그림 › 만들기에서 휴대폰의 뒤로와 화면의 「‹」로 나가지는지  ⑤ 저장소를 훑어 표에 없는 새 화면 · 새 꼬리가 있으면 틀림
   ⑥ 행사가 끝난 뒤에는 새해 화면으로 안 가는지
   ⑧ 무료(free)가 끝나고 화면(until)은 남은 동안: 선물권 봉투만 제자리(기간이 끝났다고 알림), 나머지 문은 모두 그 화면에서 결제인지 [총괄-0102-06 ⑨]
   ⑦ 손님께 나가는 주소가 짧은지(한 분 선물권을 실제로 복사해 길이를 잼 · 카드를 보내는 화면이 긴 주소를 짓지 않는지) [대표 12/31 18:01]
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'); const ROOT = process.env.LF_ROOT || path.resolve(__dirname, '../..');
const L = 'https://www.loveflow.ai.kr', DOORS = JSON.parse(fs.readFileSync(path.join(__dirname, '../doors.json'), 'utf8'));
let bad = 0; const say = (ok, t) => { if (!ok) { bad++; } console.log((ok ? '통과' : '✗ 틀림') + ' | ' + t); };
const TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };
(async () => {
  const b = await chromium.launch();
  const open = async (at, w) => {
    const c = await b.newContext({ viewport: { width: w || 390, height: 780 }, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul' });
    await c.addInitScript(t => { const D = Date, d = t - D.now(); window.Date = class extends D { constructor(...a) { if (a.length) { super(...a); } else { super(D.now() + d); } } static now() { return D.now() + d; } }; }, at);
    const p = await c.newPage(); p.E = []; p.on('pageerror', e => p.E.push(e.message));
    await c.route('**/*', r => { const u = new URL(r.request().url()); if (u.hostname !== 'www.loveflow.ai.kr') { return r.abort(); } let f = decodeURIComponent(u.pathname); if (f.endsWith('/')) { f += 'index.html'; } const x = path.join(ROOT, f); if (!fs.existsSync(x) || fs.statSync(x).isDirectory()) { return r.fulfill({ status: 404, body: '없음' }); } return r.fulfill({ body: fs.readFileSync(x), contentType: TYPE[path.extname(x)] || 'application/octet-stream' }); });
    return p;
  };
  const at = p => { const u = new URL(p.url()); return u.pathname + u.search; }, on = p => new URL(p.url()).pathname;
  const settle = async p => { let a = ''; for (let i = 0; i < 24; i++) { await p.waitForTimeout(250); const n = p.url(); if (n === a && i > 4) { break; } a = n; } await p.waitForTimeout(500); };
  const go = async (p, u) => { await p.goto(L + u, { waitUntil: 'domcontentloaded' }).catch(() => { }); await settle(p); };
  const pool = async (list, n, f) => { const Q = list.slice(); await Promise.all(Array.from({ length: n }, async () => { while (Q.length) { await f(Q.shift()); } })); };
  for (const k of Object.keys(DOORS).filter(x => x !== '_')) {
    const d = DOORS[k], end = Date.parse(d.until), fend = Date.parse(d.free || d.until), T = Math.min(Date.now(), fend - 864e5);
    const over = Date.now() >= end; if (over) { console.log('알림 | ' + d.name + ' · 행사가 끝남 › 문 표의 first 를 지금 첫 화면으로 고칠 것 · 여기서는 새해 화면으로 안 가는지와 새 화면만 봄'); }
    /* ⑤ 저장소 훑기 */
    const files = []; (function walk(x) { fs.readdirSync(path.join(ROOT, x)).forEach(n => { const r = x ? x + '/' + n : n; if (/^(\.git|\.github|backup|node_modules|r|tools|std)$/.test(r)) { return; } const s = fs.statSync(path.join(ROOT, r)); if (s.isDirectory()) { walk(r); } else if (/\.(html|js)$/.test(n)) { files.push(r); } }); })('');
    const re = new RegExp(d.scan), pages = new Set(d.pages), tails = new Set(d.tails);
    const fresh = files.filter(f => /\.html$/.test(f) && re.test('/' + f) && !pages.has(f));
    say(!fresh.length, d.name + ' · 표에 없는 새 화면' + (fresh.length ? ': ' + fresh.join(' · ') + ' › 문 표에 어디로 모을지 적을 것' : ' 없음'));
    const gone = d.pages.filter(f => !fs.existsSync(path.join(ROOT, f))); say(!gone.length, d.name + ' · 표에 있는데 없어진 화면' + (gone.length ? ': ' + gone.join(' · ') : ' 없음'));
    /* 상품 폴더 밖에 지은 화면도 봄: 이 상품으로 잇는 화면과 부품은 모두 문 표의 linkers 에 있어야 함(6번 마케-1231-47 ③ · 12/25 의 /newyear/ 가 바로 밖에 지은 화면이었음) */
    const to = new RegExp(d.to), kn = new Set(d.linkers), out = files.filter(f => !re.test('/' + f) && to.test(fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, ''))), nw = out.filter(f => !kn.has(f));
    say(!nw.length, d.name + ' · 폴더 밖에서 이 상품으로 잇는 새 화면이나 부품' + (nw.length ? ': ' + nw.join(' · ') + ' › 문 표 linkers 에 적고 어디로 가는지 볼 것' : ' 없음 (아는 것 ' + out.length + ')'));
    const odd = new Set(), found = new Set();
    files.forEach(f => { const s = fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\/\*[\s\S]*?\*\//g, ''); for (const m of s.matchAll(/["'`(](?:https:\/\/www\.loveflow\.ai\.kr)?(\/(?:card|newyear|c|s\/c)\/[^"'`()\s<>\\]*)/g)) { const u = m[1].replace(/&amp;/g, '&'); if (!re.test(u) || /\.(js|css|jpg|png|mp4|json|xlsx|mp3|svg|webp)/.test(u)) { continue; } if (/^\/card\/(img|my|new|hall)\//.test(u)) { continue; } const [q0, q1] = u.split('#')[0].split('?'); const file = q0.replace(/^\//, '').replace(/\/$/, '/index.html'); if (!pages.has(file)) { odd.add(u.slice(0, 60) + ' (' + f + ')'); continue; } (q1 || '').split('&').forEach(t => { const n = t.split('=')[0]; if (n && !tails.has(n) && t.includes('=')) { odd.add(u.slice(0, 60) + ' 꼬리 ' + n + ' (' + f + ')'); } }); if (!/=$/.test(u)) { found.add(u); } } });
    say(!odd.size, d.name + ' · 표에 없는 주소나 꼬리' + (odd.size ? ': ' + [...odd].slice(0, 8).join(' · ') : ' 없음'));
    /* 저장소에 적힌 맨 주소(꼬리가 from · way · sale · ev · one 뿐)는 표에 안 적었어도 모두 열어 봄 */
    const known = new Set(d.in.map(x => x[0]).concat(d.stay.map(x => x[0]))), stayPath = new Set(d.stay.map(x => x[0].split('?')[0]).filter(x => !/make\.html|gift\/$/.test(x)));
    const NOT = /^\/card\/(send|sign|move|env-all|poster-sample|gift\/send)\.?/; const more = [...found].filter(u => { if (known.has(u) || NOT.test(u) || stayPath.has(u.split('?')[0]) || u.includes('#')) { return false; } const q = (u.split('?')[1] || '').split('&').filter(Boolean); return q.every(t => /^(from|way|sale|ev)=|^one=1$/.test(t)); }).map(u => [u, null]);
    /* ① */ if (!over) {
    await pool(d.in.concat(more), 4, async ([u, want]) => { const p = await open(T); await go(p, u); const free = await p.evaluate(() => { const a = document.querySelector('a.mk'); return a ? (/ev=gift26/.test(a.getAttribute('href')) ? '무료' : '결제') : '?'; }).catch(() => '?'); const ok = on(p) === d.first && (!want || free === want) && !p.E.length; say(ok, '문 ' + u + ' › ' + at(p) + ' · ' + free + (want && free !== want ? ' (기대 ' + want + ')' : '') + (p.E[0] ? ' · 오류 ' + p.E[0] : '')); await p.context().close(); });
    /* ② */
    await pool(d.stay, 4, async ([u, why]) => { const p = await open(T); await go(p, u); say(on(p) !== d.first, '제자리 ' + u + ' (' + why + ') › ' + at(p)); await p.context().close(); });
    /* ⑦ */
    if (d.out) { const long = d.out.files.filter(f => new RegExp(d.out.ban).test(fs.readFileSync(path.join(ROOT, f), 'utf8'))); say(!long.length, '나가는 카드 주소 · 긴 주소를 짓는 화면' + (long.length ? ': ' + long.join(' · ') : ' 없음'));
      const p = await open(T); await go(p, d.out.gift); await p.waitForTimeout(2000);
      await p.evaluate(() => { window.__o = []; LFSend.copy = t => window.__o.push(t); }).catch(() => { });
      await p.locator('button:visible', { hasText: '한 분 한 분께' }).first().click({ timeout: 5000 }).catch(() => { }); await p.waitForTimeout(500);
      await p.locator('input.to:visible').first().fill(d.out.names[0], { timeout: 5000 }).catch(() => { }); await p.locator('input.fr:visible').first().fill(d.out.names[1], { timeout: 5000 }).catch(() => { });
      await p.locator('.sc:visible').first().click({ timeout: 5000 }).catch(() => { }); const o = await p.evaluate(() => window.__o || []).catch(() => []);
      const u = ((o[0] || '').match(/https?:\/\/\S+/) || [''])[0]; say(u && u.length <= d.out.max, '나가는 선물권 주소 ' + u.length + '자 · ' + (u || o[0]));
      if (u) { await go(p, u.replace(L, '')); const q = new URL(p.url()).searchParams; say(q.get('t') === d.out.names[0] + ' 님께' && q.get('f') === d.out.names[1], '그 주소를 열면 받는 분과 보낸 분이 맞음 › ' + decodeURIComponent(at(p))); } await p.context().close(); }
    /* ③ */
    await pool(d.press, 3, async ([u, t]) => { const p = await open(T); await go(p, u); await p.waitForTimeout(2500); /* 메인 배너는 영상마다 버튼이 달라 그 차례가 올 때까지 기다림(lf/banner.json) */ await p.waitForFunction(t => [...document.querySelectorAll('a,button')].some(x => new RegExp(t).test((x.textContent || '').trim()) && x.getClientRects().length && getComputedStyle(x).visibility === 'visible'), t, { timeout: 30000 }).catch(() => { }); const n = await p.evaluate(t => { const r = new RegExp(t), a = [...document.querySelectorAll('a,button')].filter(x => r.test((x.textContent || '').trim()) && x.getClientRects().length); if (a[0]) { a[0].click(); } return a.length; }, t); await settle(p); say(n > 0 && on(p) === d.first, '버튼 ' + u + ' 「' + t + '」 ' + n + '개 › ' + at(p)); await p.context().close(); });
    /* ④ */
    await pool([['뒤로', 390], ['‹', 390], ['‹', 1280]], 3, async ([how, w]) => { const p = await open(T, w); await go(p, '/card/howto/'); await go(p, d.first); await p.locator('.tm').first().click({ timeout: 5000 }).catch(() => { }); await p.waitForTimeout(400); await p.locator('a.mk:visible').first().click({ timeout: 5000 }).catch(() => { }); await settle(p); await p.waitForTimeout(1500); const made = on(p) === '/card/make.html'; let out = false, n = 0; for (; n < 6 && !out; n++) { if (how === '뒤로') { await p.goBack({ timeout: 4000 }).catch(() => { }); } else { await p.locator('.lfx-bk:visible').first().click({ timeout: 4000 }).catch(() => { }); } await settle(p); out = !/^\/(newyear\/|card\/make\.html)/.test(on(p)); } say(made && out, '나가기 「' + how + '」 폭 ' + w + ' › ' + n + '번에 ' + on(p)); await p.context().close(); });
    }
    /* ⑧ 무료가 끝난 바로 뒤와 화면이 끝나기 앞 */
    if (fend < end && !over) { for (const t of [Math.max(Date.now(), fend + 6e4), end - 6e5]) { const day = new Date(t + 324e5).toISOString().slice(5, 10); await pool(d.in, 4, async ([u]) => { const p = await open(t); await go(p, u); const s = await p.evaluate(() => { const a = document.querySelector('a.mk'); return { gift: a ? /ev=gift26/.test(a.getAttribute('href')) : null, free: window.LFRoute ? LFRoute.decide('card', 'ny').free : null, t: document.body.innerText }; }).catch(() => ({ t: '' })); const env = /^\/card\/gift\/|^\/c\/g\//.test(u); say(!p.E.length && s.free === false && (env ? /^\/card\/gift\//.test(on(p)) && /기간이 끝났어요/.test(s.t) : on(p) === d.first && s.gift === false && !/무료/.test(s.t)), day + ' 무료 끝난 뒤 ' + u + ' › ' + at(p) + ' · ' + (env ? '끝났다고 알림' : s.gift ? '무료 표시가 남음' : '결제') + (p.E[0] ? ' · 오류 ' + p.E[0] : '')); await p.context().close(); }); } }
    /* ⑥ */
    await pool([d.after, '/card/make.html', '/card/photo/'], 3, async u => { const p = await open(Math.max(Date.now(), end + 6e4)); await go(p, u); say(on(p) !== d.first, '행사 뒤 ' + u + ' › ' + at(p)); await p.context().close(); });
  }
  await b.close(); console.log('틀림 ' + bad); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('✗ Error ' + e.message.split('\n')[0]); process.exit(1); });
