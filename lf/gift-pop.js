/* ★ 현재 버전 ▶ lf/gift-pop.js · v1.1 · 261225 · 총괄 · 12/26 0시부터 새해 영상(promo-ny) · 1월 15일 밤 12시 뒤 저절로 안 뜸 · [무손] 그 밖 v1.0 전부
   (이전) lf/gift-pop.js · v1.0 · 261218 18:10 · 총괄 · [대표 17:58 「메인 홈에 팝업으로 · 거기서 사람들이 카드 받아갈 수 있게」]
   사랑흐름 첫 화면에 「모바일 마음카드 선물권」 홍보 영상(12월 14일 대표 OK · 12.5초 · 흰 포인세티아 봉투 · 종소리) 작은 창.
   + 가운데 작은 창 · 영상은 소리 없이 저절로 돎(휴대폰 규칙) · 「🔊 소리 켜기」를 누르면 처음부터 소리와 함께
   + 「🎁 선물권 받기 ›」 = /card/gift/?from=pop (들어온 곳 pop 으로 셈)
   + 닫기 ✕ · 바탕 누름 · 휴대폰 뒤로 가기 = 창만 닫힘(lf/stay.js 규칙) · 「오늘 하루 보지 않기」
   + 12월 25일 24시가 지나면 저절로 안 뜸 · ?gpop=1 이면 날짜 · 하루 보지 않기와 상관없이 뜸(점검용)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  if (window.LFGiftPop) { return; }
  var q = location.search, force = /[?&]gpop=1/.test(q), NY = Date.now() >= new Date('2026-12-26T00:00:00+09:00').getTime(), END = new Date('2027-01-16T00:00:00+09:00').getTime(), KEY = 'lf_gpop_day';
  if (/[?&](xpop|gpop)=0/.test(q) || /[?&]xpop=1/.test(q)) { return; }
  if (!force) {
    if (Date.now() >= END) { return; }
    try { if (localStorage.getItem(KEY) === new Date().toDateString()) { return; } } catch (e) { }
  }
  var V = NY ? '/card/gift/v/promo-ny.mp4?v=1' : '/card/gift/v/promo.mp4?v=1', P = NY ? '/card/gift/v/promo-ny.jpg?v=1' : '/card/gift/v/promo.jpg?v=1', GO = NY ? '/card/home.html?from=pop' : '/card/gift/?from=pop';   /* v1.2 새해부터 메인은 카드 홍보만 · 선물권 · 무료 말 없음 */
  function tag(s) { try { if (window.gtag) { gtag('event', 'lf_gift', { step: s, from: 'pop' }); } } catch (e) { } }
  var CSS = '#lfgp{position:fixed;inset:0;z-index:9990;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(12,18,28,.55);opacity:0;transition:opacity .3s}'
    + '#lfgp.on{opacity:1}'
    + '#lfgp .bx{position:relative;width:min(340px,86vw);background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 18px 50px rgba(0,0,0,.4)}'
    + '#lfgp video{display:block;width:100%;aspect-ratio:9/16;max-height:62vh;object-fit:cover;background:#7a1a1a}'
    + '#lfgp .x{position:absolute;right:8px;top:8px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(0,0,0,.45);color:#fff;font-size:18px;line-height:36px;cursor:pointer;z-index:2}'
    + '#lfgp .snd{position:absolute;left:8px;top:8px;border:0;border-radius:999px;background:rgba(0,0,0,.45);color:#fff;font:600 13px/1 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:9px 12px;cursor:pointer;z-index:2}'
    + '#lfgp .ft{padding:12px 14px 12px}'
    + '#lfgp .go{display:block;text-align:center;background:#B52E2A;color:#fff;text-decoration:none;font:800 16.5px/1 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;padding:15px 10px;border-radius:12px}'
    + '#lfgp .sm{display:block;margin:10px auto 0;border:0;background:none;color:#667085;font:13px -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;cursor:pointer}';
  var PIC = '<style>#lfgp .ny{padding:40px 16px 6px;background:#FFFCF7;text-align:center;color:#1E4A76;font-family:"Noto Sans KR",sans-serif}#lfgp .ny h2{margin:0 0 4px;font-size:22px;line-height:1.35;word-break:keep-all}#lfgp .ny p{margin:0 0 14px;font-size:15px;color:#4A525C}#lfgp .ny div{display:flex;gap:8px}#lfgp .ny img{flex:1;min-width:0;width:0;aspect-ratio:2/3;object-fit:cover;border-radius:10px;display:block}#lfgp.nyp .x{background:#EEE7DA;color:#1E4A76}#lfgp.nyp .go{background:#1E4A76}</style><div class="ny"><h2>2027 새해 인사,<br>카드로 전해 보세요</h2><p>그림을 고르고 인사말을 쓰면 완성돼요</p><div><img src="/newyear/img/ny_46.jpg" alt="해돋이를 보는 남매"><img src="/newyear/img/ny_50.jpg" alt="세배하는 남매"><img src="/newyear/img/ny_09.jpg" alt="해 뜨는 언덕의 양"></div></div>';
  function show() {
    if (document.getElementById('lfgp')) { return; }
    var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
    var o = document.createElement('div'); o.id = 'lfgp'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-label', '모바일 마음카드 선물권');
    if (NY) { o.className = 'nyp'; o.setAttribute('aria-label', '새해 카드'); }
    o.innerHTML = '<div class="bx"><button type="button" class="x" aria-label="닫기">✕</button>' + (NY ? PIC : '<button type="button" class="snd">🔊 소리 켜기</button>'
      + '<video muted autoplay loop playsinline preload="auto" poster="' + P + '" src="' + V + '"></video>')
      + '<div class="ft"><a class="go" href="' + GO + '">' + (NY ? '새해 카드 만들기 ›' : '🎁 무료 선물권 받기 ›') + '</a><button type="button" class="sm">오늘 하루 보지 않기</button></div></div>';
    document.body.appendChild(o); requestAnimationFrame(function () { o.classList.add('on'); }); tag('pop_show');
    var v = o.querySelector('video'), pushed = false, gone = false;
    try { var pr = v && v.play(); if (pr && pr.catch) { pr.catch(function () { }); } } catch (e) { }
    function close(byBack) { if (gone) { return; } gone = true; try { if (v) { v.pause(); } } catch (e) { } o.classList.remove('on'); setTimeout(function () { o.remove(); }, 300); if (pushed && !byBack) { pushed = false; try { history.back(); } catch (e) { } } }
    try { history.pushState({ lfGpop: 1 }, '', location.href); pushed = true; } catch (e) { }
    addEventListener('popstate', function () { if (pushed && !gone) { pushed = false; close(true); } });
    o.querySelector('.x').onclick = function () { tag('pop_close'); close(); };
    o.onclick = function (e) { if (e.target === o) { close(); } };
    if (v) { o.querySelector('.snd').onclick = function () { try { v.muted = false; v.currentTime = 0; v.play(); } catch (e) { } this.style.display = 'none'; tag('pop_sound'); }; }
    o.querySelector('.sm').onclick = function () { try { localStorage.setItem(KEY, new Date().toDateString()); } catch (e) { } close(); };
    o.querySelector('.go').onclick = function () { tag('pop_go'); pushed = false; };
  }
  window.LFGiftPop = { show: show, ver: '1.2' };
  function start() { setTimeout(show, force ? 300 : 1200); }
  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', start); } else { start(); }
})();
