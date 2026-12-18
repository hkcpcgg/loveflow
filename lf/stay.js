/* 사랑흐름 공통 부품 · 휴대폰 뒤로 가기로 훅 빠져나가지 않게 (lf/stay.js)
 * ★ 현재 버전 ▶ lf/stay.js · v0.3 · 2026-12-18 · 2상품 · [총괄-1218-07 ③ · 08] LFStay.guard(창 요소, 닫는 함수[, class='on']) 더함 — 창을 직접 지정해 지킴.
 *   layers() 가 못 잡는 둘에 씀: ㄱ 화면이 자기 뒤로 가기를 따로 가진 곳(마음 카드 한 화면) ㄴ 어두운 바탕 + 아래 창이 따로인 곳(바탕만 닫히고 창은 남음).
 *   guard 는 뒤로 가기를 먼저 받고(capture) 다른 처리에 넘기지 않음 · 단추로 닫으면 쌓은 한 칸을 조용히 걷음. layers() 는 그대로.
 * (이전) v0.2 · 2026-12-18 · 총괄 · [대표 12/18 10:43 · 11:02] 창 · 영상이 열린 채 뒤로 가기 = 창만 닫힘 — LFStay.layers() 한 줄(화면을 크게 덮는 창이 뜨면 저절로 지킴)
 *   (이전) v0.1 · 상품 공사 · [대표 12/18 10:04 · 10:26 「훅 빠져나가는 것 · 공통으로」]
 *   단계가 있는 화면(만들기 · 주문 · 물음)에서 휴대폰 뒤로 가기 · 위 띠 ‹ 를 누르면 화면 밖이 아니라 앞 단계로.
 *   첫 단계에서 누를 때만 밖으로 나감.
 *   쓰는 법:  <script src="/lf/stay.js?v=1"></script>
 *             LFStay.back(function () { if (지금이 첫 단계) { return false; } 앞 단계로 가기(); return true; });
 *   함께 지킬 것: 만들던 것은 단계마다 저장해 두고(그 화면의 임시 저장), 다시 들어오면 묻는 창 없이 그 단계로
 *                 · 맨 위에 「만들던 ○○를 이어서 만들어요」 + 「새로 만들기」 하나
 *   [원칙] 백틱 금지 · 서버 없음
 *   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  var F = null, on = false;
  function back(fn) {
    F = fn; window.LF_WAY = window.LF_WAY || {}; window.LF_WAY.back = function () { return !!(F && F()); };   /* 위 띠 ‹ (lf/frame.js)도 같은 뜻 */
    if (on) { return; } on = true;
    try {
      history.pushState({ lfStay: 1 }, '', location.href);
      addEventListener('popstate', function () { if (F && F()) { history.pushState({ lfStay: 1 }, '', location.href); } else { history.back(); } });
    } catch (e) { }
  }
  /* ★v0.2 창 지킴 — 화면을 크게 덮는 고정 창(영상 · 보기 창 · 아래에서 올라오는 창 · 메뉴)이 뜨면 뒤로 가기 한 칸을 막아 두고,
     뒤로 가기를 누르면 그 창의 닫기 단추를 대신 누름(없으면 숨김) · 닫기를 손으로 눌러 닫으면 막아 둔 한 칸을 되돌림 */
  function big(e) { var s = getComputedStyle(e), b; if (s.position !== 'fixed' || s.display === 'none' || s.visibility === 'hidden' || +s.opacity < .1) { return false; } b = e.getBoundingClientRect(); var w = Math.min(b.right, innerWidth) - Math.max(b.left, 0), h = Math.min(b.bottom, innerHeight) - Math.max(b.top, 0); return w > 0 && h > 200 && w * h > innerWidth * innerHeight * .35; }   /* 화면 밖에 숨어 있는 메뉴는 세지 않음 */
  function tops() { var r = [], a = document.body ? document.body.getElementsByTagName('*') : [], i; for (i = 0; i < a.length; i++) { if (big(a[i]) && !(r.length && r[r.length - 1].contains(a[i]))) { r.push(a[i]); } } return r; }
  function shut(o) { var c = o.querySelector('[aria-label="닫기"],.x,.close,[data-close]'), i, B; if (!c) { B = o.querySelectorAll('button'); for (i = 0; i < B.length; i++) { if (/^(닫기|✕|×|x)$/i.test(B[i].textContent.trim())) { c = B[i]; break; } } } if (c) { c.click(); } else if (o.classList.contains('on')) { o.classList.remove('on'); } else { o.style.display = 'none'; } }
  var L = { n: 0, held: 0, busy: 0 };
  function layers() {
    if (L.on) { return; } L.on = 1;
    L.n = tops().length;   /* 처음부터 떠 있는 것은 막지 않음 */
    function look() { if (L.busy) { return; } var t = tops(), n = t.length; if (n > L.n) { for (var k = L.n; k < n; k++) { try { history.pushState({ lfLay: 1 }, '', location.href); L.held++; } catch (e) { } } } else if (n < L.n && L.held > n) { var d = L.held - n; L.held = n; L.busy = 1; try { history.go(-d); } catch (e2) { } setTimeout(function () { L.busy = 0; }, 400); } L.n = n; }
    addEventListener('popstate', function () { if (L.busy) { return; } var t = tops(); if (t.length && L.held > 0) { L.held--; L.busy = 1; shut(t[t.length - 1]); setTimeout(function () { L.busy = 0; L.n = tops().length; }, 300); } });
    new MutationObserver(function () { clearTimeout(L.tm); L.tm = setTimeout(look, 120); }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'open'] });
  }
  /* v0.3 창 지킴이(직접 지정) — 열린 창이 있으면 뒤로 가기는 그 창만 닫음(다른 뒤로 가기 처리보다 먼저) */
  var G = [], gskip = 0, ghook = false;
  function ghookOnce() {
    if (ghook) { return; } ghook = true;
    addEventListener('popstate', function (ev) {
      if (gskip > 0) { gskip--; ev.stopImmediatePropagation(); return; }
      var g = G.pop(); if (!g) { return; }
      ev.stopImmediatePropagation(); g.byBack = true; try { g.close(); } catch (e) { }
    }, true);
  }
  function guard(el, close, cls) {
    if (!el || !window.MutationObserver) { return; }
    cls = cls || 'on'; ghookOnce();
    var g = { close: close, byBack: false }, was = el.classList.contains(cls);
    new MutationObserver(function () {
      var now = el.classList.contains(cls); if (now === was) { return; } was = now;
      if (now) { g.byBack = false; try { history.pushState({ lfGuard: 1 }, '', location.href); G.push(g); } catch (e) { } return; }
      if (g.byBack) { g.byBack = false; return; }
      var i = G.indexOf(g); if (i > -1) { G.splice(i, 1); gskip++; try { history.back(); } catch (e) { gskip--; } }
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  }
  window.LFStay = { back: back, layers: layers, guard: guard };
})();
