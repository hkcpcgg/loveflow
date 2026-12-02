/* ★ 현재 버전 ▶ card/howto-embed.js · v1 · 261202 · [대표 17시 26분 「임베드 형태로 … 잘 만든 거 잘 써보자」]
   남의 홈페이지에 한 줄로 「카드 만드는 법 1분 영상」 칸을 띄움.
   쓰는 법: <script src="https://www.loveflow.ai.kr/card/howto-embed.js" defer></script>
     · 이 줄이 놓인 자리에 영상 칸이 들어감 · 칸 폭이 500px 넘으면 가로판, 아니면 세로판
     · 고를 수 있음: data-shape="wide" 또는 "tall" · data-from="가게이름"(어디서 들어왔는지 이름표 · 영문 · 숫자)
   안은 www.loveflow.ai.kr/card/howto/?embed=1 (영상 + 「우리 가게 카드 만들기」 띠 · 새 창으로 엶)
   © 2026 사랑흐름 · LFRI™ */
(function () {
  var me = document.currentScript;
  if (!me) { var all = document.querySelectorAll('script[src*="howto-embed.js"]'); me = all[all.length - 1]; }
  if (!me || me.getAttribute('data-done')) return;
  me.setAttribute('data-done', '1');
  var box = document.createElement('div');
  box.className = 'lf-howto-embed';
  me.parentNode.insertBefore(box, me.nextSibling);
  var w = box.getBoundingClientRect().width || (box.parentNode && box.parentNode.clientWidth) || 360;
  var shape = me.getAttribute('data-shape') || (w > 500 ? 'wide' : 'tall');
  var from = (me.getAttribute('data-from') || location.hostname || 'site').replace(/[^\w\-]/g, '').slice(0, 30);
  var u = 'https://www.loveflow.ai.kr/card/howto/?embed=1&shape=' + shape + '&from=' + encodeURIComponent(from);
  var wide = shape === 'wide';
  box.style.cssText = 'max-width:' + (wide ? '720px' : '340px') + ';margin:12px auto';
  box.innerHTML = '<div style="position:relative;aspect-ratio:' + (wide ? '16/9.9' : '9/17.2') + ';border-radius:14px;overflow:hidden;background:#000">'
    + '<iframe src="' + u + '" title="카드 만드는 법 · 사랑흐름" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div>';
})();
