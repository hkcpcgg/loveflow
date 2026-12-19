/* 사랑흐름 공통 부품 · 보내기 단추 둘 (lf/send.js)
 * ★ 현재 버전 ▶ lf/send.js · v0.5 · 261219 · 총괄 · LFSend.feed(그림 카드 · 단톡방용) 더함 · [무손] 그 밖 v0.4 전부
 * (이전) lf/send.js · v0.4 · 2026-12-19 · 총괄 · [대표 13:47 「여러분께 단체로 카톡을 눌러도 복사만 됨」] 카카오 SDK 가 없으면 불러온 뒤 카톡 글 보내기(처음 연 화면에서 SDK 없이 바로 복사로 빠지던 것) · [무손] 그 밖 v0.3 전부
 * (이전) lf/send.js · v0.3 · 2026-12-19 · 총괄 · [대표 11:56 「공유 2번 뜨지 않는지」 · 크로스 체크] text · many 를 한 번 누르면 5초 안 다시 눌러도 한 번 · [무손] 그 밖 v0.2 전부
 * (이전) lf/send.js · v0.2 · 2026-12-18 · 상품 공사 · [대표 12/18 16:59 「여러 명 · 한 명 차이를 설명해 줘야 사람들이 안다」] · 17:05 「밑에 길게 쓰지 말고 단추 속에 짧게」 → 17:12 작은 글자는 금빛 갈색 · 조금 작게 · 「한 명에게」 단추는 바탕을 살짝 다르게 · 단추 안 작은 글자 한 줄: 여러 명 「링크로 · 바로 열림」 · 한 명 「봉투에 담아」 (LFSend.two 를 쓰는 모든 화면 · o.why === false 면 없음)
 * (이전) v0.1 · 2026-12-17 · 상품 공사 · [대표 12/17 16:36 · 16:41 · 총괄-1217-12 · 14]
 *   「여러 명에게 보내기」 = 글과 링크만(그림 없음) · 열면 봉투 없이 바로
 *   「한 명에게 보내기」   = 봉투에 담아 보냄
 *   단추 밑에 설명 글을 붙이지 않음 — 차이는 단추 안 작은 글자 한 줄로만(v0.2)
 *   LFSend.two(상자, { many:함수, one:함수 })
 *   LFSend.many(글, 주소, 끝나면)  휴대폰 = 공유 목록 · 카카오톡 안 = 카카오톡 글 · 컴퓨터 = 복사
 *   LFSend.text(글, 주소, 단추 이름)  카카오톡 글만(그림 없음) · 안 되면 복사
 *   LFSend.hello(보낸 분, 인사말)  「○○입니다」 + 카드 인사말 첫 마디
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  var KEY = '0c7493c2a8668712a43ccb9cf17387c8', MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  function say(m) { var d = document.getElementById('lfsT'); if (!d) { d = document.createElement('div'); d.id = 'lfsT'; d.setAttribute('role', 'status'); document.body.appendChild(d); } d.textContent = m; d.className = 'on'; clearTimeout(d._t); d._t = setTimeout(function () { d.className = ''; }, 2600); }
  function copy(t) {
    function ok() { say('복사했어요 · 대화방에 붙여 넣으세요'); }
    function old() { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) { say('복사하지 못했어요'); } document.body.removeChild(a); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, old); } else { old(); }
  }
  function sdk() { if (window.Kakao || document.getElementById('lfsK') || document.getElementById('lfgK')) { return; } var s = document.createElement('script'); s.id = 'lfsK'; s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; document.head.appendChild(s); }
  var LB = 0; function busy() { var n = Date.now(); if (n - LB < 5000) { return true; } LB = n; return false; }   /* v0.3 한 번 누르면 5초 안 다시 눌러도 한 번(크로스 체크 12/19 · 공유 두 번 뜸) */
  function text(t, u, b) { if (busy()) { return; } text0(t, u, b); }
  function kready(cb) {   /* v0.4 카카오 SDK 가 아직 안 불렸으면 불러서 보냄(대표 13:47 「여러분께 카톡이 복사만 됨」 — 처음 연 화면엔 SDK 가 없었음) */
    if (window.Kakao) { cb(true); return; }   /* SDK 2.x 는 init 뒤에 Share 가 생김 */
    var done = false, s = document.getElementById('lfsK') || document.getElementById('lfgK'); function fin(ok) { if (done) { return; } done = true; cb(ok); }
    if (!s) { s = document.createElement('script'); s.id = 'lfsK'; s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; document.head.appendChild(s); }
    s.addEventListener('load', function () { fin(!!window.Kakao); }); s.addEventListener('error', function () { fin(false); });
    var n = 0, iv = setInterval(function () { if (window.Kakao) { clearInterval(iv); fin(true); } else if (++n > 40) { clearInterval(iv); fin(false); } }, 150);
  }
  function text0(t, u, b) {
    kready(function (ok) {
      if (ok) { try { if (!Kakao.isInitialized()) { Kakao.init(KEY); } Kakao.Share.sendDefault({ objectType: 'text', text: t.slice(0, 190), link: { mobileWebUrl: u, webUrl: u }, buttonTitle: b || '열어 보기' }); return; } catch (e) { } }
      copy(t + '\n' + u);
    });
  }
  function many(t, u, b) {
    if (busy()) { return; }
    if (MOB && navigator.share) { navigator.share({ text: t + '\n' + u })['catch'](function (e) { if (!e || e.name !== 'AbortError') { copy(t + '\n' + u); } }); return; }
    if (MOB && /KAKAOTALK/i.test(navigator.userAgent)) { text0(t, u, b); return; }
    copy(t + '\n' + u);
  }
  function hello(from, msg) {
    var n = String(from || '').replace(/\s*드림$/, '').trim(), L = String(msg || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
    while (L.length > 1 && /(께|에게|,|님)$/.test(L[0])) { L.shift(); }
    var s = ((L.join(' ').match(/^.*?[.!?](?=\s|$)/) || [L.join(' ')])[0] || '').slice(0, 90);
    return (n ? n + '입니다.' + (s ? '\n' : '') : '') + s;
  }
  function css() {
    if (document.getElementById('lfsC')) { return; } var s = document.createElement('style'); s.id = 'lfsC';
    s.textContent = '.lfs2{display:grid;gap:10px}.lfs2 button{min-height:54px;border:0;border-radius:12px;background:#1E4A76;color:#fff;font:800 17px/1.3 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;cursor:pointer;word-break:keep-all}.lfs2.s{grid-template-columns:1fr 1fr;gap:8px}.lfs2.s button{min-height:48px;padding:0 4px;background:#fff;border:1.5px solid #1E4A76;color:#1E4A76;font-size:14.5px}.lfs2 button:focus-visible{outline:3px solid #E3BE74;outline-offset:2px}'
      + ''
      + '.lfs2 button small{display:block;margin-top:3px;font-size:11.5px;font-weight:600;color:#9a6a2e}.lfs2 button.on1{background:#2b5d8f}.lfs2.s button.on1{background:#eef3f9}.lfs2 button.mn small,.lfs2 button.on1 small{color:#e9c98a}.lfs2.s button.mn small,.lfs2.s button.on1 small{color:#9a6a2e}'
      + '#lfsT{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88vw;background:rgba(30,42,58,.94);color:#fff;padding:11px 18px;border-radius:20px;font:600 14px/1.5 sans-serif;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfsT.on{opacity:1}';
    document.head.appendChild(s);
  }
  function two(el, o) {
    css(); sdk(); var w = document.createElement('div'); w.className = 'lfs2' + (o.small ? ' s' : '');
    [['여러 명에게 보내기', o.many, 'mn', '링크로 · 바로 열림'], ['한 명에게 보내기', o.one, 'on1', '봉투에 담아']].forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.className = x[2]; b.innerHTML = x[0] + (o.why === false ? '' : '<small>' + x[3] + '</small>'); b.onclick = x[1]; w.appendChild(b); });
    el.appendChild(w);
    return w;
  }
  function feed(o) {   /* v0.5 그림 카드(단톡방 · 봉투 아님) — 대표 14:40 「글만은 옹색 · 선물권 그림이 따라 붙게」 · SDK 를 불러 보내고 못 하면 글+주소 복사 */
    if (busy()) { return; }
    kready(function (ok) {
      if (ok) { try { if (!Kakao.isInitialized()) { Kakao.init(KEY); } Kakao.Share.sendDefault({ objectType: 'feed', content: { title: o.title, description: String(o.desc || '').slice(0, 190), imageUrl: o.img, imageWidth: 1200, imageHeight: 630, link: { mobileWebUrl: o.url, webUrl: o.url } }, buttons: [{ title: o.b || '열어 보기', link: { mobileWebUrl: o.url, webUrl: o.url } }] }); return; } catch (e) { } }
      copy((o.desc ? o.desc + '\n' : '') + o.url);
    });
  }
  window.LFSend = { two: two, many: many, text: text, feed: feed, hello: hello, copy: copy };
})();
