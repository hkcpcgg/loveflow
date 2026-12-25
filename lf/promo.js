/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/promo.js · v0.2 · 261225 · 총괄 · 12/26 0시 뒤 마음 카드 칸(크리스마스 글 · 그림)을 내림 — 화면에는 「준비 중」 · 새해 글이 오면 이 줄을 걷음 · [무손] 그 밖 v0.1 전부
   (이전) lf/promo.js · v0.1 · 261205 · [총괄 · 대표 12월 5일 14시 15분 「공통 틀 · 한 개의 폼으로 상품별 제안 순서 · 페이스북 · 블로그 · 밴드」 · 계획 261205_1430 2장 · 4장]
   상품 홍보 양식 — 상품마다 같은 칸. 이름 · 아이콘 · 입구는 상품 원장(lf/products.js)에서 가져오고 여기 다시 적지 않음.
   + 칸: one(한 줄) · hook(글 첫 줄) · good(강점 셋) · steps(①②③) · act(단추 말) · go(홍보 주소) · when(시기) · samples(견본) · pics(그림 파일) · pair(맨 끝 함께 쓰면 좋은 상품)
   + 글 틀(CH)은 상품마다 같고 칸만 바뀜 → 일곱 상품이 같은 모양으로 나감.
   + 값 · 할인은 넣지 않음(12월 2일) · 실제로 되는 것만(되는지 담당 방 확인) · 포괄 말(사업장 · 고객 · 사업자)
   + 들어온 길: 주소 뒤 ?from=fb · band · blog · kakao · kprof · insta · qr → 홍보 주소(/card/go/)가 기억(lf_way)과 방문 통계(lf_go)에 남김
   + 쓰는 곳: hq/promo.html(본부 「📣 홍보 꾸러미」)
   [원칙] 백틱 금지 · 문자열 연결(+)만
   ═══════════════════════════════════════════════════════════════ */
(function(){
  var LF = 'https://www.loveflow.ai.kr';

  /* 양식 — 상품 원장 k 값으로 찾음. 아직 안 채운 상품은 없음(화면에 「준비 중」) */
  var F = {
    mcard: {
      ver: '0.1', room: '상품 공사', ok: '상품 공사 확인 끝(소통 602)',
      one: '봉투를 열면 마음이 펼쳐져요',
      sub: '링크 하나로 카톡 · 문자로 보내요',
      hook: '올 한 해 고마웠던 분들께, 봉투째 전하는 크리스마스 카드',
      good: [
        { ic: '✉️', t: '봉투를 열면 띵동 소리와 함께 카드가 펼쳐져요' },
        { ic: '✍️', t: '손글씨 · 목소리 · 내 사진을 넣어요' },
        { ic: '🔗', t: '한 장 만들어 링크 하나로 여러 분께 보내요' }
      ],
      plus: '카드 안에서 예약 · 전화 · 내비게이션까지 이어져요',
      steps: ['그림 고르고 인사 쓰기', '카톡 단추 한 번', '받는 분이 봉투 열기'],
      act: '크리스마스 카드 만들기',
      who: '고객께 · 회원께 · 거래처께 · 가족께',
      when: '12월 ~ 성탄 · 연말',
      go: LF + '/card/go/',
      tag: ['크리스마스카드', '디지털카드', '모바일카드', '연말인사', '고객감사', '사랑흐름'],
      samples: [
        { n: '복요리 맛집 다복 · 고객께 보낸 카드', u: LF + '/card/?c=ynjsn2cmdc' },
        { n: '사랑흐름 대표 황규찬 · 산타 카드', u: LF + '/card/sample.html' }
      ],
      howto: LF + '/card/home.html',
      pair: { n: '디지털 명함(모바일 명함)', t: '카드 안에 내 디지털 명함을 함께 담으면, 받는 분이 한 번 눌러 연락처에 저장해요.', u: 'https://uriyagi.kr/card/my/' },
      pics: {
        sq:      { f: '/promo/mcard/sq.jpg',      n: '정사각 1080',            use: '페이스북 · 밴드 · 인스타 글' },
        tall:    { f: '/promo/mcard/tall.jpg',    n: '세로 1080×1350',          use: '인스타 · 밴드 세로' },
        wide:    { f: '/promo/mcard/wide.jpg',    n: '가로 1200×630',           use: '링크 미리보기 · 블로그 대표 그림' },
        fbcover: { f: '/promo/mcard/fbcover.jpg', n: '페이스북 표지 1640×624',  use: '사랑흐름 페이지 표지' },
        fbprof:  { f: '/promo/mcard/fbprof.jpg',  n: '로고 720',                use: '페이스북 페이지 프로필 사진' },
        kprof:   { f: '/promo/mcard/kprof.jpg',   n: '로고 640',                use: '카톡 멀티프로필 사진(얼굴 사진을 쓰셔도 됨)' },
        kbg:     { f: '/promo/mcard/kbg.mp4',     n: '봉투 열리는 15초 영상',   use: '카톡 프로필 배경(영상)', video: true },
        qr:      { f: '/promo/mcard/qr.png',      n: 'QR',                      use: '종이 · 현장' },
        a6:      { f: '/promo/mcard/a6.jpg',      n: 'A6 한 장(QR)',            use: '계산대 · 행사장 · 모임 자리' }
      }
    }
  };

  if (Date.now() >= Date.UTC(2026, 11, 25, 15, 0, 0)) { delete F.mcard; }   /* v0.2 크리스마스 글은 12/26 0시에 내림 */

  /* 들어온 길 */
  var CH = [
    { k: 'fb',    n: '페이스북',        pics: ['sq', 'wide'] },
    { k: 'band',  n: '밴드',            pics: ['sq', 'tall'] },
    { k: 'kakao', n: '카톡 단톡 · 1:1',  pics: [] },
    { k: 'kprof', n: '카톡 프로필',      pics: ['kbg', 'kprof'] },
    { k: 'blog',  n: '블로그',          pics: ['wide', 'sq', 'tall'] },
    { k: 'insta', n: '인스타',          pics: ['tall', 'sq'] },
    { k: 'qr',    n: '종이 · QR',        pics: ['a6', 'qr'] },
    { k: 'fbpage', n: '페이스북 페이지 꾸미기', pics: ['fbprof', 'fbcover'] }
  ];

  function link(f, ch){ return f.go + '?from=' + (ch === 'fbpage' ? 'fb' : ch); }
  function goods(f){ var a = []; for (var i = 0; i < f.good.length; i++) { a.push(f.good[i].ic + ' ' + f.good[i].t); } return a.join('\n'); }
  function steps(f){ var n = ['①', '②', '③', '④', '⑤'], a = []; for (var i = 0; i < f.steps.length; i++) { a.push(n[i] + ' ' + f.steps[i]); } return a.join('\n'); }
  function tags(f){ var a = []; for (var i = 0; i < f.tag.length; i++) { a.push('#' + f.tag[i]); } return a.join(' '); }

  /* 글 틀 — 상품마다 같은 뼈대 · 칸만 바뀜. 결과는 [{t: 이름, x: 글}] */
  function text(f, ch){
    var L = link(f, ch);
    if (ch === 'fb') { return [{ t: '페이스북 글', x:
      f.hook + ' 🎄\n\n' + goods(f) + '\n\n' + f.who + ' — 한 장 만들어 두면 모두에게 보낼 수 있어요.\n\n👉 ' + f.act + '\n' + L }]; }
    if (ch === 'band') { return [{ t: '밴드 글', x:
      '🎄 ' + f.one + '\n\n이렇게 만들어요\n' + steps(f) + '\n\n' + f.good[1].t + '.\n' + f.plus + '.\n\n👉 ' + f.act + '\n' + L }]; }
    if (ch === 'kakao') { return [
      { t: '단톡방 · 1:1 (두 줄)', x: '올 한 해 고마웠어요 🎄 ' + f.one + '. 사랑흐름에서 만들어 보세요.\n' + L },
      { t: '사업장 · 단체 단톡방', x: '고객 · 회원께 드릴 크리스마스 인사, 봉투째 보내는 카드로 준비해 보세요.\n' + f.good[1].t + '.\n' + L }
    ]; }
    if (ch === 'kprof') { return [
      { t: '상태 메시지 (60자 안)', x: f.one + ' · 사랑흐름' },
      { t: '프로필 링크 칸 (있으면)', x: L },
      { t: '꾸미기 글 (한 줄)', x: '🎄 ' + f.act + ' ›' }
    ]; }
    if (ch === 'insta') { return [{ t: '인스타 글', x:
      f.hook + ' 🎄\n\n' + goods(f) + '\n\n' + f.act + ' — 프로필 링크에서 만들 수 있어요.\n\n' + tags(f) }]; }
    if (ch === 'qr') { return [{ t: 'QR 옆 한 줄', x: '휴대폰 카메라로 비추면 바로 만들 수 있어요 · ' + f.one }]; }
    if (ch === 'fbpage') { return [
      { t: '페이지 이름', x: '사랑흐름' },
      { t: '소개 한 줄', x: '봉투를 열면 마음이 펼쳐지는 디지털 카드 · 디지털 명함(모바일 명함) · 모바일 홈페이지 — 사랑흐름' },
      { t: '웹사이트 칸', x: LF + '/?from=fb' },
      { t: '첫 글', x: text(f, 'fb')[0].x }
    ]; }
    if (ch === 'blog') {
      var s = [];
      s.push('제목: ' + f.one + ' — 사랑흐름 ' + f.act.replace(' 만들기', ''));
      s.push('\n[그림: 가로 1200×630]\n');
      s.push('1. 완성된 모습\n받는 분은 이렇게 봐요. 봉투가 먼저 오고, 열면 카드가 펼쳐집니다.\n[그림: 정사각 1080]');
      s.push('\n2. 이런 게 돼요\n' + goods(f) + '\n' + '📞 ' + f.plus);
      var sm = []; for (var i = 0; i < f.samples.length; i++) { sm.push('· ' + f.samples[i].n + '\n  ' + f.samples[i].u); }
      s.push('\n3. 실제 카드 보기\n' + sm.join('\n'));
      s.push('\n4. 만드는 법\n' + steps(f) + '\n1분 영상: ' + f.howto + ' (「1분 만드는 법」)');
      s.push('\n5. 만들어 보기\n👉 ' + f.act + '\n' + L);
      s.push('\n함께 쓰면 좋아요\n' + f.pair.n + ' — ' + f.pair.t + '\n' + f.pair.u);
      s.push('\n' + tags(f));
      return [{ t: '블로그 긴 글 (제안 순서 다섯 마디)', x: s.join('\n') }];
    }
    return [];
  }

  window.LFPromo = { ver: '0.1', forms: F, ch: CH, link: link, text: text, get: function(k){ return F[k] || null; } };
})();
