/* ★ 현재 버전 ▶ std/check/nori-back.js · v1.3 · 270101 · 3번 놀이창 · [총괄-0101-05 ⑤ · 운영-0101-12 ③] 놀이에서 나가는 길 시험: 「‹ 놀이판」 뒤에 「‹」를 누르면 다시 그 놀이로 가서 맴돌지 않는가
   쓰는 법: node std/check/nori-back.js (이 시험이 든 폴더를 봄 · 서버와 바깥 주소는 막음) · 틀리면 실패로 끝남
   골목 놀이 모두에서 ① 메인 › 놀이 › 「‹ 놀이판」 › 「‹」 되풀이 = 메인까지 나감  ② 놀이 주소를 바로 열어 「겨루기」 › 「시작!」까지 누른 뒤에도 메인까지 나감  ③ 휴대폰의 뒤로도 놀이로 안 돌아감
   ④ 가게 번호(?c=)로 연 놀이는 「‹ 놀이판」과 끝 화면의 「놀이판으로」 모두 그 가게 놀이판으로 감
   ⑤ 놀이판 안에서 연 놀이는 끝 판의 「놀이판으로」도 그 놀이 창만 닫음(놀이판 속에 놀이판이 또 열리지 않음 · 그때-0101-10)
   느린 컴퓨터처럼 돌려 보기: LF_SLOW=1500 node std/check/nori-back.js (화면을 1.5초 늦게 줌)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { chromium } = require('playwright'); const path = require('path'), fs = require('fs'); const ROOT = process.env.LF_ROOT || path.resolve(__dirname, '../..');
const L = 'https://www.loveflow.ai.kr', TYPE = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml' };
const SLOW = +process.env.LF_SLOW || 0; let bad = 0, n = 0;
(async () => {
  const b = await chromium.launch();
  const open = async () => {
    const c = await b.newContext({ viewport: { width: 360, height: 740 }, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul' }), p = await c.newPage(); p.E = []; p.on('pageerror', e => p.E.push(e.message));
    await c.route('**/*', async r => { const u = new URL(r.request().url()); if (u.hostname !== 'www.loveflow.ai.kr') { return r.abort(); } let f = decodeURIComponent(u.pathname); if (f.endsWith('/')) { f += 'index.html'; } const x = path.join(ROOT, f); if (!fs.existsSync(x) || fs.statSync(x).isDirectory()) { return r.fulfill({ status: 404, body: '' }); } if (SLOW && f.endsWith('.html')) { await new Promise(z => setTimeout(z, SLOW)); } return r.fulfill({ body: fs.readFileSync(x), contentType: TYPE[path.extname(x)] || 'application/octet-stream' }); });
    return p;
  };
  const at = p => { const u = new URL(p.url()); return u.pathname + u.search; };
  const settle = async p => { let a = '', k = 0; for (let i = 0; i < 40; i++) { await p.waitForTimeout(150); const u = p.url(); k = u === a ? k + 1 : 0; a = u; if (k > 4) { break; } } await p.waitForLoadState('domcontentloaded').catch(() => { }); await p.waitForTimeout(250); };
  /* 누른 뒤 주소가 바뀔 때까지 길게 8초 기다림: 느린 컴퓨터에서 아직 가는 중인 것을 「안 움직임」으로 세지 않게(운영-0101-12 ③). 안 바뀌면 false */
  const moved = async (p, u0) => { for (let i = 0; i < 80 && p.url() === u0; i++) { await p.waitForTimeout(100); } const ok = p.url() !== u0; await settle(p); return ok; };
  const go = async (p, u) => { await p.goto(L + u, { waitUntil: 'domcontentloaded' }); await settle(p); };
  const link = async (p, u) => { const u0 = p.url(); await p.evaluate(x => { location.href = x; }, u); await moved(p, u0); };
  const press = async (p, q) => { const ok = await p.evaluate(s => { const e = document.querySelector(s); if (!e) { return false; } setTimeout(() => e.click(), 30); return true; }, q); await settle(p); return ok; };
  const leave = async (p, q) => { const u0 = p.url(); const ok = await p.evaluate(s => { const e = document.querySelector(s); if (!e) { return false; } setTimeout(() => e.click(), 30); return true; }, q); if (ok) { await moved(p, u0); } return ok; };
  const Q = fs.readdirSync(path.join(ROOT, 'nori/play')).filter(k => fs.existsSync(path.join(ROOT, 'nori/play', k, 'index.html')));
  const say = (k, ok, t) => { n++; if (!ok) { bad++; console.log('✗ 틀림 | ' + k + ' | ' + t); } };
  const out = async (p, k, how) => { const S = [at(p)]; for (let i = 0; i < 5 && at(p) !== '/'; i++) { if (how === '‹') { if (!await leave(p, '.lfx-bk')) { S.push('「‹」 없음'); break; } } else { const u0 = p.url(); await p.goBack({ waitUntil: 'domcontentloaded' }).catch(() => { }); await moved(p, u0); } S.push(at(p)); } return S; };
  const N = Q.length; await Promise.all([1, 2, 3, 4, 5, 6].map(async () => { while (Q.length) { const k = Q.shift(), G = '/nori/play/' + k + '/';
    for (const [name, main, how] of [['메인에서 와서 「‹」', 1, '‹'], ['바로 열고 시작한 뒤 「‹」', 0, '‹'], ['메인에서 와서 휴대폰 뒤로', 1, '뒤로']]) {
      let p = await open(); if (main) { await go(p, '/'); await link(p, G); } else { /* 대화방에서 링크를 누른 것처럼: 앞 화면이 없는 새 창 */
        const w = p.context().waitForEvent('page'); await go(p, '/404.html'); await p.evaluate(u => { window.open(u, '_blank', 'noopener'); }, L + G); p = await w; p.E = []; p.on('pageerror', e => p.E.push(e.message)); await p.setViewportSize({ width: 360, height: 740 }); await settle(p); }
      if (!main) { /* 손님처럼 놀이를 시작한 뒤에 나감: 겨루기 › 걸 것 고르기 › 시작! */
        await press(p, '#btnStart'); await press(p, '.nb-go'); await p.waitForTimeout(700); const on = await p.evaluate(() => { const i = document.getElementById('pIntro'); return !!i && i.classList.contains('hidden'); }); say(k, on, '「겨루기」 › 「시작!」 = 놀이가 시작됨'); }
      await leave(p, '#bk'); const S = await out(p, k, how); say(k, S[0] === '/nori/' && S[S.length - 1] === '/' && !S.includes(G), name + ' = ' + S.join(' › ')); say(k, !p.E.length, name + ' 오류 ' + p.E[0]); await p.context().close(); }
    const sel = await (async () => { const p = await open(); await go(p, G + '?c=101'); const m = await p.evaluate(() => [...document.querySelectorAll('a[href^="/nori/"]')].filter(a => /놀이판/.test(a.textContent)).map((a, i) => { a.setAttribute('data-nb', i); return a.innerText.trim() || a.textContent.trim(); })); await p.context().close(); return m; })();
    for (let i = 0; i < sel.length; i++) { const p = await open(); await go(p, G + '?c=101'); await p.evaluate(j => { const a = [...document.querySelectorAll('a[href^="/nori/"]')].filter(a => /놀이판/.test(a.textContent))[j]; setTimeout(() => a.click(), 30); }, i); await moved(p, L + G + '?c=101'); say(k, at(p) === '/nori/?c=101', '가게 번호 · 「' + sel[i] + '」 = ' + at(p)); await p.context().close(); }
    /* ⑤ 끝 판을 펴 놓고 누름(끝까지 하면 놀이마다 1 ~ 6분이라) · 「놀이판으로」가 없는 놀이는 「‹ 놀이판」 */
    { const p = await open(); await go(p, '/nori/'); const on = () => p.evaluate(() => { const o = document.getElementById('ov'); return !!o && o.classList.contains('on'); });
      const has = await p.evaluate(g => { const a = document.querySelector('a.g[href^="' + g + '"]'); if (a) { a.click(); } return !!a; }, G);
      let f = null, t = ''; for (let i = 0; has && i < 80 && !t; i++) { await p.waitForTimeout(100); f = p.frames().find(x => x.parentFrame() && x.url() === 'about:srcdoc'); t = f ? await f.evaluate(() => { const e = document.getElementById('pEnd'); if (!e || !window.noriHome || document.readyState !== 'complete') { return ''; } const i = document.getElementById('pIntro'); if (i) { i.classList.add('hidden'); } e.classList.remove('hidden'); const a = [...e.querySelectorAll('a')].find(x => /놀이판으로/.test(x.textContent)) || document.getElementById('bk'); const s = a.textContent.trim(); setTimeout(() => a.click(), 60); return s; }).catch(() => '') : ''; }
      for (let i = 0; t && i < 80 && await on(); i++) { await p.waitForTimeout(100); } await p.waitForTimeout(400);
      const nest = p.frames().some(x => x.parentFrame() && /\/nori\/(\?|$)/.test(x.url())); say(k, !!t && !await on() && !nest && at(p) === '/nori/', '놀이판 안 · 끝 판의 「' + t + '」 = ' + (!t ? '놀이가 안 열림' : nest ? '놀이판 속에 놀이판이 또 열림' : '놀이 창이 안 닫힘')); say(k, !p.E.length, '놀이판 안 오류 ' + p.E[0]); await p.context().close(); }
  } })); await b.close();
  console.log((bad ? '✗ 틀림 ' + bad : '통과') + ' | 놀이에서 나가는 길 · 놀이 ' + N + ' · 본 것 ' + n); process.exit(bad ? 1 : 0);
})();
