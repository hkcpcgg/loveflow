/* 사랑흐름 공통 부품 · 무료 선물권을 사람에서 사람으로 (lf/gift-share.js)
 * ★ 현재 버전 ▶ lf/gift-share.js · v1 · 2026-12-15 · 총괄 · 대표 12/15 15:59 · 18:33 · 총괄-1215-53
 *   세 자리에서 같은 선물권을 보냄: gift(선물권 받은 즉시) · done(내 카드 완성 뒤) · recv(카드를 받은 화면)
 *   카카오톡 한 번 · 아래 작은 줄 「문자」 「링크 복사」 · 보내는 주소 = /card/gift/?from=자리
 *   ★ 12월 25일 밤 12시(한국)가 지나면 LFGift.on() 이 false → 세 칸이 저절로 사라짐(만들 권한은 서버 evopen 이 따로 닫음)
 *   숫자: 애널리틱스 lf_gift step=share · from=자리(누가 보냈는지는 안 셈)
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  var END = Date.UTC(2026, 11, 25, 15, 0, 0), LF = 'https://www.loveflow.ai.kr', KEY = '0c7493c2a8668712a43ccb9cf17387c8';
  var T1 = '모바일 마음카드 선물권이 도착했어요', T2 = '받으신 분은 12월 25일까지 무료입니다';
  function on() { return Date.now() < END; }
  function url(w) { return LF + '/card/gift/?from=' + w; }
  function text(w) { return T1 + '\n' + T2 + '\n' + url(w); }
  function ev(w, k) { try { if (window.gtag) { gtag('event', 'lf_gift', { step: 'share', from: w, way: k }); } } catch (e) { } }
  function say(m) { var d = document.getElementById('lfgT'); if (!d) { d = document.createElement('div'); d.id = 'lfgT'; document.body.appendChild(d); } d.textContent = m; d.className = 'on'; clearTimeout(d._t); d._t = setTimeout(function () { d.className = ''; }, 2400); }
  function copy(w) {
    var t = text(w), ok = function () { say('복사했어요 · 대화방에 붙여 넣으세요'); };
    function old() { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); ok(); } catch (e) { say('복사하지 못했어요. 문자로 보내 주세요'); } document.body.removeChild(a); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(ok, old); } else { old(); }
  }
  function sdk() { if (window.Kakao || document.getElementById('lfgK')) { return; } var s = document.createElement('script'); s.id = 'lfgK'; s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js'; document.head.appendChild(s); }
  function kakao(w) {
    try {
      if (window.Kakao && Kakao.Share || window.Kakao && Kakao.init) {
        if (!Kakao.isInitialized()) { Kakao.init(KEY); }
        var l = { mobileWebUrl: url(w), webUrl: url(w) };
        Kakao.Share.sendDefault({ objectType: 'feed', content: { title: T1, description: T2, imageUrl: LF + '/card/gift/og.jpg?v=1', link: l }, buttons: [{ title: '선물권 열어 보기', link: l }] });
        return;
      }
    } catch (e) { }
    copy(w);
  }
  var MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  function css() {
    if (document.getElementById('lfgC')) { return; }
    var s = document.createElement('style'); s.id = 'lfgC';
    s.textContent = '.lfg{font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:center;word-break:keep-all}'
      + '.lfg.bx{max-width:460px;margin:16px auto 0;padding:18px 14px 14px;border:2px solid #c9a24f;border-radius:16px;background:#fffdf8;box-sizing:border-box}'
      + '.lfg h4{margin:0 0 4px;font-size:18px;line-height:1.4;color:#7d1f2a}.lfg p{margin:0 0 12px;font-size:15px;line-height:1.6;color:#3A4450}'
      + '.lfg .b{display:flex;align-items:center;justify-content:center;width:100%;min-height:52px;margin:8px 0 0;padding:0 8px;border:0;border-radius:12px;box-sizing:border-box;font:inherit;font-weight:800;font-size:17px;text-decoration:none;cursor:pointer}'
      + '.lfg .mk{background:#b07446;color:#fff}.lfg .kk{background:#FEE500;color:#191919}'
      + '.lfg .o{display:flex;justify-content:center;gap:10px;margin-top:6px}.lfg .o button,.lfg .o a{display:inline-flex;align-items:center;min-height:44px;padding:0 14px;border:0;background:none;font:inherit;font-size:14.5px;font-weight:700;color:#1E4A76;text-decoration:underline;text-underline-offset:3px;cursor:pointer}'
      + '.lfg .n{margin:8px 0 0;font-size:14px;color:#5c5348}'
      + '#lfgT{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88vw;background:rgba(30,42,58,.94);color:#fff;padding:11px 18px;border-radius:20px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfgT.on{opacity:1}';
    document.head.appendChild(s);
  }
  var TX = {
    gift: { bt: '이 선물권 다른 분께도 보내기', n: '내 카드를 안 만들어도 보낼 수 있어요' },
    done: { h: '선물권도 함께 보내 보세요', p: '받으신 분도 12월 25일까지<br>무료로 카드를 만들 수 있어요', bt: '선물권 보내기' },
    recv: { h: '카드와 함께 선물권이 왔어요', p: '모바일 마음카드 선물권을<br>받으신 분은 무료입니다 · 12월 25일까지', mk: 1, bt: '선물권 다른 분께도 보내기' }
  };
  /* el 안에 칸을 그림 · 기간이 지났으면 비우고 false */
  function box(el, w) {
    el = typeof el === 'string' ? document.getElementById(el) : el; var x = TX[w]; if (!el || !x) { return false; }
    if (!on()) { el.innerHTML = ''; return false; }
    css(); sdk();
    el.innerHTML = '<div class="lfg' + (x.h ? ' bx' : '') + '">' + (x.h ? '<h4>' + x.h + '</h4><p>' + x.p + '</p>' : '')
      + (x.mk ? '<a class="b mk" href="/card/make.html?ev=gift26">선물권으로 내 카드 만들기</a>' : '')
      + '<button type="button" class="b kk">' + x.bt + '</button>' + (x.n ? '<p class="n">' + x.n + '</p>' : '')
      + '<div class="o">' + (MOB ? '<a class="sm" href="' + (/iPhone|iPad|iPod/.test(navigator.userAgent) ? 'sms:&body=' : 'sms:?body=') + encodeURIComponent(text(w)) + '">문자로 보내기</a>' : '') + '<button type="button" class="cp">링크 복사</button></div></div>';
    el.querySelector('.kk').onclick = function () { ev(w, 'kakao'); kakao(w); };
    el.querySelector('.cp').onclick = function () { ev(w, 'copy'); copy(w); };
    var sm = el.querySelector('.sm'); if (sm) { sm.addEventListener('click', function () { ev(w, 'sms'); }); }
    return true;
  }
  window.LFGift = { on: on, box: box, url: url, text: text };
})();
