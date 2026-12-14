/* ★ 현재 버전 ▶ nori/play/scene.js · v1.0 · 261214 · 그때 그 놀이 · 대표 08:43 「멍멍이 둘 · 친구들 · 활터 같은 데는 새 · 창의적으로」 → 10:08 · 10:46 OK
   골목 놀이 그림 안 마당 식구 — 놀이 그림(canvas) 위 얇은 층 · 누르는 곳 안 가림(pointer-events:none) · 끝 판 · 안내 판 아래에 깔림
   - 종이비행기: 친구들 옆 흰둥이 · 비행기가 날면 같이 달려감 · 하늘에 참새
   - 물수제비: 모래톱 누렁이(돌이 날면 「멍!」) · 물가 백로(돌이 날면 푸드득 날아갔다 돌아옴)
   - 비석치기: 마당 병아리 셋이 종종 · 비석이 날면 흩어짐
   - 자치기 · 팽이치기 · 원반 던지기: 하늘을 가로지르는 참새(놀이에 이미 강아지가 있음)
   놀이 쪽의 state('fly' 등)만 읽고 놀이 셈에는 손대지 않음 · 움직임 줄이기 설정이면 멈춘 그림 */
(function () {
  var d = document, P = (location.pathname.match(/\/nori\/play\/(\w+)/) || [])[1] || '';
  var board = d.getElementById('board'); if (!board) return;
  var cv = d.getElementById('cv');
  var css = d.createElement('style');
  css.textContent = '.scn{position:absolute;inset:0;pointer-events:none;overflow:hidden}.scn>i{position:absolute;display:block;font-style:normal;transform-origin:50% 100%}.scn svg{display:block;width:100%;height:100%;overflow:visible}'
    + '@keyframes scT{0%,100%{transform:rotate(-16deg)}50%{transform:rotate(22deg)}}.scn .tail{transform-box:fill-box;transform-origin:0 100%;animation:scT .4s infinite}'
    + '@keyframes scB{0%,100%{transform:translateY(0)}50%{transform:translateY(-12%)}}.scn .run{animation:scB .22s infinite}'
    + '@keyframes scP{0%,100%{transform:translateY(0)}50%{transform:translateY(-6%)}}.scn .peck{animation:scP .9s infinite}'
    + '@keyframes scW{0%,100%{transform:scaleY(1)}50%{transform:scaleY(-.6)}}.scn .wing{transform-box:fill-box;transform-origin:50% 100%;animation:scW .25s infinite}'
    + '.scn .say{position:absolute;left:60%;top:-46%;background:#fff;border-radius:10px;padding:1px 6px;font:900 12px "Noto Sans KR",sans-serif;color:#7A3520;white-space:nowrap;opacity:0;transition:opacity .2s}.scn .say.on{opacity:1}'
    + '@media (prefers-reduced-motion:reduce){.scn *{animation:none!important;transition:none!important}}';
  d.head.appendChild(css);
  var L = d.createElement('div'); L.className = 'scn'; L.setAttribute('aria-hidden', 'true');
  if (cv && cv.nextSibling) board.insertBefore(L, cv.nextSibling); else board.appendChild(L);
  function dogSVG(body, ear, white) {
    var sk = white ? ' stroke="#BFB5A5" stroke-width="1.5"' : '';
    return '<svg viewBox="-30 44 64 48"><path class="tail" d="M-18 66q-10-8-6-16" stroke="' + (white ? '#E9E3D9' : body) + '" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<ellipse cx="-4" cy="72" rx="16" ry="10" fill="' + body + '"' + sk + '/><rect x="-16" y="76" width="5" height="12" rx="2" fill="' + body + '"' + sk + '/><rect x="2" y="76" width="5" height="12" rx="2" fill="' + body + '"' + sk + '/>'
      + '<circle cx="12" cy="60" r="10" fill="' + body + '"' + sk + '/><ellipse cx="20" cy="64" rx="5" ry="4" fill="' + body + '"' + sk + '/><path d="M5 53q-3 10 3 12z" fill="' + ear + '"/><circle cx="14" cy="58" r="1.6" fill="#2E3A46"/><circle cx="24" cy="63" r="1.8" fill="#2E3A46"/></svg>';
  }
  var BIRD = '<svg viewBox="-12 -10 26 20"><g class="wing"><path d="M-2 0q-8-9-10-2z" fill="#6E5A44"/></g><ellipse cx="0" cy="2" rx="7" ry="4.5" fill="#8A6A4A"/><circle cx="6" cy="-1" r="3.5" fill="#8A6A4A"/><path d="M9 -1l4 1-4 1z" fill="#E0A030"/></svg>';
  var HERON = '<svg viewBox="-20 -40 44 60"><path d="M0 -6q-3-16 6-26" stroke="#F4F4F2" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="7" cy="-33" r="5" fill="#F4F4F2" stroke="#C9C3B8" stroke-width="1"/><path d="M11 -33l10 2-10 2z" fill="#E0A030"/><circle cx="8" cy="-34" r="1" fill="#222"/>'
    + '<g class="wing"><ellipse cx="-4" cy="0" rx="13" ry="7" fill="#FFFFFF" stroke="#C9C3B8" stroke-width="1"/></g><path d="M-3 6v14M3 6v14" stroke="#4A4A44" stroke-width="1.6"/></svg>';
  var CHICK = '<svg viewBox="-10 -12 22 22"><ellipse cx="0" cy="2" rx="7" ry="6" fill="#F7D046"/><circle cx="5" cy="-4" r="4.5" fill="#F7D046"/><path d="M9 -4l3 1-3 1z" fill="#E08A20"/><circle cx="6" cy="-5" r="1" fill="#222"/><path d="M-2 8v3M2 8v3" stroke="#E08A20" stroke-width="1.4"/></svg>';
  function put(html, x, y, h, w) { var e = d.createElement('i'); e.innerHTML = html; e.style.cssText = 'left:' + (x * 100) + '%;top:' + (y * 100) + '%;height:' + h + '%;width:' + (w || h * 1.3) + '%'; L.appendChild(e); return e; }
  function H() { return board.clientHeight || 400; }
  function st() { try { return typeof state !== 'undefined' ? state : ''; } catch (e) { return ''; } }   /* 놀이 쪽 상태만 읽음 */
  function sizeFix(e, hpx, ratio) { var bh = H(), bw = board.clientWidth || 360; e.style.height = hpx + 'px'; e.style.width = (hpx * ratio) + 'px'; e.style.marginLeft = (-hpx * ratio / 2) + 'px'; e.style.marginTop = (-hpx) + 'px'; }
  /* 참새 — 하늘을 이따금 가로지름 */
  function sparrows(yTop) {
    var b = put(BIRD, -0.1, yTop, 4); sizeFix(b, 18, 1.3); b.style.transition = 'left 6s linear,top 6s ease-in-out';
    var b2 = put(BIRD, -0.2, yTop + 0.05, 4); sizeFix(b2, 14, 1.3); b2.style.transition = 'left 7s linear,top 7s ease-in-out';
    function go() { [b, b2].forEach(function (e, i) { e.style.transition = 'none'; e.style.left = (-10 - i * 8) + '%'; e.style.top = ((yTop + i * .05) * 100) + '%'; void e.offsetWidth; e.style.transition = 'left ' + (6 + i) + 's linear,top ' + (6 + i) + 's ease-in-out'; e.style.left = '112%'; e.style.top = ((yTop - .04 + i * .06) * 100) + '%'; }); setTimeout(go, 11000 + Math.random() * 9000); }
    setTimeout(go, 2500);
  }
  function bark(e, t) { var s = e.querySelector('.say'); if (!s) { s = d.createElement('b'); s.className = 'say'; e.appendChild(s); } s.textContent = t; s.classList.add('on'); clearTimeout(s._t); s._t = setTimeout(function () { s.classList.remove('on'); }, 900); }
  if (P === 'plane') {
    /* 흰둥이: 친구들 옆에 앉아 있다가 비행기가 날면 같이 달려감 */
    var dg = put(dogSVG('#FFFFFF', '#2E3A46', 1), .36, .835, 7); sizeFix(dg, 30, 1.35); dg.style.transition = 'left 1.6s ease-in-out';
    var was = '';
    setInterval(function () { var s = st(); if (s === was) return; was = s;
      if (s === 'fly') { dg.firstChild.classList.add('run'); dg.style.left = '72%'; bark(dg, '멍멍!'); }
      else if (s === 'aim' || s === 'wait' || s === 'cpu') { dg.style.left = '36%'; setTimeout(function () { dg.firstChild.classList.remove('run'); }, 1600); } }, 150);
    sparrows(.14);
  } else if (P === 'skip') {
    /* 누렁이: 모래톱 · 백로: 물가 */
    var nu = put(dogSVG('#D9A441', '#A0702A'), .13, .5, 7); sizeFix(nu, 26, 1.35);
    var he = put(HERON, .82, .62, 10); sizeFix(he, 46, .75); he.style.transition = 'left 1.8s ease-in,top 1.8s ease-in,opacity .6s';
    var ws = '';
    setInterval(function () { var s = st(); if (s === ws) return; ws = s;
      if (s === 'fly') { bark(nu, '멍!'); nu.firstChild.classList.add('run'); he.querySelector('.wing').style.animationDuration = '.18s'; he.style.left = '108%'; he.style.top = '8%'; he.style.opacity = '0'; }
      else if (s === 'aim' || s === 'wait' || s === 'cpu' || s === 'end') { nu.firstChild.classList.remove('run'); setTimeout(function () { he.style.transition = 'none'; he.style.left = '82%'; he.style.top = '62%'; void he.offsetWidth; he.style.transition = 'left 1.8s ease-in,top 1.8s ease-in,opacity .6s'; he.style.opacity = '1'; }, 1400); } }, 150);
  } else if (P === 'biseok') {
    /* 병아리 셋: 마당을 종종 · 비석이 날면 흩어짐 */
    var ch = [[.58, .86], [.66, .89], [.74, .85]].map(function (p, i) { var e = put(CHICK, p[0], p[1], 4); sizeFix(e, 22 - i * 2, 1.1); e.firstChild.classList.add('peck'); e.firstChild.style.animationDelay = (i * .3) + 's'; e.style.transition = 'left .6s ease-out'; e._x = p[0]; return e; });
    var wb = '';
    setInterval(function () { var s = st();
      if (s !== wb) { wb = s; if (s === 'fly') ch.forEach(function (e, i) { e.style.left = ((i === 0 ? .42 : i === 1 ? .86 : .93) * 100) + '%'; }); }
      if (s !== 'fly') ch.forEach(function (e) { if (Math.random() < .05) { e._x = Math.max(.5, Math.min(.92, e._x + (Math.random() - .5) * .08)); e.style.left = (e._x * 100) + '%'; } }); }, 400);
    sparrows(.1);
  } else if (P === 'jachi' || P === 'top' || P === 'disc') {
    sparrows(P === 'disc' ? .2 : .12);
  }
})();
