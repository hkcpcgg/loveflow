// v2.2 · 261205 11:55 · 총괄 · 581번 ★아래 길목 띠(원장 띠) 있나
// v2.1 · 261204 18:30 · 총괄 · 소통 537 · 557 · 571번 ★말 사전(손님 화면 한 업종 말 · 견본은 pages.json sample:true) · ★자판(글 칸 + 붙박이 머리 · 단추인데 html.lfx-typing 규칙 없음) — 둘 다 [결정 기다림] 칸
// 사랑흐름 · 일곱 상품 점검 (watch.mjs) · v2 · 261203 08:40 · ★결제 길: 손님이 고를 수 있는 구성마다 결제 서버 값이 있는지(값 0원 = 결제 막힘 · 대표님 명함 O-0006 「명함 + 모바일 홈 + 쇼룸」이 결제로 안 넘어감) · 결제 막힘 안내 문구가 화면에 있는지
// (이전) v1 · 261203 · 총괄 · 대표 OK 12월 3일 02:59 (보고서 261202_2355 해결 4번)
// 올릴 때마다 · 매일 아침 일곱 상품 화면을 휴대폰 · 카톡 화면으로 열어
//   [어긋남] 이미 정한 원칙(반영 · 값 · 이름 · 아래 ⌂ · 늘 새 화면)과 다른 곳
//   [고장]   열리지 않음 · 깨진 링크 · 화면 오류 · 느림
//   [결정 기다림] 대표님 결정 전이라 사실만 적는 것(위 왼쪽 로고 · 바닥 띠 · 새 창 · 개발 주소 · 화면 길이)
// 을 watch.md 한 장으로 씀. 알림 글(이슈)은 워크플로가 올림.
// 환경: SCOPE=all|uriyagi (그 저장소 화면만) · REPO_DIR=반영 확인용 저장소 폴더 · REPO_NAME=loveflow|uriyagi
//       LOCAL_ROOTS='{"www.loveflow.ai.kr":"/path",...}' 이면 실서버 대신 내 폴더로 엶(시험용)
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const CONF = JSON.parse(fs.readFileSync(path.join(HERE, 'pages.json'), 'utf8'));
const SCOPE = process.env.SCOPE || 'all';
const REPO_DIR = process.env.REPO_DIR || '';
const REPO_NAME = process.env.REPO_NAME || '';
const LOCAL = process.env.LOCAL_ROOTS ? JSON.parse(process.env.LOCAL_ROOTS) : null;
const UA = 'Mozilla/5.0 (Linux; Android 14; SM-S921N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36 KAKAOTALK 10.8.0';
const STAMP = /v[0-9][0-9.\-a-z]*\s*·\s*26[0-9]{4}/;
const PRICE = /[0-9]{1,3}(?:,[0-9]{3})+\s?원|[0-9]+만\s?원/g;
const NAMES = [
  [/포스터/, '「포스터」 → 「모바일 홍보 페이지」(12월 14일 21:27 · 「전단지」도 안 씀)'],
  [/복요리맛집/, '「복요리맛집」 붙여 씀 → 「복요리 맛집」'],
  [/다복 식당/, '「다복 식당」 지은 이름'],
  [/프로방스 복요리/, '「프로방스 복요리」 마을 빠짐 → 「프로방스 마을 복요리 맛집 다복」'],
  [/프로방스마을/, '「프로방스마을」 붙여 씀 → 「프로방스 마을」']
];
/* ★v1.9 · 261204 18:30 · 총괄 · 소통 537 · 557 · 571번 — 말 사전(포괄 말) · 자판(글 쓰는 동안 붙박이 풂) */
const WORDS = /(우리 가게|가게 이름|사장님|개인 사업자|법인 사업자|매장|영업시간|대표 메뉴)/g;
const OURS = /^https:\/\/(www\.)?(loveflow\.ai\.kr|uriyagi\.kr)\//;

const PAY = 'https://script.google.com/macros/s/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip_UurBfQ-53bxgq2T63dSre6YO9j4hxBZM1A/exec';
const SELL = { card: '마음 카드', poster: '모바일 홍보 페이지', bcard: '유료 명함', bhome: '유료 명함 + 모바일 홈페이지', bshow: '유료 명함 + 모바일 홈페이지 + 쇼룸' };
const pages = CONF.pages.filter(p => SCOPE === 'all' || (p.repo === SCOPE));
const out = { bad: [], broken: [], wait: [], ok: [], info: [] };
const add = (k, p, msg) => out[k].push(`${p.p} · ${p.name} — ${msg}`);

function fileStamp(p) {
  if (!REPO_DIR || p.repo !== REPO_NAME || !p.file) { return null; }
  const f = path.join(REPO_DIR, p.file);
  if (!fs.existsSync(f)) { return null; }
  const m = fs.readFileSync(f, 'utf8').slice(0, 12000).match(STAMP);
  return m ? m[0].replace(/\s+/g, ' ') : '';
}

function localFile(u) {
  const x = new URL(u); const root = LOCAL[x.hostname]; if (!root) { return null; }
  let f = path.join(root, decodeURIComponent(x.pathname));
  if (x.pathname.endsWith('/')) { f = path.join(f, 'index.html'); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) { f = path.join(f, 'index.html'); }
  if (!fs.existsSync(f) && fs.existsSync(f + '.html')) { f += '.html'; }
  if (!fs.existsSync(f)) { const n = path.join(root, '404.html'); return { f: fs.existsSync(n) ? n : null, s: 404 }; }
  return { f, s: 200 };
}
const CT = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.mp3': 'audio/mpeg', '.webmanifest': 'application/json' };

async function newCtx(browser) {
  const ctx = await browser.newContext({ viewport: { width: 412, height: 860 }, isMobile: true, hasTouch: true, userAgent: UA, serviceWorkers: 'block', locale: 'ko-KR' });
  if (LOCAL) {
    await ctx.route('**/*', async r => {
      const lf = localFile(r.request().url());
      if (!lf) { return r.abort(); }
      if (!lf.f) { return r.fulfill({ status: 404, body: 'nf' }); }
      return r.fulfill({ status: lf.s, path: lf.f, headers: { 'content-type': CT[path.extname(lf.f)] || 'application/octet-stream' } });
    });
  }
  return ctx;
}

async function rawText(ctx, url) {
  if (LOCAL) { const lf = localFile(url); return lf && lf.f ? { status: lf.s, text: fs.readFileSync(lf.f, 'utf8').slice(0, 12000) } : { status: 404, text: '' }; }
  try {
    const r = await ctx.request.get(url, { headers: { 'cache-control': 'no-cache' }, timeout: 20000 });
    return { status: r.status(), text: (await r.text()).slice(0, 12000) };
  } catch (e) { return { status: 0, text: '' }; }
}

// 단추를 눌렀을 때 어디로 가는지(가지는 않고 주소만 적음)
async function whereTo(page, handle) {
  let to = null;
  const h = async r => {
    const q = r.request();
    if (q.isNavigationRequest() && q.frame() === page.mainFrame()) { to = q.url(); return r.abort(); }
    return r.fallback();
  };
  await page.route('**/*', h);
  try { await handle.click({ timeout: 3000 }); } catch (e) { try { await handle.evaluate(el => el.click()); } catch (e2) {} }
  await page.waitForTimeout(1500);
  await page.unroute('**/*', h);
  return to;
}

const short = u => (u || '').replace(/^https:\/\//, '').replace(/\/index\.html$/, '/');

async function checkPage(browser, p, linkSet) {
  const ctx = await newCtx(browser);
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e.message || e).slice(0, 90)));
  page.on('dialog', d => d.dismiss().catch(() => {}));
  const t0 = Date.now();
  let resp;
  try { resp = await page.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 30000 }); }
  catch (e) { add('broken', p, `열리지 않음(30초) · ${p.url}`); await ctx.close(); return; }
  const dcl = Date.now() - t0;
  try { await page.waitForLoadState('load', { timeout: 12000 }); } catch (e) {}
  await page.waitForTimeout(2500);
  const st = resp ? resp.status() : 0;
  if (st >= 400 && !/\/card\/C-|\/card\/sample\//.test(p.url)) { add('broken', p, `서버 답 ${st}`); }
  if (dcl > 5000) { add('broken', p, `첫 화면 늦음 ${(dcl / 1000).toFixed(1)}초(휴대폰 흉내 · 5초 넘음)`); }
  if (errs.length) { add('broken', p, `화면 오류 ${errs.length}건 · 「${errs[0]}」`); }

  // 반영: 실서버 버전 = 저장소 버전
  const want = fileStamp(p);
  if (want !== null) {
    const raw = await rawText(ctx, p.url);
    const live = ((raw.text.match(STAMP) || [''])[0]).replace(/\s+/g, ' ');
    if (want && live && want !== live) { add('bad', p, `반영 안 됨 · 저장소 ${want} · 실서버 ${live}`); }
    else if (want && live) { out.ok.push(`${p.p} · ${p.name} 반영 ${live}`); }
  }

  const d = await page.evaluate(() => {
    const vis = e => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none'; };
    const txt = (document.title + '\n' + (document.body ? document.body.innerText : ''));
    const links = [...document.querySelectorAll('a[href]')].filter(vis).map(a => ({ h: a.href, t: (a.innerText || a.getAttribute('aria-label') || '').trim().slice(0, 20), blank: a.target === '_blank' }));
    // 바닥에 떠 있는 띠(누를 것 넷 이상)
    let dock = null;
    document.querySelectorAll('body *').forEach(e => {
      if (dock) { return; }
      const s = getComputedStyle(e); if (s.position !== 'fixed' || !vis(e)) { return; }
      const r = e.getBoundingClientRect(); if (r.bottom < innerHeight - 4 || r.height > 140 || r.width < innerWidth * 0.8) { return; }
      const items = [...e.querySelectorAll('a,button')].filter(vis); if (items.length < 4) { return; }
      dock = items.map(i => (i.innerText || i.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 10)).join(' · ');
    });
    // ★v1.9 자판: 글 칸이 있고 화면이 제 머리 · 단추를 sticky · fixed 로 붙였는데 html.lfx-typing 규칙이 없으면
    const inputs = [...document.querySelectorAll('input[type=text],input:not([type]),input[type=tel],input[type=email],textarea')].filter(vis).length;
    let pinned = 0;
    document.querySelectorAll('body *').forEach(e => { if (e.closest('[class^="lfx"],[id^="lfx"],.lfft,#lfFoot')) { return; } const ps = getComputedStyle(e).position; if ((ps === 'sticky' || ps === 'fixed') && vis(e)) { pinned++; } });
    let typingRule = false;
    try { for (const sh of document.styleSheets) { let rs; try { rs = sh.cssRules; } catch (x) { continue; } for (const r of rs) { if (/lfx-typing/.test(r.cssText) && !/^html\.lfx-typing \.lfx/.test(r.selectorText || '')) { typingRule = true; break; } } if (typingRule) { break; } } } catch (x) {}
    return { txt, links, dock, h: document.documentElement.scrollHeight, ih: innerHeight, fresh: !!window.LF_FRESH, inputs, pinned, typingRule, dock2: !!document.querySelector('#lfxTab button[data-k=seven], #lfdTab') };
  });

  if (/결제를 받지 못합니다|다시 결제해 주세요/.test(d.txt)) { add('broken', p, '★결제 막힘 안내 문구가 화면에 보임'); }
  if (!p.nofresh && !d.fresh) { add('bad', p, '늘 새 화면 장치가 안 붙음'); }
  for (const [re, why] of NAMES) { if (re.test(d.txt)) { add('bad', p, `이름 · ${why}`); } }
  // ★v1.9 말 사전(537 · 557번): 손님 화면에 한 업종 말 · 업종 견본(p.sample) 화면은 빼고
  if (!p.sample) { const w = [...new Set(d.txt.match(WORDS) || [])]; if (w.length) { add('wait', p, `한 업종 말 ${w.slice(0, 4).join(' · ')} → 사업장 · 운영하는 분 · 사업자 · 여는 시간 · 대표 상품(말 사전 557번 · 견본 안 말이면 pages.json 에 sample:true)`); } }
  // ★v1.9 자판(571번 가): 글 칸 + 붙박이 머리 · 단추가 있는데 lfx-typing 규칙 없음 → 자판이 올라오면 칸이 좁아짐
  if (d.inputs && d.pinned && !d.typingRule) { add('wait', p, `글 칸 ${d.inputs}개 · 붙박이(sticky · fixed) ${d.pinned}개인데 html.lfx-typing 규칙 없음 — 글 쓰는 동안 position:static(카드 make-wiz v3.0.3 보기 · 571번)`); }
  // ★v2.2 아래 길목 띠(581번 · P28): 원장 띠(일곱 서비스 칸)가 없으면
  if (!p.nodock && !d.dock2) { add('wait', p, '아래 길목 띠(일곱 서비스 · 서비스 고르기 · 내가 만든 것 · 사랑흐름 여행 · 안내)가 없음 — frame v45 또는 lf/dock.js 한 줄(581번)'); }
  if (p.kind === 'landing') {
    const pr = [...new Set(d.txt.match(PRICE) || [])];
    if (pr.length) { add('bad', p, `소개 화면에 값 ${pr.slice(0, 3).join(' · ')}(값은 결제 직전에만 · 12월 2일 17시 47분)`); }
  }

  // 아래 ← ⌂ → 의 ⌂
  if (p.home) {
    const homes = await page.$$('button, a');
    let wayHome = null, topLeft = null;
    for (const h of homes) {
      const info = await h.evaluate(e => { const r = e.getBoundingClientRect(); return { t: (e.innerText || '').trim(), a: e.getAttribute('aria-label') || '', y: r.top + scrollY, x: r.left, w: r.width, vis: r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden' }; });
      if (!info.vis) { continue; }
      if (!wayHome && (info.t === '⌂' || /^(홈|⌂)$/.test(info.a.trim()) || /홈으로/.test(info.a)) && info.y > d.h * 0.5) { wayHome = h; }
      if (!topLeft && info.y < 70 && info.x < 90) { topLeft = h; }
    }
    if (wayHome) {
      const to = await whereTo(page, wayHome);
      if (to && !to.startsWith(p.home)) { add('bad', p, `아래 ⌂ 가 ${short(to)} 로 감 · 그 서비스 홈(${short(p.home)})이어야 함(12월 2일 17시 18분)`); }
      else if (to) { out.ok.push(`${p.p} · ${p.name} 아래 ⌂ › ${short(to)}`); }
    } else if (!p.noway) { add('bad', p, '아래 ← ⌂ → 가 없음(모든 화면 푸터 바로 위 원칙)'); }
    if (topLeft && p.p !== '메인') {
      // 위 왼쪽 로고는 새로 연 화면에서 따로 누름(아래 ⌂ 를 누른 흔적이 남지 않게)
      const pg2 = await ctx.newPage(); pg2.on('dialog', x => x.dismiss().catch(() => {}));
      try {
        await pg2.goto(p.url, { waitUntil: 'domcontentloaded', timeout: 30000 }); await pg2.waitForTimeout(2500);
        const tl = await pg2.evaluateHandle(() => [...document.querySelectorAll('button,a')].find(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.top + scrollY < 70 && r.left < 90; }) || null);
        const el = tl.asElement();
        if (el) {
          const to = await whereTo(pg2, el);
          if (to && /^https:\/\/www\.loveflow\.ai\.kr\/(index\.html)?(\?.*)?$/.test(to)) { add('wait', p, '위 왼쪽 로고 › 사랑흐름 메인(상품 밖으로 나감)'); }
          else if (to) { out.ok.push(`${p.p} · ${p.name} 위 왼쪽 › ${short(to)}`); }
        }
      } catch (e) {}
      await pg2.close();
    }
  }
  if (p.kind !== 'main' && d.dock) { add('wait', p, `바닥에 떠 있는 띠 「${d.dock}」`); }
  const blank = d.links.filter(l => l.blank && OURS.test(l.h)).length;
  if (blank && p.kind !== 'main') { add('wait', p, `우리 화면을 새 창으로 여는 링크 ${blank}개`); }
  if (d.links.some(l => /pages\.dev/.test(l.h)) && !/pages\.dev/.test(p.url)) { add('wait', p, '개발 주소(pages.dev)로 가는 링크'); }
  const screens = d.h / d.ih;
  if (p.kind !== 'main' && screens > 5) { add('wait', p, `화면 길이 휴대폰 ${screens.toFixed(0)}화면(한 화면 한 가지 일)`); }

  d.links.forEach(l => { if (OURS.test(l.h)) { linkSet.add(l.h.split('#')[0]); } });
  await ctx.close();
}

async function checkLinks(browser, linkSet) {
  const ctx = await newCtx(browser);
  const list = [...linkSet].slice(0, 220);
  let i = 0; const dead = [];
  async function worker() {
    while (i < list.length) {
      const u = list[i++];
      if (LOCAL) { const lf = localFile(u); if (!lf) { continue; } if (lf.s === 404 && !/uriyagi\.kr\/(card|home)\/[A-Z]-?[0-9]/.test(u)) { dead.push(`${short(u)} (404)`); } continue; }
      try {
        const r = await ctx.request.get(u, { timeout: 20000, maxRedirects: 5 });
        const s = r.status();
        const isCard = /uriyagi\.kr\/(card|home)\/[A-Z]-?[0-9]/.test(u);   // 명함 · 홈은 404 틀로 열림 · 몸 글로 봄
        if (s >= 400 && !(isCard && s === 404 && (await r.text()).length > 2000)) { dead.push(`${short(u)} (${s})`); }
      } catch (e) { dead.push(`${short(u)} (안 열림)`); }
    }
  }
  await Promise.all([1, 2, 3, 4].map(worker));
  dead.forEach(x => out.broken.push(`깨진 링크 · ${x}`));
  await ctx.close();
  return list.length;
}

// ★v2 결제 길 — 결제 서버 값표(실서버)
let PRICES = null;
if (!LOCAL) {
  try {
    const r = await fetch(PAY + '?action=tossConfirm&op=price', { redirect: 'follow' });
    const t = await r.text(); const m = t.match(/\{[\s\S]*\}/); PRICES = m ? JSON.parse(m[0]) : null;
  } catch (e) { PRICES = null; }
} else if (process.env.LOCAL_PRICES) { PRICES = JSON.parse(process.env.LOCAL_PRICES); }
if (PRICES === null) { out.broken.push('결제 서버 값표를 읽지 못함(결제 서버가 안 열림) · 모든 결제가 막혔을 수 있음'); }
for (const p of pages) {
  for (const it of (p.sells || [])) {
    if (PRICES && !(Number(PRICES[it]) > 0)) { add('broken', p, `★결제 막힘 · 「${SELL[it] || it}」을 고를 수 있는데 결제 서버 값이 0원 · 고르면 결제로 안 넘어감`); }
    else if (PRICES) { out.ok.push(`${p.p} · ${p.name} 결제 길 「${SELL[it] || it}」 ${Number(PRICES[it]).toLocaleString('ko-KR')}원`); }
  }
}

const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
const links = new Set();
for (const p of pages) { await checkPage(browser, p, links); }
const nLinks = await checkLinks(browser, links);
await browser.close();

const now = new Date(Date.now() + 9 * 3600e3).toISOString().replace('T', ' ').slice(0, 16);
const sig = crypto.createHash('sha1').update(JSON.stringify([out.bad, out.broken].map(a => [...a].sort()))).digest('hex').slice(0, 10);
const L = [];
L.push(`# 일곱 상품 점검 · ${now} (한국)`);
L.push('');
L.push(`화면 ${pages.length}곳 · 링크 ${nLinks}개를 휴대폰 · 카톡 화면으로 열어 봄 · 범위 ${SCOPE === 'all' ? '두 사이트 전체' : SCOPE + ' 화면만'}`);
L.push('');
L.push(`## 1. 어긋남 (정한 원칙과 다름) · ${out.bad.length}건`);
out.bad.forEach((x, k) => L.push(`${k + 1}. ${x}`)); if (!out.bad.length) { L.push('없음'); }
L.push('');
L.push(`## 2. 고장 · 결제 막힘 · ${out.broken.length}건`);
out.broken.forEach((x, k) => L.push(`${k + 1}. ${x}`)); if (!out.broken.length) { L.push('없음'); }
L.push('');
L.push(`## 3. 대표님 결정 기다림 (사실만 · 보고서 261202_2355 8장) · ${out.wait.length}건`);
out.wait.forEach((x, k) => L.push(`${k + 1}. ${x}`)); if (!out.wait.length) { L.push('없음'); }
L.push('');
L.push(`<details><summary>맞는 것 ${out.ok.length}건</summary>\n\n${out.ok.map((x, k) => `${k + 1}. ${x}`).join('\n')}\n</details>`);
L.push('');
L.push(`<!-- watch-sig:${sig} -->`);
fs.writeFileSync(path.join(HERE, 'watch.md'), L.join('\n'));
fs.writeFileSync(path.join(HERE, 'watch.sig'), sig);
fs.writeFileSync(path.join(HERE, 'watch.count'), String(out.bad.length + out.broken.length));
console.log(L.join('\n'));
