/* ★ 현재 버전 ▶ card/howto.js · v4.4 · 261229 · 2번 상품창 · 네 칸으로 다시 찍은 영상(대표 12/29 12:41) · [무손] 그 밖 v4.3
   (이전) card/howto.js · v4.3 · 261228 · 2번 상품창 · 선물권 길이 아니면 무료 말이 없는 영상 · 새해 카드로 다시 찍은 영상(43초 · 새해가 맨 앞인 지금 화면) · [무손] 그 밖 v4
   (이전) card/howto.js · v4 · 261219 · 총괄-1219-44 · [마케-1219-23 ② ③] 영상 창을 열면 다른 영상 멈춤 · 휴대폰 뒤로 가기 = 창 닫기 · [무손] 그 밖 v3 전부
   (이전) ★ 현재 버전 ▶ card/howto.js · v3 · 261219 · 총괄 · [대표 15:30 「소리 단추 한 자리 · 일관성」] 소리 단추 = 영상 왼쪽 위 「🔊 소리 켜기」(우리 다른 영상 부품과 같은 자리 · 같은 꼴) · 아래 조작 줄 없앰 · 누르면 멈춤/이어서 · LFHowto.snd(video) 로 다른 화면도 같게 · [무손] 그 밖 v2 전부
   (이전) card/howto.js · v2 · 261219 · 총괄 · [대표 15:03 · 15:14 · 15:18] 새 영상(지금 화면 7단계 · 42초 · 손가락 누름 · 작은 소리 — 처음엔 소리 꺼짐) · 제목 「마음 나눔 카드 만들기」(1분 말 뺌) · 옛 영상은 card/video/store/old19_* · [무손] 그 밖 v1 전부
   (이전) card/howto.js · v1 · 261202 · [대표 12월 2일 17시 11분 「카드 영상 잘 만들어 놓은 거 … 카드 쪽에도 붙일 자리 만들고 … 만드는 법 미리 보게」]
   카드 만드는 법 1분 영상(소리 없음 · 큰 자막) 을 띄우는 작은 창.
   쓰는 법: <script src="/card/howto.js?v=9"></script> 뒤 LFHowto.open()
     · 영상: /card/video/howto.mp4 (720×1280 · 62초 · 소리 없음) · 첫 그림 /card/video/howto.jpg
     · SHORTS: 대표님 유튜브 쇼츠 주소가 오면 적음 · 비어 있으면 「유튜브로 보기」 단추를 보이지 않음(안 되는 것은 보이지 않게)
     · 「퍼가기」는 /card/howto/#share(링크 · 홈페이지 붙임 코드 · 한 줄 코드)
     · gtag 있으면 howto_open · howto_end 이름표(어디서 열었는지 from)
   © 2026 사랑흐름 · LFRI™ */
(function () {
  var SHORTS = '';
  var FREE = /^\/card\/gift\//.test(location.pathname) || /[?&]ev=gift26\b/.test(location.search);   /* v4.3 무료 선물권 말이 나오는 판은 선물권 길에서만 · 누구나 보는 곳은 그 장면을 뺀 판(대표 12/28 19:22) */
  var V = FREE ? '/card/video/howto.mp4?v=5' : '/card/video/howto-open.mp4?v=2', P = '/card/video/howto.jpg?v=5';   /* v2 · 261219 새 7단계 영상(대표 15:14 · 15:18) · 옛 19단계는 card/video/store/ */
  function tag(n, from) { try { if (window.gtag) gtag('event', n, { from: from || '' }); } catch (e) {} }
  function css() {
    if (document.getElementById('lfhtCss')) return;
    var s = document.createElement('style'); s.id = 'lfhtCss';
    s.textContent = '.lfht{position:fixed;inset:0;z-index:9999;background:rgba(20,16,14,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px}'
      + '.lfht .t{color:#fff;font:800 17px/1.4 "Noto Sans KR",sans-serif;margin:0 0 10px;text-align:center}'
      + '.lfht video{max-height:calc(100vh - 150px);max-width:100%;aspect-ratio:9/16;border-radius:16px;background:#000}'
      + '.lfht .b{display:flex;gap:10px;margin-top:12px}'
      + '.lfsb{position:relative;display:inline-block;max-width:100%;line-height:0}.lfsb video{display:block}.lfsn{position:absolute;left:10px;top:10px;border:0;border-radius:999px;background:rgba(0,0,0,.5);color:#fff;font:600 13px/1 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:9px 12px;cursor:pointer;z-index:2}.lfpz{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font:28px/64px sans-serif;text-align:center;cursor:pointer}'
      + '.lfht .b a,.lfht .b button{font:800 15px "Noto Sans KR",sans-serif;border-radius:999px;padding:11px 20px;border:0;cursor:pointer;text-decoration:none;white-space:nowrap}'
      + '.lfht .go{background:#B3261E;color:#fff}.lfht .x{background:#fff;color:#1E2B4A}.lfht .yt{background:#fff;color:#B3261E}';
    document.head.appendChild(s);
  }
  /* v3 · 대표 15:30 「소리 단추는 한 자리에 · 일관성」 — 우리 영상 공통 자리(lf/open-video.js · lf/gift-pop.js 와 같음) = 영상 왼쪽 위 「🔊 소리 켜기 / 🔇 소리 끄기」 · 아래 조작 줄(소리가 숨어 있던 곳) 없앰 · 영상을 누르면 멈춤 · 다시 누르면 이어서 */
  function snd(v) {
    if (!v || v._lfs) { return; } css(); v._lfs = 1; v.removeAttribute('controls'); v.controls = false; v.muted = true;
    var box = document.createElement('div'); box.className = 'lfsb'; v.parentNode.insertBefore(box, v); box.appendChild(v);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'lfsn'; box.appendChild(b);
    var pz = document.createElement('div'); pz.className = 'lfpz'; pz.textContent = '▶'; pz.hidden = true; box.appendChild(pz);
    function paint() { b.textContent = v.muted ? '🔊 소리 켜기' : '🔇 소리 끄기'; }
    b.onclick = function (e) { e.stopPropagation(); v.muted = !v.muted; if (!v.muted) { v.volume = 0.6; } if (v.paused) { v.play().catch(function () {}); } paint(); };
    v.onclick = pz.onclick = function () { if (v.paused || v.ended) { v.play().catch(function () {}); } else { v.pause(); } };
    v.addEventListener('pause', function () { pz.hidden = false; }); v.addEventListener('play', function () { pz.hidden = true; });
    paint(); }
  function open(from, goHref) {
    css(); tag('howto_open', from);
    var w = document.createElement('div'); w.className = 'lfht'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '마음 나눔 카드 만들기 영상');
    w.innerHTML = '<p class="t">▶ 마음 나눔 카드 만들기</p>'
      + '<video src="' + V + '" poster="' + P + '" playsinline muted autoplay preload="metadata"></video>'
      + '<div class="b">' + (goHref ? '<a class="go" href="' + goHref + '">카드 만들기</a>' : '')
      + (SHORTS ? '<a class="yt" href="' + SHORTS + '" target="_blank" rel="noopener">유튜브로 보기</a>' : '')
      + '<a class="yt" href="/card/howto/#share">퍼가기</a><button type="button" class="x">닫기</button></div>';
    document.body.appendChild(w);
    var v = w.querySelector('video'); snd(v);
    /* v4 총괄-1219-44 마케-1219-23 ② 이 창을 열면 화면의 다른 영상은 멈춤(소리 겹침) · 닫으면 그대로 둠 */
    var stop = []; try { document.querySelectorAll('video').forEach(function (o) { if (o !== v && !o.paused) { o.pause(); stop.push(o); } }); } catch (eP) { }
    /* ③ 휴대폰 뒤로 가기 = 이 창 닫기(밖으로 나가지 않음) */
    var hs = false; try { history.pushState({ lfht: 1 }, '', location.href); hs = true; } catch (eH) { }
    function onPop() { close(true); }
    addEventListener('popstate', onPop);
    v.addEventListener('ended', function () { tag('howto_end', from); });
    function close(fromPop) { if (!w.parentNode) { return; } try { v.pause(); } catch (e) {} w.remove(); document.removeEventListener('keydown', esc); removeEventListener('popstate', onPop); if (hs && fromPop !== true) { try { history.back(); } catch (eB) { } } }
    function esc(e) { if (e.key === 'Escape') close(); }
    w.querySelector('.x').onclick = function () { close(); };
    w.onclick = function (e) { if (e.target === w) { close(); } };
    document.addEventListener('keydown', esc);
  }
  window.LFHowto = { open: open, snd: snd, poster: P, shorts: function () { return SHORTS; } };
})();
