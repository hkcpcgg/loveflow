/* ★ 현재 버전 ▶ lf/open-video.js · v1.0 · 261218 19:50 · 총괄 · 공통 부품 「봉투를 열면 영상이 음악과 함께 펼쳐짐」
   [대표 12/18 19:27 「띵동 하고 열었더니 음악이 나오고 영상이 쫙 펼쳐져야 감동」 · 19:40 「전체 부품으로」]
   쓰는 법(어느 상품이든 받는 화면 맨 위 한 자리):
     <div id="lfOV"></div>
     <script src="/lf/open-video.js?v=1"></script>
     <script>LFOpenVideo.mount('lfOV', { src: '영상 주소', poster: '첫 장면 그림', bare: false, tag: 'lf_gift' });</script>
   + 봉투(원본 CardEnv.cover)를 누른 그 손으로 영상을 소리와 함께 틂(휴대폰은 누른 순간에만 소리 허락) · 화면 맨 위로 올림
   + bare: true(봉투 없이 바로 여는 주소) = 소리 없이 돌고 「🔊 소리 켜기」
   + 덮는 창이 아니라 화면에 붙은 영상 · 끝나면 「↺ 다시 보기」 · 영상을 누르면 멈춤 / 다시
   + 뒤로 가기: 영상이 돌기 시작하면 한 칸을 막아 둠 › 처음 뒤로 = 영상 멈추고 아래 내용으로 · 한 번 더 = 그때 나감
   + 봉투 그림 · 소리는 원본(card/env.js · card/pack.js) 그대로 · 여기서 봉투를 그리지 않음(실수 목록 41 ~ 43)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  if (window.LFOpenVideo) { return; }
  var CSS = '.lfov{position:relative;margin:0 0 16px;border-radius:16px;overflow:hidden;background:#7a1a1a;box-shadow:0 10px 26px rgba(90,20,20,.25)}'
    + '.lfov video{display:block;width:100%;aspect-ratio:9/16;max-height:78vh;object-fit:cover;background:#7a1a1a}'
    + '.lfov .s,.lfov .r{position:absolute;left:10px;top:10px;border:0;border-radius:999px;background:rgba(0,0,0,.5);color:#fff;font-weight:600;font-size:13px;line-height:1;font-family:inherit;padding:9px 12px;cursor:pointer}'
    + '.lfov .r{left:auto;right:10px}';
  function mount(id, o) {
    var h = typeof id === 'string' ? document.getElementById(id) : id; if (!h || !o || !o.src) { return null; }
    if (!document.getElementById('lfovCss')) { var st = document.createElement('style'); st.id = 'lfovCss'; st.textContent = CSS; document.head.appendChild(st); }
    h.className = (h.className ? h.className + ' ' : '') + 'lfov';
    h.innerHTML = '<video playsinline preload="auto"' + (o.poster ? ' poster="' + o.poster + '"' : '') + ' src="' + o.src + '"></video><button type="button" class="s" hidden>🔊 소리 켜기</button><button type="button" class="r" hidden>↺ 다시 보기</button>';
    var v = h.querySelector('video'), sb = h.querySelector('.s'), rb = h.querySelector('.r'), on = false, held = false;
    function tag(step, x) { try { if (window.gtag && o.tag) { var p = { step: step }; if (x) { for (var k in x) { p[k] = x[k]; } } gtag('event', o.tag, p); } } catch (e) { } }
    function play(withSound) {
      if (on && !withSound) { return; } on = true;
      try { v.muted = !withSound; v.currentTime = 0; var pr = v.play(); if (pr && pr.catch) { pr.catch(function () { v.muted = true; sb.hidden = false; try { v.play(); } catch (e) { } }); } } catch (e) { }
      sb.hidden = withSound ? true : false; rb.hidden = true;
      try { h.scrollIntoView({ block: 'start' }); } catch (e) { }
      tag('video_top', { snd: withSound ? 1 : 0 });
    }
    document.addEventListener('click', function (e) { var t = e.target; if (t && t.closest && t.closest(o.envSel || '.cenv .env, .cenv .sk')) { play(true); } }, true);
    sb.onclick = function () { play(true); };
    rb.onclick = function () { play(true); };
    v.addEventListener('ended', function () { rb.hidden = false; });
    v.addEventListener('click', function () { if (v.paused) { try { v.play(); } catch (e) { } } else { v.pause(); } });
    v.addEventListener('playing', function () { if (held) { return; } held = true; try { history.pushState({ lfOV: 1 }, '', location.href); } catch (e) { } });
    addEventListener('popstate', function () { if (!held) { return; } held = false; try { v.pause(); } catch (e) { } rb.hidden = false; var n = h.nextElementSibling; try { if (n) { n.scrollIntoView({ behavior: 'smooth', block: 'start' }); } } catch (e) { } });
    if (o.bare) { play(false); }
    return { play: play, el: v };
  }
  window.LFOpenVideo = { mount: mount, ver: '1.0' };
})();
