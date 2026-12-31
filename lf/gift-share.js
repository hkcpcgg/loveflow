/* 사랑흐름 공통 부품 · 무료 선물권을 사람에서 사람으로 (lf/gift-share.js)
 * ★ 현재 버전 ▶ lf/gift-share.js · v30 · 261227 · 총괄 · [대표 12/27 17:32 「봉투도 무겁고 칼라도 저번에 썼던 거고 새롭게 단장」 · 마케-1227-14] 새해 봉투 남색 → 색동 흰색 · 새 그림(아기 양) · [무손] 그 밖 v29 전부
 *   (이전) lf/gift-share.js · v29 · 261225 · 총괄 · 모든 문이 무료인 때는 어느 길로 만드신 분께나 만든 뒤 선물권 말 · [무손] 그 밖 v28
 *   (이전) lf/gift-share.js · v28 · 261225 · 총괄(D-09) · [대표 12/25 「26일 0시부터 바로 새해 무료 · 부품 그대로 · 이미지만 갈아 끼움」] 말 · 날짜 · 봉투 · 그림을 표 하나(W)로 — 12/26 0시에 저절로 새해 것으로 · 1월 15일 밤 12시 뒤 저절로 닫힘 · 링크 복사는 새해 미리 보기 주소(/card/gift/ny/ · /card/gift/open/ny/) · 결제로 만든 분의 완성 화면에는 무료 말 안 보임 · [무손] 크리스마스 화면은 12/25 밤 12시까지 v27 그대로
 * (이전) lf/gift-share.js · v27 · 261225 · 총괄(D-09 · D-15) · [대표 12/25 11:15 「두 화면도 새로 만들 수 있게」] ① 받은 카드 화면(recv) = 이미 만든 휴대폰에서도 큰 단추 「크리스마스 카드 만들기」 · 그 밑에 작게 「내가 만든 카드 보기」 ② 만든 뒤 화면(done) = 보내기 단추들 아래에 「크리스마스 카드 또 만들기」 · 25일 밤 12시 뒤 저절로 안 보임 · [무손] 선물권 화면(gift) 상자와 그 밖 v26 전부
 * (이전) lf/gift-share.js · v26 · 261219 · 총괄(D-09) · [대표 14:40 · 마케-1219-10] 여러분께 단체로 · 봉투 끔 = 글만 → 선물권 그림 카드(card/gift/pass.jpg · 제목 「🎁 크리스마스 카드 무료 선물권」 + 내 말 + 「선물권 보기」) · 봉투 켬 = 봉투 그대로 · [무손] 그 밖 v25 전부
 * (이전) lf/gift-share.js · v25 · 261219 · 총괄(D-09) · [대표 13:47] 「나도 선물하기」 = 봉투 없이 바로 보내기 칸으로(?open=1&go=send) · 카톡 기다림 8초 뒤 「링크 복사로」 안내 · 단체 카톡은 lf/send.js v0.4(SDK 불러 보냄) · [무손] 그 밖 v24 전부
 * (이전) lf/gift-share.js · v24 · 261219 · 총괄(D-09) · [6마케 13:17 · 대표 13:17] ① 받는 분 이름 뒤 말 고르기 「님께 · 에게 · 직접 입력」(이름 칸 빈 칸 그대로 · 카톡 제목 · 봉투 겉면 · 링크 복사 글에 같이) ③가 카톡 봉투 카드 단추 둘 「봉투 열기」 + 「나도 선물하기」(→ /card/gift/?from=pass) · env.js?v=3.15 · [무손] 그 밖 v23 전부
 * (이전) lf/gift-share.js · v23 · 261219 · 총괄 · [대표 12:44 「내가 지은 문장이 아니다 · 삭제」] 한 분께 「링크 복사」에 무작위로 붙던 지은 말(NEW · MADE) 걷음 — 받는 분 · 보내는 분 · 링크만 · [무손] 그 밖 v22 전부
 * (이전) lf/gift-share.js · v22 · 261219 · 총괄 · [대표 09:55 「컬러 다 바꾸세요」] 선물권 상자 색 = 선물권 금빛 · 구리색(테두리 2px 금빛 · 바탕 #fff8e6 · 한 분 / 여러분 · 링크 복사 = 구리색 #a7683d) · 선물권 상자를 쓰는 모든 화면에 · [무손] 그 밖 v21 전부
 * (이전) lf/gift-share.js · v21 · 261219 · 총괄 · [대표 09:40 「위는 선물권 보내기임을 분명히」] 머리 「이 선물권을 다른 분께 보내기 / 받으신 분도 크리스마스 카드를 무료로 만들 수 있어요」 · [무손] 그 밖 v20 전부
 * (이전) lf/gift-share.js · v20 · 261219 · 2상품 · [대표 12/19 09:02] 카톡 봉투 그림에 크기 800×600(카톡이 1:1로 양옆을 잘라 「여러분께」 · 「드림」이 잘리던 것) · 카톡 단추를 누르면 카톡이 열릴 때까지 도는 동그라미(기다림 표시 · 대표 09:17) · 봉투 카톡 글은 그대로(대표 09:10 「그 자리 아님」)
 * (이전) lf/gift-share.js · v19 · 261219 · 2상품 · [대표 12/19 08:25 「단톡방에 올릴 내 말 = 지어낸 말」 · 08:26 「예문을 넣어줘 · 크리스마스 카드 한 장 빼고 보내보세요」 · 08:28 「한 장을 빼란 말」] 단체 칸 이름 걷고 「예문 · 고쳐 쓰셔도 돼요」 · 칸 예문 「올해 고마웠던 분들께 크리스마스 카드 보내보세요」(대표 08:30 말 그대로)
 * (이전) lf/gift-share.js · v18 · 261218 · 2상품 · [대표 21:51 「그분 카톡이 아니라 받는 분 카톡에 보내는 분 봉투 · 두루뭉술하지 말고 구체적으로」] 아래 한 줄이 적은 이름 그대로 「받는 분 카톡에 「○○께 · ○○ 드림」 봉투」 · 단체는 「내 말과 선물권 링크 · 링크를 누르면 봉투 없이 바로 선물권」 · 칸 이름 「받는 분 성함 · 보내는 분 이름」
 * (이전) lf/gift-share.js · v17 · 261218 · 2상품 · [결정 원장 D-06 · 대표 21:34 · 총괄-1218-36] 여러분께 단체로 = 기본 「단톡방에 올릴 내 말」 + 링크(/card/gift/open/ · 그림 없음 · 열면 봉투 없이 바로) · 「봉투에 담아 보내기」(처음 꺼짐) 켜면 「여러분께」 봉투 · 「고마운 분께」 미리 넣은 값 걷음(D-03) · 한 분 한 분께는 그대로
 * (이전) lf/gift-share.js · v16 · 261218 · 2상품 · [대표 20:27 「받는 사람이 봉투 왼쪽 위 · 받는 분이 먼저」] 칸 차례 = 받는 분 › 보내는 분(봉투 겉면 차례와 같게)
 * (이전) lf/gift-share.js · v15 · 261218 · 2상품 · [대표 20:24 「여럿 같은 지은 말 금지 · 한 분 한 분께 · 여러분께 단체로 · 고마운 분께도 고쳐 쓰게」] 단추 「👤 한 분 한 분께」「👥 여러분께 단체로」 · 단체도 받는 분 칸(처음 「고마운 분께」 · 고쳐 씀)
 * (이전) lf/gift-share.js · v14 · 261218 · 2상품 · [대표 20:19 「누가 받는 거야 · 홍길동은 누구야 · 고른 길에 맞는 설명만」] 머리 「이 선물권으로 마음 카드를 무료로 만들어 보내세요」 · 「이 선물권을 다른 분께도 선물하기 / 받으신 분도 무료로 만들 수 있어요」 · 칸 이름 「보내는 분 · 내 이름」「받는 분 · 그분 이름」(받는 분은 한 분께일 때만) · 고른 길 설명 한 줄 위 · 누르면 뜨는 것 한 줄 아래
 * (이전) lf/gift-share.js · v13 · 261218 · 2상품 · [대표 20:02 「쓸데없는 글 · 중복 걷고 직관적으로 · 누른 길에 필요한 설명만 · 카톡과 링크 복사 나란히」] 「👤 한 분께 · 👥 여럿에게」 둘 › 누르면 그 길의 칸 · 한 줄 · 「💬 카톡 · 🔗 링크 복사」
 * (이전) lf/gift-share.js · v12 · 261218 · 2상품 · [대표 19:55 「밴드 · 페이스북 · 단체 문자는 개인이 아닌데 왜 받는 분 이름?」] 보내는 분 칸 하나 + 「👤 한 분께」(받는 분 칸 · 카톡) / 「👥 여럿에게」(받는 분 없이 「고마운 분께」 · 카톡 단톡방 · 링크 복사)
 * (이전) lf/gift-share.js · v11 · 261218 · 2상품 · [대표 19:41 · 19:43] 링크 복사도 적은 이름이 봉투에(주소 f · t) · 칸 이름 「보내는 분 · 받는 분」과 칸 안에 어디에 나오는지 · 단톡방 안내는 붉게 이유와 함께 · 맨 밑 「사랑흐름 드림」 줄 걷음 · 단추 밑 작은 글 = 무엇이 되는지
 * (이전) v10 · 261218 · 2상품 · [총괄-1218-28 · 대표 19:22 · 시안] 보내는 분 이름 칸(처음 비움 · 비우면 이름 없이) · 받는 분 칸(비움 · 단톡방이면 비워 두세요) · 「💬 카톡으로 보내기」(봉투 그림) · 「🔗 링크 복사」 · 밑에 링크는 「사랑흐름 드림」 · 기본 이름 「사랑흐름 대표 황규찬」 걷음
 * (이전) v9 · [총괄-1218-27 ④] 한 명에게 = CardEnv.kakao(원본 봉투 · gift-1 · 트리 우표 · 금빛 봉인 · 종) · 보내는 분 이름(기본 「사랑흐름 대표 황규찬」 · 14자까지) · 제목 「고마운 분께 / 따뜻한 마음을 함께 전해요」 · 안 되면 예전 길
 * (이전) lf/gift-share.js · v8 · 261218 · [대표 17:18 「보내면 끝 · 끝 자는 왜 써 · 색으로 강조」] 「그림 고르기 › 인사말 쓰기 › 보내기」 · 세 낱말은 남색 굵게 · 화살표는 금빛
 * (이전) lf/gift-share.js · v7 · 261218 · [대표 12/18 09:41 「한 명은 봉투, 단체는 링크」] 한 명에게 보내기는 카카오톡에 봉투 그림 · (이전) v6 · 261217 · [대표 12/17 16:36 · 16:41] 보내기 단추 둘(lf/send.js) · 선물권 봉투 그림을 대화방에 안 붙임 · (이전) v5 · 들어온 곳(LFG_SRC)을 보내기 · 만들기 셈에 함께 실음 · (이전) v4 · 2026-12-15 · 상품 공사 · [대표 20:37 · 20:38 · 총괄-1215-66 「들어오는 길은 둘 · 만나는 자리는 하나」] gift(선물권 받은 분)와 recv(카드 받은 분)의 칸을 글자까지 한 벌로 · 만들기는 새 한 화면(one=1)으로 · 어느 길인지 way 로 셈 · 이미 선물권을 쓴 휴대폰에는 「내가 만든 카드 보기」(29,900원을 맨 끝에서 만나지 않게) · LFGift.used()
 * (이전) lf/gift-share.js · v3 · 2026-12-15 · 상품 공사 · [대표 20:29 「순서가 바뀌었다 · 보내기를 눌렀다가 다시 들어가게 하지 말 것」] 완성 자리(done)는 따로 보내는 단추를 없애고 「선물권이 카드에 담겼어요」 안내만(받는 카드에 선물권 칸이 저절로 나오므로 한 번만 보내면 됨)
 * (이전) lf/gift-share.js · v2 · 2026-12-15 · 상품 공사 · [대표 18:39 · 18:41 「패턴이 이어지면 좋겠어요」 · 총괄-1215-62] 색과 단추를 마음 카드 한 화면과 하나로 — 남색 = 누르는 단추 · 노랑 = 카카오톡 · 골드 = 테두리 · 밑줄 글자 대신 같은 아이콘 줄(문자 · 다른 앱 · 링크 복사) · 글 · 주소 · 날짜 · 세기는 v1 그대로
 * (이전) lf/gift-share.js · v1 · 2026-12-15 · 총괄 · 대표 12/15 15:59 · 18:33 · 총괄-1215-53
 *   세 자리에서 같은 선물권을 보냄: gift(선물권 받은 즉시) · done(내 카드 완성 뒤) · recv(카드를 받은 화면)
 *   카카오톡 한 번 · 아래 작은 줄 「문자」 「링크 복사」 · 보내는 주소 = /card/gift/?from=자리
 *   ★ 12월 25일 밤 12시(한국)가 지나면 LFGift.on() 이 false → 세 칸이 저절로 사라짐(만들 권한은 서버 evopen 이 따로 닫음)
 *   숫자: 애널리틱스 lf_gift step=share · from=자리(누가 보냈는지는 안 셈)
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  var END = Date.UTC(2026, 11, 25, 15, 0, 0), END2 = Date.UTC(2027, 0, 15, 15, 0, 0), LF = 'https://www.loveflow.ai.kr';   /* END 크리스마스 닫힘 = 새해 열림(12/26 0시) · END2 새해 닫힘(1/16 0시) */
  function on() { return Date.now() < END2; }
  function ny() { return Date.now() >= END; }
  /* v28 철마다 바꿔 끼우는 것은 이 표 하나 */
  var WX = { till: '12월 25일까지', card: '크리스마스 카드', make: '🎄 크리스마스 카드 만들기 ›', again: '🎄 크리스마스 카드 또 만들기 ›', h4: '이 선물권으로 마음 카드를<br>무료로 만들어 보내세요',
      ex: '올해 고마웠던 분들께 크리스마스 카드 보내보세요', pt: '🎁 크리스마스 카드 무료 선물권', pass: '/card/gift/pass.jpg?v=2', og: '/card/gift/og.jpg?v=6', pk: { env: 'gift-1', stamp: 'tree', seal: 'gold', chop: 'lf', sound: 'bell' }, one: '/card/gift/', open: '/card/gift/open/' };
  var WN = { till: '1월 15일까지', card: '새해 카드', make: '🌅 새해 카드 만들기 ›', again: '🌅 새해 카드 또 만들기 ›', h4: '이 선물권으로 새해 카드를<br>무료로 만들어 보내세요',
      ex: '고마운 분들께 새해 카드 보내보세요', pt: '🎁 새해 카드 무료 선물권', pass: '/card/gift/pass-ny.jpg?v=2', og: '/card/gift/og-ny.jpg?v=2', pk: { env: 'saek-1', stamp: 'nysheep', seal: 'gold', chop: 'lf', sound: 'bell' }, one: '/card/gift/ny/', open: '/card/gift/open/ny/' };
  function W() { return ny() ? WN : WX; }
  var T1 = '모바일 마음카드 선물권이 도착했어요'; function T2() { return '이 선물권으로 ' + (ny() ? '새해' : '마음') + ' 카드를 ' + W().till + ' 무료로 만들 수 있어요'; }
  /* ★v7 한 명에게 = 카카오톡에 빨간 봉투 그림 · 단추 「봉투 열기」 / 카카오톡이 안 되면 휴대폰 공유(주소의 미리 보기도 봉투) · 컴퓨터는 복사 */
  /* ★v9 총괄-1218-27 ④ 한 명에게 = 원본 봉투 엔진 CardEnv.kakao(uriyagi card/env.js v3.13) — 보내는 분 이름이 든 그 봉투 그림이 카톡에 뜸 · 안 되면 예전 길(og 그림 · 휴대폰 공유 · 복사) */
  var NMX = 14;   /* 이름은 14자까지(봉투 한 줄) · 기본 이름 없음(총괄-1218-28 · 대표 19:22) */
  function cut(t) { t = String(t || '').replace(/\s+/g, ' ').trim(); return t.length > NMX ? t.slice(0, NMX) : t; }
  function old1(u) {
    try { if (window.Kakao) { if (!Kakao.isInitialized()) { Kakao.init('0c7493c2a8668712a43ccb9cf17387c8'); }
      Kakao.Share.sendDefault({ objectType: 'feed', content: { title: T1, description: T2(), imageUrl: LF + W().og, imageWidth: 1200, imageHeight: 630, link: { mobileWebUrl: u, webUrl: u } }, buttons: [{ title: '봉투 열기', link: { mobileWebUrl: u, webUrl: u } }] }); return; } } catch (e) { }
    if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) && navigator.share) { navigator.share({ text: T1 + '\n' + T2(), url: u })['catch'](function () { }); return; }
    LFSend.copy(T1 + '\n' + T2() + '\n' + u);
  }
  function env1(u, from, to) {
    from = cut(from); to = cut(to);
    var c = { what: '선물권', rcv: to || '고마운 분께', paid: true, pk: W().pk,
      kt: (to || '고마운 분께') + '\n따뜻한 마음을 함께 전해요', ds: '모바일 마음카드 선물권 · 사랑흐름', bt: '봉투 열기', bt2: { t: '나도 선물하기', u: LF + '/card/gift/?from=pass&open=1&go=send' } };   /* v24 to 는 이미 「○○ 님께 · ○○에게 · 직접」 꼴 · 카톡 카드 단추 둘(6마케 13:17 ③가) */
    if (from) { c.name = from; } else { c.nn = true; }   /* 비우면 이름 없이 받는 분만 */
    try { window.LF_CONFIG = window.LF_CONFIG || {}; if (!LF_CONFIG.kakaoJs) { LF_CONFIG.kakaoJs = '0c7493c2a8668712a43ccb9cf17387c8'; } } catch (e) { }
    function go() { var K = window.Kakao && Kakao.Share, sd = K && K.sendDefault;   /* v20 봉투 그림(800×600)에 크기를 붙여 카톡이 양옆을 자르지 않게 */
      if (sd && !sd._lf) { K.sendDefault = function (o) { try { var ct = o && o.content; if (ct && ct.imageUrl && !ct.imageWidth && ct.imageUrl.indexOf('og.jpg') < 0) { ct.imageWidth = 800; ct.imageHeight = 600; } } catch (e) { } return sd.apply(K, arguments); }; K.sendDefault._lf = 1; }
      try { CardEnv.kakao(c, u, function () { old1(u); }, LF + W().og); } catch (e) { old1(u); } }
    if (window.CardEnv && CardEnv.kakao) { go(); return; }
    var t = document.createElement('script'); t.src = 'https://uriyagi.kr/card/env.js?v=3.19'; t.onload = function () { if (window.CardEnv && CardEnv.kakao) { go(); } else { old1(u); } }; t.onerror = function () { old1(u); }; document.head.appendChild(t);
  }
  function b6(x) { return btoa(unescape(encodeURIComponent(x))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function url(w, f, t, pv) { f = cut(f); t = cut(t); if (W().one === '/card/gift/ny/') { return LF + '/c/g/?' + w + (f || t ? '.' + (f ? b6(f) : '') : '') + (t ? (/ 님께$/.test(t) ? '.n.' + b6(t.slice(0, -3)) : '.' + b6(t)) : ''); }   /* 받는 이름 뒤 「 님께」는 n 한 글자로 · 261231 총괄 · 짧은 주소(대표 18:01) */ return LF + (pv ? W().one : '/card/gift/') + '?from=' + w + (f ? '&f=' + encodeURIComponent(f) : '') + (t ? '&t=' + encodeURIComponent(t) : ''); }   /* v11 적은 이름은 주소에 붙어 여는 봉투에 나옴 */
  function ev(w, k) { try { if (window.gtag) { gtag('event', 'lf_gift', { step: 'share', from: w, way: k, src: window.LFG_SRC || '' }); } } catch (e) { } }
  function css() {
    if (document.getElementById('lfgC')) { return; }
    var s = document.createElement('style'); s.id = 'lfgC';
    s.textContent = '.lfg{font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:center;word-break:keep-all}'
      + '.lfg.bx{max-width:460px;margin:16px auto 0;padding:18px 14px 14px;border:2px solid #c9a24f;border-radius:12px;background:#fff8e6;box-sizing:border-box}'
      + '.lfg.in{margin:0 0 10px;padding:9px 8px;border-radius:10px;background:#FBF0D6;font-size:13.5px;line-height:1.5;color:#3A4450}.lfg.in b{display:block;font-size:15px;color:#1D2433}'
      + '.lfg h4{margin:0 0 3px;font-size:17px;line-height:1.4;color:#1D2433}.lfg p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#3A4450}.lfg p.lfgS{margin:4px 0 2px;font-size:15px;color:#a7683d}.lfg p.lfgS b{color:#1E4A76;font-weight:800}'
      + '.lfg .fg{position:relative}.lfg .fg::after{content:"👆";position:absolute;right:12%;bottom:-10px;font-size:30px;line-height:1;pointer-events:none;z-index:2;animation:lfgTa 1.1s ease-in-out infinite;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}@keyframes lfgTa{0%,100%{transform:translateY(8px);opacity:.4}50%{transform:translateY(-3px);opacity:1}}@media(prefers-reduced-motion:reduce){.lfg .fg::after{animation:none}}'
      + '.lfg .h0{margin:0 0 8px;font-size:15px;font-weight:800;color:#7d1f2a}'
      + '.lfg .b{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin:8px 0 0;padding:0 8px;border:0;border-radius:12px;box-sizing:border-box;font:inherit;font-weight:800;font-size:16px;text-decoration:none;cursor:pointer}'
      + '.lfg .mk{background:#1E4A76;color:#fff}.lfg .kk{background:#FEE500;color:#191919}'
      + '.lfg .kk.wt{opacity:.75;pointer-events:none}.lfg .kk.wt::after{content:"";width:16px;height:16px;margin-left:8px;border:2.5px solid rgba(25,25,25,.25);border-top-color:#191919;border-radius:50%;animation:lfgSp .8s linear infinite}@keyframes lfgSp{to{transform:rotate(360deg)}}'   /* v20 기다림 표시(대표 09:17) */
      + '.lfg .sh2{margin:16px 0 8px;font-size:14.5px;font-weight:700;color:#1D2433}'
      + '.lfg .my{display:block;margin:10px 0 0;min-height:44px;line-height:42px;border:1.5px solid #1E4A76;border-radius:12px;background:#fff;color:#1E4A76;font-size:15px;font-weight:700;text-decoration:none}.lfg.ag{margin:16px 0 0;padding-top:14px;border-top:1px dashed #E2D3B0}.lfg.ag p{margin:0}'   /* v27 */
      + '.lfg .n{margin:8px 0 0;font-size:14px;color:#5c5348}'
      + '.lfg .ch2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lfg .c1{min-height:48px;border:1.5px solid #a7683d;border-radius:12px;background:#fff;color:#8a5426;font:inherit;font-size:16px;font-weight:800;cursor:pointer}.lfg .c1.on{background:#a7683d;border-color:#a7683d;color:#fff}'
      + '.lfg .sf{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:6px 0 10px}.lfg .sf button{min-height:40px;border:1.5px solid #E6DDCF;border-radius:10px;background:#fff;font:inherit;font-size:14.5px;font-weight:700;color:#5c5348;cursor:pointer}.lfg .sf button.on{border-color:#a7683d;background:#a7683d;color:#fff}'
      + '.lfg .pn{margin:10px 0 0;text-align:left}.lfg .pn[hidden]{display:none}.lfg .hn{margin:0 0 8px;font-size:13.5px;line-height:1.5;color:#5c5348;text-align:center}.lfg .sh2 small{display:block;font-size:13px;font-weight:600;color:#5c5348;margin-top:2px}.lfg .lb{display:block;font-size:13.5px;font-weight:700;color:#1D2433;margin:0 0 2px}.lfg .hf{margin:8px 0 0;font-size:13px;color:#5c5348;text-align:center}.lfg .pn textarea{display:block;width:100%;box-sizing:border-box;margin:4px 0 8px;padding:10px 12px;border:1px solid #d9cdb6;border-radius:10px;background:#fff;font:inherit;font-size:16px;line-height:1.5;resize:vertical}.lfg .ev2{display:flex;align-items:center;gap:8px;margin:0 0 10px;font-size:15px;font-weight:700;color:#1D2433}.lfg .pn .ev2 input{display:inline-block;flex:0 0 22px;width:22px;height:22px;min-height:0;margin:0;padding:0}.lfg .pn input{display:block;width:100%;box-sizing:border-box;min-height:46px;margin:4px 0 8px;padding:0 12px;border:1px solid #d9cdb6;border-radius:10px;background:#fff;font:inherit;font-size:16px}.lfg .ac{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lfg .ac .b{margin:0}.lfg .cp{background:#fff;color:#8a5426;border:1.5px solid #a7683d}'
      + '#lfgT{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88vw;background:rgba(30,42,58,.94);color:#fff;padding:11px 18px;border-radius:20px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfgT.on{opacity:1}';
    document.head.appendChild(s);
  }
  function doneTx() { return '<b>🎁 무료 선물권도 카드에 담겼어요</b>카드를 받으신 분도 ' + W().till + ' 무료로 만들 수 있어요'; }
  /* v28 새해에는 무료가 선물권 문뿐이라, 결제로 만든 분(판매용 주소 포함)의 완성 화면에는 무료 말을 보이지 않음 */
  function byGift() { if (!ny()) { return true; } try { var R = window.LFRoute, e0 = R && R.ev('card'); if (e0 && !e0.only && e0.doors !== 'ev') { return true; }   /* v29 모든 문이 무료인 때 */ if (R && !R.sale() && R.door() === 'gift26') { return true; } var c = (location.search.match(/[?&]c=([a-z0-9]{6,20})/) || [])[1] || (window.SENT && SENT[0] && SENT[0].c) || ''; return !!c && JSON.parse(localStorage.getItem('lfPaidIds') || '{}')[c] === 'ev:gift26'; } catch (e) { return false; } }
  /* el 안에 칸을 그림 · 기간이 지났으면 비우고 false */
  function used() { try { var o = JSON.parse(localStorage.getItem('lfPaidIds') || '{}'); return Object.keys(o).some(function (k) { return o[k] === 'ev:gift26'; }); } catch (e) { return false; } }
  function make(w) { return Date.now() < Date.UTC(2027, 0, 15, 15) ? '/newyear/?ev=gift26&way=' + w : '/card/make.html?ev=gift26&one=1&way=' + w; }   /* 261231 2번 · 새해 카드로 가는 문은 테마 고르는 화면 하나(대표 17:49) · 1월 16일부터 전처럼 */
  function mkEv(w) { try { if (window.gtag) { gtag('event', 'lf_gift', { step: 'make', from: w, src: window.LFG_SRC || '', transport_type: 'beacon' }); } } catch (e) { } }
  /* v27 만든 뒤 화면 — 보내기가 먼저 · 그 아래에 한 장 더 만드는 길(대표 12/25 11:15) */
  function again(el) {
    var d = el.closest && el.closest('.lfd'), m = d && d.querySelector('.mine'); if (!m || d.querySelector('.ag')) { return; }
    var a = document.createElement('div'); a.className = 'lfg ag';
    a.innerHTML = '<p>몇 장이든 무료로 만들 수 있어요 · ' + W().till + '</p><a class="b mk" href="' + make('done') + '">' + W().again + '</a>';
    m.parentNode.insertBefore(a, m); a.querySelector('.mk').addEventListener('click', function () { mkEv('done'); });
  }
  function box(el, w) {
    el = typeof el === 'string' ? document.getElementById(el) : el; if (!el) { return false; }
    if (!on()) { el.innerHTML = ''; return false; }
    if (w === 'done' && !byGift()) { el.innerHTML = ''; return false; }
    css(); if (w === 'done') { el.innerHTML = '<div class="lfg in">' + doneTx() + '</div>'; again(el); return true; }
    var u = used(), S = W();
    /* 만나는 칸 — 두 길 모두 글 · 색 · 단추 차례가 같음. 카드를 받은 분은 선물권을 모르므로 머리 한 줄만 더함 */
    el.innerHTML = '<div class="lfg bx">' + (w === 'recv' ? '<p class="h0">🎁 카드와 함께 선물권이 왔어요</p>' : '')
      + (u && w === 'recv' ? '<h4>몇 장이든 무료로 만들 수 있어요</h4><p>' + S.till + '</p><a class="b mk" href="' + make(w) + '">' + S.make + '</a><a class="my" href="/card/mine.html">내가 만든 카드 보기 ›</a>'   /* v27 */
        : u ? '<h4>선물권으로 카드를 만드셨어요</h4><p>만든 카드는 몇 분께든 보낼 수 있어요</p><a class="b mk" href="/card/mine.html">내가 만든 카드 보기</a>'
        : '<h4>' + S.h4 + '</h4><p class="lfgS"><b>그림 고르기</b> › <b>인사말 쓰기</b> › <b>보내기</b></p><p>' + S.till + '</p><a class="b mk fg" href="' + make(w) + '">선물권으로 내 카드 만들기</a>')
      + '<p class="sh2">이 선물권을 다른 분께 보내기<small>받으신 분도 ' + S.card + '를 무료로 만들 수 있어요</small></p>'
      + '<div class="ch2"><button type="button" class="c1" data-m="one">👤 한 분 한 분께</button><button type="button" class="c1" data-m="many">👥 여러분께 단체로</button></div>'
      + '<div class="pn" hidden><p class="hn"></p>'
      + '<label class="lb lt"><span class="ltx">받는 분 성함</span><input class="to" maxlength="14"></label><div class="sf" role="group" aria-label="이름 뒤 말"><button type="button" data-s="님께" class="on">님께</button><button type="button" data-s="에게">에게</button><button type="button" data-s="">직접 입력</button></div><label class="lb lm">예문 · 고쳐 쓰셔도 돼요<textarea class="ms" rows="3" maxlength="150">' + S.ex + '</textarea></label><label class="lb">보내는 분 이름<input class="fr" maxlength="14" autocomplete="name"></label>'
      + '<label class="ev2"><input type="checkbox" class="eb"> 봉투에 담아 보내기</label>'
      + '<div class="ac"><button type="button" class="b kk sk">💬 카톡</button><button type="button" class="b cp sc">🔗 링크 복사</button></div><p class="hf"></p></div></div>';
    el.querySelector('.mk').addEventListener('click', function () { if (!u || w === 'recv') { mkEv(w); } });
    /* v10 총괄-1218-28 · 대표 19:22 — 이름 칸 · 받는 분 칸 · 카톡(봉투 그림) · 링크 복사 */
    /* v13 대표 20:02 — 「한 분께 · 여럿에게」 둘 중 하나를 누르면 그 길에 맞는 칸 · 한 줄 설명 · 카톡과 링크 복사 나란히 */
    /* v17 결정 원장 D-06(대표 21:34 · 총괄-1218-36) — 한 분 한 분께 = 봉투(그대로) · 여러분께 단체로 = 기본은 봉투 · 그림 없이 「내 말 + 링크」(/card/gift/open/ · 열면 봉투 없이 바로) · 「봉투에 담아 보내기」를 켜면 「여러분께」 봉투 · 이름 · 글 기본값 없음(D-03) */
    var M = '', pn = el.querySelector('.pn'), to = el.querySelector('.to'), ms = el.querySelector('.ms'), eb = el.querySelector('.eb'), hn = el.querySelector('.hn'), hf = el.querySelector('.hf');
    var HN = { one: '한 분 한 분의 성함을 적어 보내세요', many: '단톡방 · 밴드 · 단체 문자로 여러분께 한 번에 보내요' };
    var SF = '님께'; function who(t) { t = cut(t); if (!t) { return ''; } if (!SF) { return t; } var b = t.replace(/\s*(님께|께|에게)$/, ''); return SF === '님께' ? b + ' 님께' : b + '에게'; }   /* v24 이름 뒤 말(6마케 13:17 ①) · 이름 칸은 빈 칸 그대로(D-03) */
    [].forEach.call(el.querySelectorAll('.sf button'), function (b) { b.onclick = function () { SF = b.getAttribute('data-s'); [].forEach.call(el.querySelectorAll('.sf button'), function (x) { x.classList.toggle('on', x === b); }); hint(); }; });
    function hint() { hf.style.color = ''; var f = cut(el.querySelector('.fr').value), t = cut(to.value), D = f ? f + ' 드림' : '보내는 분 이름 드림';
      hf.textContent = M === 'one' ? '카톡을 누르면 받는 분 카톡에 「' + (who(t) || '받는 분 성함 님께') + ' · ' + D + '」 봉투가 떠요'
        : (eb.checked ? '카톡을 누르면 단톡방에 「여러분께 · ' + D + '」 봉투가 떠요'
          : '카톡을 누르면 단톡방에 선물권 그림과 내 말이 올라가요 · 누르면 봉투 없이 바로 선물권이 열려요'); }
    [].forEach.call(el.querySelectorAll('.c1'), function (c) { c.onclick = function () { M = c.getAttribute('data-m'); [].forEach.call(el.querySelectorAll('.c1'), function (x) { x.classList.toggle('on', x === c); }); pn.hidden = false;
      el.querySelector('.lt').style.display = el.querySelector('.sf').style.display = M === 'one' ? '' : 'none'; el.querySelector('.lm').style.display = el.querySelector('.ev2').style.display = M === 'many' ? '' : 'none'; hn.textContent = HN[M]; hint(); }; });
    eb.onchange = hint; to.oninput = hint; el.querySelector('.fr').oninput = hint;
    function F() { return cut(el.querySelector('.fr').value); }
    function O() { return LF + W().open + '?from=' + w; }
    function msg(f) { return String(ms.value || '').trim() + (f ? '\n— ' + f + ' 드림' : ''); }
    function need() { if (String(ms.value || '').trim()) { return false; } hf.textContent = '보낼 글을 적어 주세요'; hf.style.color = '#b3242c'; ms.focus(); return true; }
    var BZ = 0, SK = el.querySelector('.sk'), WT = 0;   /* v20 누르면 카톡이 열릴 때까지 단추에 도는 동그라미(대표 09:17 「기다릴 때는 기다림 표시」) · 그동안 다시 눌리지 않음 */
    function wt(on) { clearTimeout(WT); SK.classList.toggle('wt', !!on); if (on) { WT = setTimeout(function () { wt(0); hf.style.color = '#b3242c'; hf.textContent = '카톡이 열리지 않으면 「링크 복사」로 보내 주세요'; }, 8000); } else { BZ = 0; } }   /* v25 기다림 8초 · 안 열리면 안내(대표 13:47 「계속 돌아가기만」) */
    document.addEventListener('visibilitychange', function () { if (document.visibilityState === 'hidden') { wt(0); } }); window.addEventListener('pagehide', function () { wt(0); }); window.addEventListener('pageshow', function () { wt(0); });
    SK.onclick = function () { if (BZ) { return; } BZ = Date.now(); wt(1); var f = F();
      if (M === 'one') { var t = who(to.value); ev(w, 'one-kakao'); env1(url(w, f, t), f, t); return; }
      if (eb.checked) { ev(w, 'many-env-kakao'); env1(url(w, f, '여러분'), f, '여러분'); return; }
      if (need()) { wt(0); return; } ev(w, 'many-kakao'); LFSend.feed({ title: W().pt, desc: msg(f), img: LF + W().pass, url: O(), b: '선물권 보기' }); };   /* v26 대표 14:40 · 마케-1219-10 — 봉투를 끄면 글만 대신 선물권 그림 카드 */
    el.querySelector('.sc').onclick = function () { var f = F();
      if (M === 'one') { var t = who(to.value); ev(w, 'one-link'); LFSend.copy(t + (f ? '\n— ' + f + ' 드림' : '') + '\n' + url(w, f, t, 1)); return; }
      if (eb.checked) { ev(w, 'many-env-link'); LFSend.copy((String(ms.value || '').trim() ? msg(f) + '\n' : (f ? '— ' + f + ' 드림\n' : '')) + url(w, f, '여러분', 1)); return; }
      if (need()) { return; } ev(w, 'many-link'); LFSend.copy(msg(f) + '\n' + O()); };
    return true;
  }
  window.LFGift = { on: on, ny: ny, words: W, used: used, make: make, box: box, url: url };
})();
