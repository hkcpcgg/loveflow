/* 사랑흐름 공통 부품 · 일곱 상품 아이콘 한 벌 (lf/icons.js)
 * v0.1 · 2026-12-03 14:20 · 대표님 14시 5분 「아이콘조차도 통일 · 우리 이야기가 잘 지었다」 · 소통 517번 ② · 표는 우리 이야기가 정함 · 총괄이 loveflow lf/ 에 둠
 * 각 방은 아이콘을 따로 고르지 않음 — 이 표만 씀. 바꿀 때는 총괄에 [물음] → 대표님 OK.
 * 쓰는 법: LFIcon.of('모바일 홈페이지') → '🏠' · LFIcon.of('home') → '🏠' · 없으면 ''
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  var T = {
    namecard: ['📇', '디지털 명함', ['명함']],
    home:     ['🏠', '모바일 홈페이지', ['모바일홈', '모바일홈페이지', '홈페이지']],
    poster:   ['📰', '디지털 전단지', ['전단지']],
    card:     ['💌', '마음 카드', ['카드']],
    room:     ['📸', '우리 이야기방', ['우리이야기', '이야기방']],
    nori:     ['🎲', '그때 그 놀이', ['놀이']],
    solution: ['🏛', '통합 솔루션', ['통합솔루션', '솔루션']],
    map:      ['🗺', '지도', ['지도']],
    video:    ['🎬', '영상', ['영상']],
    memoir:   ['📖', '자서전', ['자서전']]
  };
  var ORDER = ['solution', 'namecard', 'room', 'home', 'poster', 'nori', 'card', 'memoir', 'video', 'map'];
  function key(s) {
    s = String(s || ''); if (T[s]) return s;
    var n = s.replace(/\s+/g, '');
    for (var i = 0; i < ORDER.length; i++) { var k = ORDER[i], al = T[k][2].concat([T[k][1].replace(/\s+/g, '')]); for (var j = 0; j < al.length; j++) if (n.indexOf(al[j]) >= 0) return k; }
    return '';
  }
  function of(s) { var k = key(s); return k ? T[k][0] : ''; }
  var LF_ICON = {}; Object.keys(T).forEach(function (k) { LF_ICON[k] = { ic: T[k][0], name: T[k][1] }; });
  window.LF_ICON = LF_ICON; window.LFIcon = { of: of, key: key, ver: '0.1' };
})();
