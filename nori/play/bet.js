/* ★ 현재 버전 ▶ nori/play/bet.js · v1.1 · 261218 · 총괄-1218-07 ③ : 「무엇을 걸까요?」 창이 열린 채 휴대폰 뒤로 가기 = 창만 닫힘(화면 밖으로 안 나감) · 닫기 · 시작! 으로 닫으면 막아 둔 한 칸을 조용히 걷음 · 놀이판 안(iframe)에서도 같음
   (이전) v1.0 · 261214 · 그때 그 놀이 · 대표 08:43 「어제 지은 놀이는 딱밤 맞기가 안 나와 · 겨루기까지만」 → 대표 10:08 OK
   골목 놀이 여섯(/nori/play/*)에 놀이판과 같은 「무엇을 걸까요?」 판을 붙임.
   - 「○○ 사장님과 겨루기」 · 「친구와 폰 하나로」를 누르면 먼저 이 판이 뜸 → 「시작!」 을 누르면 원래 놀이가 시작
   - 고른 것은 놀이판과 같은 열쇠(localStorage nori-bet)에 남음 → 다음에 열어도 그대로
   - 위 알약 줄에 「걸린 것 · 👉 딱밤 3대」 · 끝 판(#pEnd)에 누가 맞는지 한 줄
   - 「진짜 때리기」는 화면에선 안 됨(놀이판과 같은 말)
   쓰는 법: body 끝에 /nori/play/bet.js?v=1 를 script 로 부름 (#btnStart · #btnTwo · #pIntro · #pEnd · #endTitle · .chips 가 있는 쪽) */
(function () {
  var d = document;
  var BETS = { ttak: { i: '👉', n: '딱밤 3대', s: '이마에 딱!' }, kkul: { i: '✊', n: '꿀밤 3대', s: '머리에 콩!' }, indian: { i: '🙌', n: '인디언밥', s: '등짝 따다닥 밥!' }, none: { i: '🎁', n: '선물만', s: '벌칙 없이' } };
  var BET = 'ttak'; try { BET = localStorage.getItem('nori-bet') || 'ttak'; if (!BETS[BET]) BET = 'ttak'; } catch (e) {}
  var ok = false, who = '', pass = null;
  var css = d.createElement('style');
  css.textContent = ''
    + '.nb-dim{position:fixed;inset:0;z-index:90;background:rgba(28,29,33,.32);opacity:0;visibility:hidden;transition:opacity .2s}.nb-dim.on{opacity:1;visibility:visible}'
    + '.nb-sh{position:fixed;left:0;right:0;bottom:0;z-index:91;max-width:480px;margin:0 auto;max-height:92%;overflow:auto;background:#fff;border-radius:24px 24px 0 0;padding:16px 14px calc(14px + env(safe-area-inset-bottom,0px));box-sizing:border-box;transform:translateY(105%);transition:transform .22s ease;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1C1D21}.nb-sh.on{transform:none}'
    + '.nb-sh h3{margin:0 0 2px;text-align:center;font-size:18px;font-weight:900}.nb-sh .sub{margin:0 0 12px;text-align:center;font-size:12.5px;color:#5F6670}'
    + '.nb-b{display:grid;grid-template-columns:1fr 1fr;gap:8px}.nb-b button{border:0;border-radius:14px;background:#EEF2F7;padding:10px 6px;font:inherit;font-weight:800;font-size:14px;color:#1C1D21;cursor:pointer}'
    + '.nb-b button i{display:block;font-style:normal;font-size:26px;line-height:1.2}.nb-b button small{display:block;font-size:11.5px;font-weight:600;color:#5F6670;margin-top:1px}'
    + '.nb-b button.on{background:#2D63E2;color:#fff}.nb-b button.on small{color:#DCE6FF}'
    + '.nb-b .real{grid-column:1/-1;display:flex;align-items:center;justify-content:center;gap:8px;padding:9px}.nb-b .real i{font-size:22px}.nb-b .real small{margin:0}'
    + '.nb-b .real.nope{animation:nbno .35s}@keyframes nbno{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}'
    + '.nb-go{display:block;width:100%;margin-top:12px;border:0;border-radius:999px;background:#1E4A76;color:#fff;font:inherit;font-size:17px;font-weight:900;padding:14px;cursor:pointer}'
    + '.nb-end{margin:4px 0 10px;text-align:center;font-size:15.5px;font-weight:900;color:#7A3520;background:#FFF4E5;border-radius:14px;padding:9px 10px}'
    + '@media (max-height:620px){.nb-b button small{display:none}.nb-b button{padding:8px 6px}.nb-b button i{font-size:22px}}';
  d.head.appendChild(css);
  var dim = d.createElement('div'); dim.className = 'nb-dim';
  var sh = d.createElement('div'); sh.className = 'nb-sh'; sh.setAttribute('role', 'dialog'); sh.setAttribute('aria-label', '무엇을 걸까요');
  sh.innerHTML = '<h3>무엇을 걸까요?</h3><p class="sub">진 쪽이 맞아요</p><div class="nb-b">'
    + ['ttak', 'kkul', 'indian', 'none'].map(function (k) { var B = BETS[k]; return '<button type="button" data-b="' + k + '"><i>' + B.i + '</i>' + B.n + '<small>' + B.s + '</small></button>'; }).join('')
    + '<button type="button" class="real" data-b="real"><i>💥</i>진짜 때리기<small>현장에서 직접!</small></button></div><button type="button" class="nb-go">시작!</button>';
  function paint() { [].forEach.call(sh.querySelectorAll('[data-b]'), function (b) { b.classList.toggle('on', b.getAttribute('data-b') === BET); }); chip(); }
  function chip() { var c = d.querySelector('.chips'); if (!c) return; var e = d.getElementById('nbChip'); if (!e) { e = d.createElement('span'); e.id = 'nbChip'; c.insertBefore(e, c.firstChild); } e.textContent = '걸린 것 · ' + BETS[BET].i + ' ' + BETS[BET].n; }
  sh.querySelector('.nb-b').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.getAttribute('data-b') === 'real') { b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); var sm = b.querySelector('small'); if (!sm._o) sm._o = sm.textContent; sm.textContent = '화면에선 안 돼요 😆 다복 사장님께 직접!'; clearTimeout(sm._t); sm._t = setTimeout(function () { sm.textContent = sm._o; }, 2000); return; }
    BET = b.getAttribute('data-b'); try { localStorage.setItem('nori-bet', BET); } catch (x) {} paint();
  });
  /* v1.1 뒤로 가기 지킴: 창을 열 때 한 칸을 쌓고, 뒤로 가기가 오면 창만 닫음 · 손으로 닫으면 쌓은 칸을 조용히 되돌림 */
  var held = 0, quiet = 0;
  function open() { paint(); dim.classList.add('on'); sh.classList.add('on'); if (!held) { try { history.pushState({ nbBet: 1 }, ''); held = 1; } catch (x) { held = 0; } } }
  function close(byBack) { dim.classList.remove('on'); sh.classList.remove('on'); if (held && byBack !== true) { held = 0; quiet = 1; try { history.back(); } catch (x) { quiet = 0; } } else { held = 0; } }
  window.addEventListener('popstate', function (e) { if (quiet) { quiet = 0; e.stopImmediatePropagation(); return; } if (held && sh.classList.contains('on')) { e.stopImmediatePropagation(); close(true); } }, true);
  dim.addEventListener('click', function () { close(); });
  sh.querySelector('.nb-go').addEventListener('click', function () { close(); ok = true; if (pass) { var p = pass; pass = null; p.click(); } });
  function hook(id, nm) {
    var b = d.getElementById(id); if (!b) return;
    b.addEventListener('click', function (e) { if (ok) { who = nm(); return; } e.preventDefault(); e.stopImmediatePropagation(); pass = b; open(); }, true);
  }
  function boss() { var b = d.getElementById('btnStart'); var t = b ? b.textContent.replace(/^[^가-힣A-Za-z0-9]+/, '').replace(/과\s*겨루기.*$|와\s*겨루기.*$/, '').trim() : ''; return t || '다복 사장님'; }
  hook('btnStart', boss); hook('btnTwo', function () { return '친구'; });
  /* 첫 안내판이 다시 보이면(다른 상대 고르기) 다음 판에 다시 묻기 · 「다시 하기」는 같은 걸린 것으로 이어 감 */
  var pi = d.getElementById('pIntro'), pe = d.getElementById('pEnd');
  if (pi) new MutationObserver(function () { if (!pi.classList.contains('hidden')) ok = false; }).observe(pi, { attributes: true, attributeFilter: ['class'] });
  if (pe) new MutationObserver(function () {
    if (pe.classList.contains('hidden')) return;
    var t = (d.getElementById('endTitle') || {}).textContent || '', line = d.getElementById('nbEnd');
    if (!line) { line = d.createElement('div'); line.id = 'nbEnd'; line.className = 'nb-end'; var sub = d.getElementById('endSub'); (sub && sub.parentNode === pe) ? pe.insertBefore(line, sub.nextSibling) : pe.insertBefore(line, pe.firstChild.nextSibling); }
    var B = BETS[BET], me = /내가 이겼|나 승/.test(t), draw = /비겼/.test(t), op = who || boss();
    line.textContent = BET === 'none' ? '🎁 벌칙 없이 · 선물만' : draw ? '비겼어요 · ' + B.n + '은 다음 판에!' : me ? B.i + ' ' + op + (/[가-힣]$/.test(op) && ((op.charCodeAt(op.length - 1) - 44032) % 28) ? '이 ' : '가 ') + B.n + '! ' + B.s : B.i + ' 내가 ' + B.n + ' 맞아요 · ' + B.s;
  }).observe(pe, { attributes: true, attributeFilter: ['class'] });
  function mount() { d.body.appendChild(dim); d.body.appendChild(sh); chip(); }
  if (d.body) mount(); else d.addEventListener('DOMContentLoaded', mount);
})();
