/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/email.js · v2 · 261214 · [상품 공사 · 대표 09:58 「이메일을 고르는 동그라미 단추 꼴은 처음 본다 · 아이디 @ 포털 고르기 · 직접 입력으로」] 칸 꼴을 흔히 쓰는 꼴로 — [아이디] @ [naver.com ▾](naver · gmail · daum · hanmail · kakao · nate · 직접 입력) · 「직접 입력」을 고르면 아래에 주소 칸 · 아이디 칸에 주소 전체를 붙여 넣으면 둘로 나눠 넣음 · 오타 고침 · 안내 한 줄 · 쓰는 법(E.get · E.check)은 그대로.
   (이전) lf/email.js · v1.1 · 261213 21:20 · [총괄] 칸 아래 작은 한 줄 「결제 · 환불 안내에만 써요. 결제 기록과 같은 기간 보관하고, 광고는 보내지 않아요.」(처리방침 v3.4 적는 자리 알림 · o.note 로 바꿈 · '' 이면 없음) · [무손] v1 전부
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
  var DOM = ['naver.com', 'gmail.com', 'daum.net', 'hanmail.net', 'kakao.com', 'nate.com'];
  var FIX = { 'naver.co': 'naver.com', 'naver.con': 'naver.com', 'navr.com': 'naver.com', 'nave.com': 'naver.com', 'gmial.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.con': 'gmail.com', 'gmali.com': 'gmail.com', 'daum.com': 'daum.net', 'duam.net': 'daum.net', 'hanmail.com': 'hanmail.net', 'kakao.co': 'kakao.com', 'nate.co': 'nate.com' };
  var RX = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[A-Za-z]{2,}$/;
  var css = false;
  function style() {
    if (css) { return; } css = true;
    var s = document.createElement('style');
    s.textContent = '.lfem{margin:12px 0 4px;text-align:left}.lfem .lb{display:block;font-size:14.5px;font-weight:700;color:#1F2733;margin:0 0 6px}'
      + '.lfem .row{display:flex;align-items:center;gap:6px}.lfem .row .id{flex:1;min-width:0}.lfem .at{flex:none;font-weight:800;color:#1F2733}.lfem select{flex:none;width:138px;min-height:48px;border:1.5px solid #D8D2C6;border-radius:12px;padding:0 8px;font-size:15px;font-family:inherit;color:#1F2733;background:#fff}.lfem .own{margin-top:8px}.lfem .own[hidden]{display:none}'
      + '.lfem input{display:block;width:100%;box-sizing:border-box;min-height:48px;border:1.5px solid #D8D2C6;border-radius:12px;padding:11px 13px;font:16px/1.3 inherit;color:#1F2733;background:#fff;outline:0}'
      + '.lfem input:focus{border-color:#1E4A76}.lfem.bad input,.lfem.bad select{border-color:#B42318}'
      + '.lfem .ds{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.lfem .ds button{border:1px solid #D8D2C6;background:#fff;color:#1E4A76;border-radius:999px;padding:6px 11px;font:600 13.5px inherit;cursor:pointer}'
      + '.lfem .ms{min-height:18px;margin-top:6px;font-size:13.5px;color:#B42318}.lfem .ms button{border:0;background:none;color:#1E4A76;font:700 13.5px inherit;text-decoration:underline;cursor:pointer;padding:0}';
    (document.head || document.documentElement).appendChild(s);
  }
  function mount(id, o) {
    o = o || {}; style();
    var box = typeof id === 'string' ? document.getElementById(id) : id; if (!box) { return null; }
    /* v2 · 흔히 쓰는 꼴: [아이디] @ [주소 고르기 ▾] · 「직접 입력」을 고르면 주소 칸이 열림 */
    box.innerHTML = '<div class="lfem"><label class="lb" for="lfemId">' + (o.label || '결제 · 환불 안내를 보내 드릴 이메일') + '</label>'
      + '<div class="row"><input id="lfemId" class="id" type="text" inputmode="email" autocomplete="username" autocapitalize="off" spellcheck="false" maxlength="64" placeholder="아이디">'
      + '<span class="at">@</span>'
      + '<select class="dm" aria-label="이메일 주소 고르기">' + DOM.map(function (d) { return '<option value="' + d + '">' + d + '</option>'; }).join('') + '<option value="">직접 입력</option></select></div>'
      + '<input class="own" type="text" inputmode="email" autocapitalize="off" spellcheck="false" maxlength="60" placeholder="예: company.co.kr" hidden aria-label="이메일 주소 직접 입력">'
      + '<div class="ms" aria-live="polite"></div>'
      + (o.note === '' ? '' : '<p class="nt" style="margin:6px 2px 0;font-size:12px;line-height:1.5;opacity:.7;word-break:keep-all">' + (o.note || '결제 · 환불 안내에만 써요. 결제 기록과 같은 기간 보관하고, 광고는 보내지 않아요.') + '</p>') + '</div>';   /* ★v1.1 총괄 · 처리방침 v3.4 */
    var w = box.firstChild, inp = w.querySelector('.id'), sel = w.querySelector('.dm'), own = w.querySelector('.own'), ms = w.querySelector('.ms');
    function clean(x) { return String(x || '').replace(/\s+/g, '').replace(/[。．]/g, '.'); }
    function dom() { return sel.value ? sel.value : clean(own.value).replace(/^@/, ''); }
    function val() { var a = clean(inp.value); return a ? a + '@' + dom() : ''; }
    function setDom(d) {   /* 고르기에 있으면 고르고, 없으면 「직접 입력」 칸에 */
      d = String(d || '').toLowerCase(); var hit = false;
      for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value && sel.options[i].value === d) { sel.selectedIndex = i; hit = true; } }
      if (!hit) { sel.value = ''; own.value = d; } own.hidden = hit;
    }
    function say(t, fix) { ms.innerHTML = ''; w.classList.toggle('bad', !!t); if (!t) { return; } ms.appendChild(document.createTextNode(t)); if (fix) { var b = document.createElement('button'); b.type = 'button'; b.textContent = '@' + fix + ' 이신가요?'; b.onclick = function () { setDom(fix); say(''); }; ms.appendChild(document.createTextNode(' ')); ms.appendChild(b); } }
    function check(quiet) {
      var a = clean(inp.value); inp.value = a;
      if (!a) { if (o.need && !quiet) { say('이메일 아이디를 넣어 주세요'); inp.focus(); return false; } say(''); return !o.need; }
      var d = dom();
      if (!d) { if (!quiet) { say('@ 뒤 주소를 넣어 주세요'); own.focus(); } return false; }
      if (FIX[d.toLowerCase()]) { if (!quiet) { say('주소를 다시 확인해 주세요.', FIX[d.toLowerCase()]); own.focus(); } return false; }
      if (!RX.test(a + '@' + d)) { if (!quiet) { say('이메일 주소를 다시 확인해 주세요'); inp.focus(); } return false; }
      say(''); return true;
    }
    /* 아이디 칸에 주소 전체(name@naver.com)를 붙여 넣으면 둘로 나눠 넣음 */
    inp.addEventListener('input', function () { var v = clean(inp.value); if (v.indexOf('@') >= 0) { var p = v.split('@'); inp.value = p[0]; if (p[1]) { setDom(p[1]); } } if (w.classList.contains('bad')) { say(''); } });
    sel.addEventListener('change', function () { own.hidden = !!sel.value; if (!sel.value) { own.focus(); } say(''); });
    own.addEventListener('blur', function () { if (inp.value && own.value) { check(); } });
    inp.addEventListener('blur', function () { if (inp.value && dom()) { check(); } });
    return { get: function () { return check(true) ? val() : ''; }, check: function () { return check(false); }, input: inp };
  }
  window.LFEmail = { mount: mount, ver: '2' };
})();
