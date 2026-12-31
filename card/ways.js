/* ★ 현재 버전 ▶ card/ways.js · v1.1 · 261231 · 만들 때 넣은 명단이 있으면 「명단 ○명에게 보내기」 · (이전) v1 · 261231 · 2번 상품창 · [대표 12/31 9:55 · 10:19 · 10:37 「ok」 · 시안 v1.2] 카드가 완성된 자리의 버튼 한 벌
   내 카드 보기 · 카드 수정하기(한 세트) › 한 분 한 분께 / 단체 대화방 · 밴드에  · 만들기(make-one.js)와 받은 카드 화면(card/index.html · 만든 분)이 함께 씀
   「내 카드 보기」 = 봉투 보기(공통 봉투 부품 CardEnv) · 카드 보기(받는 분이 보는 실제 화면 card/index.html?view=1)
   쓰는 법: LFWays.mount(자리, {cid, to:받는 분 글, env:봉투 값 함수, edit, one:한 분께 바로 보내기(있을 때만), each, many}) */
(function () {
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function css() { if (document.getElementById('lfwC')) { return; } var s = document.createElement('style'); s.id = 'lfwC';
    s.textContent = '.lfd .lfdg .lfg.in{font-size:0;padding:9px 10px}.lfd .lfdg .lfg.in b{font-size:15px}.lfw{display:grid;gap:10px;margin-top:12px;text-align:left;word-break:keep-all}.lfw button,.lfv button{font:inherit;cursor:pointer;margin:0;box-shadow:none}.lfw button:focus-visible,.lfv button:focus-visible{outline:3px solid #E3BE74;outline-offset:2px}'
      + '.lfw .p2,.lfv .p2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.lfw .sb,.lfv .sb{min-height:52px;border:1.5px solid #D9D3C7;border-radius:14px;background:#fff;color:#2E3A46;font-weight:700;font-size:16px;padding:0 4px}.lfw .hr{border-top:1.5px solid #D9D3C7;margin:2px 0}'
      + '.lfw .wy{display:grid;grid-template-columns:44px minmax(0,1fr);gap:12px;align-items:center;width:100%;text-align:left;border:0;border-radius:16px;background:#1E4A76;color:#fff;padding:11px 14px;font-size:15px;line-height:1.4;min-height:62px}.lfw .wy b{display:block;font-size:19px;font-weight:800;line-height:1.35}.lfw .wy svg{width:44px;height:auto;display:block}.lfw .w2{background:#fff;color:#2E3A46;box-shadow:inset 0 0 0 1.5px #D9D3C7}.lfw .w2 b{color:#1E4A76}.lfw .kk{background:#FEE500;color:#191919}'
      + '.lfv{position:fixed;inset:0;z-index:99990;background:#FFFCF7;color:#2E3A46;display:flex;flex-direction:column;font:16px/1.5 "Noto Sans KR",-apple-system,"Apple SD Gothic Neo",sans-serif;word-break:keep-all}.lfv .hd{flex:none;height:54px;display:grid;grid-template-columns:52px 1fr 52px;align-items:center;text-align:center;font-weight:700;font-size:18px;background:#1E4A76;color:#fff}.lfv .hd button{border:0;background:none;color:#fff;font-size:30px;line-height:1;height:54px}'
      + '.lfv .in{flex:1;min-height:0;width:100%;max-width:480px;margin:0 auto;padding:12px 18px calc(14px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:12px}.lfv .sg{flex:none;display:grid;grid-template-columns:1fr 1fr;background:#EFE7DA;border-radius:14px;padding:4px}.lfv .sg button{border:0;border-radius:11px;background:none;min-height:48px;font-weight:700;font-size:17px;color:#2E3A46}.lfv .sg [aria-selected=true]{background:#1E4A76;color:#fff}'
      + '.lfv .bx{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center}.lfv .bx iframe{width:100%;height:100%;border:1.5px solid #D9D3C7;border-radius:14px;background:#fff}.lfv .nt{margin:14px 0 0;text-align:center;font-size:15px;color:#4A525C}.lfv .cepv{width:100%;max-width:320px}.lfv .go{min-height:52px;border:0;border-radius:14px;background:#1E4A76;color:#fff;font-weight:800;font-size:17px}';
    document.head.appendChild(s); }
  var ENV = '<svg viewBox="0 0 48 36" aria-hidden="true"><rect x="1.5" y="1.5" width="45" height="33" rx="5" fill="#FBF1E6" stroke="#fff" stroke-width="2"/><path d="M3 5l21 16L45 5" fill="none" stroke="#1E4A76" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    TALK = '<svg viewBox="0 0 48 40" aria-hidden="true"><path d="M8 3h32a5 5 0 015 5v17a5 5 0 01-5 5H22l-9 8v-8H8a5 5 0 01-5-5V8a5 5 0 015-5z" fill="#FBF1E6" stroke="#1E4A76" stroke-width="2.5" stroke-linejoin="round"/><path d="M12 13h24M12 20h16" stroke="#1E4A76" stroke-width="2.5" stroke-linecap="round"/></svg>';
  function many(t) { return !t || /(여러분|분들|들|고객님|회원님|손님|분)(께|에게)?$/.test(t); }   /* 여럿을 부르는 말 */
  function b64(t) { return btoa(unescape(encodeURIComponent(t))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function mount(el, o) { css(); var w = document.createElement('div'), T = String(o.to || '').trim().replace(/(께|에게)[^가-힣A-Za-z0-9)]*$/, '$1'), one = o.one && !many(T); w.className = 'lfw';
    w.innerHTML = '<div class="p2"><button type="button" class="sb" data-w="view">내 카드 보기</button><button type="button" class="sb" data-w="edit">카드 수정하기</button></div><div class="hr"></div>'
      + (one ? '<button type="button" class="wy kk" data-w="one">' + ENV + '<span><b>' + esc(T) + '</b>카카오톡으로 보내기</span></button>' : '')
      + '<button type="button" class="wy' + (one ? ' w2' : '') + '" data-w="each">' + ENV + '<span>' + (o.n ? '<b>명단 ' + o.n + '명에게 보내기</b>넣어 두신 이름으로 한 분씩 보내 드려요' : '<b>한 분 한 분께</b>단체나 모임의 한 분 한 분께 이름을 적어서 보내 드려요') + '</span></button>'
      + '<button type="button" class="wy w2" data-w="many">' + TALK + '<span><b>단체 대화방 · 밴드에</b>링크 한 줄로 여러분께 마음을 보내 드려요</span></button>';
    w.addEventListener('click', function (e) { var b = e.target.closest('button'), k = b && b.getAttribute('data-w'); if (!k) { return; } if (k === 'view') { view(o, w); } else if (o[k]) { o[k](); } });
    el.appendChild(w); return w; }
  /* 내 카드 보기 */
  function view(o, back) { css(); var d = document.createElement('div'), ov = document.documentElement.style.overflow, c = o.env ? o.env() : null, hasE = !!(c && c.pk && window.CardEnv && CardEnv.inline), tab = hasE ? 'env' : 'card', T = String(o.to || '').trim().replace(/(께|에게)[^가-힣A-Za-z0-9)]*$/, '$1');
    d.className = 'lfv'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', '내 카드 보기');
    d.innerHTML = '<div class="hd"><button type="button" data-v="x" aria-label="뒤로 가기">‹</button><span>내 카드 보기</span><span></span></div><div class="in">' + (hasE ? '<div class="sg" role="tablist"><button type="button" role="tab" data-v="env">봉투 보기</button><button type="button" role="tab" data-v="card">카드 보기</button></div>' : '') + '<div class="bx" data-b="env"></div><div class="bx" data-b="card"></div><div class="p2"><button type="button" class="sb" data-v="edit">카드 수정하기</button><button type="button" class="go" data-v="x">보내기 ›</button></div></div>';
    document.body.appendChild(d); document.documentElement.style.overflow = 'hidden';
    function show(t) { tab = t; Array.prototype.forEach.call(d.querySelectorAll('.sg button'), function (b) { b.setAttribute('aria-selected', String(b.getAttribute('data-v') === t)); });
      Array.prototype.forEach.call(d.querySelectorAll('.bx'), function (b) { b.style.display = b.getAttribute('data-b') === t ? '' : 'none'; });
      var x = d.querySelector('.bx[data-b=' + t + ']');
      if (t === 'env') { x.innerHTML = '<div></div><p class="nt">봉투를 누르면 카드가 열립니다</p>'; CardEnv.inline(x.firstChild, c, { onopen: function () { if (tab === 'env') { show('card'); } } }); }
      else if (!x.firstChild) { var f = document.createElement('iframe'); f.title = '받는 분이 보는 카드'; f.src = '/card/?c=' + encodeURIComponent(o.cid) + '&view=1&open=1&pv=1&kk=0' + (o.name ? '&n=' + b64(o.name) : ''); x.appendChild(f); } }
    /* 휴대폰 뒤로: 이 창만 닫힘 · 만들기 화면은 뒤로를 스스로 받아 앞 걸음으로 가므로(LF_WAY.back) 여는 동안만 그 길을 이 창 닫기로 바꿔 둠 */
    var H = 0, gone = 0, after = null, WAY = window.LF_WAY, back0 = WAY && WAY.back;
    function off() { if (gone) { return; } gone = 1; d.remove(); document.documentElement.style.overflow = ov; var b = back && back.querySelector('[data-w=view]'); if (b) { b.focus({ preventScroll: true }); } }
    function pop() { window.removeEventListener('popstate', pop); off(); setTimeout(function () { if (WAY) { WAY.back = back0; } if (after) { var f = after; after = null; f(); } }, 0); }
    if (WAY) { WAY.back = function () { off(); return true; }; }
    try { history.pushState({ lfv: 1 }, ''); H = 1; } catch (e) { }
    window.addEventListener('popstate', pop);
    d.addEventListener('click', function (e) { var b = e.target.closest('[data-v]'), v = b && b.getAttribute('data-v'); if (!v) { return; } if (v === 'env' || v === 'card') { show(v); return; } if (v === 'edit') { after = o.edit; } off(); if (H) { history.back(); } else { pop(); } });
    show(tab); d.querySelector('[data-v=x]').focus({ preventScroll: true }); }
  /* 카카오톡으로 바로 보낸 한 분을 명단에도 적음(이 휴대폰에만 · card/send.html 과 같은 자리 lfSend) */
  function sent(cid, t) { try { var a = JSON.parse(localStorage.getItem('lfSend') || '{}') || {}, o = a[cid] || { L: [] }, n = window.LFList ? LFList.to(t) : t, q = o.L.filter(function (x) { return x.t === n; })[0]; if (!q) { q = { t: n, p: '' }; o.L.unshift(q); } q.w = '카카오톡'; q.at = Date.now(); o.at = q.at; a[cid] = o; localStorage.setItem('lfSend', JSON.stringify(a)); } catch (e) { } }
  window.LFWays = { mount: mount, view: view, sent: sent, many: many };
})();
