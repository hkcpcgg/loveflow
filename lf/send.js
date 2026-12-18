/* 사랑흐름 공통 부품 · 보내기 단추 둘 (lf/send.js)
 * ★ 현재 버전 ▶ lf/send.js · v0.2 · 2026-12-18 · 상품 공사 · [대표 12/18 16:59 「여러 명 · 한 명 차이를 설명해 줘야 사람들이 안다」] 단추 바로 밑에 작은 「무엇이 달라요? ▾」 한 줄 · 누르면 단추 밑에 두 칸으로 차이 · 받는 것은 같아요 (LFSend.two 를 쓰는 모든 화면에 함께 · o.why === false 면 안 보임)
 * (이전) v0.1 · 2026-12-17 · 상품 공사 · [대표 12/17 16:36 · 16:41 · 총괄-1217-12 · 14]
 *   「여러 명에게 보내기」 = 글과 링크만(그림 없음) · 열면 봉투 없이 바로
 *   「한 명에게 보내기」   = 봉투에 담아 보냄
 *   단추 밑에 설명 글을 늘 붙여 두지 않음 — 차이는 접힌 「무엇이 달라요? ▾」를 눌렀을 때만(v0.2)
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
  function text(t, u, b) {
    try { if (window.Kakao) { if (!Kakao.isInitialized()) { Kakao.init(KEY); } Kakao.Share.sendDefault({ objectType: 'text', text: t.slice(0, 190), link: { mobileWebUrl: u, webUrl: u }, buttonTitle: b || '열어 보기' }); return; } } catch (e) { }
    copy(t + '\n' + u);
  }
  function many(t, u, b) {
    if (MOB && navigator.share) { navigator.share({ text: t + '\n' + u })['catch'](function (e) { if (!e || e.name !== 'AbortError') { copy(t + '\n' + u); } }); return; }
    if (MOB && /KAKAOTALK/i.test(navigator.userAgent)) { text(t, u, b); return; }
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
      + '.lfsW{all:unset;display:block;margin:8px auto 0;padding:4px 10px;font:600 13.5px/1.4 -apple-system,"Noto Sans KR",sans-serif;color:#6b5a45;cursor:pointer;text-align:center}.lfsW em{font-style:normal;display:inline-block;transition:transform .2s}.lfsW[aria-expanded="true"] em{transform:rotate(180deg)}'
      + '.lfsD{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 0}.lfsD[hidden]{display:none}.lfsD div{background:#f6f1e8;border-radius:10px;padding:9px 8px;font:500 13px/1.5 -apple-system,"Noto Sans KR",sans-serif;color:#3a3a3a;text-align:center;word-break:keep-all}.lfsD b{display:block;color:#1E4A76;font-size:13.5px;margin:0 0 2px}.lfsD p{grid-column:1/3;margin:0;text-align:center;font:600 13px/1.4 sans-serif;color:#8a5530}'
      + '#lfsT{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88vw;background:rgba(30,42,58,.94);color:#fff;padding:11px 18px;border-radius:20px;font:600 14px/1.5 sans-serif;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfsT.on{opacity:1}';
    document.head.appendChild(s);
  }
  function two(el, o) {
    css(); sdk(); var w = document.createElement('div'); w.className = 'lfs2' + (o.small ? ' s' : '');
    [['여러 명에게 보내기', o.many, 'mn'], ['한 명에게 보내기', o.one, 'on1']].forEach(function (x) { var b = document.createElement('button'); b.type = 'button'; b.className = x[2]; b.textContent = x[0]; b.onclick = x[1]; w.appendChild(b); });
    el.appendChild(w);
    if (o.why !== false) {   /* v0.2 차이는 접어 두고 누르면 보임 */
      var q = document.createElement('button'), d = document.createElement('div'); q.type = 'button'; q.className = 'lfsW'; q.setAttribute('aria-expanded', 'false'); q.innerHTML = '무엇이 달라요? <em>▾</em>';
      d.className = 'lfsD'; d.hidden = true; d.innerHTML = '<div><b>여러 명에게</b>단톡방 · 밴드에 링크로<br>열면 바로 보여요</div><div><b>한 명에게</b>봉투에 담아 한 분께<br>받는 분이 봉투를 열어요</div><p>받는 것은 같아요</p>';
      q.onclick = function () { var on = d.hidden; d.hidden = !on; q.setAttribute('aria-expanded', on ? 'true' : 'false'); };
      el.appendChild(q); el.appendChild(d);
    }
    return w;
  }
  window.LFSend = { two: two, many: many, text: text, hello: hello, copy: copy };
})();
