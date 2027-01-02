/* 현재 ▶ lf/fold.js · v0.5 · 270102 · 1번 우리창이 짓고 0번 담당에 동의 청함 · [대표 1/2 22:01 「뒤로 버튼 누르면 확 빠져나가고」 「소개 영상은 빙글빙글 돌기만」] ① 손님 결과물 화면(body data-lf-own)은 펼친 칸이 휴대폰 뒤로 단추로 닫힘 ② 펼칠 때 영상 칸(.vid)의 주소를 먼저 지워 영상이 안 나오던 것 · [무손] v0.4 전부 */
/* (이전) v0.4 · 261219 · 총괄-1219-49 · 펼치기 · 접기 글을 화면 말에 맞춤(한국어 · English · 中文) · [무손] v0.3 전부 */
/* ★loveflow lf/fold.js · 261212 11:40 · 총괄이 uriyagi lf/fold.js v0.3(우리 이야기 · 펼치면 그 칸이 화면 안으로 · 하나씩 펼침)을 글자 그대로 옮김 · 지금까지 loveflow 는 v0.1 에 멈춰 두 사이트가 달랐음(대표 11:07 「어디는 옛판 · 어디는 새판」) · 원본 하나 규칙: 앞으로 이 파일이 원본 · uriyagi 는 https://www.loveflow.ai.kr/lf/fold.js 를 부름 */
/* [우리이야기 → 공통 부품 후보] lf/fold.js · v0.3 · 261212 (펼치면 그 칸이 화면 안으로 부드럽게 · 손님 길 표준 v1 단추 규칙 1 · 총괄 지침 3-1 ④) · v0.2 · 261210 (하나씩 펼침 · 펼치면 재생) · v0.1 · 261203
 * 받는 분 화면 「대표 창 하나 + 나머지는 누르면 펼침」 (대표님 12월 3일 13시 46분 · 소통 대장 510 · 512번)
 *   명함 · 모바일 홈 · 받는 카드 · 놀이 · 홍보 페이지 어디서나 같은 꼴로 쓰게 지음 · 각 방은 표시만 붙임(부품 안은 고치지 않음)
 *
 * 쓰는 법:
 *   펼칠 칸 겉에  data-fold="칸 이름"  (덧붙임 data-fold-sub="한 줄 설명" · 처음부터 펼침은 data-fold-open)
 *   <script src="/lf/fold.js?v=0.1" defer></script>   (사랑흐름 쪽은 총괄이 옮긴 뒤 절대 주소)
 *   대표 창(늘 보이는 것)에는 아무것도 붙이지 않음 → 그대로 보임
 *   칸 안 글자색은 그 화면 글자색을 따름(currentColor) · 바탕은 옅은 겹침
 *
 * 하는 일: data-fold 칸을 「이름 한 줄 단추」로 접음 · 누르면 그 칸만 펼침 · 다시 누르면 접음
 *          펼칠 때 칸 안 그림 · 영상이 data-src 를 쓰면 그때 불러옴(가벼움)
 * 바꾸지 않는 것: 값 없음 · 한 화면에 펼침 칸이 몇 개든 처음엔 모두 접힘(data-fold-open 만 예외)
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.getElementById('lffCss')) return;
    var s = document.createElement('style'); s.id = 'lffCss';
    s.textContent = ''
      + '.lff{margin:10px 14px 0;border-radius:14px;background:rgba(127,127,127,.10);overflow:hidden}'
      + '.lff>button{display:flex;align-items:center;gap:10px;width:100%;border:0;background:none;color:inherit;font:inherit;text-align:left;padding:14px 16px;cursor:pointer;-webkit-tap-highlight-color:transparent}'
      + '.lff>button b{flex:1;font-size:15.5px}.lff>button small{display:block;font-weight:400;font-size:12.5px;opacity:.75;margin-top:2px}'
      + '.lff>button i{font-style:normal;font-size:12.5px;font-weight:700;opacity:.8;white-space:nowrap}'
      + '.lff{scroll-margin-top:70px}.lff>div{display:none;padding:0 0 12px}.lff.on>div{display:block}'
      + '.lff>div>.sec:first-child,.lff>div>*:first-child{margin-top:0}';
    document.head.appendChild(s);
  }
  function wake(box) {
    [].forEach.call(box.querySelectorAll('[data-src]:not(.vid)'), function (e) { e.setAttribute('src', e.getAttribute('data-src')); e.removeAttribute('data-src'); });
    try { window.dispatchEvent(new Event('resize')); } catch (x) {}
  }
  /* v0.2 · 261210 · 대표 「하나씩 펼치고 닫고」: body 에 data-fold-one 이 있으면 하나를 펼칠 때 나머지는 닫힘 · data-fold-play 칸은 펼치는 순간 영상 재생 · 닫히면 영상 멈춤 */
  /* ★v0.4 · 261219 · 총괄-1219-49 · 우리-1219-23 ③ — 「펼치기 · 접기」를 화면 말(html lang)에 맞춤 · English · 中文 을 고르면 접힌 칸 글도 바로 바뀜 */
  var WD = { ko: ['펼치기 ▾', '접기 ▴'], en: ['Show ▾', 'Hide ▴'], zh: ['展开 ▾', '收起 ▴'] };
  function W(on) { var l = (document.documentElement.lang || 'ko').slice(0, 2); return (WD[l] || WD.ko)[on ? 1 : 0]; }
  function relabel() { [].forEach.call(document.querySelectorAll('.lff>button>i'), function (i) { var t = W(i.parentNode.parentNode.classList.contains('on')); if (i.textContent !== t) i.textContent = t; }); }
  try { new MutationObserver(relabel).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); } catch (x) {}
  function stop(box) { [].forEach.call(box.querySelectorAll('video'), function (v) { try { v.pause(); } catch (x) {} }); }
  function shut(o) { o.classList.remove('on'); var bb = o.firstChild; bb.setAttribute('aria-expanded', 'false'); bb.lastChild.textContent = W(false); stop(o); }
  function fold(el) {
    if (el.getAttribute('data-fold-done')) return;
    el.setAttribute('data-fold-done', '1');
    var t = el.getAttribute('data-fold') || '더 보기', sub = el.getAttribute('data-fold-sub') || '', open = el.hasAttribute('data-fold-open');
    var w = document.createElement('section'); w.className = 'lff' + (open ? ' on' : '');
    w.innerHTML = '<button type="button" aria-expanded="' + (open ? 'true' : 'false') + '"><b>' + esc(t) + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</b><i>' + W(open) + '</i></button><div></div>';
    el.parentNode.insertBefore(w, el); w.lastChild.appendChild(el);
    var b = w.firstChild;
    b.onclick = function () { var on = !w.classList.contains('on');
      if (on && document.body.hasAttribute('data-fold-one')) { [].forEach.call(document.querySelectorAll('.lff.on'), function (o) { if (o !== w) shut(o); }); }
      w.classList.toggle('on', on); b.setAttribute('aria-expanded', on ? 'true' : 'false'); b.lastChild.textContent = W(on);
      if (on) { wake(w); setTimeout(function () { var r = w.getBoundingClientRect(), H = window.innerHeight || 700; if (r.top < 60 || r.bottom > H) { try { w.scrollIntoView({ behavior: 'smooth', block: 'start' }); } catch (x) { w.scrollIntoView(); } } }, 60); if (el.hasAttribute('data-fold-play')) { var p = w.querySelector('.play'); if (p) { try { p.click(); } catch (x) {} } } } else { stop(w); } };
    if (open) wake(w);
  }
  /* ★v0.5 펼친 칸은 뒤로 단추로 닫힘 · 모바일 홈(card/pkg.js)은 제 것(hmF)이 있어 건드리지 않음 */
  function back() {
    if (!document.body.hasAttribute('data-lf-own') || window.__lffBack) return; window.__lffBack = 1;
    var own = function () { return history.state && history.state.lff; }, any = function () { return document.querySelector('.lff.on,details.ez[open]'); }, mute = false;
    document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('.lff>button,details.ez>summary') : null; if (!b) return;
      setTimeout(function () { if (history.state && history.state.hmF) return;
        if (any()) { if (!own()) { try { history.pushState({ lff: 1 }, '', location.href); } catch (x) {} } } else if (own()) { mute = true; history.back(); } }, 30); });
    window.addEventListener('popstate', function () { if (mute) { mute = false; return; } if (own() || (history.state && history.state.hmF)) return; [].forEach.call(document.querySelectorAll('.lff.on'), shut); [].forEach.call(document.querySelectorAll('details.ez[open]'), function (d) { d.open = false; }); });
  }
  function run() { css(); back(); [].forEach.call(document.querySelectorAll('[data-fold]'), fold); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
  window.LFFold = { run: run, ver: '0.5' };
})();
