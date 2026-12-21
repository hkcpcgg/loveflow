/* ★ 현재 버전 ▶ madang.js(마당 식구) · v1.1 · 261221 · 「한 판 더」→「한 번 더」(금지 말) · v1.0 261214 · 그때 그 놀이 · 대표 08:43 「흰둥이 · 누렁이 · 응원하는 친구들 게임마다 · 건조하지 않게 · 활터엔 새」 → 10:08 OK
   놀이마다 마당 식구(친구 셋 · 흰둥이 · 누렁이 · 몇 놀이엔 참새)가 나와 응원함.
   - 「무엇을 걸까요?」 판이 떠 있는 동안 판 위 가장자리에 서서 「누가 이길까?」(놀이 단추는 가리지 않음)
   - 판이 끝나면(놀이판 = noriResult · 골목 놀이 = 끝 판 #pEnd) 이기면 펄쩍 「와아!」 · 지면 「아이고~」 · 비기면 「한 번 더!」
   - 놀이 이름에 따라 덧붙임: 활쏘기 · 투호 · 원판 다트 = 참새 둘(놀라서 날아감) · 운동회 달리기 · 굴렁쇠 · 공 굴리기 = 흰둥이가 같이 달려 지나감 · 윷놀이 = 「모!」 하면 누렁이 벌떡
   - 누르는 곳은 가리지 않음(pointer-events:none) · 소리 없음 · 움직임 줄이기 설정이면 움직이지 않음
   - 놀이판(/nori/ 서른다섯)은 build017.py 가 놀이마다 넣음 · 골목 놀이는 /nori/play/madang.js?v=1 를 script 로 부름 */
(function () {
  if (window.MADANG) return;
  var d = document;
  var css = d.createElement('style');
  css.textContent = ''
    + '.mdg{position:fixed;left:0;right:0;bottom:calc(74px + env(safe-area-inset-bottom,0px));width:min(100%,380px);height:120px;margin:0 auto;z-index:60;pointer-events:none;transform:translateY(140%);transition:transform .35s cubic-bezier(.2,1.3,.4,1)}'
    + '.mdg.on{transform:none}.mdg svg{display:block;width:100%;height:100%;overflow:visible}'
    + '.mdg-in{display:block;width:100%;max-width:300px;height:95px;margin:-4px auto 6px;pointer-events:none}.mdg-in svg{display:block;width:100%;height:100%;overflow:visible}'
    + '.md-b{font:900 15px "Noto Sans KR",system-ui,sans-serif}'
    + '@keyframes mdJ{0%,100%{transform:translateY(0)}45%{transform:translateY(-14px)}}@keyframes mdS{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}'
    + '@keyframes mdT{0%,100%{transform:rotate(-18deg)}50%{transform:rotate(22deg)}}@keyframes mdA{0%,100%{transform:rotate(0)}50%{transform:rotate(-40deg)}}'
    + '@keyframes mdF{0%{transform:translate(0,0)}100%{transform:translate(70px,-90px)}}@keyframes mdR{0%{transform:translateX(-90px)}100%{transform:translateX(440px)}}'
    + '.md-k,.md-d{transform-box:fill-box;transform-origin:50% 100%}.md-tail{transform-box:fill-box;transform-origin:0% 100%;animation:mdT .35s infinite}'
    + '.win .md-k{animation:mdJ .5s ease-in-out infinite}.win .md-d{animation:mdJ .42s ease-in-out infinite}'
    + '.go .md-k{animation:mdJ .7s ease-in-out 2}.go .md-d{animation:mdJ .5s ease-in-out 3}'
    + '.lose .md-k{animation:mdS 1.4s ease-in-out infinite}.lose .md-tail{animation-duration:1.2s}'
    + '.md-arm{transform-box:fill-box;transform-origin:10% 10%}.win .md-arm,.go .md-arm{animation:mdA .5s infinite}'
    + '.md-bird{transform-box:fill-box}.fly .md-bird{animation:mdF 1.1s ease-in forwards}.fly .md-bird:nth-of-type(2){animation-delay:.15s}'
    + '.md-run{animation:mdR 2.2s linear forwards}'
    + '@media (prefers-reduced-motion:reduce){.mdg *,.mdg-in *{animation:none!important}.mdg{transition:none}}';
  d.head.appendChild(css);
  /* 그림 — 놀이판 그림처럼 납작한 색면 · 선 없음 */
  function kid(x, shirt, hair, girl, up) {
    return '<g transform="translate(' + x + ',0)"><g class="md-k">'
      + '<rect x="-9" y="56" width="18" height="24" rx="7" fill="' + shirt + '"/>'
      + '<g transform="rotate(' + (up ? -150 : 18) + ' 9 60)"><rect class="md-arm" x="7" y="58" width="5" height="16" rx="2.5" fill="' + shirt + '"/></g>'
      + '<g transform="rotate(' + (up ? 150 : -18) + ' -9 60)"><rect class="md-arm" x="-12" y="58" width="5" height="16" rx="2.5" fill="' + shirt + '"/></g>'
      + '<rect x="-7" y="78" width="5" height="12" rx="2" fill="#3B3F4A"/><rect x="2" y="78" width="5" height="12" rx="2" fill="#3B3F4A"/>'
      + '<circle cx="0" cy="44" r="12" fill="#F6CDA8"/>'
      + '<path d="M-12 42a12 12 0 0 1 24 0c-6-5-14-6-24 0z" fill="' + hair + '"/>'
      + (girl ? '<circle cx="-12" cy="40" r="4" fill="' + hair + '"/><circle cx="12" cy="40" r="4" fill="' + hair + '"/>' : '')
      + '<circle cx="-4" cy="45" r="1.6" fill="#2E3A46"/><circle cx="4" cy="45" r="1.6" fill="#2E3A46"/><path d="' + (up ? 'M-4 50q4 4 8 0' : 'M-4 52q4-4 8 0') + '" stroke="#B5523B" stroke-width="2" fill="none" stroke-linecap="round"/>'
      + '</g></g>';
  }
  function dog(x, body, ear, flip, white) {
    var sk = white ? ' stroke="#C9C0B2" stroke-width="1.6"' : '';
    return '<g transform="translate(' + x + ',0)' + (flip ? ' scale(-1,1)' : '') + '"><g class="md-d">'
      + '<path class="md-tail" d="M-18 66q-10-8-6-16" stroke="' + (white ? '#E9E3D9' : body) + '" stroke-width="5" fill="none" stroke-linecap="round"/>'
      + '<ellipse cx="-4" cy="72" rx="16" ry="10" fill="' + body + '"' + sk + '/>'
      + '<rect x="-16" y="76" width="5" height="12" rx="2" fill="' + body + '"' + sk + '/><rect x="2" y="76" width="5" height="12" rx="2" fill="' + body + '"' + sk + '/>'
      + '<circle cx="12" cy="60" r="10" fill="' + body + '"' + sk + '/><ellipse cx="20" cy="64" rx="5" ry="4" fill="' + body + '"' + sk + '/>'
      + '<path d="M5 53q-3 10 3 12z" fill="' + ear + '"/><circle cx="14" cy="58" r="1.6" fill="#2E3A46"/><circle cx="24" cy="63" r="1.8" fill="#2E3A46"/>'
      + '</g></g>';
  }
  function birds() { return '<g transform="translate(300,14)"><g class="md-bird"><ellipse cx="0" cy="6" rx="8" ry="6" fill="#8A6A4A"/><circle cx="7" cy="1" r="4.5" fill="#8A6A4A"/><path d="M11 1l4 1-4 1z" fill="#E0A030"/><circle cx="8" cy="0" r="1" fill="#222"/></g></g>'
      + '<g transform="translate(326,22)"><g class="md-bird"><ellipse cx="0" cy="6" rx="7" ry="5" fill="#6E7F8F"/><circle cx="6" cy="2" r="4" fill="#6E7F8F"/><path d="M10 2l4 1-4 1z" fill="#E0A030"/><circle cx="7" cy="1" r="1" fill="#222"/></g></g>'; }
  function bubble(t, x) {
    var w = Math.max(70, t.length * 15 + 22);
    return '<g transform="translate(' + x + ',-14)"><rect x="' + (-w / 2) + '" y="0" width="' + w + '" height="28" rx="14" fill="#fff"/><path d="M-6 27l6 8 6-8z" fill="#fff"/>'
      + '<text class="md-b" x="0" y="19" text-anchor="middle" fill="#7A3520">' + t + '</text></g>';
  }
  function name() { var e = d.querySelector('.top .ttl') || d.querySelector('.top'); return e ? e.textContent.replace(/\s+/g, '') : ''; }
  function svg(mood, t, opt) {
    opt = opt || {}; var up = mood !== 'lose';
    var g = '<svg viewBox="0 -16 380 120" aria-hidden="true"><g class="' + mood + (opt.fly ? ' fly' : '') + '">'
      + '<ellipse cx="190" cy="100" rx="186" ry="7" fill="rgba(122,53,32,.10)"/>'
      + dog(40, '#FFFFFF', '#2E3A46', false, 1)
      + kid(110, '#E5533D', '#3A2A1E', false, up) + kid(160, '#F2B33D', '#2A1E14', true, up) + kid(210, '#3D7FE5', '#3A2A1E', false, up)
      + dog(290, '#D9A441', '#A0702A', true)
      + (opt.birds ? birds() : '')
      + (t ? bubble(t, 160) : '') + '</g>';
    if (opt.run) g += '<g class="md-run">' + dog(0, '#FFFFFF', '#2E3A46', false, 1) + '</g>';
    return g + '</svg>';
  }
  function extra() { var n = name(); return { birds: /활쏘기|투호|다트/.test(n), run: /달리기|굴렁쇠|공굴리기/.test(n) }; }
  var box = null, tm = 0;
  function pop(mood, t, ms) {
    if (!box) { box = d.createElement('div'); box.className = 'mdg'; d.body.appendChild(box); }
    var o = extra(); if (mood !== 'go') o.fly = o.birds;
    box.innerHTML = svg(mood, t, o); clearTimeout(tm);
    requestAnimationFrame(function () { box.classList.add('on'); });
    tm = setTimeout(function () { box.classList.remove('on'); }, ms || 2400);
  }
  function moodOf(r) { var o = r && (r.out || (r.win ? 'win' : 'lose')); return o === 'draw' ? 'draw' : o === 'win' ? 'win' : 'lose'; }
  function say(m, two) { return m === 'win' ? (two ? '와아! 잘한다!' : '와아! 이겼다!') : m === 'draw' ? '한 번 더!' : '아이고~ 한 번 더!'; }
  window.MADANG = { svg: svg, pop: pop };
  /* 놀이판 서른다섯: 결과 · 시작 */
  var nr = window.noriResult;
  if (typeof nr === 'function') window.noriResult = function (r) { try { var m = moodOf(r); pop(m === 'draw' ? 'go' : m, say(m, r && r.opp === '친구'), 2600); } catch (e) {} return nr.apply(this, arguments); };
  /* 「무엇을 걸까요?」 판이 열려 있는 동안 판 위 가장자리에 식구들이 서서 「누가 이길까?」 — 놀이 단추는 가리지 않음 */
  var perch = null;
  setInterval(function () {
    card();
    var sh = d.querySelector('.na-sh.on,.nb-sh.on');
    if (!sh) { if (perch) perch.style.display = 'none'; return; }
    var r = sh.getBoundingClientRect(); if (r.top < 130) { if (perch) perch.style.display = 'none'; return; }
    if (!perch) { perch = d.createElement('div'); perch.className = 'mdg-p'; perch.style.cssText = 'position:fixed;left:0;right:0;margin:0 auto;width:min(100%,340px);height:96px;z-index:95;pointer-events:none'; d.body.appendChild(perch); }
    if (perch.style.display === 'none' || !perch.firstChild) { var o = extra(); perch.innerHTML = svg('go', '누가 이길까?', { birds: o.birds }); }
    perch.style.display = 'block'; perch.style.top = (r.top - 92) + 'px';
  }, 200);
  /* 결과 카드(.ncard)가 열리면 결과 글 바로 아래에 식구들 — 이기면 펄쩍 · 지면 아쉬움 */
  function card() {
    var rs = d.querySelector('.ncard.on .res');
    if (rs && !d.getElementById('mdgCard')) { var r2 = window.__noriLast || {}, m2 = moodOf(r2), e2 = d.createElement('div'); e2.id = 'mdgCard'; e2.className = 'mdg-in'; e2.innerHTML = svg(m2 === 'draw' ? 'go' : m2, say(m2, r2.opp === '친구'), extra()); rs.parentNode.insertBefore(e2, rs.nextSibling); }
  }
  /* 윷놀이: 「모!」 가 뜨면 */
  if (/윷놀이/.test(name())) { var last = ''; setInterval(function () { var t = d.body.innerText.match(/모!|윷!/); var k = t ? t[0] : ''; if (k && k !== last) pop('win', k === '모!' ? '모다 모!' : '윷이야!', 1500); last = k; }, 700); }
  /* 골목 놀이: 끝 판 위에 식구들 */
  function alley() {
    var pe = d.getElementById('pEnd'); if (!pe) return;
    new MutationObserver(function () {
      if (pe.classList.contains('hidden')) return;
      var t = (d.getElementById('endTitle') || {}).textContent || '';
      var m = /내가 이겼|나 승/.test(t) ? 'win' : /비겼/.test(t) ? 'draw' : 'lose';
      var two = !!(window.__nbWho === '친구');
      var e = d.getElementById('mdgIn'); if (!e) { e = d.createElement('div'); e.id = 'mdgIn'; e.className = 'mdg-in'; pe.insertBefore(e, pe.firstChild); }
      e.innerHTML = svg(m === 'draw' ? 'go' : m, say(m, two), {});
    }).observe(pe, { attributes: true, attributeFilter: ['class'] });
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', alley); else alley();
})();
