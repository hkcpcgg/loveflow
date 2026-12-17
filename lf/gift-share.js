/* 사랑흐름 공통 부품 · 무료 선물권을 사람에서 사람으로 (lf/gift-share.js)
 * ★ 현재 버전 ▶ lf/gift-share.js · v5 · 261217 · 들어온 곳(LFG_SRC)을 보내기 · 만들기 셈에 함께 실음 · (이전) v4 · 2026-12-15 · 상품 공사 · [대표 20:37 · 20:38 · 총괄-1215-66 「들어오는 길은 둘 · 만나는 자리는 하나」] gift(선물권 받은 분)와 recv(카드 받은 분)의 칸을 글자까지 한 벌로 · 만들기는 새 한 화면(one=1)으로 · 어느 길인지 way 로 셈 · 이미 선물권을 쓴 휴대폰에는 「내가 만든 카드 보기」(29,900원을 맨 끝에서 만나지 않게) · LFGift.used()
 * (이전) lf/gift-share.js · v3 · 2026-12-15 · 상품 공사 · [대표 20:29 「순서가 바뀌었다 · 보내기를 눌렀다가 다시 들어가게 하지 말 것」] 완성 자리(done)는 따로 보내는 단추를 없애고 「선물권이 카드에 담겼어요」 안내만(받는 카드에 선물권 칸이 저절로 나오므로 한 번만 보내면 됨)
 * (이전) lf/gift-share.js · v2 · 2026-12-15 · 상품 공사 · [대표 18:39 · 18:41 「패턴이 이어지면 좋겠어요」 · 총괄-1215-62] 색과 단추를 마음 카드 한 화면과 하나로 — 남색 = 누르는 단추 · 노랑 = 카카오톡 · 골드 = 테두리 · 밑줄 글자 대신 같은 아이콘 줄(문자 · 다른 앱 · 링크 복사) · 글 · 주소 · 날짜 · 세기는 v1 그대로
 * (이전) lf/gift-share.js · v1 · 2026-12-15 · 총괄 · 대표 12/15 15:59 · 18:33 · 총괄-1215-53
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
  function ev(w, k) { try { if (window.gtag) { gtag('event', 'lf_gift', { step: 'share', from: w, way: k, src: window.LFG_SRC || '' }); } } catch (e) { } }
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
      + '.lfg.bx{max-width:460px;margin:16px auto 0;padding:18px 14px 14px;border:1.5px solid #c9a24f;border-radius:12px;background:#fffbf0;box-sizing:border-box}'
      + '.lfg.in{margin:0 0 10px;padding:9px 8px;border-radius:10px;background:#FBF0D6;font-size:13.5px;line-height:1.5;color:#3A4450}.lfg.in b{display:block;font-size:15px;color:#1D2433}'
      + '.lfg h4{margin:0 0 3px;font-size:17px;line-height:1.4;color:#1D2433}.lfg p{margin:0 0 10px;font-size:14px;line-height:1.5;color:#3A4450}'
      + '.lfg .fg{position:relative}.lfg .fg::after{content:"👆";position:absolute;right:12%;bottom:-10px;font-size:30px;line-height:1;pointer-events:none;z-index:2;animation:lfgTa 1.1s ease-in-out infinite;filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}@keyframes lfgTa{0%,100%{transform:translateY(8px);opacity:.4}50%{transform:translateY(-3px);opacity:1}}@media(prefers-reduced-motion:reduce){.lfg .fg::after{animation:none}}'
      + '.lfg .h0{margin:0 0 8px;font-size:15px;font-weight:800;color:#7d1f2a}'
      + '.lfg .b{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;margin:8px 0 0;padding:0 8px;border:0;border-radius:12px;box-sizing:border-box;font:inherit;font-weight:800;font-size:16px;text-decoration:none;cursor:pointer}'
      + '.lfg .mk{background:#1E4A76;color:#fff}.lfg .kk{background:#FEE500;color:#191919}'
      + '.lfg .o{display:flex;justify-content:center;gap:26px;margin-top:12px}.lfg .o button,.lfg .o a{display:grid;justify-items:center;gap:4px;min-width:60px;padding:0;border:0;background:none;font:inherit;font-size:12.5px;font-weight:700;color:#2E3A46;text-decoration:none;cursor:pointer}.lfg .o i{width:42px;height:42px;border-radius:13px;display:grid;place-items:center;font:800 18px/1 sans-serif;color:#fff}'
      + '.lfg .n{margin:8px 0 0;font-size:14px;color:#5c5348}'
      + '#lfgT{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);max-width:88vw;background:rgba(30,42,58,.94);color:#fff;padding:11px 18px;border-radius:20px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfgT.on{opacity:1}';
    document.head.appendChild(s);
  }
  var TX = {
    done: { only: '<b>🎁 무료 선물권도 카드에 담겼어요</b>받으신 분도 12월 25일까지 무료예요' }
  };
  /* el 안에 칸을 그림 · 기간이 지났으면 비우고 false */
  function used() { try { var o = JSON.parse(localStorage.getItem('lfPaidIds') || '{}'); return Object.keys(o).some(function (k) { return o[k] === 'ev:gift26'; }); } catch (e) { return false; } }
  function make(w) { return '/card/make.html?ev=gift26&one=1&way=' + w; }
  function box(el, w) {
    el = typeof el === 'string' ? document.getElementById(el) : el; if (!el) { return false; }
    if (!on()) { el.innerHTML = ''; return false; }
    css(); if (w === 'done') { el.innerHTML = '<div class="lfg in">' + TX.done.only + '</div>'; return true; } sdk();
    var u = used();
    /* 만나는 칸 — 두 길 모두 글 · 색 · 단추 차례가 같음. 카드를 받은 분은 선물권을 모르므로 머리 한 줄만 더함 */
    el.innerHTML = '<div class="lfg bx">' + (w === 'recv' ? '<p class="h0">🎁 카드와 함께 선물권이 왔어요</p>' : '')
      + (u ? '<h4>선물권으로 카드를 만드셨어요</h4><p>만든 카드는 몇 분께든 보낼 수 있어요</p><a class="b mk" href="/card/mine.html">내가 만든 카드 보기</a>'
        : '<h4>모바일 마음카드 선물권을<br>받으신 분은 무료입니다</h4><p>그림 고르고 › 인사말 쓰고 › 보내면 끝<br>12월 25일까지</p><a class="b mk fg" href="' + make(w) + '">선물권으로 내 카드 만들기</a>')
      + '<button type="button" class="b kk">💬&nbsp; 선물권 다른 분께도 보내기</button>'
      + '<div class="o">' + (MOB ? '<a class="sm" href="' + (/iPhone|iPad|iPod/.test(navigator.userAgent) ? 'sms:&body=' : 'sms:?body=') + encodeURIComponent(text(w)) + '"><i style="background:#E4F2E6">✉️</i>문자</a>' : '') + (MOB && navigator.share ? '<button type="button" class="ap"><i style="background:#6A7280">＋</i>다른 앱</button>' : '') + '<button type="button" class="cp"><i style="background:#FBF0D6">🔗</i>링크 복사</button></div></div>';
    el.querySelector('.mk').addEventListener('click', function () { try { if (window.gtag && !u) { gtag('event', 'lf_gift', { step: 'make', from: w, src: window.LFG_SRC || '', transport_type: 'beacon' }); } } catch (e) { } });
    var ap = el.querySelector('.ap'); if (ap) { ap.onclick = function () { ev(w, 'app'); navigator.share({ title: T1, text: T1 + '\n' + T2, url: url(w) })['catch'](function () { }); }; }
    el.querySelector('.kk').onclick = function () { ev(w, 'kakao'); kakao(w); };
    el.querySelector('.cp').onclick = function () { ev(w, 'copy'); copy(w); };
    var sm = el.querySelector('.sm'); if (sm) { sm.addEventListener('click', function () { ev(w, 'sms'); }); }
    return true;
  }
  window.LFGift = { on: on, used: used, make: make, box: box, url: url, text: text };
})();
