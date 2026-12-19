/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/route.js · v1 · 261219 · 총괄-1219-36 · 공통 부품 「길」 — 일곱 상품 무료 길 · 유료 길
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
    card: [ { ev: 'gift26', name: '모바일 마음카드 선물권', end: '2026-12-26T00:00:00+09:00', only: 'xmas' } ],   /* 12/25까지 크리스마스 그림 무료 · 새해 그림은 결제 */
    namecard: [], home: [], poster: [], room: [], nori: [], work: []
  };
  var HOSTS = /(^|\.)(loveflow\.ai\.kr|uriyagi\.kr)$/;

  function ss(k, v) { try { if (v === undefined) { return sessionStorage.getItem(k) || ''; } sessionStorage.setItem(k, v); } catch (e) { return ''; } }
  var SALE = '';
  try { var m = location.search.match(/[?&]sale=([A-Za-z0-9_-]{1,30})/); if (m) { SALE = m[1]; ss('lf_sale', SALE); } else { SALE = ss('lf_sale'); } } catch (e) { }
  if (SALE) { try { localStorage.setItem('lf_way', '판매 ' + SALE + '|' + Date.now()); } catch (e2) { } }   /* 결제 줄 「들어온 길」에 판매 채널이 남음(pay-one way()) */

  function open1(kind) {
    var L = EV[kind] || [], now = Date.now();
    for (var i = 0; i < L.length; i++) { var t = Date.parse(L[i].end || ''); if (!L[i].end || (t && now < t)) { return L[i]; } }
    return null;
  }
  function decide(kind, cat) {
    if (SALE) { return { free: false, ev: '', why: 'sale', sale: SALE }; }
    var e = open1(kind);
    if (!e) { return { free: false, ev: '', why: 'none', sale: '' }; }
    if (e.only && cat && cat !== e.only) { return { free: false, ev: e.ev, why: 'cat', sale: '' }; }
    return { free: true, ev: e.ev, why: 'event', sale: '' };
  }

  /* 판매용 손님이 사랑흐름 ↔ 우리 이야기로 건너가도 sale 이 따라가게(같은 사이트 안은 창 기억으로 이어짐) */
  if (SALE) {
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null; if (!a) { return; }
      try { var u = new URL(a.href, location.href); if (u.host !== location.host && HOSTS.test(u.hostname) && !/[?&]sale=/.test(u.search)) { u.searchParams.set('sale', SALE); a.href = u.toString(); } } catch (e) { }
    }, true);
  }

  window.LFRoute = { decide: decide, sale: function () { return SALE; }, ev: open1, table: EV };
})();
