/* ═══════════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/login.js · v1 · 261214 · [총괄-1214-09 ③ · 크로스 점검 「로그인 문이 제각각」]
   로그인 단추 한 묶음 — 어느 상품 · 어느 사이트에서나 같은 모양 · 같은 차례 · 같은 말
     ① 카카오 로그인  ② 네이버 로그인(서버 · 앱 검수 준비가 되면 켜짐)  ③ Google 계정으로 로그인
     ④ 작은 줄 「사랑흐름 여권번호로 들어가기 ›」(기록 상품을 사신 분 · /reenter.html)
   쓰는 법:
     <div id="lfLogin"></div>
     <script src="https://www.loveflow.ai.kr/lf/kakao.js?v=2"></script>
     <script src="https://www.loveflow.ai.kr/lf/login.js?v=1"></script>
     <script>LFLogin.mount('lfLogin', { back: location.href, pass: true })</script>
       · back  = 로그인 뒤 돌아올 주소(기본: 지금 화면)
       · pass  = false 면 ④ 줄을 빼요(명함 · 놀이처럼 여권번호와 상관없는 곳)
       · naver = true 면 네이버 단추를 바로 켬(기본: LFLogin.NAVER 값 · 지금은 꺼 둠 — 네이버 앱 검수 뒤 총괄이 이 값 하나만 켬)
   말: 표준 사전 — 「카카오 로그인」 · 「네이버 로그인」 · 「Google 계정으로 로그인」(「카카오로 시작하기」 쓰지 않음)
   [원칙] 백틱 금지 · 문자열 연결(+)만 · 로그인 때 이메일 · 이름 · 전화 안 받음(처리방침 v3.4)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
   ═══════════════════════════════════════════════════════════════════ */
(function () {
  var NAVER = false;   /* ★네이버 로그인 앱 검수 뒤 true 로(총괄) */
  function css() {
    if (document.getElementById('lfLoginCss')) { return; }
    var s = document.createElement('style'); s.id = 'lfLoginCss';
    s.textContent = '.lflg{display:flex;flex-direction:column;gap:10px;max-width:420px;margin:0 auto}'
      + '.lflg button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:52px;border-radius:12px;font:700 16px/1 -apple-system,"Apple SD Gothic Neo","Malgun Gothic",sans-serif;cursor:pointer;border:0}'
      + '.lflg .k{background:#FEE500;color:#191919}.lflg .n{background:#03C75A;color:#fff}.lflg .g{background:#fff;color:#1F1F1F;border:1px solid #747775}'
      + '.lflg .n i{font-style:normal;font-weight:900}.lflg a.pp{display:block;text-align:center;margin-top:4px;color:#1E4A76;font-size:14px;text-decoration:underline}'
      + '.lflg p.nt{margin:2px 0 0;text-align:center;color:#6B7280;font-size:12.5px}';
    (document.head || document.documentElement).appendChild(s);
  }
  function go(prov, o) {
    if (!window.LFKakao) { alert('로그인 부품을 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요.'); return; }
    LFKakao.login({ prov: prov, back: o.back || location.href, state: o.state });
  }
  function mount(id, o) {
    o = o || {}; css();
    var box = typeof id === 'string' ? document.getElementById(id) : id; if (!box) { return null; }
    var nv = o.naver === true || (o.naver !== false && (NAVER || /[?&]nv=1/.test(location.search)));
    box.innerHTML = '<div class="lflg">'
      + '<button type="button" class="k" data-p="kakao">카카오 로그인</button>'
      + (nv ? '<button type="button" class="n" data-p="naver"><i>N</i> 네이버 로그인</button>' : '')
      + '<button type="button" class="g" data-p="google">Google 계정으로 로그인</button>'
      + (o.pass === false ? '' : '<a class="pp" href="https://www.loveflow.ai.kr/reenter.html">사랑흐름 여권번호로 들어가기 ›</a>')
      + '<p class="nt">로그인할 때 이름 · 전화 · 이메일은 받지 않아요.</p>'
      + '</div>';
    var bs = box.querySelectorAll('button[data-p]');
    for (var i = 0; i < bs.length; i++) { bs[i].onclick = (function (p) { return function () { go(p, o); }; })(bs[i].getAttribute('data-p')); }
    return box;
  }
  window.LFLogin = { mount: mount, ver: '1', NAVER: NAVER };
})();
