/* ★ 현재 버전 ▶ nori/play/out.js · v1.4 · 270102 · 3번 놀이창 · [대표 1/2 14:55 OK · 마케-0102-24 ②] 위에서 내려오는 안내판(자전거 · 봅슬레이 등)은 「겨루기」 버튼이 안 보일 때만 판 맨 아래에 붙여 늘 보이게 함. 글씨 크기는 그대로이고 글은 밀어서 봄
   (v1.3 · 270102 · [대표 1/2 13:15 OK]) ① 짧은 화면에서 안내판의 큰 버튼이 화면 아래로 내려가던 것 › 안내판이 위의 글 줄과 점수칸 자리까지 올라감(판을 닫으면 제자리 · 놀이 그림 크기는 안 바뀜) ② 종이비행기 「날개 끝」이 큰 버튼에 걸리던 것 › 짧은 화면에서만 칸 사이를 좁힘 ③ 좁은 화면(345 아래)에서 「다복 사장님」과 점수가 겹치던 것
   (v1.2 · 270101 · [대표 1/1 22:38 OK]) 맨 위 「홈 화면에 추가」 띠가 뜨면 놀이 화면이 그만큼 아래로 밀려 놀이 버튼이 잘리던 것 › 띠 높이만큼 놀이 화면을 줄임 · 띠를 닫으면 되돌림
   (v1.1 · 270101 · [총괄-0101-05 ⑤]) 골목 놀이에서 놀이판으로 나가는 길
   「‹ 놀이판」과 끝 화면의 「놀이판으로」 = 놀이 자리를 놀이판으로 바꿔 놓고 감 → 놀이판에서 「‹」나 휴대폰 뒤로를 눌러도 하던 놀이로 다시 안 돌아옴
   이 놀이가 창의 첫 화면이면(대화방 링크로 바로 엶) 그것을 놀이판에 알림 → 놀이판의 「‹」가 메인으로 감(앞 화면이 없어 먹통이 되던 것 · gift.js 가 받음)
   가게 번호(?c=)가 있으면 그 가게 놀이판으로 · 놀이판 안(놀이 창)에서 열린 것은 card.js 가 맡아 여기서는 아무것도 안 함
   시험: node std/check/nori-back.js */
(function () {
  var app = document.getElementById('app'), had = 0, seen = null;
  function room() {
    var b = document.getElementById('lfhBand'), h = b && b.parentNode === document.body && getComputedStyle(b).position !== 'fixed' ? b.offsetHeight : 0;
    if (b && b !== seen && window.ResizeObserver) { seen = b; new ResizeObserver(room).observe(b); }
    if (h === had) { return; } had = h;
    app.style.height = ''; if (h) { app.style.height = 'calc(100vh - ' + h + 'px)'; app.style.height = 'calc(100dvh - ' + h + 'px)'; }
    window.dispatchEvent(new Event('resize'));
  }
  if (app && window.MutationObserver) { new MutationObserver(room).observe(document.body, { childList: true }); room(); }
})();
(function () {
  /* v1.3: 안내판의 마지막 큰 버튼이 안 보일 때만 움직임. 경계가 어중간하지 않게 한 줄씩 통째로 덮음 */
  var board = document.getElementById('board'), app = document.getElementById('app'); if (!board || !app) { return; }
  var st = document.createElement('style');
  st.textContent = '@media (max-width:345px){.score .me,.score .op{padding-left:5px!important;padding-right:5px!important;gap:3px!important;font-size:12px!important}.score .me b,.score .op b{font-size:17px!important;line-height:24px}.score .me i,.score .op i{font-size:10.5px!important}}'
    + '#pFold.nb-tight .hint{display:none}#pFold.nb-tight .row{margin-top:5px}#pFold.nb-tight .row p{margin-bottom:3px;font-size:13.5px}#pFold.nb-tight .opts svg{width:46px;height:24px}#pFold.nb-tight .opts button{padding:3px 4px 4px;min-height:44px;gap:0}#pFold.nb-tight{padding-top:10px;padding-bottom:10px}#pFold.nb-tight .go{margin-top:8px;min-height:48px;box-shadow:none!important}'
    + '#pIntro.nb-pin{padding-top:10px;padding-bottom:0}#pIntro.nb-pin .story{padding:7px 10px;margin-bottom:5px}#pIntro.nb-pin .steps{gap:4px}#pIntro.nb-pin .steps div{padding:5px 9px}#pIntro.nb-pin #btnStart{position:sticky;bottom:8px;z-index:2;margin-top:8px;box-shadow:0 0 0 8px #fff}';
  document.head.appendChild(st);
  var wait = 0;
  function need(p) { var g = p.querySelectorAll('.go,.go2'), l = g[g.length - 1]; if (!l) { return 0; } if (getComputedStyle(l).position === 'sticky') { return p.scrollHeight; } return l.getBoundingClientRect().bottom - p.getBoundingClientRect().top + p.scrollTop + 10; }
  function fit() {
    wait = 0;
    [].forEach.call(board.querySelectorAll('.panel'), function (p) {
      p.classList.remove('nb-tight'); p.style.maxHeight = p.style.minHeight = '';
      if (p.classList.contains('hidden')) { return; }
      if (p.id === 'pIntro' && getComputedStyle(p).borderTopLeftRadius === '0px') {   /* 위에서 내려오는 판 = 위 모서리가 네모 */
        var g0 = document.getElementById('btnStart'); p.classList.remove('nb-pin'); if (!g0) { return; }
        var t0 = p.getBoundingClientRect().top, low = Math.min(innerHeight, board.getBoundingClientRect().bottom);
        if (g0.getBoundingClientRect().bottom + p.scrollTop + 4 > low) { p.classList.add('nb-pin'); p.style.maxHeight = Math.floor(low - t0) + 'px'; }
        return;
      }
      if (getComputedStyle(p).bottom !== '0px') { return; }
      var b = board.getBoundingClientRect(), n = need(p); if (!n || n <= b.height) { return; }
      p.classList.add('nb-tight'); n = need(p); if (n <= b.height) { return; }
      /* 아래 글 줄 › 점수칸 › 맨 위 글 줄 차례로, 한 줄을 반만 덮지 않게 그 줄 위까지 채움 */
      var q = [document.getElementById('say'), app.querySelector('.score'), app.querySelector('.chips')], h = 0;
      for (var i = 0; i < q.length && h < n; i++) { if (q[i]) { h = Math.max(h, Math.floor(b.bottom - q[i].getBoundingClientRect().top)); } }
      if (h > b.height) { p.style.maxHeight = p.style.minHeight = h + 'px'; }
    });
  }
  function soon() { if (!wait) { wait = requestAnimationFrame(fit); } }
  if (window.MutationObserver) { [].forEach.call(board.querySelectorAll('.panel'), function (p) { var was = p.classList.contains('hidden'); new MutationObserver(function () { var h = p.classList.contains('hidden'); if (h !== was) { was = h; soon(); } }).observe(p, { attributes: true, attributeFilter: ['class'] }); new MutationObserver(soon).observe(p, { childList: true, subtree: true }); }); }
  window.addEventListener('resize', soon); soon();
})();
(function () {
  if (window.NORI_A || location.protocol === 'about:') { return; }
  var c = (location.search.match(/[?&]c=([^&#]+)/) || [])[1], to = '/nori/' + (c ? '?c=' + c : '');
  var first = false; try { first = history.length === 1 || !!(history.state && history.state.noriFirst); if (first) { history.replaceState({ noriFirst: 1 }, ''); } } catch (x) { }
  [].forEach.call(document.querySelectorAll('a[href="/nori/"]'), function (a) {
    a.href = to;
    a.addEventListener('click', function (e) { if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) { return; } e.preventDefault(); try { if (first) { sessionStorage.setItem('nori-first', '1'); } } catch (x) { } location.replace(to); });
  });
})();
