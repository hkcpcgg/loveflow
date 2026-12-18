/* 사랑흐름 공통 부품 · 결과물 아래 「사랑흐름 서비스 ▾」 (lf/svc-more.js)
 * v0.1 · 2026-12-18 13:10 · 총괄 · 1우리 우리-1218-06 · 07 · 대표 OK 꼴
 *   손님 결과물 맨 아래 두 줄(© · 사랑흐름 LoveFlow) 밑에 옅게 「사랑흐름 서비스 ▾」 · 평소에는 닫힘
 *   누르면 상품 이름만 펼침(상품 원장 lf/products.js · 입구 없는 상품은 뺌) › 이름을 누르면 그 자리에서
 *   「○○을 소개해 드립니다. 창을 옮겨도 되겠습니까?」 [예] [아니요] › 예 = 원장 입구로 · 아니요 = 목록까지 모두 닫힘
 *   덮는 창이 아니라 글 자리 안에서 펼침 → 뒤로 가기에 걸리지 않음
 * 쓰는 법: 공통 틀 frame.js(v56.3~)가 두 줄을 그린 뒤 자동으로 붙임. 틀을 안 쓰는 화면은
 *   <div data-lf-more></div><script src="https://www.loveflow.ai.kr/lf/svc-more.js?v=1" defer></script>
 *   body data-lf-more="off" 면 붙이지 않음.
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  if (window.LFMore) { return; }
  var O = 'https://www.loveflow.ai.kr';
  function josa(w) { var c = w.charCodeAt(w.length - 1); return (c >= 0xAC00 && c <= 0xD7A3 && (c - 0xAC00) % 28) ? '을' : '를'; }
  function need(cb) { if (window.LFProd && window.LFProd.all) { cb(); return; } var s = document.createElement('script'); s.src = O + '/lf/products.js?v=7'; s.onload = cb; (document.head || document.documentElement).appendChild(s); }
  function el(t, css, tx) { var e = document.createElement(t); if (css) { e.style.cssText = css; } if (tx) { e.textContent = tx; } return e; }
  var B = 'background:none;border:0;color:inherit;font:inherit;cursor:pointer;padding:6px 10px;';
  function paint(at) {
    if (!at || at.getAttribute('data-lf-more-on')) { return; }
    if (document.body && document.body.getAttribute('data-lf-more') === 'off') { return; }
    at.setAttribute('data-lf-more-on', '1');
    var w = el('div', 'text-align:center;font-size:11px;line-height:1.5;opacity:.55;padding:0 12px 14px;word-break:keep-all');
    var tg = el('button', B + 'font-size:10.5px', '사랑흐름 서비스 ▾'); tg.type = 'button'; tg.setAttribute('aria-expanded', 'false');
    var ls = el('div', 'display:none;padding-top:2px'); w.appendChild(tg); w.appendChild(ls); at.appendChild(w);
    function shut() { ls.style.display = 'none'; ls.innerHTML = ''; tg.textContent = '사랑흐름 서비스 ▾'; tg.setAttribute('aria-expanded', 'false'); w.style.opacity = '.55'; }
    function ask(p, row) {
      var q = ls.querySelector('.lfmq'); if (q) { q.parentNode.removeChild(q); }
      q = el('div', 'margin:4px auto 8px;max-width:300px;padding:10px 12px;border:1px solid currentColor;border-radius:10px;font-size:12.5px;opacity:1');
      q.className = 'lfmq'; q.appendChild(el('div', 'margin-bottom:8px', p.n + josa(p.n) + ' 소개해 드립니다. 창을 옮겨도 되겠습니까?'));
      var y = el('button', B + 'font-weight:600;font-size:13px', '예'), n = el('button', B + 'font-size:13px', '아니요'); y.type = n.type = 'button';
      y.onclick = function () { location.href = p.entry; }; n.onclick = shut; q.appendChild(y); q.appendChild(n); row.parentNode.insertBefore(q, row.nextSibling);
    }
    tg.onclick = function () {
      if (ls.style.display !== 'none') { shut(); return; }
      need(function () {
        var P = (window.LFProd && window.LFProd.all) || []; ls.innerHTML = '';
        P.forEach(function (p) { if (!p.entry || p.entry.indexOf(location.host + location.pathname) >= 0) { return; } var r = el('button', B + 'display:block;margin:0 auto;font-size:12.5px', p.n); r.type = 'button'; r.onclick = function () { ask(p, r); }; ls.appendChild(r); });
        ls.style.display = 'block'; tg.textContent = '사랑흐름 서비스 ▴'; tg.setAttribute('aria-expanded', 'true'); w.style.opacity = '.85';
      });
    };
  }
  window.LFMore = { paint: paint, ver: '0.1' };
  function auto() { var s = document.querySelectorAll('[data-lf-more]'); for (var i = 0; i < s.length; i++) { paint(s[i]); } }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', auto); } else { auto(); }
})();
