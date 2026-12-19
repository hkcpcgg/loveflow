/* ★ 현재 버전 ▶ card/howto.js · v2 · 261219 · 총괄 · [대표 15:03 · 15:14 · 15:18] 새 영상(지금 화면 7단계 · 42초 · 손가락 누름 · 작은 소리 — 처음엔 소리 꺼짐) · 제목 「마음 나눔 카드 만들기」(1분 말 뺌) · 옛 영상은 card/video/store/old19_* · [무손] 그 밖 v1 전부
   (이전) card/howto.js · v1 · 261202 · [대표 12월 2일 17시 11분 「카드 영상 잘 만들어 놓은 거 … 카드 쪽에도 붙일 자리 만들고 … 만드는 법 미리 보게」]
   카드 만드는 법 1분 영상(소리 없음 · 큰 자막) 을 띄우는 작은 창.
   쓰는 법: <script src="/card/howto.js?v=1"></script> 뒤 LFHowto.open()
     · 영상: /card/video/howto.mp4 (720×1280 · 62초 · 소리 없음) · 첫 그림 /card/video/howto.jpg
     · SHORTS: 대표님 유튜브 쇼츠 주소가 오면 적음 · 비어 있으면 「유튜브로 보기」 단추를 보이지 않음(안 되는 것은 보이지 않게)
     · 「퍼가기」는 /card/howto/#share(링크 · 홈페이지 붙임 코드 · 한 줄 코드)
     · gtag 있으면 howto_open · howto_end 이름표(어디서 열었는지 from)
   © 2026 사랑흐름 · LFRI™ */
(function () {
  var SHORTS = '';
  var V = '/card/video/howto.mp4?v=2', P = '/card/video/howto.jpg?v=2';   /* v2 · 261219 새 7단계 영상(대표 15:14 · 15:18) · 옛 19단계는 card/video/store/ */
  function tag(n, from) { try { if (window.gtag) gtag('event', n, { from: from || '' }); } catch (e) {} }
  function css() {
    if (document.getElementById('lfhtCss')) return;
    var s = document.createElement('style'); s.id = 'lfhtCss';
    s.textContent = '.lfht{position:fixed;inset:0;z-index:9999;background:rgba(20,16,14,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px}'
      + '.lfht .t{color:#fff;font:800 17px/1.4 "Noto Sans KR",sans-serif;margin:0 0 10px;text-align:center}'
      + '.lfht video{max-height:calc(100vh - 150px);max-width:100%;aspect-ratio:9/16;border-radius:16px;background:#000}'
      + '.lfht .b{display:flex;gap:10px;margin-top:12px}'
      + '.lfht .b a,.lfht .b button{font:800 15px "Noto Sans KR",sans-serif;border-radius:999px;padding:11px 20px;border:0;cursor:pointer;text-decoration:none;white-space:nowrap}'
      + '.lfht .go{background:#B3261E;color:#fff}.lfht .x{background:#fff;color:#1E2B4A}.lfht .yt{background:#fff;color:#B3261E}';
    document.head.appendChild(s);
  }
  function open(from, goHref) {
    css(); tag('howto_open', from);
    var w = document.createElement('div'); w.className = 'lfht'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '마음 나눔 카드 만들기 영상');
    w.innerHTML = '<p class="t">▶ 마음 나눔 카드 만들기</p>'
      + '<video src="' + V + '" poster="' + P + '" controls playsinline muted autoplay preload="metadata"></video>'
      + '<div class="b">' + (goHref ? '<a class="go" href="' + goHref + '">카드 만들기</a>' : '')
      + (SHORTS ? '<a class="yt" href="' + SHORTS + '" target="_blank" rel="noopener">유튜브로 보기</a>' : '')
      + '<a class="yt" href="/card/howto/#share">퍼가기</a><button type="button" class="x">닫기</button></div>';
    document.body.appendChild(w);
    var v = w.querySelector('video');
    v.addEventListener('ended', function () { tag('howto_end', from); });
    function close() { try { v.pause(); } catch (e) {} w.remove(); document.removeEventListener('keydown', esc); }
    function esc(e) { if (e.key === 'Escape') close(); }
    w.querySelector('.x').onclick = close;
    w.onclick = function (e) { if (e.target === w) close(); };
    document.addEventListener('keydown', esc);
  }
  window.LFHowto = { open: open, poster: P, shorts: function () { return SHORTS; } };
})();
