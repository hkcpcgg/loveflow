/* 사랑흐름 공통 부품 · 서비스 고르기 엔진 (lf/pick.js)
 * v0.2 · 2026-12-04 15:30 · 대표님 15시 21분 「개인 사업자 › 그냥 사업자(법인은 어디로 가?) · 나의 가게 › 나의 비즈니스 · 제한적으로 쓰지 말라」 · 갈래 「사업자」(개인 · 법인) · 단계 말 포괄 말로
 * v0.1 · 2026-12-03 15:05 · 총괄 · 대표님 14시 25분 OK 「그렇게 하시고」 (개선안 261203_1445 · 서비스 고르기 · 값 · 무료 표시 · 신청 단추 뺌 · 마음 카드로 통일)
 * 정체성: 「누가 쓰시나요?」 안내판 — 대상을 고르면 맞는 상품 카드 · 「보기 ›」 하나로 그 상품 입구에 모심. 견본 · 값 · 결제 · 상품 설명은 하지 않음(각 입구 · 결제 직전 몫)
 * 상품 이름 · 아이콘 · 강점 한 줄 · 주소는 상품 원장(lf/products.js)에서만 읽음 — 여기에는 「어느 대상에게 어떤 차례로」만 적음
 * 쓰는 법: <div id="lfPick"></div> <script src="/lf/icons.js?v=2"></script><script src="/lf/products.js?v=4"></script><script src="/lf/pick.js?v=1"></script>
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  var G = [
    { id: 'o', ic: '🏛', t: '단체 · 기관', s: '협회 · 상인회 · 종중 · 동호회 · 학교 · 기관', steps: [
      ['단체를 알리고 회원을 한곳에', ['home', 'card']],
      ['회원과 함께 쌓고 알려요', ['room', 'mcard', 'poster']],
      ['단체 사무를 한곳에서', ['cwp']] ] },
    { id: 'b', ic: '🏪', t: '사업자', s: '회사 · 사무실 · 사업장 · 1인 사업 — 사업자라면 누구나', steps: [
      ['나와 나의 비즈니스를 알리는 첫걸음', ['card']],
      ['명함에서 한 걸음 더', ['home']],
      ['고객께 다시 알리고 인사해요', ['mcard', 'poster']],
      ['고객이 머무는 공간 · 업무를 한곳에', ['nori', 'room', 'cwp']] ] },
    { id: 'p', ic: '🙂', t: '개인', s: '나 · 가족 · 친구 · 소중한 관계', steps: [
      ['나를 알리고 인사하기', ['card', 'mcard', 'room']],
      ['사랑흐름 여행 — 소중한 관계를 깊이 돌아봐요', ['map', 'mail', 'book']],
      ['마음 전하기 (무료)', ['word', 'draw', 'comp']] ] }
  ];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css() {
    if (document.getElementById('lfpkCss')) return; var st = document.createElement('style'); st.id = 'lfpkCss';
    st.textContent = ''
      + '.lfpk{max-width:520px;margin:0 auto;padding:14px 16px 26px;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#2E3A46}'
      + '.lfpk h1{font-family:"Gowun Batang",serif;font-size:24px;text-align:center;margin:6px 0 4px;color:#1E2A3A}.lfpk .sb{text-align:center;font-size:14.5px;color:#5b6470;margin:0 0 16px}'
      + '.lfpk .gs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 16px}.lfpk .gs button{border:1.5px solid #E6DDCF;background:#fff;border-radius:14px;padding:12px 4px;font:inherit;cursor:pointer;color:#1E4A76}'
      + '.lfpk .gs button b{display:block;font-size:26px;line-height:1.2}.lfpk .gs button span{display:block;font-weight:800;font-size:14.5px;margin-top:2px}.lfpk .gs button.on{border-color:#1E4A76;background:#EEF3F9;box-shadow:0 3px 10px rgba(30,74,118,.15)}'
      + '.lfpk .gw{font-size:13.5px;color:#667085;text-align:center;margin:-6px 0 12px}'
      + '.lfpk .st{margin:14px 0 6px;font-weight:800;font-size:15.5px;color:#1E4A76}.lfpk .st i{font-style:normal;display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#1E4A76;color:#fff;font-size:12.5px;margin-right:6px}'
      + '.lfpk .pc.soon{display:flex;align-items:center;gap:12px;background:#F4F1EC;border:1px dashed #D8CFC0;border-radius:16px;padding:12px 14px;margin:0 0 8px;opacity:.85}.lfpk .pc.soon .ic{font-size:28px;flex:0 0 40px;text-align:center}.lfpk .pc.soon .tx{flex:1}.lfpk .pc.soon b{display:block;font-size:16.5px}.lfpk .pc.soon small{display:block;font-size:13.5px;color:#5b6470}.lfpk .pc.soon em{font-style:normal;font-size:13px;font-weight:800;color:#7d6f60;background:#ECE3D4;border-radius:999px;padding:6px 11px}'
      + '.lfpk .al{font-style:normal;font-size:12.5px;font-weight:700;color:#7d6f60;background:#F1EBE0;border-radius:6px;padding:1px 6px;margin-left:4px;vertical-align:1px}'
      + '.lfpk a.pc{display:flex;align-items:center;gap:12px;background:#FFFCF7;border:1px solid #E6DDCF;border-radius:16px;padding:12px 14px;margin:0 0 8px;text-decoration:none;color:inherit}'
      + '.lfpk a.pc .ic{font-size:28px;flex:0 0 40px;text-align:center}.lfpk a.pc .tx{flex:1;min-width:0}.lfpk a.pc b{display:block;font-size:16.5px;color:#1E2A3A}.lfpk a.pc small{display:block;font-size:13.5px;color:#5b6470;line-height:1.5;margin-top:2px;word-break:keep-all}'
      + '.lfpk a.pc em{font-style:normal;flex:none;font-size:13.5px;font-weight:800;color:#fff;background:#1E4A76;border-radius:999px;padding:7px 12px}'
      + '.lfpk .mo{display:block;text-align:center;margin:18px 0 0;padding:14px;border-radius:14px;background:#C9A96E;color:#2E3A46;font-weight:800;font-size:16px;text-decoration:none}'
      + '.lfpk details{background:#fff;border:1px solid #E6DDCF;border-radius:14px;margin:10px 0 0;padding:0 14px}.lfpk summary{padding:13px 0;font-weight:800;font-size:15px;color:#1E4A76;cursor:pointer;list-style:none}.lfpk summary::after{content:" ▾";color:#999}.lfpk details[open] summary::after{content:" ▴"}.lfpk details .fd{padding:0 0 12px;font-size:14px;line-height:1.75;word-break:keep-all}'
      + '.lfpk .ask{display:block;text-align:center;margin:16px 0 0;padding:14px;border-radius:14px;border:1.5px solid #1E4A76;color:#1E4A76;font-weight:800;text-decoration:none}';
    document.head.appendChild(st);
  }
  function card(P, k) { var x = P.by(k); if (!x) return ''; var u = P.go(x);
    if (!u) return '<div class="pc soon"><span class="ic">' + P.ic(x) + '</span><span class="tx"><b>' + esc(x.n) + (x.alt ? ' <i class="al">' + esc(x.alt) + '</i>' : '') + '</b><small>' + esc(x.one || '') + '</small></span><em>준비 중</em></div>';
    return '<a class="pc" href="' + esc(u) + '"><span class="ic">' + P.ic(x) + '</span><span class="tx"><b>' + esc(x.n) + (x.alt ? ' <i class="al">' + esc(x.alt) + '</i>' : '') + '</b><small>' + esc(x.one || '') + '</small></span><em>보기 ›</em></a>'; }
  function mount(id, o) {
    o = o || {}; var el = typeof id === 'string' ? document.getElementById(id) : id, P = window.LFProd; if (!el || !P) return; css();
    var cur = (location.hash.match(/^#([obp])/) || [])[1] || o.first || '';
    function draw() {
      var h = '<div class="lfpk"><h1>누가 쓰시나요?</h1><p class="sb">고르시면 맞는 서비스를 보여 드려요</p><div class="gs">'
        + G.map(function (g) { return '<button type="button" data-g="' + g.id + '" class="' + (g.id === cur ? 'on' : '') + '"><b>' + g.ic + '</b><span>' + esc(g.t) + '</span></button>'; }).join('') + '</div>';
      var g = G.filter(function (x) { return x.id === cur; })[0];
      if (!g) h += '<p class="gw">위에서 하나를 눌러 주세요</p>';
      else { h += '<p class="gw">' + esc(g.s) + '</p>';
        g.steps.forEach(function (st, i) { var cs = st[1].map(function (k) { return card(P, k); }).join(''); if (cs) h += '<div class="st"><i>' + (i + 1) + '</i>' + esc(st[0]) + '</div>' + cs; }); }
      h += '<details><summary>무료 · 유료 · 주문제작은 어떻게 달라요</summary><div class="fd">무료는 직접 만들어 바로 쓰는 기본이에요. 유료는 꾸밈 · 기능이 더해진 완성판이고, 값은 만들기를 마치고 결제 바로 앞에서 보여 드려요. 주문제작은 저희가 함께 만들어 드리는 길이에요 — 아래 「문의하기」로 말씀해 주세요.</div></details>'
        + '<details><summary>교육 · 단체 맞춤 문의</summary><div class="fd">회원 디지털 · AI 활용 교육(90분), 단체에 맞춘 통합 솔루션 · 홈페이지 주문제작은 카카오톡으로 말씀해 주시면 안내해 드려요.</div></details>'
        + '<a class="ask" href="https://pf.kakao.com/_ExndxfX/chat">카카오톡으로 문의하기 ›</a>'
        + '<a class="mo" href="/use/pack/">사랑흐름 패키지 구매 ›</a></div>';   /* ★v0.3 대표 12/5 10:42 「제안은 맨 아래 · 중간에 끼지 않게」 */
      el.innerHTML = h;
      [].forEach.call(el.querySelectorAll('.gs button'), function (b) { b.onclick = function () { cur = b.getAttribute('data-g'); try { history.replaceState(null, '', '#' + cur); } catch (e) {} draw(); var s = el.querySelector('.gw'); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    }
    draw();
  }
  window.LFPick = { mount: mount, groups: G, ver: '0.3' };
})();
