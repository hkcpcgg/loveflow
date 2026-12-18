/* 사랑흐름 공통 부품 · 휴대폰 뒤로 가기로 훅 빠져나가지 않게 (lf/stay.js)
 * ★ 현재 버전 ▶ lf/stay.js · v0.2 · 2026-12-18 · 상품 공사 · [총괄-1218-07 ③ 창이 열린 채 뒤로 가기 = 화면 밖 → 창만 닫힘]
 *   v0.2 더함: LFStay.guard(창 요소, 닫는 함수 [, 열림 class 이름 = 'on'])  — 창이 열리면 뒤로 가기 한 번 = 창만 닫힘.
 *               창을 단추로 닫으면 쌓아 둔 한 칸도 조용히 걷음. 창 여는 · 닫는 코드는 고치지 않아도 됨(class 를 지켜봄).
 * (이전) v0.1 · 2026-12-18 · 상품 공사 · [대표 12/18 10:04 · 10:26 「훅 빠져나가는 것 · 공통으로」]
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
  /* v0.2 창 지킴이 — 열린 창이 있으면 뒤로 가기는 그 창만 닫음(다른 뒤로 가기 처리보다 먼저) */
  var L = [], skip = 0, hook = false;
  function hookOnce() {
    if (hook) { return; } hook = true;
    addEventListener('popstate', function (ev) {
      if (skip > 0) { skip--; ev.stopImmediatePropagation(); return; }
      var g = L.pop(); if (!g) { return; }
      ev.stopImmediatePropagation(); g.byBack = true; try { g.close(); } catch (e) { }
    }, true);
  }
  function guard(el, close, cls) {
    if (!el || !window.MutationObserver) { return; }
    cls = cls || 'on'; hookOnce();
    var g = { close: close, byBack: false }, was = el.classList.contains(cls);
    new MutationObserver(function () {
      var now = el.classList.contains(cls); if (now === was) { return; } was = now;
      if (now) { g.byBack = false; try { history.pushState({ lfLayer: 1 }, '', location.href); L.push(g); } catch (e) { } return; }
      if (g.byBack) { g.byBack = false; return; }
      var i = L.indexOf(g); if (i > -1) { L.splice(i, 1); skip++; try { history.back(); } catch (e) { skip--; } }
    }).observe(el, { attributes: true, attributeFilter: ['class'] });
  }
  window.LFStay = { back: back, guard: guard };
})();
