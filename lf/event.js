/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/event.js · v2.5 · 261228 · 2번 상품창 · 수가 찬 때는 결제로 넘기지 않음(기간이 끝난 때만 결제) · [무손] 그 밖 v2.4
   (이전) lf/event.js · v2.4 · 261225 · 총괄 · [대표 12/25 22:41 「선물은 그 경로를 타고 온 사람에게만 · 메인은 카드만 홍보」] 판정은 lf/route.js 하나만 따름 · 끝 상자 글 · [무손] 그 밖 v2.3 전부
   (이전) lf/event.js · v2.3 · 261225 · 총괄 · [대표 12/25 17:57 「어느 경로로 들어오든 지금은 무료로 열어 줘야지」] 끝 상자 글 「받으신 분은」 걷음 · 갈래 안 가림 · [무손] 그 밖 v2.2 전부
   (이전) lf/event.js · v2.2 · 261225 · 총괄 · 12/26 0시부터 선물권 갈래 = 새해 그림 · 안내 「1월 15일까지」(시각으로 바뀜 · 여닫음은 lf/route.js 행사 표) · [무손] 그 밖 v2.1 전부
   (이전) lf/event.js · v2.1 · 261219 · 총괄-1219-43 · 행사 열림은 부품(lf/route.js) 먼저 · 서버를 못 닿아도 결제로 안 떨어짐 · [무손] 그 밖 v2.0 전부
   (이전) lf/event.js · v2.0 · 261219 · 총괄-1219-42 · 받는 분 여럿(카드 여러 장)도 장마다 선물권 · 「다 참 · 한 대 한 장」에 결제로 떨어지지 않음(마감 뒤만 결제) · [무손] 그 밖 v1.9 전부
   (이전) lf/event.js · v1.9 · 261219 · 총괄-1219-36 · 40 · 판정 = lf/route.js · 무료 상자에 금액(지운 값) 안 그림 · 몇 번이든 무료(D-15) · [무손] 그 밖 v1.5 전부
   (이전) lf/event.js · v1.5 · 261217 · 선물권은 크리스마스 그림만(대표 12/15 20:53) · (이전) v1.4 · 261214 · 상품 공사 · [총괄-1214-62 ⓑ · 63 · 65 · 대표 22:10 · 22:15] gift26 이름 「모바일 마음카드 선물권」 · 결제 상자 자리 = 결제 서버 값(얇은 빨간 두 줄로 지움) › 「모바일 마음카드 선물권을 받으신 분은 무료입니다」 › 작은 줄 「12월 25일까지」 › 단추 「선물권 사용하기」(한 줄 · 「0원」 · 「한 장」 안 씀) · [무손] 그 밖 v1.3.1 전부
   (이전) lf/event.js · v1.3.1 · 261212 · [총괄 · 대표 06:29 「카카오 채널로 문의하라면서 링크 단추가 없다 · 전수로 다 붙여」] 당첨 안내 글 아래 「카카오톡 채널 열기 ›」 단추 · 그 밖 v1.3 그대로
   (이전)    현재 버전 ▶ lf/event.js · v1.3 · 261210 · [소통 727 · 대표 「권고대로 오케이」 20:04] gift26 만들기 맨 위 한 줄 「🎁 디지털 마음카드 선물권으로 만들어요」만(line) · 결제 상자 자리 큰 줄(big) 뺌 · [무손] 그 밖 v1.2 전부
   (이전) lf/event.js · v1.2 · 261210 · 상품 공사 · [소통 719 · 대표 「ok」 12월 10일 18시 27분] 행사 gift26 「디지털 마음카드 선물권」 한 칸(선물권 주소 /card/gift/ 에서 표시 · 마감 12월 25일 밤 12시 · 서버 21) · 주소 ?ev=gift26 으로 와도 표시(카톡 › 바깥 브라우저로 넘어가도 이어지게) · 의견 단추 없는 행사(nofb)는 응모 칸을 그리지 않음 · 화면 말에 값 · 「무료」 · 「휴대폰 하나에 한 장」 없음 · [무손] xmas26 · 그 밖 v1.1 전부
   (이전) lf/event.js · v1.1 · 261208 · 공통 부품 P30 「행사 틀」 · 상품 공사가 고침(총괄 창 저장소 막힘 · 소통 638)
   [대표 12월 8일 8시 29분 「어떤 경로로 들어오든 12월 10일까지 무료 · 어차피 한 사람(휴대폰 하나)에 한 장 · 무료라 해 놓고 돈 받으면 황당」]
   v1.1: 행사 표시(lf_event)가 없어도 NOW 행사가 열려 있는 동안(서버 evopen open=true) make 에 온 모든 분을 행사 손님으로 · 들어온 길 ch = 받는 카드에서 오면 card · 그 밖 direct(서버는 「그 밖」으로 셈) · 표시는 새로 쓰지 않음 · 그 밖 규칙 그대로(휴대폰 하나에 한 장 · 다 참 · 마감 뒤 안내 한 줄 뒤 결제 상자)
   (이전) lf/event.js · v1.0 · 261206 · 총괄
   [대표 12월 6일 19시 49분 「이런 행사가 계속 나올 거야 · 정형화 · 바꿔 낄 것만 바꿔 끼면 하나의 틀」 · 「결제 상자 틀 맞추고 말을 고친다」]
   (이전) lf/nanum.js v0.1(크리스마스 마음 나눔 한 번용)을 틀로 바꿈 · 그 파일은 지움

   ■ 틀(바꾸지 않음)
     ① 행사 주소(/card/nanum/?from=fb 꼴)로 들어온 분만 이 휴대폰에 lf_event { ev, ch, t } — 그 밖 손님 화면은 아무것도 안 바뀜
     ② 만들기 화면 맨 위 한 줄(행사 이름 · 강조 한 줄) · 남은 수는 보이지 않음(대표 17시 46분)
     ③ 결제 상자 자리 · 결제 상자와 같은 틀(pay-one .lfpo)로 [행사 단추] › 서버 a=evtake › 유료 카드 › 보내기 상자(done.js) 그대로
        마감 · 다 참 · 이미 받은 휴대폰이면 안내 한 줄 뒤 원래 결제 상자
     ④ 보내기 상자 아래 의견 단추 셋(넷씩 · 같은 .lfpo 틀) › a=evfb › 응모 번호 › 카카오톡 「채널 추가」
   ■ 바꿔 끼울 것 — 아래 EV 한 칸 + 서버 EVENTS 한 칸 + 행사 주소 화면 하나(card/nanum/ 를 복사해 이름 · 꼬리표 · og 만)
   make.html 은 <script src="/lf/event.js?v=1"> 한 줄 · 화면 함수는 이름만 빌려 씀(payBox · drawSent · SENT · kpv · toast · cheer)
   [원칙] 백틱 금지 · 문자열 연결(+)만
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  /* ══ 바꿔 끼울 칸 ══════════════════════════════════════════════ */
  var NYS = Date.now() >= Date.UTC(2026, 11, 25, 15, 0, 0);   /* v2.2 12/26 0시(한국)부터 새해 */
  var EV = {
    xmas26: {
      name: '크리스마스 마음 나눔', icon: '🎄',
      top: '다 만드시면 나눔으로 완성돼요<br>카드 한 장이면 <b>받는 분은 몇 분이든</b> 보낼 수 있어요',
      big: '카드 한 장이면, 받는 분은 몇 분이든<br>제한 없이 보낼 수 있어요',
      go: '나눔으로 완성하기', busy: '나눔으로 완성하는 중이에요…',
      note: '12월 10일(목) 밤 12시까지 · 휴대폰 하나에 한 장 · 회원가입 없이',
      gift: '나눔이 끝나면 <b>열 분</b>을 추첨해 <b>사랑흐름 디지털 명함</b>을 드려요.',
      fbHead: '💬 의견 세 가지만 눌러 주세요', fbSub: '누르시면 추첨 응모가 돼요 · 열 분께 사랑흐름 디지털 명함을 드려요',
      q: [
        ['카드 만들기는 어떠셨나요?', ['아주 쉬웠어요', '쉬운 편이었어요', '조금 어려웠어요', '도움이 필요했어요']],
        ['받은 분 반응은 어땠나요?', ['무척 좋아했어요', '고맙다고 했어요', '특별한 반응은 없었어요', '아직 보내지 않았어요']],
        ['다음에도 보내고 싶으세요?', ['꼭 다시 보내고 싶어요', '특별한 날에 보내고 싶어요', '아직 잘 모르겠어요', '지금은 생각이 없어요']]]
    },
    gift26: {   /* ★v1.4 모바일 마음카드 선물권(대표 16:57) · 값 줄 대표 22:10 · 22:15 — 값은 얇은 빨간 두 줄 · 「한 장」 · 「0원」 안 씀 · 단추 한 줄 */
      name: '모바일 마음카드 선물권', icon: '🎁',
      line: '🎁 모바일 마음카드 선물권으로 만들어요',
      top: '', big: '<b class="lfev-f">선물권을 받으신 분은 무료입니다</b>',
      go: '선물권 사용하기', busy: '선물권을 쓰는 중이에요…', noIcon: true,
      note: '1월 15일까지',
      nofb: true,
      only: ''   /* v1.6 총괄-1219-34 무료가 되는 카드 갈래(크리스마스만 · 새해 그림을 고르면 같은 길이라도 결제) · 다음 행사는 여기 갈래만 바꿔 끼움 */
    }
  };
  var NOW = 'gift26';   /* 261219 총괄-1219-35 대표 16:39 「지금 나가는 것(메인 · 선물권 · 공유)은 다 무료로 퍼지게 · 판매용으로 연 길만 유료」 — 크리스마스는 어느 문이든 12/25까지 무료(only xmas) · 판매용 주소(?sale=)와 새해 그림만 결제 · 길 표 std/routes.md */
  //(이전) var NOW = 'xmas26';
  var FREE = 'gift26';   /* 무료 문: ① 주소 ?ev=gift26(선물권 화면) ② 이 휴대폰에 선물권 표시 ③ 받은 카드에서 옴(?from=card · from=recv · 앞 화면이 받은 카드 · 선물권) — 길 표 std/routes.md */   /* ★v1.1 지금 여는 행사 · 표시 없이 온 분도 이 행사로(서버가 열려 있다고 할 때만) · 행사가 없으면 '' */
  var API = 'https://script.google.com/macros/s/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA_LK0cdpGfvrreP-FaS3837qQ5O4R194R42PYzC7/exec';   /* 마음 카드 서버(19 버전부터 행사 틀) */
  var CHAN = 'https://pf.kakao.com/_ExndxfX/chat';   /* 말 · 주소 표준 261212 */   /* 사랑흐름 카카오톡 채널 · 「채널 추가」 */
  /* ══ 여기부터 틀 ══════════════════════════════════════════════ */

  var KEY = 'lf_event', DVK = 'lf_event_dv', NOK = 'lf_event_no', PAID = 'lfPaidIds';
  function ls(k, v) { try { if (v === undefined) { return localStorage.getItem(k); } localStorage.setItem(k, v); } catch (e) { return null; } }
  function mine() { var o = null; try { o = JSON.parse(ls(KEY) || 'null'); } catch (e) { o = null; } if (!o || !o.t || !EV[o.ev] || Date.now() - o.t > 20 * 86400000) { return null; } return o; }
  (function () {   /* ★v1.2 주소 ?ev= 로 온 분도 행사 표시(카톡 안 › 바깥 브라우저로 넘어가면 기억이 없으므로) */
    try { var q = new URLSearchParams(location.search).get('ev') || ''; if (q && EV[q]) { var o0 = null; try { o0 = JSON.parse(ls(KEY) || 'null'); } catch (e0) { o0 = null; } if (!o0 || o0.ev !== q) { ls(KEY, JSON.stringify({ ev: q, ch: q === 'gift26' ? 'gift' : 'etc', t: Date.now() })); } } } catch (e) { }
  })();
  /* v1.8 총괄-1219-36 판정은 공통 부품 lf/route.js(LFRoute) — 판매용 주소(?sale=) = 결제 · 행사 표에서 마음 카드 행사가 닫히면 결제 */
  var RT = window.LFRoute ? LFRoute.decide('card') : null;
  if (RT && !RT.free) { return; }   /* v2.4 선물로 온 분이 아니면 결제 상자 그대로 · 이 휴대폰에 남은 옛 선물권 표시로 무료가 되지 않게 */
  if (window.LFRoute) { var E0 = LFRoute.ev('card'); NOW = E0 && EV[E0.ev] ? E0.ev : ''; }
  var N = mine();   /* 행사 주소로 들어온 분 */
  if (!N) {   /* v1.6 총괄-1219-34 받은 카드에서 온 분 = 무료 문(카드 미리 보기 「받으신 분도 무료」 약속) · 표시를 남겨 카톡 안에서도 이어지게 · 그 밖은 결제 */
    var fromCard = /[?&]from=(card|recv)\b/.test(location.search) || /\/card\/(index\.html)?\?c=|\/c\/\?|\/card\/open\/|\/card\/gift\//.test(document.referrer || '');
    if (fromCard && FREE && EV[FREE]) { N = { ev: FREE, ch: 'card', t: Date.now() }; ls(KEY, JSON.stringify(N)); }
    else { if (!NOW || !EV[NOW]) { return; } N = { ev: NOW, ch: 'direct', t: Date.now(), auto: true }; }
  }
  var E = EV[N.ev];
  function dv() { var d = ls(DVK); if (!d) { d = 'D'; var c = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; for (var i = 0; i < 20; i++) { d += c.charAt(Math.floor(Math.random() * c.length)); } ls(DVK, d); } return d; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function say(m) { try { if (window.toast) { window.toast(m); } } catch (e) { } }
  function jsonp(q, cb) {
    var n = 'lfE' + Math.floor(Math.random() * 1e9), s = document.createElement('script'), done = false;
    var tm = setTimeout(function () { if (!done) { done = true; cb(null); } }, 9000);
    window[n] = function (d) { if (done) { return; } done = true; clearTimeout(tm); try { delete window[n]; } catch (e) { window[n] = undefined; } cb(d); };
    s.src = API + '?' + q + '&cb=' + n; s.onerror = function () { if (!done) { done = true; clearTimeout(tm); cb(null); } };
    document.head.appendChild(s);
  }
  function post(body, cb) {
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }).then(cb)['catch'](function () { cb(null); });
  }

  /* ── 모양: 결제 상자(pay-one .lfpo)를 그대로 쓰고 모자란 것만 ── */
  var css = '.lfev-top{margin:10px auto 4px;max-width:560px;padding:10px 14px;border-radius:14px;background:#1E4A76;color:#fff;text-align:center;font-size:14px;line-height:1.55}.lfev-top b{color:#F3D98B}'
    + '.lfpo .lfev-big{margin:6px 0 10px;font-size:16.5px;font-weight:800;color:#C8202F;line-height:1.5;text-align:center}'
    + '.lfpo .lfev-x{display:block;font-size:14px;font-weight:400;color:#8A8F96;text-decoration:line-through;text-decoration-color:#D0021B;text-decoration-style:double;text-decoration-thickness:1px}.lfpo .lfev-x:empty{display:none}.lfpo .lfev-f{display:block;color:#1E4A76;word-break:keep-all}'
    + '.lfpo .lfev-q{margin:0 0 12px}.lfpo .lfev-q p{margin:0 0 6px;font-weight:800;font-size:14.5px}'
    + '.lfpo .lfev-q .bs{display:grid;grid-template-columns:1fr 1fr;gap:6px}'
    + '.lfpo .lfev-q .bs button{min-height:44px;padding:10px 6px;border-radius:12px;border:1px solid #E4E0D8;background:#fff;font:inherit;font-size:13.5px;color:#1D2433;cursor:pointer}'
    + '.lfpo .lfev-q .bs button.on{background:#1E4A76;border-color:#1E4A76;color:#fff;font-weight:800}'
    + '.lfpo .lfev-no{display:inline-block;margin:6px 0 8px;padding:8px 18px;border-radius:12px;border:2px dashed #C9A96E;font-size:24px;font-weight:900;letter-spacing:3px;color:#C8202F}'
    + '.lfpo .lfev-r2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'
    + '.lfpo .lfev-r2 a,.lfpo .lfev-r2 button{display:flex;align-items:center;justify-content:center;min-height:48px;border-radius:14px;border:0;font:inherit;font-weight:800;font-size:14.5px;text-decoration:none;cursor:pointer}'
    + '.lfpo .lfev-r2 .cp{background:#1E4A76;color:#fff}.lfpo .lfev-r2 .kk{background:#FEE500;color:#191919}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ── 행사가 열려 있나(남은 수는 묻지 않음) ── */
  var OPEN = null, waiters = [];
  function whenOpen(f) { if (OPEN !== null) { f(OPEN); } else { waiters.push(f); } }
  var RFREE = !!(window.LFRoute && LFRoute.ev('card') && LFRoute.ev('card').ev === N.ev);   /* v2.1 총괄-1219-43 부품이 열렸다고 하면 서버 답을 기다리지 않고 열림 · 서버가 「닫힘」이라 분명히 답할 때만 닫음(느린 카톡 망 · 서버 못 닿음 = 결제로 떨어지던 것) */
  if (RFREE) { OPEN = true; }
  jsonp('a=evopen&ev=' + encodeURIComponent(N.ev), function (d) { if (RFREE) { if (d && d.ok && d.open === false && (d.over || !d.full)) { OPEN = false; }   /* v2.5 기간이 끝난 때만 결제 · 수가 찬 때(full)는 선물권 상자를 그대로 두고 누르면 서버 안내 글 — 선물권으로 온 분께 결제가 나오던 것(운영-1228-22 ①) */
     else { OPEN = true; } } else { OPEN = !!(d && d.ok && d.open); } var w = waiters; waiters = []; w.forEach(function (f) { f(OPEN); }); if (OPEN) { top(); } });
  function top() {
    if (document.getElementById('lfevTop')) { return; }
    var w = document.querySelector('.wrap'); if (!w) { return; }
    var d = document.createElement('div'); d.className = 'lfev-top'; d.id = 'lfevTop';
    d.innerHTML = E.line ? '<b>' + esc(E.line) + '</b>' : (E.icon + ' <b>' + esc(E.name) + '</b> · ' + E.top);   /* ★v1.3 */
    w.insertBefore(d, w.firstChild);
  }

  /* ── ③ 결제 상자 자리 ── */
  var origBox = window.payBox, origDraw = window.drawSent, closed = false;
  function evBox() {
    var box = document.getElementById('payOne'); if (!box || !window.SENT || !SENT.length) { return; }
    try { if (window.kpv) { kpv(); var c2 = document.querySelector('#kpv .cap2'); if (c2) { c2.innerHTML = '☝️ 받는 분 화면을 보여 드리는 그림이에요.<br>아래 「' + esc(E.go) + '」를 누르면 이 모양으로 보낼 수 있어요.'; } } } catch (eK) { }
    box.innerHTML = '<div class="lfpo"><h4>' + E.icon + ' ' + esc(E.name) + '</h4>'
      + (E.big ? '<div class="lfev-big">' + E.big + '</div>' : '')
      + '<div class="s">' + esc(E.note) + '</div>'
      + '<button type="button" class="go" id="lfevGo">' + (E.noIcon ? '' : E.icon + ' ') + esc(E.go) + '</button></div>';
    /* v1.9 총괄-1219-40 대표 17:19 「무료 버전에 돈 얘기 금지」 — 지운 값(빨간 두 줄 29,900원)도 그리지 않음 */   /* v1.4 지운 값은 결제 서버 값 그대로(지어내지 않음) */
    document.getElementById('lfevGo').onclick = function () {
      var b = this; if (b.disabled) { return; } b.disabled = true; b.textContent = E.busy;
      /* v2.0 총괄-1219-42 받는 분이 여럿이라 카드가 여러 장이어도 장마다 선물권(D-15) — 전에는 한 장일 때만 · 여러 장이면 결제로 떨어짐 */
      var L = SENT.slice(), got = [], fail = null;
      (function one(i) {
        if (i >= L.length) {
          var o = {}; try { o = JSON.parse(ls(PAID) || '{}'); } catch (e) { o = {}; }
          got.forEach(function (c) { o[c] = 'ev:' + N.ev; }); ls(PAID, JSON.stringify(o));
          if (got.length === L.length) {
            try { var kv = document.getElementById('kpv'); if (kv) { kv.innerHTML = ''; } } catch (eV) { }
            try { if (window.cheer) { cheer(); } } catch (eC) { }
            try { if (window.gtag) { gtag('event', 'lf_event', { ev: N.ev, from: N.ch, n: L.length }); } } catch (eG) { }
            window.drawSent(); return;
          }
          var d = fail;
          if (d && d.code === 'over') { closed = true; say(d.msg); if (origBox) { box.innerHTML = ''; origBox(); } return; }   /* 행사 마감(12/25 뒤)만 결제 */
          b.disabled = false; b.textContent = E.go;
          say((d && d.msg) || '연결이 잠시 끊겼어요. 한 번 더 눌러 주세요.');
          return;
        }
        var s = L[i];
        if (got.indexOf(s.c) >= 0) { one(i + 1); return; }
        post({ a: 'evtake', ev: N.ev, id: s.c, k: s.k, ch: N.ch, dv: dv() + '-' + s.c }, function (d) {   /* 카드마다 다른 표시 — 서버 「휴대폰 하나에 한 장」(code dv)에 안 걸림 */
          if (d && d.ok) { got.push(s.c); one(i + 1); return; }
          fail = d; one(L.length);
        });
      })(0);
    };
  }
  window.payBox = function () {
    var a = arguments, self = this;
    var cat = (window.nyArt && nyArt()) ? 'ny' : 'xmas';   /* v1.6 카드 갈래 · v1.8 판정은 LFRoute(행사 표 only) */
    if (window.LFRoute ? !LFRoute.decide('card', cat).free : (E.only && cat !== E.only)) { return origBox && origBox.apply(self, a); }
    if (closed || window.DEMO || !window.SENT || !SENT.length) { return origBox && origBox.apply(self, a); }
    whenOpen(function (open) { if (open) { evBox(); } else if (origBox) { origBox.apply(self, a); } });
  };

  /* ── ④ 보내기 상자 아래 의견 단추 ── */
  function isEv() { try { var o = JSON.parse(ls(PAID) || '{}'); return window.SENT && SENT.length && o[SENT[0].c] === 'ev:' + N.ev; } catch (e) { return false; } }
  function fbPanel() {
    if (E.nofb) { return; }   /* ★v1.2 의견 · 응모가 없는 행사(선물권) */
    var L = document.getElementById('sendList'); if (!L || document.getElementById('lfevFb') || !isEv()) { return; }
    var s = SENT[0], pick = [0, 0, 0], sent = false, had = ls(NOK + '_' + s.c);
    var d = document.createElement('div'); d.className = 'lfpo'; d.id = 'lfevFb';
    function noHtml(no) {
      return '<div style="text-align:center"><h4>🎁 응모됐어요</h4><div class="lfev-no">' + esc(no) + '</div>'
        + '<div class="msg">' + E.gift + '<br>당첨 번호는 사랑흐름 카카오톡 채널에 올려요. 당첨되시면 이 번호를 채널 채팅으로 보내 주세요.<br><a href="https://pf.kakao.com/_ExndxfX/chat" target="_blank" rel="noopener" style="display:inline-block;margin-top:8px;padding:8px 14px;border-radius:10px;background:#FEE500;color:#191919;font-weight:800;text-decoration:none">카카오톡으로 문의하기 ›</a></div>'
        + '<div class="lfev-r2"><button type="button" class="cp" id="lfevCp">📋 응모 번호 복사</button><a class="kk" href="' + CHAN + '" target="_blank" rel="noopener">💬 채널 추가</a></div></div>';
    }
    function wireNo(no) { var c = document.getElementById('lfevCp'); if (c) { c.onclick = function () { var ok = function () { say('응모 번호를 복사했어요'); }; if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(no).then(ok, function () { say(no); }); } else { say(no); } }; } }
    if (had) { d.innerHTML = noHtml(had); L.appendChild(d); wireNo(had); return; }
    d.innerHTML = '<h4>' + esc(E.fbHead) + '</h4><div class="s">' + esc(E.fbSub) + '</div>'
      + E.q.map(function (q, i) { return '<div class="lfev-q"><p>' + esc(q[0]) + '</p><div class="bs">' + q[1].map(function (t, j) { return '<button type="button" data-q="' + i + '" data-v="' + (j + 1) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>'; }).join('');
    L.appendChild(d);
    [].forEach.call(d.querySelectorAll('button[data-q]'), function (b) {
      b.onclick = function () {
        if (sent) { return; }
        var i = +b.getAttribute('data-q'); pick[i] = +b.getAttribute('data-v');
        [].forEach.call(d.querySelectorAll('button[data-q="' + i + '"]'), function (x) { x.classList.toggle('on', x === b); });
        if (pick[0] && pick[1] && pick[2]) {
          sent = true; say('응모하는 중이에요…');
          post({ a: 'evfb', ev: N.ev, id: s.c, k: s.k, q1: pick[0], q2: pick[1], q3: pick[2] }, function (r) {
            if (r && r.ok) { ls(NOK + '_' + s.c, r.no); d.innerHTML = noHtml(r.no); wireNo(r.no); d.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
            sent = false; say('연결이 잠시 끊겼어요. 마지막 단추를 한 번 더 눌러 주세요.');
          });
        }
      };
    });
  }
  window.drawSent = function () { var r = origDraw && origDraw.apply(this, arguments); try { fbPanel(); } catch (e) { } return r; };
})();
