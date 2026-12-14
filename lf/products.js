/* 사랑흐름 공통 부품 · 상품 원장 (lf/products.js) — 「누가 어디 사는지」 한 장
 * v0.1 · 2026-12-03 14:50 · 총괄 · 대표님 14시 25분 「손님이 오면 어느 곳으로 모셔야 하는지 나와야 · 일곱 아이템에서 수정이 일어나면 모든 링크에 반영 · 여기는 20년 전 저기는 최근판이면 안 됨」
 *
 * ★규칙(바꾸지 않음)
 *   ① 상품의 이름 · 아이콘 · 주소는 이 원장 한 곳에만 적는다. 메인 · ☰ · 서비스 띠 · 바닥 패밀리 · /use/ · 입구의 「함께 쓰면 좋은 상품」 · 아래 ⌂ 가 모두 이것을 읽는다.
 *   ② 주소가 바뀌면 맡은 방은 소통 대장에 한 줄 → 총괄이 이 원장만 고친다(화면마다 고치지 않음).
 *   ③ 입구(entry)가 빈 상품은 화면에 「준비 중」으로 보이고 누르지 않게 한다(대표님 14:4x 「아직 안 된 것들은 준비 중이라고 표현」) — 견본 · 만들기로 둘러 보내지 않는다.
 *   ④ 아이콘은 lf/icons.js 열쇠(k)를 따른다.
 *
 * v0.2 · 2026-12-04 15:30 · 대표님 15시 26분 「병행해서 써 · 디지털 · 모바일」 · alt 칸(함께 부르는 이름) — 디지털 명함(모바일 명함) · 모바일 홍보 페이지(모바일 홍보 페이지) · 화면은 이름 옆에 작게 · 검색 글에도 둘 다
 * v0.3.1 · 2026-12-05 14:45 · 상품 공사 · 대표님 14시 36분 · 길목 띠 첫 칸 「일곱 서비스」 › 「펼쳐 보기」(위 펼치기 띠를 걷고 이 칸이 대신 · svc-strip v1.3)
 * v0.3 · 2026-12-05 11:20 · 대표님 10:42 「아래 띠는 공통으로 · 자리를 잘 정해야」 · LFProd.dock() = 세 사이트 아래 길목 띠 다섯 칸(일곱 서비스 · 서비스 고르기 · 내가 만든 것 · 사랑흐름 여행 · 안내)의 하나뿐인 정의 — frame.js(사랑흐름) · lf/dock.js(우리 이야기 · 통합 솔루션)가 이것만 그림
 * v0.4.2 · 2026-12-12 10:30 · 총괄 · ⑤ 우리 이야기방 상품 입구 /room/about/ (우리 이야기 6174f75)
 * v0.4.1 · 2026-12-12 10:00 · 총괄 · 상품 공사 끝 보고(09:40) ③ 홍보 페이지 입구 /poster/home.html · 관리 /poster/make.html#myBox · 그때 그 놀이 끝 보고(09:50) 관리 /nori/#admin
 * v0.6 · 2026-12-12 22:40 · 총괄 · 이사회 121차 · 대표 22:36 OK · 아래 띠 넷(홈 · 전체 서비스 · 내 서비스 · 문의) · 12월 5일 다섯 칸 철회
 * v0.4 · 2026-12-12 09:10 · 총괄 · 대표 08:10 「관리 자리 하나 · 어느 길로든」 · mine(관리) 빈 칸 넷 채움(③ 홍보 페이지 만들기 화면 · ⑤ 우리 이야기 첫 화면 · ⑥ /nori/ 관리자 창 · ⑦ work 로그인 — 각 방 확인 대기) · lock(열쇠 한 줄) 새 칸 → 「나의 사랑흐름」(/mine/)이 씀
 * 칸: alt 함께 부르는 이름 · k 열쇠 · n 이름(말 사전) · one 강점 한 줄 · entry 입구(손님이 처음 오는 곳 · 표준 입구 틀) · make 만들기 · mine 내가 만든 것(관리)
 *     hallMine true = ② hall 맨 위에 「내 ○○ ›」가 있음(맡은 방 확인 뒤 총괄이 켬) → 입구 「이미 만드신 분」 단추도 ②로 감 (v0.5 · 261212 20:50)
 *     hall 견본 모음 · home ⌂ 서비스 홈 · pre 이 상품 화면들의 주소 앞머리(⌂ 판단) · room 맡은 방 · repo 저장소 · who 대상(o 단체 · b 사업자 · p 개인) · kind 무료/유료/주문 · no 상품 번호
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  var LF = 'https://www.loveflow.ai.kr', UR = 'https://uriyagi.kr', CW = 'https://work.loveflow.ai.kr', CWD = 'https://cwp-dev.pages.dev';  /* 261209 소통 681 · 684 정식 주소 work · 옛 개발 주소는 ⌂ 판단(pre)에만 남김 */
  var P = [
    { no: 1, k: 'card', g: 'tool', n: '디지털 명함', alt: '모바일 명함', one: '연락처 · 소개 · 사업 정보를 휴대폰 명함 한 장에 담아요.',
      entry: UR + '/card/my/', make: UR + '/card/new/', mine: UR + '/card/my/?m=1', lock: '카카오 로그인', hall: UR + '/card/hall/',
      home: UR + '/card/my/', pre: [UR + '/card/'], room: '우리 이야기', repo: 'uriyagi', who: 'obp', kind: '무료 · 유료' },
    { no: 2, k: 'home', g: 'tool', n: '모바일 홈페이지', one: '명함에서 한 걸음 더, 사업 · 단체를 소개하는 작은 홈페이지예요.',
      entry: UR + '/home/', make: UR + '/card/new/?m=pay&hm=1', mine: UR + '/card/my/?m=1', lock: '카카오 로그인 · 명함 관리 안에서', hall: UR + '/home/hall/',
      home: UR + '/home/', pre: [UR + '/home/'], room: '우리 이야기', repo: 'uriyagi', who: 'ob', kind: '유료 · 주문' },
    { no: 3, k: 'poster', g: 'tool', n: '모바일 홍보 페이지', alt: '랜딩 페이지', one: '행사 · 할인 · 모집 소식을 한 장에 담아 링크로 나눠요.',
      entry: LF + '/poster/home.html', make: LF + '/poster/make.html', mine: LF + '/poster/make.html#myBox', lock: '만든 휴대폰 · 다른 휴대폰은 옮기기 번호', hall: LF + '/card/poster-sample.html',
      home: LF + '/poster/home.html', pre: [LF + '/poster/'], room: '상품 공사', repo: 'loveflow', who: 'ob', kind: '유료' },
    { no: 4, k: 'mcard', g: 'tool', n: '마음 카드', one: '봉투를 열면 소리와 함께 펼쳐지는 계절 인사 카드예요.',
      entry: LF + '/card/home.html', make: LF + '/card/make.html', mine: LF + '/card/mine.html', lock: '만든 휴대폰 · 다른 휴대폰은 옮기기 번호', hall: null,
      home: LF + '/card/home.html', pre: [LF + '/card/'], room: '상품 공사', repo: 'loveflow', who: 'obp', kind: '유료' },
    { no: 5, k: 'room', g: 'rel', n: '우리 이야기방', one: '모임 · 단체 · 사업의 사진과 이야기를 함께 쌓아요.',
      entry: UR + '/room/about/', make: UR + '/?open=form&kind=story', mine: UR + '/', lock: '카카오 로그인 · 내 방', hall: UR + '/?plaza=1',
      home: UR + '/?plaza=1', pre: [], room: '우리 이야기', repo: 'uriyagi', who: 'obp', kind: '무료 · 유료' },
    { no: 6, k: 'nori', g: 'rel', n: '그때 그 놀이', one: '찾아온 분이 휴대폰으로 옛날 놀이를 즐기고 선물을 받아요.',
      entry: LF + '/nori/about/', make: LF + '/nori/buy/', mine: LF + '/nori/#admin', lock: '관리자 번호', hall: LF + '/nori/',
      home: LF + '/nori/', pre: [LF + '/nori/'], room: '그때 그 놀이', repo: 'loveflow', who: 'ob', kind: '무료 · 유료' },
    { no: 7, k: 'cwp', g: 'org', n: '통합 솔루션', one: '회계 · 회의 · 직인 같은 단체 · 사업 사무를 한곳에서 해요.',
      entry: CW + '/#/intro', make: null, mine: CW + '/', lock: '카카오 로그인 · 단체 명부 휴대폰', hall: null,
      home: CW + '/#/intro', pre: [CW + '/', CWD + '/'], room: 'AI 협업', repo: 'cwp(별도)', who: 'ob', kind: '주문' }
  ];
  /* 일곱 상품 밖 · 사랑흐름 본래 서비스(여행 · 기록 · 무료 마음 전하기) — 같은 꼴 */
  var X = [
    { k: 'map', n: '마음 여행지도', one: '그분과의 기억을 따라 마음의 지도를 받아요.', entry: LF + '/item/map/', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '사랑흐름 여행' },
    { k: 'mail', ic: '✉️', n: '마음여행', one: '여행지도에 편지를 더해 그분께 보내요.', entry: LF + '/item/set/', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '사랑흐름 여행' },
    { k: 'book', n: '한 편의 기록', one: '살아오신 이야기를 한 권의 기록으로.', entry: LF + '/item/memoir/', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '사랑흐름 여행' },
    { k: 'life', ic: '🧳', n: '두 분의 여정', one: '여행지도 · 편지 · 기록을 두 분의 이야기로 묶어요.', entry: LF + '/item/life/', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '사랑흐름 여행' },
    { k: 'word', ic: '💬', n: '마음 한마디', one: '전하고 싶은 한마디를 예쁘게 담아 보내요.', entry: LF + '/hanmadi/', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '마음 전하기 (무료)' },
    { k: 'draw', ic: '🎨', n: '마음 도화지', one: '손가락으로 그린 그림에 마음을 실어요.', entry: LF + '/draw/', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '마음 전하기 (무료)' },
    { k: 'comp', ic: '🧭', n: '관계 나침반', one: '나와 그분 사이를 가볍게 비춰 봐요.', entry: LF + '/compass.html', room: '상품 공사', repo: 'loveflow', who: 'p', grp: '마음 전하기 (무료)' },
    { k: 'plaza', ic: '🍇', n: '우리 이야기 마당 · 기록관', one: '모임 · 마을 · 기관의 사진과 이야기를 함께 남겨요.', entry: UR + '/?plaza=1', room: '우리 이야기', repo: 'uriyagi', who: 'ob', grp: '공동체 기록' }
  ];
  /* ★v0.7 · 261212 23:20 · 설계도 v3 C 전체 서비스 묶음 · g = tool(알리고 운영하는 도구) · rel(관계를 잇는 공간) · org(조직 · 사업 사무) · X 는 grp */
  var GRP = [{ g: 'tool', t: '알리고 운영하는 도구' }, { g: 'rel', t: '사람과 관계를 잇는 공간' }, { g: 'org', t: '조직 · 사업 사무' }];
  /* 방 안내 — 「몇 호실에 누가」 */
  var ROOMS = [
    { r: '총괄', does: '교통정리 · 원장 · 공통 부품 · 메인 · 서비스 고르기(/use/) · 본부', at: LF + '/', hq: LF + '/hq/?hq=1' },
    { r: '상품 공사', does: '③홍보 페이지 · ④마음 카드 · 사랑흐름 여행 · 결제', at: LF + '/card/home.html' },
    { r: '우리 이야기', does: '①명함 · ②모바일 홈페이지 · ⑤우리 이야기방', at: UR + '/' },
    { r: '그때 그 놀이', does: '⑥그때 그 놀이', at: LF + '/nori/about/' },
    { r: 'AI 협업', does: '⑦통합 솔루션', at: CW + '/#/intro' },
    { r: '운영 관리', does: '돈 · 대장 · 백업 · 리스크 · 지표', at: LF + '/hq/?hq=1' }
  ];
  function full(p) { return p ? p.n + (p.alt ? ' (' + p.alt + ')' : '') : ''; }   /* 「디지털 명함 (모바일 명함)」 */
  function dock() {
    var seven = P.map(function (p) { return { t: p.n, s: p.entry ? p.one : '준비 중', u: p.entry || '', em: ic(p), c: '#F4EEE4', soon: !p.entry }; });
    seven.push({ t: '마음 전하기 (무료)', s: '한마디 · 도화지 · 나침반', u: LF + '/hanmadi/', em: '💬', c: '#F4EEE4' });
    var mine = P.filter(function (p) { return p.mine; }).map(function (p) { return { t: '내가 만든 ' + p.n.replace(/^디지털 /, ''), s: p.n, u: p.mine, em: ic(p), c: '#F4EEE4' }; });
    mine.unshift({ t: '나의 사랑흐름', s: '만든 것 · 산 것 모두 한곳에', u: LF + '/mine/', ic: 'pass', c: '#C9A96E' });   /* ★v0.4 맨 위 */
    mine.push({ t: '구매한 여행 이어가기', s: '쓰던 곳으로 바로', u: LF + '/reenter.html', ic: 'pass', c: '#C9A96E' },
      { t: '사랑흐름 여권 찾기', s: '번호가 기억나지 않을 때', u: LF + '/find/', ic: 'find', c: '#7F97B2' },
      { t: '휴대폰 관리', s: '다른 휴대폰 · 대리인', u: LF + '/lf/device.html', ic: 'phone', c: '#5C7FA6' });
    var trip = X.filter(function (x) { return x.grp === '사랑흐름 여행'; }).map(function (x) { return { t: x.n, s: x.one, u: x.entry, em: ic(x), c: '#F4EEE4' }; });
    trip.push({ t: '선물하기', s: '소중한 분께 마음을 담아', u: LF + '/pay.html?mode=gift', ic: 'gift', c: '#4B33B0' });
    var help = [{ t: '안내 받기', s: '전화로 차근차근 안내해 드려요', u: LF + '/guide/?ask=1', ic: 'chat', c: '#1D9E75', ask: 1 },
      { t: '여행의 기록', s: '먼저 다녀간 분들의 이야기', u: LF + '/showroom.html', ic: 'show', c: '#C25B7C' },
      { t: '자서전 소개', s: '한 편의 기록이 무엇인지', u: LF + '/memoir/', ic: 'mem', c: '#C0872E' },
      { t: '안내자 · 제휴 신청', s: '안내자로 함께하기 · 사업으로 제휴하기', u: LF + '/partner.html', ic: 'hand', c: '#5C7FA6' },
      { t: '기관 · 단체 제안', s: '복지 · 교육 · 공공 프로그램', u: LF + '/proposal.html', ic: 'build', c: '#1E4A76' }];
    /* ★v0.6 · 261212 22:40 · 이사회 121차 · 대표 22:36 「12월 5일 다섯 칸 철회 · 권고대로」 · 아래 띠 넷 = 홈 · 전체 서비스 · 내 서비스 · 문의 */
    var all = seven.slice(0, 7).concat([{ t: '사랑흐름 패키지', s: '사업장 도구를 한 번에', u: LF + '/use/pack/', ic: 'gift', c: '#F4EEE4' }],
      trip, [{ t: '마음 전하기 (무료)', s: '한마디 · 도화지 · 나침반', u: LF + '/hanmadi/', em: '💬', c: '#F4EEE4' },
      { t: '우리 이야기 마당 · 기록관', s: '모임 · 마을 · 기관의 이야기', u: UR + '/?plaza=1', em: '🍇', c: '#F4EEE4' },
      { t: '누가 쓰시나요 · 서비스 고르기', s: '단체 · 사업자 · 개인', u: LF + '/use/', ic: 'find', c: '#1D9E75' },
      { t: '여행의 기록', s: '먼저 다녀간 분들의 이야기', u: LF + '/showroom.html', ic: 'show', c: '#C25B7C' },
      { t: '안내자 · 제휴 · 기관 제안', s: '함께하기', u: LF + '/partner.html', ic: 'hand', c: '#5C7FA6' }]);
    var my = [{ t: '나의 사랑흐름 · 내 서비스', s: '만든 것 · 산 것을 한곳에서', u: LF + '/mine/', ic: 'pass', c: '#C9A96E' },
      { t: '사랑흐름 여권으로 이어 쓰기', s: '사랑흐름 여권 번호로', u: LF + '/reenter.html', ic: 'pass', c: '#C9A96E' },
      { t: '사랑흐름 여권 찾기', s: '번호가 기억나지 않을 때', u: LF + '/find/', ic: 'find', c: '#7F97B2' },
      { t: '휴대폰 관리', s: '다른 휴대폰 · 대리인', u: LF + '/lf/device.html', ic: 'phone', c: '#5C7FA6' }];
    var ask = [{ t: '카카오톡으로 문의', s: '사랑흐름 채널 상담', u: 'https://pf.kakao.com/_ExndxfX/chat', ic: 'chat', c: '#FEE500' },
      help[0], { t: '사랑흐름 소개', s: '하는 일 · 만든 사람', u: LF + '/about.html', ic: 'build', c: '#1E4A76' }];
    return [
      { k: 'home', t: '홈', ic: 'build', c: '#1E4A76', u: LF + '/' },
      { k: 'all', t: '전체 서비스', ic: 'menu', c: '#C25B7C', items: all },
      { k: 'mine', t: '내 서비스', ic: 'user', c: '#C9A96E', items: my },
      { k: 'ask', t: '문의', ic: 'chat', c: '#5C7FA6', items: ask }
    ];
  }
  function dockOf(url) { url = url || location.href; var p = svcOf(url); if (p) { return 'all'; }
    if (/\/(mine|my)\/|\/card\/mine|[?&]m=1|\/(reenter|find|enter|gate)/.test(url)) { return 'mine'; }
    if (/\/use\/|\/(item|travel)\/|\/pay\.html|\/(hanmadi|draw|compass|showroom)/.test(url)) { return 'all'; }
    if (/\/(guide|about|partner|proposal)/.test(url)) { return 'ask'; }
    if (/^https?:\/\/(www\.)?loveflow\.ai\.kr\/?(\?|#|$)/.test(url)) { return 'home'; } return ''; }
  function ic(p) { if (p.ic) return p.ic; var L = window.LF_ICON || {}; return L[p.k] || ''; }
  function by(k) { var a = P.concat(X); for (var i = 0; i < a.length; i++) if (a[i].k === k) return a[i]; return null; }
  function go(p) { return p ? (p.entry || null) : null; }   /* 손님을 모실 곳 = 입구 하나 · 없으면 null → 「준비 중」 */
  function find(name) { var k = window.LFIcon ? LFIcon.key(name) : ''; return k ? by(k) : null; }
  function svcOf(url) { url = url || location.href; var best = null, bl = 0;
    P.forEach(function (p) { (p.pre || []).forEach(function (pr) { if (url.indexOf(pr) === 0 && pr.length > bl) { best = p; bl = pr.length; } }); });
    return best; }
  window.LF_PRODUCTS = P; window.LF_PRODUCTS_X = X; window.LF_ROOMS = ROOMS;
  window.LFProd = { grp: GRP, all: P, extra: X, rooms: ROOMS, by: by, find: find, go: go, ic: ic, full: full, dock: dock, dockOf: dockOf, svcOf: svcOf, ver: '0.3' };
})();
