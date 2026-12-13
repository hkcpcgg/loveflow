/* 사랑흐름 공통 부품 · 아래 길목 띠 (lf/dock.js) — 사랑흐름 frame.js 를 쓰지 않는 사이트(우리 이야기 uriyagi.kr · 통합 솔루션)용
 * v0.2 · 2026-12-13 11:45 · 총괄 · 새 위 · 아래 띠(frame.js v53)를 불러 맡기고 이 파일은 그리지 않음(옛 띠는 lf_pv=0 일 때만)
 * (이전) v0.1 · 2026-12-05 11:40 · 총괄 · 대표님 12/5 10:42 「아래 띠는 공통으로 작업 · 자리를 잘 정해야 · 있는 데 있고 없는 데 있으면 안 됨」
 * 다섯 칸(일곱 서비스 · 서비스 고르기 · 내가 만든 것 · 사랑흐름 여행 · 안내)과 그 안 목록은 상품 원장 LFProd.dock() 하나만 씀 — frame.js(사랑흐름)와 같은 정의 · 같은 모양
 * 자리: 화면 맨 아래 붙박이(높이 64px + 안전 여백) · 글 쓰는 동안(html.lfx-typing 또는 글 칸에 들어가 있을 때) 숨김 · 몸 아래 여백을 띠 높이만큼 줌
 * 쓰는 법: <script src="https://www.loveflow.ai.kr/lf/dock.js?v=1" defer></script> 한 줄(아이콘 · 원장은 스스로 부름) · frame.js 가 있는 화면에서는 아무것도 안 함(두 벌 막음)
 * 끄기: <body data-lf-nodock> (인쇄 · 받는 분 화면처럼 띠가 없어야 하는 화면만)
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  if (window.LFDock) { return; }
  try { if (localStorage.getItem('lf_pv') !== '0') { if (!document.getElementById('lfxCss') && !document.querySelector('script[src*="/lf/frame.js"]')) { var fj = document.createElement('script'); fj.src = 'https://www.loveflow.ai.kr/lf/frame.js?v=53'; (document.head || document.documentElement).appendChild(fj); } window.LFDock = 1; return; } } catch (e0) { }   /* ★v0.2 261213 대표 OK · 통합 솔루션 · 우리 이야기도 새 위 띠 · 아래 띠(frame.js)를 그대로 받음 · 옛 띠는 ?pv=0 휴대폰만 */
  var O = 'https://www.loveflow.ai.kr';
  var IC = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/>',
    pass: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
    find: '<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>',
    mem: '<path d="M5 4h10a2 2 0 012 2v14H7a2 2 0 01-2-2z"/><path d="M8 8h6M8 11h6"/><path d="M19 7l2 2-6 6-2 .5.5-2z"/>',
    ticket: '<path d="M4 8a2 2 0 002-2h12a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2H6a2 2 0 00-2-2v-2a2 2 0 000-4z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
    show: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
    hand: '<path d="M3 12l4-4 4 2 3-2 7 5-4 4-3-1-3 3-3-1-3-3z"/><path d="M11 10l3 3"/>',
    build: '<path d="M4 20V9l8-5 8 5v11"/><path d="M9 20v-6h6v6"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.2"/><path d="M11 18h2"/>',
    gift: '<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19v-3h-19z"/><path d="M12 6v14"/><path d="M12 6c-1.5-3-5-3-5-1s3 1 5 1c2 0 5 1 5-1s-3.5-2-5 1z"/>'
  };
  function svg(k, s) { return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[k] || '') + '</svg>'; }
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function need(src, ok, n) { if (ok()) { return n(); } var sc = document.createElement('script'); sc.src = O + src; sc.onload = n; sc.onerror = n; document.head.appendChild(sc); }
  var G = [], open = '';
  function css() {
    var st = document.createElement('style'); st.id = 'lfdCss';
    st.textContent = ''
      + '.lfd-tab{position:fixed;left:0;right:0;bottom:0;z-index:1500;background:#1E2A3A;display:flex;justify-content:space-around;align-items:center;height:64px;padding:0 4px env(safe-area-inset-bottom);box-sizing:content-box;transition:transform .18s;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}'
      + '.lfd-tab.hide,html.lfx-typing .lfd-tab{transform:translateY(110%)}'
      + '.lfd-tab button{flex:1;max-width:84px;display:flex;flex-direction:column;align-items:center;gap:3px;background:none;border:0;color:#DCE6F1;font:inherit;font-size:10.5px;cursor:pointer;padding:6px 0}'
      + '.lfd-tab i{display:grid;place-items:center;width:34px;height:34px;border-radius:50%;color:#fff;font-style:normal}'
      + '.lfd-tab button.on{color:#fff;font-weight:800}.lfd-tab button.on i{box-shadow:0 0 0 2px #fff}'
      + '.lfd-dim{position:fixed;inset:0;background:rgba(20,28,40,.45);z-index:1490;display:none}.lfd-dim.on{display:block}'
      + '.lfd-sh{position:fixed;left:0;right:0;bottom:0;z-index:1495;background:#fff;border-radius:18px 18px 0 0;max-height:78vh;overflow:auto;padding:6px 14px calc(78px + env(safe-area-inset-bottom));transform:translateY(105%);transition:transform .2s;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#2E3A46}'
      + '.lfd-sh.on{transform:none}.lfd-sh .t{display:flex;align-items:center;justify-content:space-between;padding:10px 2px 8px;font-weight:800;font-size:16px;color:#1E2A3A}'
      + '.lfd-sh .t button{border:0;background:#F1EBE0;width:32px;height:32px;border-radius:50%;font-size:15px;cursor:pointer}'
      + '.lfd-it{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:none;border:0;border-top:1px solid #EFE8DC;padding:11px 2px;font:inherit;color:inherit;cursor:pointer}'
      + '.lfd-it[disabled]{opacity:.55;cursor:default}.lfd-it .c{flex:0 0 36px;height:36px;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:18px}'
      + '.lfd-it .m{flex:1;min-width:0}.lfd-it b{display:block;font-size:15px}.lfd-it small{display:block;font-size:12.5px;color:#667085;margin-top:1px}.lfd-it .a{color:#9aa3ad;font-size:20px}'
      + 'body.lfd-pad{padding-bottom:calc(64px + env(safe-area-inset-bottom))!important}'
      + '@media print{.lfd-tab,.lfd-sh,.lfd-dim{display:none!important}}';
    document.head.appendChild(st);
  }
  function close() { open = ''; var s = document.getElementById('lfdSh'), d = document.getElementById('lfdDim'); if (s) { s.classList.remove('on'); } if (d) { d.classList.remove('on'); } paintTab(); }
  function sheet(k) {
    if (open === k) { return close(); }
    var g = null; G.forEach(function (x) { if (x.k === k) { g = x; } }); if (!g) { return; }
    if (g.u) { location.href = g.u; return; }
    var h = '<div class="t"><span>' + esc(g.t) + '</span><button type="button" aria-label="닫기">✕</button></div>';
    g.items.forEach(function (it) {
      var off = it.soon || !it.u;
      h += '<button type="button" class="lfd-it"' + (off ? ' disabled' : ' data-u="' + esc(it.u) + '"') + '><span class="c" style="background:' + (it.c || '#F4EEE4') + '">' + (it.em ? it.em : svg(it.ic, 17)) + '</span>'
        + '<span class="m"><b>' + esc(it.t) + '</b><small>' + esc(it.s || '') + '</small></span><span class="a">' + (off ? '' : '›') + '</span></button>';
    });
    var s = document.getElementById('lfdSh'); s.innerHTML = h;
    s.querySelector('.t button').onclick = close;
    [].forEach.call(s.querySelectorAll('.lfd-it[data-u]'), function (b) { b.onclick = function () { location.href = b.getAttribute('data-u'); }; });
    open = k; s.classList.add('on'); document.getElementById('lfdDim').classList.add('on'); paintTab();
  }
  function paintTab() {
    var t = document.getElementById('lfdTab'); if (!t) { return; }
    var cur = open || (window.LFProd && LFProd.dockOf ? LFProd.dockOf(location.href) : '');
    t.innerHTML = G.map(function (g) { return '<button type="button" data-k="' + g.k + '"' + (g.k === cur ? ' class="on"' : '') + '><i style="background:' + g.c + '">' + svg(g.ic, 18) + '</i>' + esc(g.t) + '</button>'; }).join('');
    [].forEach.call(t.querySelectorAll('button'), function (b) { b.onclick = function () { sheet(b.getAttribute('data-k')); }; });
  }
  function build() {
    if (document.getElementById('lfxTab') || document.body.hasAttribute('data-lf-nodock')) { return; }   /* frame.js 가 있으면 그쪽 띠 하나만 */
    if (!window.LFProd || !LFProd.dock) { return; }
    G = LFProd.dock(); css();
    var d = document.createElement('div'); d.className = 'lfd-dim'; d.id = 'lfdDim'; d.onclick = close;
    var s = document.createElement('div'); s.className = 'lfd-sh'; s.id = 'lfdSh'; s.setAttribute('role', 'dialog');
    var t = document.createElement('nav'); t.className = 'lfd-tab'; t.id = 'lfdTab'; t.setAttribute('aria-label', '사랑흐름 길목');
    document.body.appendChild(d); document.body.appendChild(s); document.body.appendChild(t); document.body.classList.add('lfd-pad');
    paintTab();
    /* 글 쓰는 동안 숨김(frame 없는 화면) */
    var isTxt = function (e) { return e && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName) && !/^(checkbox|radio|button|submit|range|file)$/.test(e.type || ''); };
    document.addEventListener('focusin', function (e) { if (isTxt(e.target)) { t.classList.add('hide'); } });
    document.addEventListener('focusout', function () { setTimeout(function () { if (!isTxt(document.activeElement)) { t.classList.remove('hide'); } }, 150); });
  }
  function start() { need('/lf/icons.js?v=2', function () { return !!window.LFIcon; }, function () { need('/lf/products.js?v=7', function () { return !!(window.LFProd && window.LFProd.dock); }, build); }); }
  window.LFDock = { ver: '0.1', close: close };
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
