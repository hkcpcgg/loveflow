/* ★ 현재 버전 ▶ tools/check/2_letter.js · v1 · 270101 · 2번 상품창 · [대표 1/1 19:11 · 지적 247] 여권번호로 들어간 편지의 안쪽을 처음부터 완성까지 걸음
   까닭: 번호 없이 열면 소개 화면으로 넘어가 다른 시험이 「안 본 화면」으로 셈 › 본문이 한 글자 폭으로 눌린 것을 못 잡음
   쓰는 법: node tools/check/2_letter.js [사진 폴더]   이 폴더의 것을 가짜 서버로 걸음(저장 · 결제 · 손님 자료 안 건드림)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const ROOT = process.env.LF_ROOT || path.resolve(__dirname, '../..'), OUT = process.argv[2] || ''; if (OUT) { fs.mkdirSync(OUT, { recursive: true }); }
const TY = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.json': 'application/json', '.svg': 'image/svg+xml' };
const KK = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36 KAKAOTALK 10.9.0';
const TRIP = { '관계유형': '어머니', '관계닉네임': '어머니', '여권번호': 'LF-AB123', '유형명': '포근한 아랫목', 'LFRI코드': 'CDWGE', Q8: '따뜻한 밥상', Q15: '고맙다는 말', Q16: '겨울 아침', Q23: '웃는 얼굴', Q24: '건강', Q26: '같이 걷기', 'C점수': 70, 'D점수': 60, 'W점수': 80, 'G점수': 75, 'E점수': 65, 'H점수': 70, 'R점수': 60, 'L점수': 72 };
let bad = 0, n = 0; const ok = (v, t, s) => { n++; if (!v) { bad++; } if (!v || process.env.ALL) { console.log((v ? '통과' : '✗ 틀림') + ' | ' + t + ' | ' + s); } };
(async () => {
  const b = await chromium.launch();
  for (const [W, kk] of [[320, 0], [360, 0], [360, 1], [1280, 0]]) {
    const m = W < 500, c = await b.newContext({ viewport: { width: W, height: m ? 740 : 800 }, deviceScaleFactor: 2, isMobile: m, hasTouch: m, serviceWorkers: 'block', locale: 'ko-KR', timezoneId: 'Asia/Seoul', ...(kk ? { userAgent: KK } : {}) });
    await c.addInitScript(() => { try { localStorage.setItem('lf_passport', 'LF-AB123'); sessionStorage.setItem('lf_passport', 'LF-AB123'); } catch (e) { } });
    await c.route('**/*', r => {
      const q = r.request(), u = new URL(q.url());
      if (/script\.google/.test(u.hostname) && q.resourceType() === 'script') { return r.abort(); }
      if (/script\.google/.test(u.hostname)) { return r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: JSON.stringify({ success: true, ok: true, valid: true, data: TRIP }) }); }
      if (q.method() !== 'GET' || !/loveflow|^raw\.github/.test(u.hostname)) { return r.abort(); }
      let f = path.join(ROOT, decodeURIComponent(u.pathname).replace('/hkcpcgg/loveflow/main', '')); if (f.endsWith('/')) { f += 'index.html'; }
      if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { return r.fulfill({ status: 404, body: '' }); }
      r.fulfill({ status: 200, contentType: TY[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
    });
    const p = await c.newPage(), E = []; p.on('pageerror', e => E.push(e.message)); p.on('dialog', d => d.accept());
    const T = W + (kk ? ' 카카오톡' : '');
    const see = async (k, name) => {
      await p.waitForTimeout(700);
      const v = await p.evaluate(() => {
        const R = e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width }; }, w = R(document.querySelector('.wrap')), F = document.querySelector('#lfFoot'), f = F && R(F), s = document.querySelector('.lfx-slot'), o = [];
        if (s && s.offsetWidth) { const a = R(s); document.querySelectorAll('.lfx-top a,.lfx-top .lfx-logo,.lfx-top .lfx-bk').forEach(e => { if (!e.offsetWidth) { return; } const z = R(e); if (a.l < z.r - 1 && a.r > z.l + 1) { o.push((e.textContent || e.className).trim().slice(0, 8)); } }); }
        return { at: location.pathname, w: Math.round(w.w), mid: Math.round((w.l + w.r) / 2 - document.documentElement.clientWidth / 2), below: !f || !f.w || f.t >= w.b - 2, over: document.documentElement.scrollWidth - document.documentElement.clientWidth, o: o.join(' · ') };
      });
      ok(v.at === '/letter/', T + ' ' + name, '편지 안에 있음 ' + v.at); ok(v.w >= Math.min(W, 500) - 2, T + ' ' + name + ' 본문 폭', v.w + 'px'); ok(Math.abs(v.mid) <= 1, T + ' ' + name + ' 가운데', v.mid + 'px 치우침'); ok(v.below, T + ' ' + name + ' 바닥은 본문 아래', v.below ? '아래' : '옆'); ok(v.over <= 0, T + ' ' + name + ' 옆 넘침', v.over + 'px'); ok(!v.o, T + ' ' + name + ' 소리 버튼', v.o ? v.o + ' 을 가림' : '안 가림');
      if (OUT) { await p.screenshot({ path: path.join(OUT, W + (kk ? 'k' : '') + '_' + k + '.png') }); }
    };
    try {
      await p.goto('https://www.loveflow.ai.kr/letter/'); await p.waitForTimeout(2500); if (kk) { const k = p.getByText('카카오톡에서 계속 보기'); if (await k.count()) { await k.first().click(); await p.waitForTimeout(600); } } await see(0, '맞이');
      await p.waitForTimeout(2500); await p.locator('.door button').click();
      for (let i = 1; i <= 5; i++) { await p.waitForTimeout(700); await p.locator('#stage textarea').fill('어머니, 겨울이면 늘 차려 주시던 따뜻한 밥상이 생각나요.'); await see(i, '물음 ' + i); await p.locator('#nextbtn').click(); }
      await p.locator('.btn-approve').waitFor({ timeout: 9000 }); await see(6, '초안'); await p.locator('.btn-approve').click(); await p.waitForTimeout(2500); await see(7, '완성');
    } catch (e) { ok(false, T, '중간에 멈춤: ' + e.message.split('\n')[0]); }
    ok(!E.length, T + ' 화면 오류', E.slice(0, 2).join(' / ') || '0'); await c.close();
  }
  await b.close(); console.log('편지 안쪽 ' + n + '가지 · 틀림 ' + bad); process.exit(bad ? 1 : 0);
})();
