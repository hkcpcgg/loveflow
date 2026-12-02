/* ★ 현재 버전 ▶ card/icons.js · v2 · 261202 · [대표 12월 2일 11시 38분 「메인 안내 창에 만들어 놓은 것처럼 컬러나 이런 거 통일 · 저렇게 구현 안 되면 사기 아니야 · 영상처럼 컬러 다 감안해서」]
   카드 아래 단추를 메인 안내 창(lf/xmas-pop.js) 카드 안 단추와 같은 꼴로: 흰 네모 칸(둥근 모서리 · 연한 붉은 테) + 아이콘 + 이름 · 한 줄에 넷(다섯이면 다섯).
   📅 예약하기는 초록(네이버 예약 색) 칸 · 🎁 선물은 붉은 칸 · 나머지는 흰 칸에 붉은 글씨.
   이름: 예약하기 · 전화하기 · 내비게이션 · 내 명함 · 홈페이지 · 블로그 · 인스타 · 영상 · 카톡 · 선물.
   「오시는 길」 › 「내비게이션」(대표 10시 43분 「오시는 길은 종이 명함 때 말 · 지금은 내비」) · 아이콘도 길 안내 화살표.
   예약: 이름에 「예약」이 있거나 주소가 네이버 예약(placePath=/booking · booking.naver.com)이면 예약하기.
   쓰는 법(그대로): LFIcons.row([{u:'주소', label:'이름', type:'tel'|'map'|'url'|'video'|'gift', go:function(e){…}(있으면 누를 때 대신)}, …]) → 요소 하나. [원칙] 백틱 금지
   (이전) card/icons.js · v1 · 261201 · [④크리스마스 카드 · 대표 15시 25분] 카드 아래 단추를 작은 동그라미 아이콘 한 줄로.
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  if (window.LFIcons) { return; }
  var P = {
    gift: '<path d="M4 11h16v9H4z"/><path d="M3 7h18v4H3zM12 7v13"/><path d="M12 7c-2-4-6-4-6-1.5S9 7 12 7c3 0 6 .5 6-1.5S14 3 12 7z"/>',
    tel: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/><path d="M9 15.5l2 2 4-4"/>',
    navi: '<path d="M12 3l7.5 18-7.5-4.2L4.5 21z"/>',
    card: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M15 9h3M15 13h3M6 16c.6-1.4 1.7-2 3-2s2.4.6 3 2"/>',
    home: '<path d="M4 11l8-7 8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-5h4v5"/>',
    blog: '<path d="M5 4h9a5 5 0 0 1 0 10H5z"/><path d="M5 14h10a3.5 3.5 0 0 1 0 7H5z"/>',
    insta: '<rect x="4" y="4" width="16" height="16" rx="4.5"/><circle cx="12" cy="12" r="3.6"/><circle cx="16.6" cy="7.4" r=".8"/>',
    play: '<rect x="3" y="6" width="18" height="12" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>',
    talk: '<path d="M12 5c-4.7 0-8.5 2.9-8.5 6.5 0 2.3 1.6 4.4 4 5.5L6.5 20l4-2.6c.5.1 1 .1 1.5.1 4.7 0 8.5-2.9 8.5-6.5S16.7 5 12 5z"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  function kind(x) {
    var u = String(x.u || '').toLowerCase(), l = String(x.label || '');
    if (x.type === 'gift' || /선물|gift|プレゼント|礼物/.test(l) || /\/g\/\?t=/.test(u)) { return ['gift', '선물']; }
    if (x.type === 'tel' || /^tel:/.test(u)) { return ['tel', '전화하기']; }
    if (/예약|book|予約|预约/i.test(l) || /placepath=\/booking|booking\.naver\.com|m\.booking\./.test(u)) { return ['cal', '예약하기']; }
    if (x.type === 'map' || /내비|길안내|오시는 길|길찾기|지도|direction|アクセス|怎么走/i.test(l) || /map\.(naver|kakao)|maps\.google|kakaonavi/.test(u)) { return ['navi', '내비게이션']; }
    if (/명함|business card|名刺|名片/i.test(l) || /uriyagi\.kr\/card\//.test(u)) { return ['card', '내 명함']; }
    if (/instagram\.com/.test(u) || /인스타/.test(l)) { return ['insta', '인스타']; }
    if (/blog\.naver|tistory|brunch|블로그/.test(u + l)) { return ['blog', '블로그']; }
    if (x.type === 'video' || /youtube\.com|youtu\.be/.test(u)) { return ['play', '영상']; }
    if (/pf\.kakao|open\.kakao|카톡|카카오/.test(u + l)) { return ['talk', '카톡']; }
    if (/홈페이지|homepage|ホームページ|主页/i.test(l) || /uriyagi\.kr\/home\//.test(u)) { return ['home', '홈페이지']; }
    var s = l.replace(/[›>]/g, '').trim();
    return ['link', s.length > 6 ? s.slice(0, 6) : (s || '바로가기')];
  }
  var CSS = '.lfic{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:18px 0 4px;grid-column:1/-1}'
    + '.lfic.n1{grid-template-columns:minmax(0,96px);justify-content:center}.lfic.n2{grid-template-columns:repeat(2,minmax(0,110px));justify-content:center}.lfic.n3{grid-template-columns:repeat(3,1fr)}.lfic.n5{grid-template-columns:repeat(5,1fr);gap:4px}'
    + '.lfic a{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:58px;padding:8px 2px 7px;box-sizing:border-box;border-radius:12px;background:#fff;border:1.5px solid #e4cfc2;text-decoration:none;color:#7d1520;font:700 12px "Noto Sans KR",sans-serif;line-height:1.2;text-align:center;white-space:nowrap;transition:transform .12s,background .12s}'
    + '.lfic.n5 a{font-size:11px}'
    + '.lfic a i{display:grid;place-items:center;width:26px;height:26px}'
    + '.lfic a i svg{width:23px;height:23px;fill:none;stroke:#7d1520;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}'
    + '.lfic a.navi i svg{fill:#7d1520;stroke-width:1.2}'
    + '.lfic a.cal{background:#03C75A;border-color:#03C75A;color:#fff}.lfic a.cal i svg{stroke:#fff}'
    + '.lfic a.gift{background:#b3242c;border-color:#b3242c;color:#fff}.lfic a.gift i svg{stroke:#fff}'
    + '.lfic a:active{transform:scale(.94)}';
  function css() { if (document.getElementById('lficCss')) { return; } var s = document.createElement('style'); s.id = 'lficCss'; s.textContent = CSS; document.head.appendChild(s); }
  function row(list) {
    css();
    var box = document.createElement('div'); box.className = 'lfic';
    var seen = {}, n = 0;
    (list || []).forEach(function (x) {
      if (!x) { return; }
      var key = String(x.u || '') + '|' + String(x.label || ''); if (x.u && seen[String(x.u)]) { return; } seen[String(x.u || key)] = 1;
      var k = kind(x), a = document.createElement('a');
      a.className = k[0];
      a.href = x.type === 'tel' && !/^tel:/.test(x.u || '') ? 'tel:' + x.u : (x.u || '#');
      if (!/^tel:/.test(a.getAttribute('href'))) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.setAttribute('aria-label', x.label || k[1]);
      a.innerHTML = '<i><svg viewBox="0 0 24 24" aria-hidden="true">' + P[k[0]] + '</svg></i>';
      var t = document.createElement('span'); t.textContent = k[1]; a.appendChild(t);
      if (x.go) { a.addEventListener('click', function (e) { x.go(e, a); }); }
      box.appendChild(a); n += 1;
    });
    if (n && n <= 3) { box.classList.add('n' + n); } else if (n === 5) { box.classList.add('n5'); }
    return box;
  }
  window.LFIcons = { row: row, kind: kind };
})();
