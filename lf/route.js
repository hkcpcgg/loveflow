/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/route.js · v1.4 · 261225 · 총괄 · [대표 12/25 22:41 「선물은 그 경로를 타고 온 사람에게만 · 메인은 카드만 홍보」] 12/26 0시부터 선물 주소 · 받은 카드로 온 분만 무료 · [무손] 다른 상품 판정 그대로
   (이전) lf/route.js · v1.3 · 261225 · 총괄 · [대표 12/25 17:57 「어느 경로로 들어오든 지금은 무료로 열어 줘야지」] 마음 카드 = 1월 15일까지 모든 문 · 모든 그림 무료(판매용 주소 포함) · [무손] 다른 상품 판정 그대로
   (이전) lf/route.js · v1.2 · 261225 · 총괄 · [대표 12/25 11:38 「무료는 선물권으로 들어온 분만」 · 상품-1225-03] 마음 카드 행사 둘째 줄(12/26 0시부터 새해 그림 · 선물권 문만) · any(kind) = 문을 안 따지는 지금 열린 줄 · [무손] 그 밖 v1.1 전부
   (이전) lf/route.js · v1.1 · 261220 · 총괄 · 행사 줄에 문(doors: all | ev) · 시작(start) · 행사 주소로 오면 판매 표시 지움 · [무손] v1 판정 그대로
   (이전) lf/route.js · v1 · 261219 · 총괄-1219-36 · 공통 부품 「길」 — 일곱 상품 무료 길 · 유료 길
   [대표 12/19 16:19 · 16:25 · 16:39 · 16:45 「부품을 만들어 일곱 상품에 같이 꽂아 · 또 손보고 또 손보면 안 됨」]

   ─ 하는 일 ─ 손님이 지금 「무료 길」인지 「유료 길」인지 한 곳에서 판정.
     ① 판매용 주소(?sale=채널 · 쇼핑몰 · 유료형 블로그 · 유료형 밴드 …)로 온 분 = 유료. 이 창(탭)에서 계속 이어지고,
        사랑흐름 · 우리 이야기 사이를 건너가도 주소에 sale 을 붙여 넘김.
     ② 행사 표(아래 EV)에 그 상품 행사가 열려 있고 · 고른 갈래(cat)가 행사 갈래(only)와 맞으면 = 무료.
     ③ 그 밖 = 유료.
   ─ 행사를 열고 닫는 법 ─ 아래 EV 에 상품 열쇠별로 한 줄(ev · 이름 · 끝 · only). 끝(end)이 지나면 저절로 닫힘.
     상품 화면은 고치지 않음 · 결제 상자(lf/pay-one.js)가 이 판정을 부름.
   ─ 상품 열쇠(D-11 일곱 상품) ─ namecard 명함 · home 모바일 홈 · poster 홍보 페이지 · card 마음 카드 · room 우리 이야기 방 · nori 그때 그 놀이 · work 업무 플랫폼
   ─ 쓰는 법 ─ <script src="https://www.loveflow.ai.kr/lf/route.js"></script>  (우리 이야기 쪽도 이 주소 하나)
       LFRoute.decide('card', 'xmas')  → { free:true|false, ev:'gift26'|'', why:'sale'|'event'|'cat'|'none', sale:'shop'|'' }
       LFRoute.sale()                  → 판매용 채널 이름 또는 ''
       LFRoute.ev('card')              → 지금 열린 행사 줄 또는 null
   ─ 길 표 · 점검 ─ std/routes.md · node std/check/routes.js (틀림 0 이어야 올림)
   [원칙] 백틱 금지 · 문자열 연결(+)만
   ═══════════════════════════════════════════════════════════════ */
(function () {
  if (window.LFRoute) { return; }

  /* ── 행사 표 · 여기만 고침 ── */
  var EV = {
    card: [ { ev: 'gift26', name: '모바일 마음카드 선물권', end: '2026-12-26T00:00:00+09:00', sale: 'free' },   /* 12/25 밤 12시까지 모든 문 무료(대표 17:57) */
            { ev: 'gift26', name: '새해 마음카드 선물권', start: '2026-12-26T00:00:00+09:00', end: '2027-01-16T00:00:00+09:00', doors: 'ev' } ],   /* v1.4 12/26 0시 ~ 1/15 밤 12시 · 선물 주소(?ev=gift26) · 받은 카드로 온 분만 무료 · 그림은 안 가림 · 메인 · 카드 홈 · 검색 · ?sale= 는 결제 · 끝날을 바꾸면 lf/gift-share.js END2 · 서버 LF_EV_gift26_END 도 함께 */
    namecard: [], home: [], poster: [], room: [], nori: [], work: []
  };
  var HOSTS = /(^|\.)(loveflow\.ai\.kr|uriyagi\.kr)$/;

  function ss(k, v) { try { if (v === undefined) { return sessionStorage.getItem(k) || ''; } sessionStorage.setItem(k, v); } catch (e) { return ''; } }
  var SALE = '';
  try { var m = location.search.match(/[?&]sale=([A-Za-z0-9_-]{1,30})/); if (m) { SALE = m[1]; ss('lf_sale', SALE); } else { SALE = ss('lf_sale'); } } catch (e) { }
  if (SALE) { try { localStorage.setItem('lf_way', '판매 ' + SALE + '|' + Date.now()); } catch (e2) { } }   /* 결제 줄 「들어온 길」에 판매 채널이 남음(pay-one way()) */

  /* v1.1 · 261220 · 총괄 · 대표 13:20 「무료문 · 유료문을 언제 어떻게 여느냐 · 시스템으로」 — 문(doors) · 시작(start) 칸
     doors: 'all'(빈 칸 · 모든 문 무료) | 'ev'(그 행사 주소 ?ev=행사 로 들어온 분만 무료 · 선물권 문) · start: 이때부터 열림(빈 칸 = 지금)
     행사 주소(?ev=)로 들어오면 이 창의 판매 표시를 지움(선물권을 받은 분은 무료 · 마케-1219-28 ㄴ) */
  var EVIN = '';
  try { var me = location.search.match(/[?&]ev=([A-Za-z0-9_-]{1,30})/); if (me) { EVIN = me[1]; ss('lf_ev', EVIN); } else if (/^\/card\//.test(location.pathname) && /[?&]from=(card|recv)\b/.test(location.search)) { EVIN = 'gift26'; ss('lf_ev', EVIN); }   /* v1.4 카드를 받은 분도 선물을 받은 분 */ else { EVIN = ss('lf_ev'); } } catch (e) { }
  function live(x, now) { var a = Date.parse(x.start || ''), z = Date.parse(x.end || ''); return (!x.start || (a && now >= a)) && (!x.end || (z && now < z)); }
  function opens(kind) { var L = EV[kind] || [], now = Date.now(), o = []; for (var i = 0; i < L.length; i++) { if (live(L[i], now)) { o.push(L[i]); } } return o; }
  if (EVIN && SALE) { var hit = false; for (var k in EV) { opens(k).forEach(function (x) { if (x.ev === EVIN) { hit = true; } }); } if (hit) { SALE = ''; try { sessionStorage.removeItem('lf_sale'); } catch (e3) { } } }
  function open1(kind) { var o = opens(kind); for (var i = 0; i < o.length; i++) { if (o[i].doors !== 'ev' || o[i].ev === EVIN) { return o[i]; } } return null; }
  function decide(kind, cat) {
    var o = opens(kind), cut = null;
    if (SALE) { o = o.filter(function (x) { return x.sale === 'free'; }); if (!o.length) { return { free: false, ev: '', why: 'sale', sale: SALE }; } }   /* v1.3 행사 줄에 sale: 'free' 가 있으면 판매용 주소로 와도 무료 */
    for (var i = 0; i < o.length; i++) { var e = o[i]; if (e.doors === 'ev' && e.ev !== EVIN) { continue; } if (e.only && cat && cat !== e.only) { cut = cut || e; continue; } return { free: true, ev: e.ev, why: 'event', sale: '' }; }
    if (cut) { return { free: false, ev: cut.ev, why: 'cat', sale: '' }; }
    return { free: false, ev: '', why: 'none', sale: '' };
  }

  /* 판매용 손님이 사랑흐름 ↔ 우리 이야기로 건너가도 sale 이 따라가게(같은 사이트 안은 창 기억으로 이어짐) */
  if (SALE) {
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null; if (!a) { return; }
      try { var u = new URL(a.href, location.href); if (u.host !== location.host && HOSTS.test(u.hostname) && !/[?&]sale=/.test(u.search)) { u.searchParams.set('sale', SALE); a.href = u.toString(); } } catch (e) { }
    }, true);
  }

  window.LFRoute = { decide: decide, sale: function () { return SALE; }, ev: open1, any: function (kind) { return opens(kind)[0] || null; }, door: function () { return EVIN; }, table: EV };
})();
