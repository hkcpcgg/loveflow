/* ★ 현재 버전 ▶ card/env-sign.js · v0.1 · 261215 · 상품 공사 · [대표 18:28 「받는 분은 봉인 왼쪽 가운데로 · 그 자리에는 보내는 분 이름과 서명을 같이」] 봉투 앞면 글 자리 —
   공통 봉투(우리 이야기 env.js · CardEnv)가 그린 봉투 위에 받는 분(왼쪽 가운데)과 보내는 분 이름 + 손 서명(오른쪽 아래 · 대표 18:41 「받는 사람 왼쪽 · 보내는 사람 오른쪽」)을 얹음 · 공통 부품은 안 고침.
   만들기 화면(card/make-one.js)과 받는 화면(card/index.html)이 같은 것을 부름 · 이름과 서명이 둘 다 없으면 아래 자리는 비움.
   LFEnvSign(봉투 요소(.env), { to:'회원 여러분께', name:'홍길동', sig:'data:image/png…' })
   [원칙] 백틱 금지. © 2026 사랑흐름 · LFRI™ */
(function () {
  'use strict';
  var CSS = '.esOn .front{align-items:flex-end!important;padding-right:5.5%!important}.esOn .whom{text-align:right!important}.esOn .whom>*:not(.esB){display:none!important}.esOn:not(.esNs) .whom{font-size:0!important;line-height:1!important}.esOn.esNs .whom .lfpk-chop{display:inline-block!important}.esT,.esB{font-family:"Noto Sans KR",sans-serif}'
    + '.esT{position:absolute;left:5.5%;top:57%;width:35%;z-index:3;text-align:left;font-weight:800;line-height:1.3;word-break:keep-all;overflow-wrap:anywhere;pointer-events:none}'
    + '.esB{display:inline-flex;align-items:center;justify-content:flex-end;gap:.4em;font-weight:800;line-height:1.25;max-width:100%}.esB i{display:block;flex:none;background:currentColor;-webkit-mask:var(--s) center/contain no-repeat;mask:var(--s) center/contain no-repeat}'
    + '.cenv .env.open .esT{opacity:1}';
  window.LFEnvSign = function (e, o) {
    var w = e && e.querySelector('.whom'); if (!w) { return; }
    if (!document.getElementById('esCss')) { var s = document.createElement('style'); s.id = 'esCss'; s.textContent = CSS; document.head.appendChild(s); }
    var W = e.clientWidth || 280, f = Math.round(W * .057), ink = getComputedStyle(w).color; [].forEach.call(e.querySelectorAll('.esT,.esB'), function (x) { x.remove(); }); e.classList.add('esOn'); e.classList.toggle('esNs', !!o.name && !o.sig);   /* 서명이 없으면 이름 옆 직인은 그대로 */
    if (o.to) { var t = document.createElement('div'); t.className = 'esT'; t.textContent = o.to; t.style.fontSize = f + 'px'; t.style.color = ink; e.appendChild(t); t.style.transform = 'translateY(-50%)'; }
    if (o.name || o.sig) {
      var b = document.createElement('span'); b.className = 'esB'; b.style.fontSize = f + 'px'; if (o.name) { b.appendChild(document.createTextNode(o.name + ' 드림')); } w.insertBefore(b, w.firstChild);
      if (o.sig) { var im = new Image(); im.onload = function () { var h = W * .15, r = im.width / im.height, g = document.createElement('i'); if (h * r > W * .42) { h = W * .42 / r; } g.style.width = Math.round(h * r) + 'px'; g.style.height = Math.round(h) + 'px'; g.style.setProperty('--s', 'url("' + o.sig + '")'); b.appendChild(g); }; im.src = o.sig; }
    }
  };
})();
