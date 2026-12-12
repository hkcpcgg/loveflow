/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/mine-trip.js · v1 · 261213 · [상품 공사 · 총괄-1212-47 ⑨ · 설계도 v3 F 내 서비스 · 5장 주인 한 장]
   「내 서비스」(/mine/ · 총괄)에 상품 공사 몫 「이 회원 · 이 휴대폰 것」을 한 줄씩 주는 창구 — 여행 · 기록(여권) · 내가 선물한 여행
   · 카드 · 전단지는 지금 그대로 lf/acct.js LFAcct.mine(cb)(마음 카드 서버 a=mine) + 이 휴대폰 열쇠(lfCardKeys · lfPosterKeys)
   쓰는 법:  <script src="/lf/mine-trip.js?v=1"></script>
            LFMineTrip.get(function (r) { r.trip → [{ t, s, u }] · r.gift → [{ t, s, u }] })   ← 이 휴대폰 것은 곧바로 · 회원 것은 서버 답 뒤 한 번 더 부름(두 번 불릴 수 있음 · 같은 줄은 하나로)
   주인 확인(설계도 5장):
     여권  = ① 이 휴대폰에 저장한 여권(lf_passport · 「내 여행」 화면 「이 휴대폰에 여권 저장」)
            ② 로그인 회원에 이은 여권(결제 서버 passMine · 여권번호 + 구매 때 이메일 확인 번호로 이은 것만 · 우리 이야기 열쇠 lf_mine_mk)
     선물  = 이 휴대폰이 기억하는 선물함(lf_gift_boxes · 결제 뒤 /gift/ 가 넣음) — 받는 분 · 내용은 안 보임
   이름 · 전화 · 이메일은 쓰지 않음 · 여권번호는 가려서(LF-•••12)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var PAY = 'https://script.google.com/macros/s/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip_UurBfQ-53bxgq2T63dSre6YO9j4hxBZM1A/exec';   /* 결제 서버 M1A */
  function ls(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
  function mask(p) { return String(p).replace(/^(LF[ML]?-)(.*)(..)$/, function (_, a, m, z) { return a + m.replace(/./g, '•') + z; }); }
  function ok(p) { return /^LF[ML]?-[A-Z0-9]{4,}$/.test(p); }
  function jsonp(url, cb) {
    var n = 'lfmt' + Date.now() + Math.floor(Math.random() * 1e4), done = false, s = document.createElement('script');
    window[n] = function (r) { if (done) { return; } done = true; try { delete window[n]; } catch (e) { } cb(r); };
    s.src = url + '&callback=' + n; s.onerror = function () { if (done) { return; } done = true; cb(null); }; document.body.appendChild(s);
    setTimeout(function () { if (done) { return; } done = true; cb(null); }, 15000);
  }
  function get(cb) {
    var seen = {}, trip = [], gift = [];
    function addP(p, s) { p = String(p || '').trim().toUpperCase(); if (!ok(p) || seen[p]) { return; } seen[p] = 1; trip.push({ t: '사랑흐름 여권 ' + mask(p), s: s, u: '/my/trip/?id=' + encodeURIComponent(p) }); }
    addP(ls('lf_passport'), '이 휴대폰에 저장한 여권');
    var g = []; try { g = JSON.parse(ls('lf_gift_boxes') || '[]') || []; } catch (e) { g = []; }
    g.forEach(function (x) { if (x && x.no && x.k) { gift.push({ t: '선물 ' + x.no, s: '내가 선물한 여행 · 받는 분께 보내기', u: '/gift/?no=' + encodeURIComponent(x.no) + '&k=' + encodeURIComponent(x.k) }); } });
    cb({ trip: trip.slice(), gift: gift.slice() });
    var mk = ls('lf_mine_mk'); if (!mk) { return; }
    jsonp(PAY + '?action=passMine&mk=' + encodeURIComponent(mk), function (r) {
      if (!r || r.status !== 'ok' || !r.list || !r.list.length) { return; }
      var n0 = trip.length; r.list.forEach(function (x) { addP(x.pp, '로그인 계정에 이은 여권' + (x.at ? ' · ' + x.at : '')); });
      if (trip.length > n0) { cb({ trip: trip.slice(), gift: gift.slice() }); }
    });
  }
  window.LFMineTrip = { get: get, ver: '1' };
})();
