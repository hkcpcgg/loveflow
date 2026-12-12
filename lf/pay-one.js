/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/pay-one.js · v6.4 · 261212 · [상품-1212-02 설계 v0.2 · 787 · 대표 「1 번부터 7 번까지 쭉」 14:21] 패키지 결제를 그 자리에서 + 이용권
       ① LFPayOne.pack(상자, { parts:['card','poster'], back:'/use/pack/' }) — 고른 것 합계(결제 서버 op=price 를 더함 · 화면 숫자 안 씀) · 카드 결제 · 계좌이체 두 칩 · 주문번호 LF-PACK-12자리
       ② LFPayOne.resume('pack', cb) — 돌아오면 결제 서버 승인(pack=고른 것) › 마음 카드 서버 23 a=credit › cb({ state:'paid', vouchers:[{no, what, name}] }) · 이용권은 이 휴대폰에도 기억(lfVouchers)
       ③ 마음 카드 · 전단지 결제 상자 위에 「이용권으로 완성」(이 휴대폰에 쓸 이용권이 있을 때) · 「이용권 번호가 있어요 ›」(스마트스토어 주문 코드 · 787) — a=redeem
       ④ 값 기억(lfPayPrice)에 bcard 도 · 그 밖 v6.3 한 줄도 안 바뀜
   (이전) lf/pay-one.js · v6.3 · 261212 · [운영-1212-04 ③ 카카오 로그인 하나] 결제가 끝나면(승인 이음 성공) 주문번호를 lf/acct.js 로 넘김 — 로그인한 손님이면 마음 카드 서버 22 계정 장부에 주문번호 ↔ 회원번호 · 아니면 휴대폰에 기억만 · [무손] 그 밖 v6.2 전부
   (이전) lf/pay-one.js · v6.2 · 261212 · [대표 12:20 「빨강은 경계 · 부정의 색 · 결제를 빨강으로 유도하는 곳은 없음」 · 12:24 「A로 OK」] 결제 단추 빨강 #C8202F › 표준 남색 #1E4A76(깜빡임도 남색) · 고른 결제 방법 칸은 남색 테두리 · 옅은 바탕(누를 곳은 결제 단추 하나만 진하게) · [무손] 그 밖 v6.1 전부
   (이전) lf/pay-one.js · v6.1 · 261212 · [대표 12:01] 결제 상자 아래 「단체 · 법인 계좌 · 세금계산서 … 신청 상담」 · 계좌이체 안내의 「현금영수증 · 법인 계좌」 말 걷음 → 맨 아래 작은 「기타 문의 ›」(카카오 /chat) 하나 · 계좌이체 안내는 「결제 창에서 내 은행 계좌를 골라 바로 결제돼요」 한 줄 · [무손] 그 밖 v6 전부
   (이전) lf/pay-one.js · v6 · 261212 · [총괄-1212-02 ① · 대표 OK 11:35] 결제 방법 「💳 카드 결제」 · 「🏦 계좌이체」 두 단추(모든 결제 상자 · 카드 · 전단지 · 놀이 · 본부) · 계좌이체 = 토스 결제 창 안 바로 승인(method TRANSFER · 현금영수증 소득공제 기본 · 상점 계약 있음) · 사람이 입금 확인하는 무통장(이름 · 휴대폰 입금 신청)은 손님 화면에서 내림(이미 신청한 카드는 그 안내 그대로 · 남은 것만 마무리) · 단체 · 법인 계좌 · 세금계산서는 「○○ 신청 상담 ›」(카카오 /chat · 새 창) · 법인 계좌는 토스 계좌이체 안 됨 한 줄 · 고른 단추 색 #1E4A76 › 남색 #1E4A76 · 서버(결제 서버 · 마음 카드 서버)는 그대로(승인이면 결제 수단과 상관없이 「유료」) · [무손] 그 밖 v5.2 전부
   (이전) lf/pay-one.js · v5.2 · 261205 · [운영 관리 575번] 단추 위 동의 문장 「주문 내용과 이용약관 · 환불정책 · 개인정보처리방침을 확인했고, 결제에 동의합니다」 + 세 링크 같은 자리. [무손] 그 밖 v5.1 전부.
   (이전) lf/pay-one.js · v5.1 · 261204 · [상품 공사 · 대표 17:59 「카드 결제를 계속 눌렀는데 아래 확인이 또 있었다 · 헛손질」] 확인 상자(confirm · card): 「결제 방법을 골라 주세요」 · 동의 체크 + 구매하기 두 번 → 「동의하고 카드로 결제하기 · 값」 한 번 · 이미 고른 방법을 또 누르면 다음 할 일로 데려가고 깜빡임. [무손] 그 밖 v5 전부.
   (이전) lf/pay-one.js · v5 · 261202 · [소통 403 · 419 · 422 · 대표 12월 2일 14시 5분 「결제 창에 계좌이체 · 현금영수증 · 세금계산서」 · 18시 36분 결정 셋 · 18시 44분 「결정 세 가지대로 결제 창 지어서 보여 줘」] 카드 결제 전 확인 상자(confirm · kind card)에 「💳 카드 결제 / 🏦 계좌이체」 두 길. 계좌이체: 입금 계좌(기업은행 289-069734-01-012 · 예금주 사랑흐름 황규찬 · 계좌번호 복사) · 「입금이 확인되면 카드 링크를 보내 드려요」 · 입금하실 분 · 링크 받을 휴대폰 · 증빙(필요 없음 / 현금영수증: 용도 · 번호 / 세금계산서: 상호 · 사업자등록번호 · 담당자 · 연락처 · 받을 이메일 · 사업자등록증 사진 · 명함 사진(골라서)) · 「매달 모아 월말에 한 번 발행」 안내 · 동의 · 「입금 신청하기」 → 마음 카드 서버 15 a=bank(「계좌이체 접수」 탭 · 사진은 비공개 폴더) → 「입금 신청을 받았어요」(이 기기에 기억 · 다시 열어도 그 상자). 포스터 · confirm 없는 것은 v4 그대로.
   (이전) lf/pay-one.js · v4 · 261201 · [④크리스마스 카드 · 작업 지시서 225번 v1.2 1장 4 · 2장 1 · 2 · 8 · 대표 OK 13시 11분] render 에 confirm:true 를 주면 「결제 전에 확인해 주세요」 상자(상품 · 값(부가세 포함) · 링크 하나를 몇 분께나 · 1년 같은 주소 · 환불 한 줄) + 동의 + 「구매하기」 단추 · 결제 창으로 갈 때 「안전한 결제를 위해 결제 화면으로 이동해요.」 · 결제가 안 끝나면 「결제가 완료되지 않았어요. 만든 카드는 그대로 있어요. 결제 내역을 확인한 뒤 다시 해 주세요.」(표준 v0.2 3장 2). confirm 을 안 주면(포스터) v3 그대로.
   (이전) lf/pay-one.js · v3 · 261127 · [사랑흐름 총괄 68번 · 대표 OK 12:50] 결제 창으로 가기 직전에 마음 카드 서버(12 버전 a=pend)에 「이 주문번호 = 이 장들」을 맡김 › 손님이 돌아오지 못해도 서버가 5분 안에 「유료」로 붙임. 맡기기가 늦거나 안 돼도 결제는 그대로 이어짐(8초 기다림). 그 밖 v2 그대로.
   (이전) lf/pay-one.js · v2 · 261125 · [착수 차례 5-2 유료 기능 잠금] render 에 note(넣은 유료 기능 · 결제하지 않으면 어떻게 보이는지) 한 줄. 그 밖 v1 그대로.
   (이전) lf/pay-one.js · v1 · 261125 · [착수 차례 5-1 손님 결제 화면 잇기]
   마음 카드 · 디지털 포스터를 다 만든 화면에 붙는 「유료 결제」 상자 하나.

   ─ 판매 스위치 ─ 값은 결제 서버(유료여행지도 tossConfirm v6 · op=price)가 서버 보관함 CARD_PRICE · POSTER_PRICE 를 읽어 알려 줌.
                  값이 0(넣지 않음)이면 상자를 아예 그리지 않음 = 지금처럼 무료로만 보임.
   ─ 흐름 ─ 동의 한 줄 › 「결제 창으로 잠시 이동해요」 양해 › 토스 결제 창(주문번호 LF-CARD-12자리 · LF-POSTER-12자리)
           › 돌아오면 결제 서버 tossConfirm 승인 › 마음 카드 서버 a=pay(장마다 「유료」) › 「유료 카드가 됐어요」
   ─ 근거 ─ 승인 줄에 들어온 길 · 안내자(ORG-…)를 함께 적음(외부 안내자 수수료 근거) · 손님 연락처는 받지 않음.
   ─ 쓰는 법 ─
       LFPayOne.render(상자, { kind:'card'|'poster', ver:'3-7', items:[{id,k}], name:'마음 카드 3장', back:'/card/make.html',
                               extra:{…돌아와서 쓸 것}, beforeLeave:function(done){ done(true); } })
       LFPayOne.resume('card', function(r){ r.state = 'paid' | 'fail' | 'linkfail' · r.pend = 떠나기 전 적어 둔 것 })
   [원칙] 백틱 금지 · 문자열 연결(+)만
   ═══════════════════════════════════════════════════════════════ */
(function(){
  var PAY = 'https://script.google.com/macros/s/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip_UurBfQ-53bxgq2T63dSre6YO9j4hxBZM1A/exec';
  var CARD = 'https://script.google.com/macros/s/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA_LK0cdpGfvrreP-FaS3837qQ5O4R194R42PYzC7/exec';
  var CK = 'live_ck_nRQoOaPz8LEovWPx0WGN3y47BMw6';
  var PEND = 'lfPayPend', PAID = 'lfPaidIds', BANKQ = 'lfBankReq';
  var KAKAO = 'https://pf.kakao.com/_ExndxfX/chat';   /* v6 단체 · 법인 · 세금계산서 상담 */
  var BANK = { name: '기업은행', no: '289-069734-01-012', who: '사랑흐름 황규찬' };   /* v5 대표 결정 422번 · 화면에 바로 */
  var WORD = { card: { n: '마음 카드', one: '장', up: '유료 카드', sample: '/card/sample.html', same: '보낸 주소는 그대로예요.' },
               poster: { n: '디지털 전단지', one: '장', up: '유료 전단지', sample: '', same: '주소와 QR은 그대로예요.' } };
  var WAYS = { invite: '초대장', guide: '안내 받아보기', partner: '안내자', org: '기관', ad: '광고', direct: '직접' };

  function ls(k, v){ try{ if (v === undefined) { return localStorage.getItem(k) || ''; } if (v === '') { localStorage.removeItem(k); } else { localStorage.setItem(k, v); } }catch(e){ return ''; } }
  function esc(x){ return String(x == null ? '' : x).replace(/[&<>"]/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function won(n){ return Number(n || 0).toLocaleString('ko-KR') + '원'; }

  /* 들어온 길 · 안내자 — lf/way.js · pay.html lfOrg 와 같은 기억 자리(lf_way · lf_org)를 씀. 이 화면 주소에 꼬리표가 있으면 새로 적음 */
  (function pick(){
    try{
      var q = new URLSearchParams(location.search), now = (new Date()).getTime();
      var w = (q.get('way') || '').toLowerCase();
      if (w) { localStorage.setItem('lf_way', (WAYS[w] || '그 밖') + '|' + now); }
      else if (q.get('utm_source') || q.get('utm_medium')) { localStorage.setItem('lf_way', '광고|' + now); }
      var o = /^ORG-[A-Za-z0-9]+$/i.exec(q.get('lf') || '');
      if (o) { localStorage.setItem('lf_org', o[0].toUpperCase() + '|' + now); }
    }catch(e){}
  })();
  function org(){ var v = ls('lf_org').split('|')[0] || ''; return /^ORG-[A-Za-z0-9]+$/i.test(v) ? v.toUpperCase() : ''; }
  function way(){
    var raw = ls('lf_way'), a = raw.split('|');
    if (raw && (new Date()).getTime() - Number(a[1] || 0) <= 30 * 24 * 3600 * 1000 && a[0]) { return a[0]; }
    return org() ? '안내자' : '직접';
  }

  function jsonp(base, params, done){
    var cb = 'lfpo' + Date.now() + Math.floor(Math.random() * 1000), fin = false, sc = document.createElement('script');
    var tm = setTimeout(function(){ if (fin) { return; } fin = true; cl(); done(null); }, 25000);
    function cl(){ try{ delete window[cb]; }catch(e){ window[cb] = undefined; } if (sc.parentNode) { sc.parentNode.removeChild(sc); } }
    window[cb] = function(r){ if (fin) { return; } fin = true; clearTimeout(tm); cl(); done(r); };
    var u = base + '?callback=' + cb;
    for (var k in params) { if (params[k] !== '' && params[k] != null) { u += '&' + k + '=' + encodeURIComponent(params[k]); } }
    sc.src = u; sc.onerror = function(){ if (fin) { return; } fin = true; clearTimeout(tm); cl(); done(null); };
    document.body.appendChild(sc);
  }

  /* 값 묻기 — 10분 기억 · 서버가 답하지 않으면 0(상자 안 그림) */
  function price(kind, cb){
    try{ var c = JSON.parse(sessionStorage.getItem('lfPayPrice') || 'null'); if (c && Date.now() - c.at < 600000 && (kind !== 'bcard' || 'bcard' in c)) { return cb(Number(c[kind]) || 0); } }catch(e){}
    jsonp(PAY, { action: 'tossConfirm', op: 'price' }, function(r){
      if (!r || r.status !== 'ok') { return cb(0); }
      try{ sessionStorage.setItem('lfPayPrice', JSON.stringify({ at: Date.now(), card: Number(r.card) || 0, poster: Number(r.poster) || 0, bcard: Number(r.bcard) || 0 })); }catch(e){}   /* v6.4 bcard */
      cb(Number(r[kind]) || 0);
    });
  }

  /* v6.3 결제 끝 — 주문번호를 내 카카오에 잇기(lf/acct.js · 로그인 안 했으면 기억만 · 나중에 로그인하면 이음 · 운영-1212-04 ③) */
  function acctOrder(oid){
    function go(){ try{ window.LFAcct.order(oid); }catch(e){} }
    if (window.LFAcct) { go(); return; }
    var sc = document.createElement('script'); sc.src = '/lf/acct.js?v=1'; sc.onload = go; document.head.appendChild(sc);
  }
  function paidIds(){ try{ return JSON.parse(ls(PAID) || '{}'); }catch(e){ return {}; } }
  function markPaid(items, oid){ var o = paidIds(); items.forEach(function(x){ o[x.id] = oid; }); ls(PAID, JSON.stringify(o)); }
  function oid(kind){
    var s = '', ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', a = new Uint8Array(12);
    try{ crypto.getRandomValues(a); }catch(e){ for (var j = 0; j < 12; j++) { a[j] = Math.floor(Math.random() * 256); } }
    for (var i = 0; i < 12; i++) { s += ch.charAt(a[i] % ch.length); }
    return 'LF-' + kind.toUpperCase() + '-' + s;
  }

  var CSS = '.lfpo{background:#fff;border:1px solid #E4E0D8;border-radius:16px;padding:16px 16px 14px;margin:14px 0;text-align:left;color:#1D2433}'
    + '.lfpo h4{margin:0 0 4px;font-size:16px;font-weight:800}'
    + '.lfpo .sum{font-size:15px;margin:2px 0 6px}.lfpo .sum b{font-size:18px}'
    + '.lfpo .cmp{display:inline-block;font-size:13px;color:#1E4A76;text-decoration:underline;margin-bottom:8px}'
    + '.lfpo label{display:flex;gap:8px;align-items:flex-start;font-size:14px;line-height:1.5;cursor:pointer;min-height:44px;padding-top:6px}'
    + '.lfpo label input{width:20px;height:20px;flex:0 0 20px;margin:1px 0 0;accent-color:#1E4A76}'
    + '.lfpo .s{font-size:12.5px;color:#667085;line-height:1.6;margin:2px 0 10px}.lfpo .s a{color:#667085}'
    + '.lfpo button.go{width:100%;min-height:50px;border:0;border-radius:14px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;font-size:16px;cursor:pointer}'
    + '.lfpo button.go:disabled{opacity:.5;cursor:default}'
    + '.lfpo.ok{text-align:center}.lfpo.ok h4{color:#1E4A76}.lfpo .msg{font-size:14px;color:#667085;line-height:1.6;margin:4px 0 0}'
    + '.lfpo-lv{position:fixed;inset:0;z-index:3000;background:rgba(15,20,30,.55);display:none;align-items:flex-end;justify-content:center}'
    + '.lfpo-lv.on{display:flex}'
    + '.lfpo-lv .bx{width:100%;max-width:480px;background:#fff;border-radius:20px 20px 0 0;padding:22px 20px 26px;text-align:center;color:#1D2433}'
    + '.lfpo-lv h3{font-size:17px;margin:0 0 8px}.lfpo-lv p{font-size:14px;color:#667085;line-height:1.7;margin:0 0 16px}'
    + '.lfpo-lv .row{display:flex;gap:8px}.lfpo-lv .row button{flex:1;border:0;border-radius:14px;padding:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;min-height:48px}'
    + '.lfpo-lv .no{background:#F1EEE8;color:#1D2433}.lfpo-lv .yes{background:#1E4A76;color:#fff}'
    + '.lfpo ul.cf{margin:6px 0 8px;padding-left:18px;font-size:14.5px;line-height:1.75}.lfpo ul.cf b{font-size:17px}'
    + '.lfpo .pwq{margin:12px 0 0;font-weight:800;font-size:14.5px;color:#1D2433}.lfpo .agt{margin:8px 0 0}.lfpo .wcard .go{background:#1E4A76!important;color:#fff!important}@keyframes lfpoB{0%,100%{box-shadow:0 0 0 0 rgba(30,74,118,0)}50%{box-shadow:0 0 0 6px rgba(30,74,118,.35)}}.lfpo-blink{animation:lfpoB .5s ease 3}'
    + '.lfpo .pw{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0 6px}'
    + '.lfpo .pw button{min-height:52px;border:1.5px solid #D8D2C6;background:#fff;border-radius:14px;font:inherit;font-weight:800;font-size:15.5px;color:#1D2433;cursor:pointer}'
    + '.lfpo .pw button.on{border:2px solid #1E4A76;background:#EEF2F8;color:#1E4A76}'
    + '.lfpo .acct{background:#F6F2EA;border:1px solid #E4DCCB;border-radius:14px;padding:12px 14px;margin:8px 0 10px}'
    + '.lfpo .acct .r{display:flex;justify-content:space-between;gap:8px;font-size:14px;line-height:1.9}.lfpo .acct .r span{color:#667085}.lfpo .acct .r b{font-size:15.5px;text-align:right}'
    + '.lfpo .acct .no{font-size:18px;letter-spacing:.3px}'
    + '.lfpo .acct button{margin-top:8px;width:100%;min-height:42px;border:0;border-radius:12px;background:#fff;border:1.5px solid #1E4A76;color:#1E4A76;font:inherit;font-weight:800;font-size:14.5px;cursor:pointer}'
    + '.lfpo .bk1{font-size:15px;font-weight:800;color:#B3261E;line-height:1.6;margin:0 0 10px}'
    + '.lfpo .fl{display:block;margin:10px 0 0;font-size:14px;font-weight:700}.lfpo .fl small{font-weight:500;color:#667085}'
    + '.lfpo .fl input[type=text],.lfpo .fl input[type=tel],.lfpo .fl input[type=email]{display:block;width:100%;margin-top:5px;min-height:46px;border:1.5px solid #D8D2C6;border-radius:12px;padding:10px 12px;font:inherit;font-size:16px;box-sizing:border-box}'
    + '.lfpo .fbtn{display:flex;align-items:center;justify-content:center;margin-top:6px;min-height:46px;border:1.5px dashed #1E4A76;border-radius:12px;color:#1E4A76;font-weight:800;font-size:14.5px;cursor:pointer;background:#fff}'
    + '.lfpo .ev{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:6px}'
    + '.lfpo .ev button,.lfpo .ux button{min-height:44px;border:1.5px solid #D8D2C6;background:#fff;border-radius:12px;font:inherit;font-weight:700;font-size:14px;color:#1D2433;cursor:pointer;padding:4px}'
    + '.lfpo .ev button.on,.lfpo .ux button.on{border-color:#1E4A76;background:#EEF2F8;color:#1E4A76}'
    + '.lfpo .ux{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px}'
    + '.lfpo .evb{border-top:1px dashed #E4DCCB;margin-top:10px;padding-top:2px}'
    + '.lfpo .mon{font-size:13px;color:#1D2433;background:#FFF6E0;border-radius:10px;padding:8px 10px;margin:10px 0 0;line-height:1.55}'
    + '.lfpo .vbar{border:1.5px solid #1E4A76;border-radius:14px;padding:10px 12px;margin:8px 0 10px;background:#F7F9FC}'
    + '.lfpo .vbar .vgo{width:100%;min-height:48px;border:0;border-radius:12px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;font-size:15.5px;cursor:pointer}'
    + '.lfpo .vbar .vin{display:block;margin:6px auto 0;border:0;background:none;color:#1E4A76;font:inherit;font-weight:700;font-size:14px;cursor:pointer;min-height:36px}'
    + '.lfpo .vbar .vrow{display:flex;gap:6px;margin-top:6px}.lfpo .vbar .vrow[hidden]{display:none}.lfpo .vbar .vno{flex:1;min-width:0;min-height:44px;border:1.5px solid #D8D2C6;border-radius:12px;padding:8px 10px;font:inherit;font-size:16px;box-sizing:border-box;text-transform:uppercase}'
    + '.lfpo .vbar .vok{min-width:80px;border:0;border-radius:12px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;cursor:pointer}'
    + '.lfpo .shot{display:flex;gap:6px;margin-top:6px}.lfpo .shot img{width:64px;height:48px;object-fit:cover;border-radius:8px;border:1px solid #ddd}';
  function css(){ if (document.getElementById('lfpoCss')) { return; } var s = document.createElement('style'); s.id = 'lfpoCss'; s.textContent = CSS; document.head.appendChild(s); }

  function toss(cb, fail){
    if (window.TossPayments) { return cb(); }
    var sc = document.createElement('script'); sc.src = 'https://js.tosspayments.com/v2/standard';
    sc.onload = cb; sc.onerror = fail; document.head.appendChild(sc);
  }

  /* 결제 창으로 가기 전 양해 */
  var FAILC = '결제가 완료되지 않았어요. 만든 카드는 그대로 있어요. 결제 내역을 확인한 뒤 다시 해 주세요.';
  function leave(go, W, conf){
    css();
    var lv = document.getElementById('lfpoLv');
    if (!lv) {
      lv = document.createElement('div'); lv.className = 'lfpo-lv'; lv.id = 'lfpoLv';
      lv.innerHTML = '<div class="bx"><h3>결제 창으로 잠시 이동해요</h3><p id="lfpoLvP"></p><div class="row"><button type="button" class="no" id="lfpoNo">취소</button><button type="button" class="yes" id="lfpoGo">결제하러 가기</button></div></div>';
      document.body.appendChild(lv);
    }
    document.getElementById('lfpoLvP').innerHTML = '결제는 토스 결제 창에서 해요.<br>' + (W.pk ? '고르신 것은 그대로 있어요.' : '만든 ' + W.n + '는 그대로 있어요.') + '<br>결제를 마치시면 이 자리로 돌아와요.';
    lv.querySelector('h3').textContent = conf ? '안전한 결제를 위해 결제 화면으로 이동해요.' : '결제 창으로 잠시 이동해요';   /* v4 */
    lv.classList.add('on');
    var g = document.getElementById('lfpoGo');
    g.disabled = false; g.textContent = '결제하러 가기';
    document.getElementById('lfpoNo').onclick = function(){ lv.classList.remove('on'); };
    g.onclick = function(){ g.disabled = true; g.textContent = '결제 창을 여는 중이에요…'; go(function(){ g.disabled = false; g.textContent = '결제하러 가기'; lv.classList.remove('on'); }); };
    return lv;
  }

  /* v5 계좌이체 */
  function bankReq(){ try{ return JSON.parse(ls(BANKQ) || '{}'); }catch(e){ return {}; } }
  function bankDoneHtml(no, n){
    return '<div class="lfpo ok"><h4>✓ 입금 신청을 받았어요</h4>'
      + '<div class="acct" style="text-align:left"><div class="r"><span>은행</span><b>' + BANK.name + '</b></div><div class="r"><span>계좌번호</span><b class="no">' + BANK.no + '</b></div><div class="r"><span>예금주</span><b>' + BANK.who + '</b></div>' + (n ? '<div class="r"><span>보낼 돈</span><b>' + won(n) + '</b></div>' : '') + '<button type="button" class="cpy">계좌번호 복사</button></div>'
      + '<p class="bk1">입금이 확인되면 카드 링크를 보내 드려요.</p>'
      + '<p class="msg">접수 번호 ' + esc(no) + ' · 만든 카드는 그대로 있어요.</p></div>';
  }
  function copyAcct(el){
    var b = el.querySelector('.cpy'); if (!b) { return; }
    b.onclick = function(){
      var t = BANK.name + ' ' + BANK.no + ' ' + BANK.who;
      function ok(){ b.textContent = '✓ 복사했어요'; setTimeout(function(){ b.textContent = '계좌번호 복사'; }, 1800); }
      try{ navigator.clipboard.writeText(BANK.no).then(ok, function(){ prompt('계좌번호', t); }); }catch(e){ prompt('계좌번호', t); }
    };
  }
  function shrink(file, cb){   /* 사진을 긴 변 1600 · jpg 로 줄여 dataURL */
    if (!file || !/^image\//.test(file.type)) { return cb(''); }
    var fr = new FileReader();
    fr.onload = function(){
      var im = new Image();
      im.onload = function(){
        var k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas');
        c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
        c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
        try{ cb(c.toDataURL('image/jpeg', 0.82)); }catch(e){ cb(''); }
      };
      im.onerror = function(){ cb(''); };
      im.src = fr.result;
    };
    fr.onerror = function(){ cb(''); };
    fr.readAsDataURL(file);
  }
  /* v6 결제 방법 두 단추 · 계좌이체 안내 · 단체 상담 줄 */
  function wayHtml(W){
    return '<p class="pwq">결제 방법을 골라 주세요</p><div class="pw"><button type="button" data-p="CARD" class="on">💳 카드 결제</button><button type="button" data-p="TRANSFER">🏦 계좌이체</button></div>'
      + '<p class="s trn" hidden style="margin:2px 0 0;color:#1D2433">결제 창에서 내 은행 계좌를 골라 바로 결제돼요</p>';
  }
  function grpHtml(W){   /* v6.1 대표 12:01 「쓸데없는 말로 손님을 불안하게 하지 말 것」 · 단체 · 법인 · 세금계산서 말 걷고 「기타 문의 ›」 하나 */
    return '<p class="s grp" style="margin:10px 0 0;text-align:center"><a href="' + KAKAO + '" target="_blank" rel="noopener" style="font-weight:700;color:#667085">기타 문의 ›</a></p>';
  }
  function bankHtml(n){
    return '<div class="wbank" hidden>'
      + '<div class="acct"><div class="r"><span>은행</span><b>' + BANK.name + '</b></div><div class="r"><span>계좌번호</span><b class="no">' + BANK.no + '</b></div><div class="r"><span>예금주</span><b>' + BANK.who + '</b></div><div class="r"><span>보낼 돈</span><b>' + won(n) + '</b></div><button type="button" class="cpy">계좌번호 복사</button></div>'
      + '<p class="bk1">입금이 확인되면 카드 링크를 보내 드려요.<br><small style="font-weight:600;color:#667085">만든 카드는 그대로 있어요. 아래를 적고 「입금 신청하기」를 눌러 주세요.</small></p>'
      + '<label class="fl">입금하실 분 이름<input type="text" class="bn" maxlength="30" placeholder="통장에 찍히는 이름" autocomplete="name"></label>'
      + '<label class="fl">카드 링크를 받을 휴대폰 번호<input type="tel" class="bp" maxlength="20" placeholder="010-0000-0000" inputmode="tel" autocomplete="tel"></label>'
      + '<div class="fl">영수증<div class="ev"><button type="button" data-e="none" class="on">필요 없어요</button><button type="button" data-e="cash">현금영수증</button><button type="button" data-e="tax">세금계산서</button></div></div>'
      + '<div class="evb ecash" hidden>'
      +   '<div class="fl">쓰는 곳<div class="ux"><button type="button" data-u="개인 소득공제" class="on">개인 (소득공제)</button><button type="button" data-u="사업자 지출증빙">사업자 (지출증빙)</button></div></div>'
      +   '<label class="fl">현금영수증 번호 <small>휴대폰 번호 또는 사업자등록번호</small><input type="text" class="cn" maxlength="20" inputmode="numeric"></label>'
      + '</div>'
      + '<div class="evb etax" hidden>'
      +   '<label class="fl">상호<input type="text" class="tn" maxlength="40"></label>'
      +   '<label class="fl">사업자등록번호<input type="text" class="tb" maxlength="12" inputmode="numeric" placeholder="000-00-00000"></label>'
      +   '<label class="fl">담당자 이름<input type="text" class="tm" maxlength="30"></label>'
      +   '<label class="fl">담당자 연락처<input type="tel" class="tp" maxlength="20" inputmode="tel"></label>'
      +   '<label class="fl">계산서 받을 이메일<input type="email" class="te" maxlength="80" autocomplete="email"></label>'
      +   '<label class="fl">사업자등록증 사진<span class="fbtn">📷 사진 고르기<input type="file" class="tf" accept="image/*" hidden></span></label><div class="shot sf"></div>'
      +   '<label class="fl">명함 사진 <small>(있으면)</small><span class="fbtn">📷 사진 고르기<input type="file" class="tc" accept="image/*" hidden></span></label><div class="shot sc"></div>'
      + '</div>'
      + '<p class="mon" hidden>현금영수증 · 세금계산서는 매달 모아 <b>월말에 한 번</b> 발행해요. 신청한 날 바로 나오지 않아요.</p>'
      + '<label style="margin-top:8px"><input type="checkbox" class="ag2"> 입금 안내를 확인했어요. 적은 정보는 입금 확인 · 카드 링크 보내기 · 영수증 발행에만 써요</label>'
      + '<button type="button" class="go gb" style="margin-top:8px">입금 신청하기</button>'
      + '</div>';
  }
  function bankWire(el, o, left, n){
    var w = el.querySelector('.wbank'), E = 'none', U = '개인 소득공제', F = { biz: '', card: '' };
    copyAcct(w);
    function q(c){ return w.querySelector(c); }
    Array.prototype.forEach.call(w.querySelectorAll('.ev button'), function(b){ b.onclick = function(){
      E = b.getAttribute('data-e');
      Array.prototype.forEach.call(w.querySelectorAll('.ev button'), function(x){ x.classList.toggle('on', x === b); });
      q('.ecash').hidden = E !== 'cash'; q('.etax').hidden = E !== 'tax'; q('.mon').hidden = E === 'none';
    }; });
    Array.prototype.forEach.call(w.querySelectorAll('.ux button'), function(b){ b.onclick = function(){
      U = b.getAttribute('data-u');
      Array.prototype.forEach.call(w.querySelectorAll('.ux button'), function(x){ x.classList.toggle('on', x === b); });
    }; });
    function pic(inp, key, box){
      inp.onchange = function(){
        F[key] = ''; box.innerHTML = '';
        shrink(inp.files && inp.files[0], function(d){ F[key] = d; if (d) { box.innerHTML = '<img alt="" src="' + d + '">'; } else if (inp.files && inp.files[0]) { tip(el, '사진 파일만 올릴 수 있어요'); } });
      };
    }
    pic(q('.tf'), 'biz', q('.sf')); pic(q('.tc'), 'card', q('.sc'));
    function need(c, m){ var i = q(c); if (!String(i.value || '').trim()) { i.focus(); tip(el, m); return true; } return false; }
    var gb = q('.gb');
    gb.onclick = function(){
      if (need('.bn', '입금하실 분 이름을 적어 주세요') || need('.bp', '카드 링크를 받을 휴대폰 번호를 적어 주세요')) { return; }
      if (String(q('.bp').value).replace(/\D/g, '').length < 9) { q('.bp').focus(); tip(el, '휴대폰 번호를 다시 확인해 주세요'); return; }
      if (E === 'cash' && need('.cn', '현금영수증 번호를 적어 주세요')) { return; }
      if (E === 'tax') {
        if (need('.tn', '상호를 적어 주세요') || need('.tb', '사업자등록번호를 적어 주세요') || need('.tm', '담당자 이름을 적어 주세요') || need('.tp', '담당자 연락처를 적어 주세요') || need('.te', '계산서 받을 이메일을 적어 주세요')) { return; }
        if (String(q('.tb').value).replace(/\D/g, '').length !== 10) { q('.tb').focus(); tip(el, '사업자등록번호 10자리를 확인해 주세요'); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(q('.te').value).trim())) { q('.te').focus(); tip(el, '이메일을 다시 확인해 주세요'); return; }
        if (!F.biz) { q('.tf').focus(); tip(el, '사업자등록증 사진을 올려 주세요'); return; }
      }
      if (!q('.ag2').checked) { q('.ag2').focus(); tip(el, '입금 안내 확인에 체크해 주세요'); return; }
      gb.disabled = true; gb.textContent = '신청을 보내는 중이에요…'; tip(el, '');
      var before = o.beforeLeave || function(d){ d(true); };
      before(function(ok){
        if (!ok) { gb.disabled = false; gb.textContent = '입금 신청하기'; tip(el, '만든 내용을 담아 두지 못했어요. 잠시 뒤 다시 해 주세요'); return; }
        var body = { a: 'bank', kind: 'card', items: left, amount: n, name: q('.bn').value.trim(), phone: q('.bp').value.trim(), ev: E,
          cash: E === 'cash' ? { use: U, no: q('.cn').value.trim() } : null,
          tax: E === 'tax' ? { shop: q('.tn').value.trim(), bno: q('.tb').value.trim(), who: q('.tm').value.trim(), tel: q('.tp').value.trim(), mail: q('.te').value.trim(), biz: F.biz, card: F.card } : null };
        fetch(CARD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
          .then(function(r){ return r.json(); })
          .then(function(d){
            if (d && d.ok) {
              var R = bankReq(); left.forEach(function(x){ R[x.id] = d.no; }); ls(BANKQ, JSON.stringify(R));
              el.innerHTML = bankDoneHtml(d.no, n); copyAcct(el);
              try{ el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }catch(e){}
              if (o.onBank) { o.onBank(d.no); }
              return;
            }
            gb.disabled = false; gb.textContent = '입금 신청하기';
            tip(el, d && d.msg ? d.msg : '신청을 보내지 못했어요. 잠시 뒤 다시 해 주세요');
          })['catch'](function(){ gb.disabled = false; gb.textContent = '입금 신청하기'; tip(el, '신청을 보내지 못했어요. 잠시 뒤 다시 해 주세요'); });
      });
    };
  }

  function render(el, o){
    if (!el) { return; }
    css();
    var W = WORD[o.kind] || WORD.card, items = (o.items || []).filter(function(x){ return x && x.id && x.k; });
    var P = paidIds(), left = items.filter(function(x){ return !P[x.id]; });
    if (!items.length) { el.innerHTML = ''; return; }
    if (!left.length) {
      el.innerHTML = '<div class="lfpo ok"><h4>✓ ' + W.up + '예요</h4><p class="msg">결제가 끝났어요. ' + W.same + '</p></div>';
      return;
    }
    price(o.kind, function(n){
      if (!(n > 0)) { el.innerHTML = ''; return; }   /* 판매 스위치 꺼짐 — 아무것도 안 보임 */
      setTimeout(function(){ vBar(el, o, left, W); }, 0);   /* v6.4 이용권 */
      var BQ = (o.confirm && o.kind === 'card') ? bankReq() : {};
      if (o.confirm && o.kind === 'card' && left.every(function(x){ return BQ[x.id]; })) { el.innerHTML = bankDoneHtml(BQ[left[0].id], n); copyAcct(el); return; }   /* v5 이미 입금 신청한 카드 */
      var nm = o.name || (W.n + ' ' + left.length + W.one);
      if (o.confirm) {   /* v4 결제 전 확인 상자 */
        el.innerHTML = '<div class="lfpo"><h4>결제 전에 확인해 주세요</h4>'
          + '<ul class="cf"><li>' + esc(nm) + '</li><li><b>' + won(n) + '</b>(부가세 포함)</li><li>링크 하나를 몇 분께나 보낼 수 있어요</li><li>1년 동안 같은 주소로 열려요 · 수정해도 주소는 그대로예요</li></ul>'
          + '<p class="s">디지털 콘텐츠 · 만든 날부터 1년 보관 · 환불은 <a href="/trust.html#refund" target="_blank" rel="noopener">환불정책</a>을 따라요</p>'
          + wayHtml(W)
          + '<div class="wcard">' + (o.kind === 'card' ? '<input type="checkbox" class="ag" checked hidden><p class="s agt">주문 내용과 <a href="/trust.html#terms" target="_blank" rel="noopener">이용약관</a> · <a href="/trust.html#refund" target="_blank" rel="noopener">환불정책</a> · <a href="/trust.html#privacy" target="_blank" rel="noopener">개인정보처리방침</a>을 확인했고, 결제에 동의합니다</p><button type="button" class="go" style="margin-top:6px">동의하고 카드로 결제하기 · ' + won(n) + '</button>'
          : '<label><input type="checkbox" class="ag"> 결제 내용을 확인했고 결제에 동의해요</label><button type="button" class="go" style="margin-top:8px">구매하기</button>') + '</div>'
          + grpHtml(W) + '</div>';
      } else
      el.innerHTML = '<div class="lfpo"><h4>' + W.up + '로 보내기</h4>'
        + '<div class="sum">' + esc(nm) + ' · <b>' + won(n) + '</b></div>'
        + (o.note ? '<p class="s" style="margin:0 0 6px;color:#1D2433">' + esc(o.note) + '</p>' : '')
        + (W.sample ? '<a class="cmp" href="' + W.sample + '" target="_blank" rel="noopener">무료 · 유료 비교 보기 ›</a>' : '')
        + wayHtml(W)
        + '<label><input type="checkbox" class="ag"> 결제 내용을 확인했고 결제에 동의해요</label>'
        + '<p class="s">디지털 콘텐츠 · 만든 날부터 1년 보관 · 환불은 <a href="/trust.html#refund" target="_blank" rel="noopener">환불정책</a>을 따라요</p>'
        + '<button type="button" class="go">결제하기</button>' + grpHtml(W) + '</div>';
      var ag = el.querySelector('.ag'), bt = el.querySelector('.go');
      var mth = 'CARD';   /* v6 고른 결제 방법 */
      Array.prototype.forEach.call(el.querySelectorAll('.pw button'), function(b){ b.onclick = function(){
        var tr = b.getAttribute('data-p') === 'TRANSFER';
        if (b.classList.contains('on')) { var tg = el.querySelector('.go'); if (tg) { try { tg.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (eS) { } tg.classList.remove('lfpo-blink'); void tg.offsetWidth; tg.classList.add('lfpo-blink'); } tip(el, (o.confirm ? '「동의하고 ' : '동의에 체크하고 「') + (tr ? '계좌이체로 결제하기」' : (o.confirm ? '카드로 결제하기」' : '결제하기」')) + '를 누르면 결제 창이 열려요'); return; }   /* v5.1 꼴 · 이미 고른 단추를 또 누르면 다음 할 일로 */
        mth = tr ? 'TRANSFER' : 'CARD';
        Array.prototype.forEach.call(el.querySelectorAll('.pw button'), function(x){ x.classList.toggle('on', x === b); });
        var t = el.querySelector('.trn'); if (t) { t.hidden = !tr; }
        if (o.confirm) { var g = el.querySelector('.go'); if (g) { g.textContent = '동의하고 ' + (tr ? '계좌이체로' : '카드로') + ' 결제하기 · ' + won(n); } }
        tip(el, '');
      }; });
      ag.onchange = function(){ var t = el.querySelector('.msg'); if (t) { t.textContent = ''; } };
      bt.onclick = function(){
        if (!ag.checked) { ag.focus(); tip(el, '결제 내용을 확인하고 동의에 체크해 주세요'); return; }
        leave(function(back){
          var before = o.beforeLeave || function(d){ d(true); };
          before(function(ok){
            if (!ok) { back(); tip(el, '만든 내용을 담아 두지 못했어요. 잠시 뒤 다시 해 주세요'); return; }
            var id = oid(o.kind);
            var pend = { kind: o.kind, ver: o.ver || '', oid: id, amount: n, items: left, extra: o.extra || null, at: Date.now() };
            ls(PEND, JSON.stringify(pend));
            var to = location.origin + (o.back || location.pathname);
            to += (to.indexOf('?') < 0 ? '?' : '&');
            pendAhead(pend, function(){ toss(function(){
              try{
                var rq = { method: mth, amount: { currency: 'KRW', value: n }, orderId: id,
                  orderName: '사랑흐름 ' + W.n + (o.kind === 'card' && left.length > 1 ? ' ' + left.length + '장' : ''),
                  successUrl: to + 'cpay=1', failUrl: to + 'cpay=0' };
                if (mth === 'TRANSFER') { rq.transfer = { cashReceipt: { type: '소득공제' }, useEscrow: false }; }   /* v6 계좌이체 */
                else { rq.card = { useEscrow: false, flowMode: 'DEFAULT' }; }
                window.TossPayments(CK).payment({ customerKey: 'LFC-' + id.slice(-12) }).requestPayment(rq)['catch'](function(){ back(); });
              }catch(e){ back(); tip(el, '결제 창을 열지 못했어요'); }
            }, function(){ back(); tip(el, '결제 창을 불러오지 못했어요'); }); });
          });
        }, W, o.confirm);
      };
    });
  }

  /* ═══ v6.4 이용권 ═══ */
  var VKEY = 'lfVouchers', VNAME = { card: '마음 카드', poster: '디지털 전단지', bcard: '디지털 명함' };
  function vAll(){ try{ return JSON.parse(ls(VKEY) || '{}'); }catch(e){ return {}; } }
  function vPut(list){ var o = vAll(); (list || []).forEach(function(v){ if (v && v.no) { o[v.no] = { what: v.what, used: !!v.used }; } }); ls(VKEY, JSON.stringify(o)); }
  function vFree(kind){ var o = vAll(), out = []; for (var k in o) { if (o[k].what === kind && !o[k].used) { out.push(k); } } return out; }
  function vUse(no){ var o = vAll(); if (o[no]) { o[no].used = true; ls(VKEY, JSON.stringify(o)); } }
  function post(body, cb){
    fetch(CARD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); }).then(function(d){ cb(d || null); })['catch'](function(){ cb(null); });
  }
  var VMSG = { none: '이용권 번호를 찾지 못했어요. 한 번 더 봐 주세요.', used: '이미 쓴 이용권이에요.', kind: '이 이용권은 다른 상품용이에요.', off: '쓸 수 없는 이용권이에요. 카카오톡으로 알려 주세요.', notpaid: '결제가 취소된 이용권이에요.', key: '이 휴대폰에서 만든 것만 완성할 수 있어요.', busy: '잠시 뒤 다시 눌러 주세요.' };
  function vBar(el, o, left, W){
    var box = el.querySelector('.lfpo'); if (!box || box.querySelector('.vbar') || (o.kind !== 'card' && o.kind !== 'poster')) { return; }
    var free = vFree(o.kind), d = document.createElement('div'); d.className = 'vbar';
    var has = free.length >= left.length;
    d.innerHTML = (has ? '<button type="button" class="vgo">이용권으로 완성하기 · ' + left.length + W.one + '</button><p class="s" style="margin:6px 0 0">이 휴대폰에 ' + W.n + ' 이용권 ' + free.length + '장이 있어요</p>' : '')
      + '<button type="button" class="vin">이용권 번호가 있어요 ›</button>'
      + '<div class="vrow" hidden><input type="text" class="vno" maxlength="12" placeholder="예: V-AB23CD45" autocomplete="off"><button type="button" class="vok">완성</button></div>';
    box.insertBefore(d, box.children[1] || null);
    function run(nos){
      var i = 0, bt = d.querySelector('.vgo') || d.querySelector('.vok');
      function next(){
        if (i >= left.length) { markPaid(left, 'V'); el.innerHTML = '<div class="lfpo ok"><h4>✓ ' + W.up + '예요</h4><p class="msg">이용권으로 완성했어요. ' + W.same + '</p></div>'; if (o.onVoucher) { try{ o.onVoucher(); }catch(e){} } return; }
        post({ a: 'redeem', v: nos[i], kind: o.kind, id: left[i].id, k: left[i].k }, function(r){
          if (r && r.ok) { vUse(nos[i]); i++; return next(); }
          if (bt) { bt.disabled = false; }
          if (r && (r.code === 'used' || r.code === 'notpaid' || r.code === 'off')) { vUse(nos[i]); }
          tip(el, (r && VMSG[r.code]) || '지금은 완성하지 못했어요. 잠시 뒤 다시 해 주세요.');
        });
      }
      if (bt) { bt.disabled = true; }
      next();
    }
    var g = d.querySelector('.vgo'); if (g) { g.onclick = function(){ run(vFree(o.kind).slice(0, left.length)); }; }
    d.querySelector('.vin').onclick = function(){ var r = d.querySelector('.vrow'); r.hidden = !r.hidden; if (!r.hidden) { d.querySelector('.vno').focus(); } };
    d.querySelector('.vok').onclick = function(){
      var v = String(d.querySelector('.vno').value || '').toUpperCase().replace(/\s/g, '');
      if (/^V[A-Z0-9]{8}$/.test(v)) { v = 'V-' + v.slice(1); }
      if (!/^V-[A-Z0-9]{8}$/.test(v)) { tip(el, '이용권 번호를 적어 주세요. 예) V-AB23CD45'); return; }
      if (left.length > 1) { tip(el, '이용권 한 장은 ' + W.n + ' 한 ' + W.one + '이에요. ' + left.length + W.one + '이면 이용권도 ' + left.length + '장 필요해요.'); return; }
      vPut([{ no: v, what: o.kind }]); run([v]);
    };
  }

  /* 패키지 결제 상자 — parts 값은 결제 서버 op=price 를 더함 */
  function pack(el, o){
    if (!el) { return; }
    css();
    var parts = (o.parts || []).filter(function(x){ return VNAME[x]; }).slice(0, 6);
    if (!parts.length) { el.innerHTML = ''; return; }
    price('card', function(){ price('bcard', function(){
      var c = {}; try{ c = JSON.parse(sessionStorage.getItem('lfPayPrice') || '{}'); }catch(e){}
      var n = 0, cnt = {};
      for (var i = 0; i < parts.length; i++) { var u = Number(c[parts[i]]) || 0; if (!u) { el.innerHTML = ''; return; } n += u; cnt[parts[i]] = (cnt[parts[i]] || 0) + 1; }
      var nm = Object.keys(cnt).map(function(k){ return VNAME[k] + (cnt[k] > 1 ? ' ' + cnt[k] + '장' : ''); }).join(' · ');
      el.innerHTML = '<div class="lfpo"><h4>사랑흐름 패키지</h4>'
        + '<div class="sum">' + esc(nm) + ' · <b>' + won(n) + '</b></div>'
        + '<p class="s" style="margin:0 0 6px;color:#1D2433">결제하시면 이용권이 바로 나와요. 이용권으로 하나씩 만들어 완성해요.</p>'
        + wayHtml(VW)
        + '<label><input type="checkbox" class="ag"> 결제 내용을 확인했고 결제에 동의해요</label>'
        + '<p class="s">디지털 콘텐츠 · 만든 날부터 1년 보관 · 환불은 <a href="/trust.html#refund" target="_blank" rel="noopener">환불정책</a>을 따라요</p>'
        + '<button type="button" class="go">결제하기</button>' + grpHtml(VW) + '</div>';
      var ag = el.querySelector('.ag'), bt = el.querySelector('.go'), mth = 'CARD';
      Array.prototype.forEach.call(el.querySelectorAll('.pw button'), function(b){ b.onclick = function(){
        var tr = b.getAttribute('data-p') === 'TRANSFER'; mth = tr ? 'TRANSFER' : 'CARD';
        Array.prototype.forEach.call(el.querySelectorAll('.pw button'), function(x){ x.classList.toggle('on', x === b); });
        var t = el.querySelector('.trn'); if (t) { t.hidden = !tr; } tip(el, '');
      }; });
      bt.onclick = function(){
        if (!ag.checked) { ag.focus(); tip(el, '결제 내용을 확인하고 동의에 체크해 주세요'); return; }
        leave(function(back){
          var id = oid('pack');
          ls(PEND, JSON.stringify({ kind: 'pack', ver: o.ver || '', oid: id, amount: n, parts: parts, items: [], at: Date.now() }));
          var to = location.origin + (o.back || location.pathname); to += (to.indexOf('?') < 0 ? '?' : '&');
          toss(function(){
            try{
              var rq = { method: mth, amount: { currency: 'KRW', value: n }, orderId: id, orderName: '사랑흐름 패키지', successUrl: to + 'cpay=1', failUrl: to + 'cpay=0' };
              if (mth === 'TRANSFER') { rq.transfer = { cashReceipt: { type: '소득공제' }, useEscrow: false }; } else { rq.card = { useEscrow: false, flowMode: 'DEFAULT' }; }
              window.TossPayments(CK).payment({ customerKey: 'LFC-' + id.slice(-12) }).requestPayment(rq)['catch'](function(){ back(); });
            }catch(e){ back(); tip(el, '결제 창을 열지 못했어요'); }
          }, function(){ back(); tip(el, '결제 창을 불러오지 못했어요'); });
        }, VW, false);
      };
    }); });
  }
  var VW = { n: '패키지', one: '개', up: '패키지', sample: '', same: '', pk: true };

  /* 패키지 — 승인 뒤 이용권 받기 */
  function credit(pend, cb){
    post({ a: 'credit', orderId: pend.oid }, function(d){
      if (d && d.ok) { vPut(d.vouchers); ls(PEND, ''); acctOrder(pend.oid); return cb({ state: 'paid', pend: pend, vouchers: d.vouchers || [] }); }
      cb({ state: 'linkfail', pend: pend, code: d && d.code || 'net' });
    });
  }

  function tip(el, m){
    var t = el.querySelector('.msg');
    if (!t) { t = document.createElement('p'); t.className = 'msg'; (el.querySelector('.lfpo') || el).appendChild(t); }
    t.textContent = m;
  }

  /* v3 결제 창 가기 전 맡기기 — 서버가 「이 주문번호 = 이 장들」을 알아 두면 창을 닫아도 붙일 수 있음 · 늦거나 안 돼도 결제는 이어감 */
  function pendAhead(pend, go){
    var done = false, tm = setTimeout(function(){ if (!done) { done = true; go(); } }, 8000);
    function fin(){ if (done) { return; } done = true; clearTimeout(tm); go(); }
    var body = { a: 'pend', kind: pend.kind, orderId: pend.oid };
    if (pend.kind === 'card') { body.items = pend.items; } else { body.id = pend.items[0].id; body.k = pend.items[0].k; }
    try{
      fetch(CARD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
        .then(function(){ fin(); })['catch'](function(){ fin(); });
    }catch(e){ fin(); }
  }

  /* 카드 서버에 「유료」 잇기 */
  function link(pend, cb){
    if (pend.kind === 'pack') { return credit(pend, cb); }   /* v6.4 */
    var body = { a: 'pay', kind: pend.kind, orderId: pend.oid };
    if (pend.kind === 'card') { body.items = pend.items; } else { body.id = pend.items[0].id; body.k = pend.items[0].k; }
    fetch(CARD, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function(r){ return r.json(); })
      .then(function(d){
        if (d && d.ok) { markPaid(pend.items, pend.oid); ls(PEND, ''); acctOrder(pend.oid); return cb({ state: 'paid', pend: pend }); }
        cb({ state: 'linkfail', pend: pend, code: d && d.code || '' });
      })['catch'](function(){ cb({ state: 'linkfail', pend: pend, code: 'net' }); });
  }

  /* 결제 서버 승인 — 돈이 실제로 나가는 단계. 답이 없으면 주문을 남겨 두고 다음에 이 화면을 열 때 다시 물음(같은 주문은 두 번 나가지 않음) */
  function confirm(pend, cb){
    jsonp(PAY, { action: 'tossConfirm', paymentKey: pend.pk, orderId: pend.oid, amount: pend.am,
                 ag: (pend.kind === 'card' ? 'c' : (pend.kind === 'pack' ? 'k' : 'p')) + (pend.ver || '0-0') + '.1', way: way(), org: org(), pack: pend.kind === 'pack' ? (pend.parts || []).join(',') : '' }, function(r){
      if (!r) { return cb({ state: 'fail', pend: pend, wait: true, msg: '결제 확인이 늦어지고 있어요. 잠시 뒤 이 화면을 다시 열면 이어서 확인해요.' }); }
      if (r.status !== 'ok') { ls(PEND, ''); return cb({ state: 'fail', pend: pend, msg: r.msg || '결제가 끝나지 않았어요. 카드에서 돈은 나가지 않았어요.' }); }
      pend.confirmed = true; ls(PEND, JSON.stringify(pend));
      link(pend, cb);
    });
  }

  /* 토스에서 돌아왔을 때 — 주소의 cpay · paymentKey · orderId · amount */
  function resume(kind, cb){
    var q = new URLSearchParams(location.search), c = q.get('cpay');
    var pend = null; try{ pend = JSON.parse(ls(PEND) || 'null'); }catch(e){ pend = null; }
    if (!c) {
      /* 지난번에 승인 · 「유료」 잇기가 못 끝난 채 남은 것 — 이어서 */
      if (pend && pend.kind === kind && pend.confirmed) { return link(pend, cb); }
      if (pend && pend.kind === kind && pend.pk) { return confirm(pend, cb); }
      return;
    }
    try{ history.replaceState(null, '', location.pathname); }catch(e){}
    if (c !== '1') { if (pend && pend.kind === kind) { ls(PEND, ''); } return cb({ state: 'fail', pend: pend, msg: kind === 'card' ? FAILC : '결제가 끝나지 않았어요. 카드에서 돈은 나가지 않았어요.' }); }
    if (!pend || pend.kind !== kind) { return cb({ state: 'fail', msg: '결제 정보를 찾지 못했어요. 카드에서 돈이 나갔다면 카카오톡으로 알려 주세요.' }); }
    var id = q.get('orderId') || '';
    if (id !== pend.oid) { return cb({ state: 'fail', pend: pend, msg: '결제 정보가 맞지 않아요. 카카오톡으로 알려 주세요.' }); }
    pend.pk = q.get('paymentKey') || ''; pend.am = Number(q.get('amount') || 0);
    ls(PEND, JSON.stringify(pend));
    confirm(pend, cb);
  }

  window.LFPayOne = { render: render, pack: pack, vouchers: vAll, resume: resume, relink: link, price: price, paidIds: paidIds, bankReq: bankReq, bank: BANK, pending: function(){ try{ return JSON.parse(ls(PEND) || 'null'); }catch(e){ return null; } } };
})();
