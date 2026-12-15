/* ★ 현재 버전 ▶ card/gift-share.js · v1.0 · 261215 · 상품 공사 · [대표 18:09 · 18:23 · 총괄-1215-53 「모바일 마음카드 선물권이 사람에서 사람으로」] 선물권 보내기 한 칸
   LFGift.on()            12월 25일 밤 12시 전이면 true · 지나면 모든 선물권 칸이 저절로 안 보임
   LFGift.send('자리')    보내는 창(카카오톡 · 단톡방 / 문자 / 다른 앱 / 링크 복사) · 보낸 수는 lf_gift { step:'share', from:'자리', way:'kakao' } 로 셈(누가 누구에게는 안 적음)
   LFGift.box('자리')     「선물권도 함께 보내 보세요」 칸(완성 뒤 · lf/done.js 가 부름)
   쓰는 곳: card/gift/index.html · lf/done.js(카드일 때만) · card/index.html
   [원칙] 백틱 금지 · 서버와 값은 안 바꿈. © 2026 사랑흐름 · LFRI™ */
(function () {
  'use strict';
  if (window.LFGift) { return; }
  var END = Date.parse('2026-12-26T00:00:00+09:00'), U = 'https://www.loveflow.ai.kr/card/gift/', OG = U + 'og.jpg?v=1', sheet = null, from = '';
  var T = '모바일 마음카드 선물권을 보내 드립니다', D2 = '선물권을 받으신 분은 무료입니다 · 12월 25일까지', MSG = T + '.\n' + D2;
  var PHONE = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent), IOS = /iPhone|iPad|iPod/.test(navigator.userAgent);
  function on() { return Date.now() < END; }
  function css() {
    if (document.getElementById('lfgCss')) { return; } var s = document.createElement('style'); s.id = 'lfgCss';
    s.textContent = '.lfg-bg{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:4000;display:none;align-items:flex-end;justify-content:center}.lfg-bg.on{display:flex}.lfg{box-sizing:border-box;width:100%;max-width:480px;background:#fff;border-radius:18px 18px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom));font-family:"Noto Sans KR",-apple-system,sans-serif;text-align:center;color:#2E3A46}.lfg *{box-sizing:border-box}.lfg h3{margin:0 0 12px;font-size:17px;color:#1E4A76}'
      + '.lfg button{font:inherit;cursor:pointer;border:0;background:none}.lfg .k{width:100%;min-height:50px;border-radius:12px;background:#FEE500;color:#191919;font-size:16px;font-weight:800}.lfg .g{display:flex;justify-content:space-around;margin:14px 0 6px}.lfg .g button{display:grid;justify-items:center;gap:4px;font-size:13px;font-weight:700;color:#2E3A46;min-width:72px}.lfg .g i{width:46px;height:46px;border-radius:14px;display:grid;place-items:center;font:800 20px/1 sans-serif;background:#F1EDE5}.lfg .x{min-height:42px;color:#5C636B;font-size:14.5px;font-weight:700}'
      + '.lfg-box{box-sizing:border-box;max-width:460px;margin:12px auto 0;border:1.5px solid #C9A24F;border-radius:14px;background:#FFFAF2;padding:13px 14px;text-align:center;font-family:"Noto Sans KR",-apple-system,sans-serif;color:#2E3A46;word-break:keep-all}.lfg-box b{display:block;font-size:16px;color:#7D1F2A}.lfg-box p{margin:4px 0 10px;font-size:14px;line-height:1.5}.lfg-box button,.lfg-box a.go{display:block;width:100%;min-height:46px;border:0;border-radius:12px;background:#1E4A76;color:#fff;font:800 15.5px/46px "Noto Sans KR",sans-serif;text-decoration:none;cursor:pointer;padding:0}'
      + '.lfg-t{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(30,42,58,.94);color:#fff;padding:10px 16px;border-radius:18px;font:600 14px/1.4 "Noto Sans KR",sans-serif;z-index:4100;opacity:0;transition:opacity .2s;pointer-events:none;white-space:nowrap}.lfg-t.on{opacity:1}';
    document.head.appendChild(s);
  }
  function say(m) { css(); var t = document.getElementById('lfgT'); if (!t) { t = document.createElement('div'); t.id = 'lfgT'; t.className = 'lfg-t'; document.body.appendChild(t); } t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove('on'); }, 2400); }
  function count(way) { try { if (window.gtag) { gtag('event', 'lf_gift', { step: 'share', from: from, way: way, transport_type: 'beacon' }); } } catch (e) { } }
  function copy(ok) {
    function old() { var a = document.createElement('textarea'); a.value = U; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); say(ok); } catch (e) { say(U); } a.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(U).then(function () { say(ok); }, old); } else { old(); }
  }
  function load(src, test, cb) { if (test()) { cb(true); return; } var s = document.createElement('script'), d = false, f = function () { if (!d) { d = true; cb(!!test()); } }; s.src = src; s.onload = f; s.onerror = f; setTimeout(f, 6000); document.head.appendChild(s); }
  function kready(cb) { load('/lf/config.js?v=5', function () { return window.LF_CONFIG && LF_CONFIG.kakaoJs; }, function () { load('https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js', function () { return window.Kakao && Kakao.init; }, function (ok) { try { if (ok && !Kakao.isInitialized()) { Kakao.init(LF_CONFIG.kakaoJs); } cb(!!(ok && Kakao.Share)); } catch (e) { cb(false); } }); }); }
  function kakao() {
    try { if (window.Kakao && Kakao.Share && Kakao.isInitialized()) { Kakao.Share.sendDefault({ objectType: 'feed', content: { title: T, description: D2, imageUrl: OG, link: { mobileWebUrl: U, webUrl: U } }, buttons: [{ title: '봉투 열기', link: { mobileWebUrl: U, webUrl: U } }] }); return; } } catch (e) { }
    copy('주소를 복사했어요. 카카오톡에 붙여 넣어 주세요');
  }
  function build() {
    css(); sheet = document.createElement('div'); sheet.className = 'lfg-bg';
    sheet.innerHTML = '<div class="lfg" role="dialog" aria-modal="true" aria-label="선물권 보내기"><h3>선물권을 어디로 보낼까요?</h3><button type="button" class="k" data-w="kakao">💬 카카오톡 · 단톡방으로 보내기</button><div class="g">'
      + (PHONE ? '<button type="button" data-w="sms"><i>✉️</i>문자</button>' : '') + (navigator.share ? '<button type="button" data-w="app"><i>＋</i>다른 앱</button>' : '') + '<button type="button" data-w="copy"><i>🔗</i>링크 복사</button></div><button type="button" class="x" data-w="x">닫기</button></div>';
    sheet.addEventListener('click', function (e) {
      var b = e.target.closest('[data-w]'); if (e.target === sheet) { sheet.classList.remove('on'); return; } if (!b) { return; } var w = b.getAttribute('data-w'); if (w === 'x') { sheet.classList.remove('on'); return; } count(w);
      if (w === 'kakao') { kakao(); } else if (w === 'copy') { copy('주소를 복사했어요'); } else if (w === 'sms') { location.href = (IOS ? 'sms:&body=' : 'sms:?body=') + encodeURIComponent(MSG + '\n' + U); } else if (w === 'app') { navigator.share({ title: T, text: MSG, url: U })['catch'](function () { }); }
      sheet.classList.remove('on');
    });
    document.body.appendChild(sheet);
  }
  function send(f) { from = f || ''; if (!on()) { say('선물권은 12월 25일에 끝났어요'); return; } if (!sheet) { build(); } kready(function () { }); sheet.classList.add('on'); }
  function box(f) { css(); var d = document.createElement('div'); d.className = 'lfg-box'; d.innerHTML = '<b>🎁 선물권도 함께 보내 보세요</b><p>받으신 분도 무료로 카드를 만들 수 있어요<br>12월 25일까지</p><button type="button">선물권 보내기 ›</button>'; d.querySelector('button').onclick = function () { send(f); }; return d; }
  window.LFGift = { on: on, send: send, box: box, css: css, url: U, ver: '1.0' };
})();
