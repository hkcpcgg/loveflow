/* 사랑흐름 공통 부품 · 휴대폰 뒤로 가기로 훅 빠져나가지 않게 (lf/stay.js)
 * ★ 현재 버전 ▶ lf/stay.js · v0.1 · 2026-12-18 · 상품 공사 · [대표 12/18 10:04 · 10:26 「훅 빠져나가는 것 · 공통으로」]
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
  window.LFStay = { back: back };
})();
