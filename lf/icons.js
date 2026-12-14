/* 사랑흐름 공통 부품 · 일곱 상품 아이콘 한 벌 (lf/icons.js)
 * v0.1 · 2026-12-03 14:20 · 대표님 14시 5분 「아이콘조차도 통일 · 우리 이야기가 잘 지었다」 · 소통 517번 ② · 표는 우리 이야기가 정함 · 총괄이 loveflow lf/ 에 둠
 * 각 방은 아이콘을 따로 고르지 않음 — 이 표만 씀. 바꿀 때는 총괄에 [물음] → 대표님 OK.
 * 쓰는 법: LF_ICON.card → '📇'(우리 이야기 열쇠 그대로) · LFIcon.of('모바일 홈페이지') → '🏠' · 없으면 ''
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  /* 표 = uriyagi lf/icons.js v0.1 그대로(열쇠 · 모양 같음 · 518번) + LFIcon.of(이름 찾기)만 더함 */
  var LF_ICON = { card: '📇', home: '🏠', poster: '📰', mcard: '💌', room: '📸', nori: '🎲', cwp: '🏛', map: '🗺', video: '🎬', book: '📖' };
  var LF_ICON_NAME = { card: '디지털 명함', home: '모바일 홈페이지', poster: '모바일 홍보 페이지', mcard: '마음 카드', room: '우리 이야기방', nori: '그때 그 놀이', cwp: '통합 솔루션' };
  var AL = [['cwp', ['통합솔루션', '솔루션']], ['card', ['명함']], ['room', ['우리이야기', '이야기방']], ['home', ['모바일홈', '홈페이지']], ['poster', ['홍보 페이지']], ['nori', ['놀이']], ['mcard', ['마음카드', '시즌카드', '카드']], ['book', ['자서전']], ['video', ['영상']], ['map', ['지도', '오시는길']]];
  function key(s) {
    s = String(s || ''); if (LF_ICON[s]) return s;
    var n = s.replace(/\s+/g, '');
    for (var i = 0; i < AL.length; i++) for (var j = 0; j < AL[i][1].length; j++) if (n.indexOf(AL[i][1][j]) >= 0) return AL[i][0];
    return '';
  }
  function of(s) { var k = key(s); return k ? LF_ICON[k] : ''; }
  window.LF_ICON = LF_ICON; window.LF_ICON_NAME = LF_ICON_NAME; window.LFIcon = { of: of, key: key, ver: '0.1' };
})();
