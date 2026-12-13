/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/email.js · v1.1 · 261213 21:20 · [총괄] 칸 아래 작은 한 줄 「결제 · 환불 안내에만 써요. 결제 기록과 같은 기간 보관하고, 광고는 보내지 않아요.」(처리방침 v3.4 적는 자리 알림 · o.note 로 바꿈 · '' 이면 없음) · [무손] v1 전부
   (이전) lf/email.js · v1 · 261213 · [상품 공사 · 총괄-1213-12 ⑤ (다) 대표 결정] 결제 이메일 한 칸 부품
   · 칸 위 「결제 · 환불 안내를 보내 드릴 이메일」 · 주소 전체 한 칸(type=email · autocomplete=email · 붙여넣기 그대로)
   · 칸 아래 주소 고르기 도움 넷(naver.com · gmail.com · daum.net · kakao.com) — 누르면 @ 뒤를 그 주소로 채움(앞부분은 그대로)
   · 틀리면 그 자리에서 한 줄(칸을 떠날 때 · 결제 누를 때) · 흔한 오타(gmial · naver.co …)는 「○○ 이신가요?」 한 번 눌러 고침
   쓰는 법:  <div id="lfEmail"></div> <script src="/lf/email.js?v=1"></script>
            var E = LFEmail.mount('lfEmail', { need: true });   E.get() → 'a@b.com' | ''   E.check() → true | false(그 자리에 알림 · 칸에 눈 맞춤)
   이 휴대폰에 한 번 쓴 주소는 기억하지 않음(남의 휴대폰일 수 있음) · 브라우저 자동완성은 그대로
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var DOM = ['naver.com', 'gmail.com', 'daum.net', 'kakao.com'];
  var FIX = { 'naver.co': 'naver.com', 'naver.con': 'naver.com', 'navr.com': 'naver.com', 'nave.com': 'naver.com', 'gmial.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmali.com': 'gmail.com', 'daum.com': 'daum.net', 'duam.net': 'daum.net', 'hanmail.com': 'hanmail.net', 'kakao.co': 'kakao.com', 'nate.co': 'nate.com' };
  var RX = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/;
  var css = false;
  function style() {
    if (css) { return; } css = true;
    var s = document.createElement('style');
    s.textContent = '.lfem{margin:12px 0 4px;text-align:left}.lfem .lb{display:block;font-size:14.5px;font-weight:700;color:#1F2733;margin:0 0 6px}'
      + '.lfem input{display:block;width:100%;box-sizing:border-box;min-height:48px;border:1.5px solid #D8D2C6;border-radius:12px;padding:11px 13px;font:16px/1.3 inherit;color:#1F2733;background:#fff;outline:0}'
      + '.lfem input:focus{border-color:#1E4A76}.lfem.bad input{border-color:#B42318}'
      + '.lfem .ds{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.lfem .ds button{border:1px solid #D8D2C6;background:#fff;color:#1E4A76;border-radius:999px;padding:6px 11px;font:600 13.5px inherit;cursor:pointer}'
      + '.lfem .ms{min-height:18px;margin-top:6px;font-size:13.5px;color:#B42318}.lfem .ms button{border:0;background:none;color:#1E4A76;font:700 13.5px inherit;text-decoration:underline;cursor:pointer;padding:0}';
    (document.head || document.documentElement).appendChild(s);
  }
  function mount(id, o) {
    o = o || {}; style();
    var box = typeof id === 'string' ? document.getElementById(id) : id; if (!box) { return null; }
    box.innerHTML = '<div class="lfem"><label class="lb" for="lfemIn">' + (o.label || '결제 · 환불 안내를 보내 드릴 이메일') + '</label>'
      + '<input id="lfemIn" type="email" inputmode="email" autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="100" placeholder="예: name@naver.com">'
      + '<div class="ds">' + DOM.map(function (d) { return '<button type="button" data-d="' + d + '">@' + d + '</button>'; }).join('') + '</div>'
      + '<div class="ms" aria-live="polite"></div>'
      + (o.note === '' ? '' : '<p class="nt" style="margin:6px 2px 0;font-size:12px;line-height:1.5;opacity:.7;word-break:keep-all">' + (o.note || '결제 · 환불 안내에만 써요. 결제 기록과 같은 기간 보관하고, 광고는 보내지 않아요.') + '</p>') + '</div>';   /* ★v1.1 총괄 · 처리방침 v3.4 「적는 자리에서 쓰는 곳과 보관 기간을 알려 드립니다」 */
    var w = box.firstChild, inp = w.querySelector('input'), ms = w.querySelector('.ms');
    function val() { return String(inp.value || '').replace(/\s+/g, '').replace(/[。．]/g, '.'); }
    function say(t, fix) { ms.innerHTML = ''; w.classList.toggle('bad', !!t); if (!t) { return; } ms.appendChild(document.createTextNode(t)); if (fix) { var b = document.createElement('button'); b.type = 'button'; b.textContent = fix + ' 이신가요?'; b.onclick = function () { inp.value = fix; say(''); }; ms.appendChild(document.createTextNode(' ')); ms.appendChild(b); } }
    function check(quiet) {
      var v = val(); inp.value = v;
      if (!v) { if (o.need && !quiet) { say('이메일을 넣어 주세요'); inp.focus(); return false; } say(''); return !o.need; }
      var dm = v.split('@')[1] || '';
      if (FIX[dm.toLowerCase()]) { if (!quiet) { say('주소를 다시 확인해 주세요.', v.split('@')[0] + '@' + FIX[dm.toLowerCase()]); inp.focus(); } return false; }
      if (!RX.test(v)) { if (!quiet) { say(v.indexOf('@') < 0 ? '@ 뒤 주소까지 넣어 주세요' : '이메일 주소를 다시 확인해 주세요'); inp.focus(); } return false; }
      say(''); return true;
    }
    w.querySelector('.ds').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) { return; }
      var head = val().split('@')[0]; inp.value = head + '@' + b.getAttribute('data-d');
      if (!head) { inp.focus(); try { inp.setSelectionRange(0, 0); } catch (e2) { } say(''); return; }
      check(true); say('');
    });
    inp.addEventListener('blur', function () { if (val()) { check(); } });
    inp.addEventListener('input', function () { if (w.classList.contains('bad')) { say(''); } });
    return { get: function () { return check(true) ? val() : ''; }, check: function () { return check(false); }, input: inp };
  }
  window.LFEmail = { mount: mount, ver: '1' };
})();
