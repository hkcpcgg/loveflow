/* ★ 현재 버전 ▶ lf/xmas-pop.js · v0.2 · 261202 · [소통 377 ③ · 380 · 대표 12월 2일 10시 16분 「오늘부터 25일까지 카드 집중 · 홈으로 들어오면 누구나 발견하게 팝업」 · 10시 26분 「값 넣지 말고 강점 먼저」 · 10시 35분 「이사님이 고생한 카드 · 장점을 최대한 끌어내 표현」 · GPT 이사 의견 「기능을 나열하지 말고 봉투를 열어 보여 주세요」]
   메인 처음 들어오면 뜨는 크리스마스 마음 카드 안내 창. 대표 OK 전 시안(브랜치 holdpop).
   틀(자리 · 닫기 · 띠 · 끄는 날 · 속도)은 총괄 시안 v0.1 그대로 · 안(봉투 열기 · 카드 · 강점 · 단추)은 카드 방.
   차례: 첫 장면 = 눈 내리는 마을 위 봉투(직인 · 봉인 · 우표 · 소인 · 무작위) › 「봉투 열어 보기」 또는 봉투 누름 › 봉인이 풀리고 카드가 펼쳐짐(견본 인사말 · 카드 안 단추 넷) › 강점 넷 › 카드 만들기 · 견본 보기 · 공유하기.
   값은 넣지 않음(값은 카드 입구 맨 아래와 결제 전 확인에서만).
   하루 한 번 저절로 뜸 · 닫기 · × · 바깥 누름 · 「오늘 하루 보지 않기」 = 닫고 메인 맨 위 얇은 띠로 남음 · 12월 25일(한국 시각)이 지나면 창 · 띠 모두 저절로 꺼짐.
   속도: 메인이 다 열린 뒤(load + 쉬는 틈) 시작 · 봉투 그림은 pack.js 를 그때 불러 그림 · 카드 그림은 작은 그림 먼저.
   소리는 저절로 내지 않음(손님이 봉투를 열 때만 pack.js 소리 · 메인에 소리 장치가 없으면 조용히).
   주소 꼬리 ?xpop=1 = 오늘 본 것과 날짜를 무시하고 띄움(시험) · ?xpop=0 = 띄우지 않음. */
(function () {
  'use strict';
  var END = Date.UTC(2026, 11, 25, 15, 0, 0);          /* 12월 26일 0시(한국 시각) */
  var KEY = 'lfXmasPop';                                /* 마지막으로 저절로 띄운 날(한국 날짜) */
  var IMG = '/card/img/xmas/xmas_b06.jpg', TH = '/card/img/xmas/thumb/xmas_b06_t.jpg';
  var MAKE = '/card/make.html?from=pop', SAMPLE = '/card/sample.html?from=pop', HOME = 'https://www.loveflow.ai.kr/card/';
  var q = location.search, force = /[?&]xpop=1/.test(q);
  if (/[?&]xpop=0/.test(q)) { return; }
  if (!force && Date.now() >= END) { return; }

  function kday() { var d = new Date(Date.now() + 9 * 3600e3); return d.toISOString().slice(0, 10); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function $(id) { return document.getElementById(id); }
  function tag(e, x) { try { if (window.gtag) { gtag('event', e, x || {}); } } catch (er) { } }

  var CSS = ''
    + '#lfxpBand{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 12px 0;padding:10px 14px;border-radius:12px;background:linear-gradient(90deg,#14365a,#1E4A76);color:#fff;font-size:14px;box-shadow:0 2px 8px rgba(20,54,90,.18)}'
    + '#lfxpBand button{all:unset;cursor:pointer;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#lfxpBand a{color:#E7C873;font-weight:800;text-decoration:none;white-space:nowrap}'
    + '#lfxp{position:fixed;inset:0;z-index:9990;background:rgba(10,18,30,.58);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}'
    + '#lfxp.on{opacity:1}'
    + '#lfxp .pop{position:relative;width:100%;max-width:440px;max-height:94vh;overflow-y:auto;background:#FFFCF7;border-radius:22px 22px 0 0;transform:translateY(40px);transition:transform .3s ease;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1f2933;-webkit-overflow-scrolling:touch}'
    + '#lfxp.on .pop{transform:none}'
    + '@media(min-width:640px){#lfxp{align-items:center}#lfxp .pop{border-radius:22px}}'
    + '#lfxp .x{position:absolute;top:10px;right:10px;z-index:6;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:22px;line-height:40px;cursor:pointer}'
    + '#lfxp .stage{position:relative;padding:22px 18px 18px;background:#14213D center/cover no-repeat;color:#fff;text-align:center;overflow:hidden}'
    + '#lfxp .stage::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(12,22,40,.55),rgba(12,22,40,.25) 45%,rgba(12,22,40,.7))}'
    + '#lfxp .stage>*{position:relative}'
    + '#lfxp .ey{color:#E7C873;font-size:13px;font-weight:700;letter-spacing:.02em}'
    + '#lfxp h2{margin:6px 0 14px;font:700 22px/1.4 "Gowun Batang","Noto Serif KR",serif;word-break:keep-all;text-shadow:0 1px 3px rgba(0,0,0,.4)}'
    + '#lfxp .env{position:relative;width:260px;max-width:78%;margin:0 auto;aspect-ratio:4/3;cursor:pointer;perspective:800px;transition:opacity .35s ease .55s,transform .35s ease .55s}'
    + '#lfxp .env .back{position:absolute;inset:0;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.35)}'
    + '#lfxp .env .flap{position:absolute;left:0;right:0;top:0;height:58%;z-index:3;transform-origin:top;transition:transform .8s ease,opacity .3s ease .5s}'
    + '#lfxp .env .flap svg{width:100%;height:100%;display:block}'
    + '#lfxp .env .seal{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:48px;height:48px;z-index:4;transition:opacity .3s}'
    + '#lfxp .env .front{position:absolute;inset:0;z-index:2;display:flex;align-items:flex-end;justify-content:center;padding:0 12px 14px;font:700 16px "Gowun Batang",serif}'
    + '#lfxp .env.open .flap{transform:rotateX(180deg);opacity:0}#lfxp .env.open .seal{opacity:0}'
    + '#lfxp .env.gone{opacity:0;transform:translateY(16px) scale(.96);pointer-events:none;position:absolute;left:0;right:0}'
    + '#lfxp .hint{margin:12px 0 0;font-size:13.5px;color:#F3E7C8}'
    + '#lfxp .opn{display:inline-block;margin-top:10px;padding:10px 20px;border-radius:999px;border:1px solid #E7C873;background:rgba(0,0,0,.25);color:#fff;font:700 15px "Noto Sans KR";cursor:pointer}'
    + '#lfxp .card{display:none;width:280px;max-width:86%;margin:0 auto;border-radius:12px;overflow:hidden;background:#FFFDF8;color:#1f2933;text-align:left;box-shadow:0 14px 34px rgba(0,0,0,.4);border:7px solid transparent;border-image:repeating-linear-gradient(45deg,#c62b34 0 10px,#fff 10px 20px) 7}'
    + '#lfxp .card.on{display:block;animation:lfxpIn .6s ease both}'
    + '@keyframes lfxpIn{from{opacity:0;transform:translateY(40px) scale(.92)}to{opacity:1;transform:none}}'
    + '#lfxp .card img{display:block;width:100%;height:150px;object-fit:cover}'
    + '#lfxp .card .bd{padding:10px 12px 8px;font:14px/1.65 "Gowun Batang",serif;white-space:pre-line}'
    + '#lfxp .card .meta{text-align:right;font-size:12.5px;color:#5B6273;margin-top:4px}'
    + '#lfxp .card .acts{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:0 8px 10px}'
    + '#lfxp .card .acts span{display:block;text-align:center;font:600 11px/1.3 "Noto Sans KR";color:#1E4A76;background:#F1ECE2;border-radius:8px;padding:6px 2px}'
    + '#lfxp .card .acts b{display:block;font-size:16px;margin-bottom:2px}'
    + '#lfxp .body{padding:16px 20px 6px}'
    + '#lfxp .pre{margin:0 0 12px;text-align:center;font-size:13.5px;color:#5b6470}'
    + '#lfxp .pts{list-style:none;margin:0 0 14px;padding:0;display:none;gap:10px}'
    + '#lfxp .pts.on{display:grid}'
    + '#lfxp .pts li{display:grid;grid-template-columns:34px 1fr;align-items:start;opacity:0;transform:translateY(6px);transition:opacity .35s,transform .35s}'
    + '#lfxp .pts.on li{opacity:1;transform:none}'
    + '#lfxp .pts.on li:nth-child(2){transition-delay:.12s}#lfxp .pts.on li:nth-child(3){transition-delay:.24s}#lfxp .pts.on li:nth-child(4){transition-delay:.36s}'
    + '#lfxp .pts i{font-style:normal;width:28px;height:28px;border-radius:50%;background:#f1e8d6;display:grid;place-items:center;font-size:14px}'
    + '#lfxp .pts b{display:block;font-size:15.5px;color:#1E4A76}'
    + '#lfxp .pts small{display:block;font-size:13.5px;color:#4b5563;line-height:1.5;word-break:keep-all}'
    + '#lfxp .pts li.key b{color:#B3261E}'
    + '#lfxp .go{display:flex;align-items:center;justify-content:center;box-sizing:border-box;margin:0;padding:0;width:100%;height:52px;line-height:1;border-radius:14px;background:#1E4A76;color:#fff;font:700 17px "Noto Sans KR";text-align:center;text-decoration:none;box-shadow:0 4px 0 #14365a}'
    + '#lfxp .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'
    + '#lfxp .two a,#lfxp .two button{display:flex;align-items:center;justify-content:center;box-sizing:border-box;margin:0;width:100%;height:44px;line-height:1;border-radius:12px;font:500 15px "Noto Sans KR";text-align:center;text-decoration:none;cursor:pointer;padding:0}'
    + '#lfxp .ghost{background:#fff;border:1px solid #cfc6b5;color:#1E4A76}'
    + '#lfxp .kakao{background:#FEE500;border:0;color:#191600}'
    + '#lfxp .foot{display:flex;justify-content:space-between;padding:12px 20px 18px;font-size:14px;color:#5b6470;border-top:1px solid #eee6d8;margin-top:14px}'
    + '#lfxp .foot button{background:none;border:0;color:#5b6470;font:14px "Noto Sans KR";cursor:pointer;padding:6px 0}'
    + '#lfxp .toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#222;color:#fff;font-size:14px;padding:8px 14px;border-radius:20px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:9991}'
    + '#lfxp .toast.on{opacity:1}'
    + '@media(prefers-reduced-motion:reduce){#lfxp,#lfxp .pop,#lfxp .env,#lfxp .env .flap,#lfxp .pts li{transition:none}#lfxp .card.on{animation:none}}';

  var HTML = ''
    + '<div class="pop" role="dialog" aria-modal="true" aria-label="크리스마스 마음 카드 안내">'
    + '<button class="x" id="lfxpX" type="button" aria-label="닫기">×</button>'
    + '<div class="stage" id="lfxpStage">'
    + '<div class="ey">사랑흐름 마음 카드 · 크리스마스</div>'
    + '<h2>크리스마스에 전한 마음,<br>새해에도 이어 가세요.</h2>'
    + '<div class="env" id="lfxpEnv" role="button" tabindex="0" aria-label="봉투 열어 보기">'
    + '<div class="back"></div>'
    + '<div class="flap"><svg viewBox="0 0 100 58" preserveAspectRatio="none"><path d="M0 0 H100 L50 56 Z" fill="#a8222c"/><path d="M0 0 L50 56 L100 0" fill="none" stroke="#e7c873" stroke-width=".6"/></svg></div>'
    + '<div class="seal"></div>'
    + '<div class="front" id="lfxpWhom">다복 손님 여러분께</div>'
    + '</div>'
    + '<div class="card" id="lfxpCard">'
    + '<img alt="" id="lfxpImg">'
    + '<div class="bd">늘 고마운 다복 손님 여러분께\n올 한 해 저희를 찾아 주셔서 고맙습니다. 따뜻한 성탄 보내세요.<div class="meta" id="lfxpMeta">다복 드림</div></div>'
    + '<div class="acts" aria-hidden="true"><span><b>📞</b>전화하기</span><span><b>📍</b>오시는 길</span><span><b>📇</b>내 명함</span><span><b>🔊</b>목소리</span></div>'
    + '</div>'
    + '<p class="hint" id="lfxpHint">봉투를 열어 마음을 만나 보세요.</p>'
    + '<button class="opn" id="lfxpOpen" type="button">✉ 봉투 열어 보기</button>'
    + '</div>'
    + '<div class="body">'
    + '<p class="pre" id="lfxpPre">카드 그림 · 봉투 · 우표 · 직인 · 봉인 · 소리</p>'
    + '<ul class="pts" id="lfxpPts">'
    + '<li><i>✉</i><span><b>마음에 드는 카드로 골라 꾸며요</b><small>카드 그림부터 봉투 · 우표 · 직인 · 봉인 · 소리까지</small></span></li>'
    + '<li><i>✍</i><span><b>나만의 마음을 담아요</b><small>손글씨 · 목소리 · 내 사진과 얼굴 · 사업장 사진까지</small></span></li>'
    + '<li><i>📍</i><span><b>카드 안에서 바로 연결해요</b><small>전화하기 · 오시는 길 · 내 명함과 홈페이지 · 블로그 링크까지</small></span></li>'
    + '<li class="key"><i>🔗</i><span><b>한 장의 카드로 여러 사람에게 전해요</b><small>완성한 카드 링크 하나로 소중한 분들께</small></span></li>'
    + '</ul>'
    + '<a class="go" id="lfxpGo" href="' + MAKE + '">💌 카드 만들기</a>'
    + '<div class="two"><a class="ghost" id="lfxpSample" href="' + SAMPLE + '">견본 보기</a><button class="kakao" id="lfxpShare" type="button">💬 공유하기</button></div>'
    + '</div>'
    + '<div class="foot"><button id="lfxpToday" type="button">오늘 하루 보지 않기</button><button id="lfxpClose" type="button">닫기</button></div>'
    + '</div><div class="toast" id="lfxpToast"></div>';

  function css() { if ($('lfxpCss')) { return; } var s = document.createElement('style'); s.id = 'lfxpCss'; s.textContent = CSS; document.head.appendChild(s); }
  function toast(t) { var e = $('lfxpToast'); if (!e) { return; } e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 1800); }

  function band() {
    if ($('lfxpBand')) { return; }
    var b = document.createElement('div'); b.id = 'lfxpBand';
    b.innerHTML = '<button type="button" id="lfxpBandOpen">🎄 크리스마스 마음 카드</button><a href="' + MAKE.replace('pop', 'band') + '">카드 만들기 ›</a>';
    var m = document.querySelector('main.home') || document.querySelector('main') || document.body;
    m.insertBefore(b, m.firstChild);
    $('lfxpBandOpen').onclick = function () { tag('xpop_band_open'); show(); };
  }

  var P = null;
  function loadPack(cb) {
    if (window.LFPack) { cb(); return; }
    var s = document.createElement('script'); s.src = '/card/pack.js?v=4'; s.onload = cb; s.onerror = cb; document.head.appendChild(s);
  }

  function opened() {
    var env = $('lfxpEnv'); if (!env || env.classList.contains('open')) { return; }
    env.classList.add('open'); tag('xpop_env_open');
    try { if (P && window.LFPack) { LFPack.sound(P.sound); } } catch (e) { }
    $('lfxpOpen').style.display = 'none'; $('lfxpHint').style.display = 'none';
    setTimeout(function () {
      env.classList.add('gone');
      $('lfxpCard').classList.add('on');
      $('lfxpPre').style.display = 'none';
      $('lfxpPts').classList.add('on');
    }, 700);
  }

  function share() {
    tag('xpop_share');
    var H = HOME + '?from=share';
    function fb() {
      try {
        if (navigator.share) { navigator.share({ title: '사랑흐름 마음 카드 · 크리스마스', text: '크리스마스에 전한 마음, 새해에도 이어 가세요.', url: H })['catch'](function () { }); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(H).then(function () { toast('링크를 복사했어요'); }, function () { prompt('링크를 복사해 주세요', H); }); return; }
      } catch (e) { }
      prompt('링크를 복사해 주세요', H);
    }
    function send() {
      try {
        if (!Kakao.isInitialized()) { Kakao.init('0c7493c2a8668712a43ccb9cf17387c8'); }
        Kakao.Share.sendDefault({ objectType: 'feed',
          content: { title: '사랑흐름 마음 카드 · 크리스마스', description: '크리스마스에 전한 마음, 새해에도 이어 가세요.', imageUrl: 'https://www.loveflow.ai.kr/card/og.jpg?v=1', link: { mobileWebUrl: H, webUrl: H } },
          buttons: [{ title: '카드 보기', link: { mobileWebUrl: H, webUrl: H } }] });
      } catch (e) { fb(); }
    }
    if (window.Kakao && window.Kakao.Share) { send(); return; }
    var s = document.createElement('script'), done = 0; s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
    s.onload = function () { if (done) { return; } done = 1; if (window.Kakao && window.Kakao.Share) { send(); } else { fb(); } };
    s.onerror = function () { if (done) { return; } done = 1; fb(); };
    setTimeout(function () { if (!done) { done = 1; fb(); } }, 5000);
    document.head.appendChild(s);
  }

  function hide(today) {
    var w = $('lfxp'); if (!w) { return; }
    if (today) { set(KEY, kday()); tag('xpop_today'); } else { tag('xpop_close'); }
    w.classList.remove('on'); setTimeout(function () { if (w.parentNode) { w.parentNode.removeChild(w); } }, 260);
    document.removeEventListener('keydown', esc);
    band();
  }
  function esc(e) { if (e.key === 'Escape') { hide(false); } }

  function show() {
    if ($('lfxp')) { return; }
    css();
    var w = document.createElement('div'); w.id = 'lfxp'; w.innerHTML = HTML; document.body.appendChild(w);
    var st = $('lfxpStage');
    st.style.backgroundImage = 'url(' + TH + ')';
    var big = new Image(); big.onload = function () { st.style.backgroundImage = 'url(' + IMG + ')'; }; big.src = IMG;
    $('lfxpImg').src = IMG;
    loadPack(function () {
      if (!window.LFPack) { return; }
      try {
        P = LFPack.random();
        LFPack.dress($('lfxpEnv'), P, { ink: $('lfxpWhom') });
        $('lfxpMeta').innerHTML = '다복 드림' + LFPack.chopHtml(P.chop, '다복', 1);
      } catch (e) { }
    });
    $('lfxpEnv').onclick = opened;
    $('lfxpEnv').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opened(); } };
    $('lfxpOpen').onclick = opened;
    $('lfxpX').onclick = function () { hide(false); };
    $('lfxpClose').onclick = function () { hide(false); };
    $('lfxpToday').onclick = function () { hide(true); };
    $('lfxpShare').onclick = share;
    $('lfxpGo').onclick = function () { tag('xpop_make'); };
    $('lfxpSample').onclick = function () { tag('xpop_sample'); };
    w.onclick = function (e) { if (e.target === w) { hide(false); } };
    document.addEventListener('keydown', esc);
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });
    tag('xpop_show');
  }

  function start() {
    if (!force && get(KEY) === kday()) { band(); return; }
    set(KEY, kday());
    show();
  }
  function idle() { if (window.requestIdleCallback) { requestIdleCallback(start, { timeout: 2500 }); } else { setTimeout(start, 600); } }
  if (document.readyState === 'complete') { idle(); } else { window.addEventListener('load', idle); }
  window.LFXmasPop = { show: show };
})();
