/* ★ 현재 버전 ▶ lf/xmas-pop.js · v0.3 · 261202 · [대표 12월 2일 10시 43분 「봉투 여는 것부터 쭉 화면으로 돌려 · 띵동 소리 · 받는 게 특별한 경험 · 전화 누르면 전화가 가고 내비가 펼쳐지는 것 · 오시는 길 말고 내비」 · 10시 44분 「처음부터 자동 재생할 필요 없음 · 첫 화면은 정적인 봉투로 빠르게 · 「봉투 열어 보기」를 누르면 짧은 애니메이션 · 펼쳐지면 강점 네 줄 · 마지막에 카드 만들기와 견본 보기」 · 10시 45분 「공유하기」]
   메인 처음 들어오면 뜨는 크리스마스 마음 카드 안내 창. 대표 OK 전 시안(브랜치 holdpop).
   첫 화면(움직임 없음): 💌 「카드가 도착했어요 · 다복식당 홍길동 님이 카드를 보냈습니다」 + 봉투(pack.js 무작위 · 우표 · 소인 · 봉인) + 「✉ 봉투 열어 보기」.
   봉투나 단추를 누르면(손님이 누른 뒤라 휴대폰에서도 소리가 남 · 약 15초):
     띵동 › 손가락이 봉인을 누름 · 봉인 툭 · 덮개 열림 › 카드가 올라와 펼쳐짐(사각) · 인사말이 한 글자씩 · 직인 쿵 · 강점 네 줄이 밝아짐
     › 🔊 목소리 누름 → 목소리 인사 듣는 화면 › 📞 전화하기 → 전화 거는 화면 › 🧭 내비 길안내 → 지도에 길이 그려지는 화면 › 📇 내 명함 → 명함이 열림 › 낮은 종 · 「↻ 다시 보기」.
   장면 속 전화 · 지도 · 명함 화면은 「예시」 그림(실제 전화 · 지도를 열지 않음) · 소리는 lf/fx.js(카드 소리 여섯 · 중저음)를 창이 뜰 때 불러 둠.
   아래: 강점 넷 · 💌 카드 만들기 · 견본 보기 · 💬 공유하기 · 오늘 하루 보지 않기 · 닫기. 값은 넣지 않음.
   틀(자리 · 닫기 · 띠 · 끄는 날 · 속도)은 총괄 시안 v0.1 그대로 · 하루 한 번 · 12월 25일(한국 시각) 지나면 창 · 띠 모두 꺼짐 · 메인이 다 열린 뒤 쉬는 틈에 시작.
   주소 꼬리 ?xpop=1 = 오늘 본 것과 날짜를 무시하고 띄움(시험) · ?xpop=0 = 띄우지 않음.
   v0.3 고침(10시 50분 「화면에 꽉 차지 않잖아」): 휴대폰(가로 640 미만)에서는 창이 화면 전체를 채움(머리줄까지 덮음 · 안에서 내려 봄) · PC 는 가운데 창.
   (이전) v0.2 · 261202 · [소통 377 ③ · 380] 봉투를 눌러 열면 카드 · 강점 넷 · 단추. */
(function () {
  'use strict';
  var END = Date.UTC(2026, 11, 25, 15, 0, 0);          /* 12월 26일 0시(한국 시각) */
  var KEY = 'lfXmasPop';
  var IMG = '/card/img/xmas/xmas_b06.jpg', TH = '/card/img/xmas/thumb/xmas_b06_t.jpg';
  var MAKE = '/card/make.html?from=pop', SAMPLE = '/card/sample.html?from=pop', HOME = 'https://www.loveflow.ai.kr/card/';
  var GREET = '늘 고마운 다복 손님 여러분께\n올 한 해 찾아 주셔서 고맙습니다.\n따뜻한 성탄 보내세요.';
  var q = location.search, force = /[?&]xpop=1/.test(q);
  if (/[?&]xpop=0/.test(q)) { return; }
  if (!force && Date.now() >= END) { return; }

  function kday() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function $(id) { return document.getElementById(id); }
  function tag(e) { try { if (window.gtag) { gtag('event', e); } } catch (er) { } }
  function snd(k) { try { if (window.LFFx && LFFx.sfx) { LFFx.sfx(k); } } catch (e) { } }

  var CSS = ''
    + '#lfxpBand{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 12px 0;padding:10px 14px;border-radius:12px;background:linear-gradient(90deg,#14365a,#1E4A76);color:#fff;font-size:14px;box-shadow:0 2px 8px rgba(20,54,90,.18)}'
    + '#lfxpBand button{all:unset;cursor:pointer;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#lfxpBand a{color:#E7C873;font-weight:800;text-decoration:none;white-space:nowrap}'
    + '#lfxp{position:fixed;inset:0;z-index:9990;background:rgba(10,18,30,.58);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}'
    + '#lfxp.on{opacity:1}'
    + '#lfxp .pop{position:relative;width:100%;max-width:440px;max-height:94vh;overflow-y:auto;background:#FFFCF7;border-radius:22px 22px 0 0;transform:translateY(40px);transition:transform .3s ease;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1f2933;-webkit-overflow-scrolling:touch}'
    + '#lfxp.on .pop{transform:none}'
    + '@media(max-width:639px){#lfxp .pop{height:100%;max-height:100%;border-radius:0;display:flex;flex-direction:column}#lfxp .stage{flex:0 0 auto;padding-top:max(20px,env(safe-area-inset-top))}#lfxp .body{flex:1 0 auto}}'
    + '@media(min-width:640px){#lfxp{align-items:center}#lfxp .pop{border-radius:22px}}'
    + '#lfxp .x{position:absolute;top:10px;right:10px;z-index:20;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:22px;line-height:40px;cursor:pointer}'
    + '#lfxp .stage{position:relative;padding:20px 14px 16px;background:#14213D center/cover no-repeat;color:#fff;text-align:center;overflow:hidden}'
    + '#lfxp .stage::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(12,22,40,.6),rgba(12,22,40,.3) 40%,rgba(12,22,40,.72))}'
    + '#lfxp .stage>*{position:relative}'
    + '#lfxp .ey{color:#E7C873;font-size:13px;font-weight:700;letter-spacing:.02em}'
    + '#lfxp h2{margin:6px 0 12px;font:700 21px/1.4 "Gowun Batang","Noto Serif KR",serif;word-break:keep-all;text-shadow:0 1px 3px rgba(0,0,0,.4)}'
    /* 장면 */
    + '#lfxp .scene{position:relative;height:420px;margin:0 auto;max-width:330px}'
    + '#lfxp .notif{position:absolute;left:4px;right:4px;top:0;z-index:12;display:flex;gap:10px;align-items:center;text-align:left;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.96);color:#1f2933;box-shadow:0 8px 20px rgba(0,0,0,.3);transition:transform .4s,opacity .3s}'
    + '#lfxp .notif.bump{animation:lfxpBump .5s ease}'
    + '@keyframes lfxpBump{30%{transform:translateY(-6px) scale(1.03)}}'
    + '#lfxp .notif.off{opacity:0;transform:translateY(-120%)}'
    + '#lfxp .notif i{font-style:normal;font-size:24px}'
    + '#lfxp .notif b{display:block;font-size:14px}#lfxp .notif small{display:block;font-size:12.5px;color:#5b6470}'
    + '#lfxp .env{position:absolute;left:50%;top:92px;width:250px;margin-left:-125px;aspect-ratio:4/3;cursor:pointer;perspective:800px;transition:opacity .35s,transform .35s}'
    + '#lfxp .env.gone{opacity:0;transform:translateY(30px) scale(.94);pointer-events:none}'
    + '#lfxp .env .back{position:absolute;inset:0;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.35)}'
    + '#lfxp .env .flap{position:absolute;left:0;right:0;top:0;height:58%;z-index:3;transform-origin:top;transition:transform .8s ease,opacity .3s ease .5s}'
    + '#lfxp .env .flap svg{width:100%;height:100%;display:block}'
    + '#lfxp .env .seal{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:48px;height:48px;z-index:4;transition:opacity .3s,transform .3s}'
    + '#lfxp .env .front{position:absolute;inset:0;z-index:2;display:flex;align-items:flex-end;justify-content:center;padding:0 12px 14px;font:700 16px "Gowun Batang",serif}'
    + '#lfxp .env.open .flap{transform:rotateX(180deg);opacity:0}#lfxp .env.open .seal{opacity:0;transform:translate(-50%,-50%) scale(1.4)}'
    + '#lfxp .opn{position:absolute;left:50%;bottom:34px;transform:translateX(-50%);z-index:11;white-space:nowrap;padding:12px 24px;border-radius:999px;border:1px solid #E7C873;background:#C8202F;color:#fff;font:700 16px "Noto Sans KR";cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:opacity .3s}'
    + '#lfxp .opn.off{opacity:0;pointer-events:none}'
    + '#lfxp .opn small{display:block;font-weight:400;font-size:12px;color:#ffe6c8;margin-top:2px}'
    + '#lfxp .card{position:absolute;left:50%;top:0;width:276px;margin-left:-138px;border-radius:12px;overflow:hidden;background:#FFFDF8;color:#1f2933;text-align:left;box-shadow:0 14px 34px rgba(0,0,0,.4);border:6px solid transparent;border-image:repeating-linear-gradient(45deg,#c62b34 0 10px,#fff 10px 20px) 6;opacity:0;transform:translateY(120px) scale(.86);pointer-events:none;transition:opacity .45s,transform .7s cubic-bezier(.2,.9,.3,1.1)}'
    + '#lfxp .card.on{opacity:1;transform:none;pointer-events:auto}'
    + '#lfxp .card img{display:block;width:100%;height:150px;object-fit:cover}'
    + '#lfxp .card .bd{padding:9px 12px 4px;font:14px/1.6 "Gowun Batang",serif;white-space:pre-line;min-height:72px}'
    + '#lfxp .card .meta{display:flex;justify-content:flex-end;align-items:center;gap:4px;font-size:12.5px;color:#5B6273;padding:0 12px 6px;opacity:0;transition:opacity .4s}'
    + '#lfxp .card .meta.on{opacity:1}'
    + '#lfxp .card .acts{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:2px 8px 10px}'
    + '#lfxp .card .acts span{position:relative;display:block;text-align:center;font:600 11px/1.3 "Noto Sans KR";color:#7d1520;background:#fff;border:1.5px solid #e4cfc2;border-radius:10px;padding:6px 1px;transition:transform .15s,background .15s}'
    + '#lfxp .card .acts span.hit{transform:scale(.92);background:#fbe9e4}'
    + '#lfxp .card .acts b{display:block;font-size:17px;margin-bottom:2px}'
    /* 손가락 */
    + '#lfxp .tap{position:absolute;z-index:15;left:50%;top:380px;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:left .5s ease,top .5s ease,opacity .25s}'
    + '#lfxp .tap.on{opacity:1}'
    + '#lfxp .tap::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #fff;opacity:0}'
    + '#lfxp .tap.hit::after{animation:lfxpRip .5s ease-out}'
    + '@keyframes lfxpRip{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(2.3)}}'
    /* 펼쳐지는 화면(예시) */
    + '#lfxp .ov{position:absolute;left:6px;right:6px;bottom:6px;z-index:13;border-radius:16px;background:#fff;color:#1f2933;box-shadow:0 -6px 28px rgba(0,0,0,.35);transform:translateY(115%);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.05),opacity .3s;text-align:center;overflow:hidden}'
    + '#lfxp .ov.on{transform:none;opacity:1}'
    + '#lfxp .ov .ex{position:absolute;top:8px;right:10px;font-size:10.5px;color:#9aa0aa}'
    + '#lfxp .ov h4{margin:0;font-size:15px}#lfxp .ov p{margin:4px 0 0;font-size:13px;color:#5b6470}'
    + '#lfxp #ovV{padding:18px 14px 16px;background:#FFF8EE}'
    + '#lfxp .wave{display:flex;justify-content:center;align-items:center;gap:4px;height:40px;margin:10px 0 6px}'
    + '#lfxp .wave i{display:block;width:5px;border-radius:3px;background:#C8202F;height:8px}'
    + '#lfxp #ovV.on .wave i{animation:lfxpW .9s ease-in-out infinite}'
    + '#lfxp .wave i:nth-child(2n){animation-delay:.15s!important}#lfxp .wave i:nth-child(3n){animation-delay:.3s!important}#lfxp .wave i:nth-child(5n){animation-delay:.45s!important}'
    + '@keyframes lfxpW{0%,100%{height:8px}50%{height:36px}}'
    + '#lfxp .bar{height:4px;border-radius:2px;background:#eadfcd;overflow:hidden}#lfxp .bar i{display:block;height:100%;width:0;background:#C8202F}'
    + '#lfxp #ovV.on .bar i{transition:width 2s linear;width:70%}'
    + '#lfxp #ovT{padding:22px 14px 18px;background:linear-gradient(#1d2b3f,#0f1826);color:#fff}'
    + '#lfxp #ovT p{color:#c9d2de}'
    + '#lfxp .ring{width:58px;height:58px;margin:0 auto 10px;border-radius:50%;background:#2fb55a;display:grid;place-items:center;font-size:26px;position:relative}'
    + '#lfxp #ovT.on .ring::before,#lfxp #ovT.on .ring::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #2fb55a;animation:lfxpRing 1.4s ease-out infinite}'
    + '#lfxp #ovT.on .ring::after{animation-delay:.7s}'
    + '@keyframes lfxpRing{from{opacity:.8;transform:scale(1)}to{opacity:0;transform:scale(1.8)}}'
    + '#lfxp #ovN{padding:0 0 12px}'
    + '#lfxp #ovN .hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#1E4A76;color:#fff;text-align:left;font-size:13.5px}'
    + '#lfxp #ovN svg{display:block;width:100%;height:150px;background:#EEF1E6}'
    + '#lfxp #ovN .rt{stroke-dasharray:420;stroke-dashoffset:420}'
    + '#lfxp #ovN.on .rt{transition:stroke-dashoffset 1.8s ease .3s;stroke-dashoffset:0}'
    + '#lfxp #ovN .pin{transform-origin:236px 30px;transform:scale(0)}#lfxp #ovN.on .pin{transition:transform .35s cubic-bezier(.2,.9,.3,1.6) 1.9s;transform:scale(1)}'
    + '#lfxp #ovN p{margin-top:8px}'
    + '#lfxp #ovC{padding:14px;background:#F6F1E7}'
    + '#lfxp .nc{display:flex;gap:12px;align-items:center;text-align:left;padding:14px;border-radius:12px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.12);transform:rotateY(80deg);transition:transform .6s ease .15s}'
    + '#lfxp #ovC.on .nc{transform:none}'
    + '#lfxp .nc i{font-style:normal;width:48px;height:48px;border-radius:50%;background:#1E4A76;color:#fff;display:grid;place-items:center;font:700 16px "Gowun Batang",serif;flex:0 0 auto}'
    + '#lfxp .nc b{display:block;font-size:15px}#lfxp .nc small{display:block;font-size:12.5px;color:#5b6470;line-height:1.5}'
    + '#lfxp #ovC p{margin-top:10px}'
    /* 아래 */
    + '#lfxp .body{padding:16px 20px 6px}'
    + '#lfxp .pts{list-style:none;margin:0 0 14px;padding:0;display:grid;gap:10px}'
    + '#lfxp .pts li{display:grid;grid-template-columns:34px 1fr;align-items:start;transition:opacity .4s}'
    + '#lfxp .pts.dim li{opacity:.4}'
    + '#lfxp .pts li:nth-child(2){transition-delay:.15s}#lfxp .pts li:nth-child(3){transition-delay:.3s}#lfxp .pts li:nth-child(4){transition-delay:.45s}'
    + '#lfxp .pts i{font-style:normal;width:28px;height:28px;border-radius:50%;background:#f1e8d6;display:grid;place-items:center;font-size:14px}'
    + '#lfxp .pts b{display:block;font-size:15.5px;color:#1E4A76}'
    + '#lfxp .pts small{display:block;font-size:13.5px;color:#4b5563;line-height:1.5;word-break:keep-all}'
    + '#lfxp .pts li.key b{color:#B3261E}'
    + '#lfxp .go{display:flex;align-items:center;justify-content:center;box-sizing:border-box;margin:0;padding:0;width:100%;height:52px;line-height:1;border-radius:14px;background:#1E4A76;color:#fff;font:700 17px "Noto Sans KR";text-decoration:none;box-shadow:0 4px 0 #14365a}'
    + '#lfxp .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'
    + '#lfxp .two a,#lfxp .two button{display:flex;align-items:center;justify-content:center;box-sizing:border-box;margin:0;padding:0;width:100%;height:44px;line-height:1;border-radius:12px;font:500 15px "Noto Sans KR";text-decoration:none;cursor:pointer}'
    + '#lfxp .ghost{background:#fff;border:1px solid #cfc6b5;color:#1E4A76}'
    + '#lfxp .kakao{background:#FEE500;border:0;color:#191600}'
    + '#lfxp .foot{display:flex;justify-content:space-between;padding:12px 20px 18px;font-size:14px;color:#5b6470;border-top:1px solid #eee6d8;margin-top:14px}'
    + '#lfxp .foot button{background:none;border:0;color:#5b6470;font:14px "Noto Sans KR";cursor:pointer;padding:6px 0}'
    + '#lfxp .toast{position:fixed;left:50%;bottom:28px;transform:translateX(-50%);background:#222;color:#fff;font-size:14px;padding:8px 14px;border-radius:20px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:9991}'
    + '#lfxp .toast.on{opacity:1}'
    + '@media(prefers-reduced-motion:reduce){#lfxp *{transition-duration:0s!important;animation:none!important}}';

  var MAP = '<svg viewBox="0 0 300 150" aria-hidden="true">'
    + '<path d="M0 110 C60 95 90 130 150 112 S250 90 300 104" stroke="#BFD9EA" stroke-width="14" fill="none"/>'
    + '<g stroke="#fff" stroke-width="9" fill="none" stroke-linecap="round"><path d="M20 140 L20 20"/><path d="M10 70 L290 70"/><path d="M120 140 L120 10"/><path d="M200 140 L236 30"/><path d="M120 30 L290 30"/></g>'
    + '<g fill="#DDE6CF"><rect x="30" y="80" width="80" height="22" rx="3"/><rect x="132" y="40" width="58" height="22" rx="3"/><rect x="248" y="40" width="40" height="22" rx="3"/></g>'
    + '<path class="rt" d="M20 132 L20 70 L120 70 L120 30 L236 30" stroke="#2F6FE4" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<circle cx="20" cy="132" r="7" fill="#2F6FE4" stroke="#fff" stroke-width="3"/>'
    + '<g class="pin"><path d="M236 30c-9 0-15 6-15 14 0 10 15 24 15 24s15-14 15-24c0-8-6-14-15-14z" transform="translate(0 -26)" fill="#C8202F"/><circle cx="236" cy="18" r="5" fill="#fff"/></g>'
    + '</svg>';

  var HTML = ''
    + '<div class="pop" role="dialog" aria-modal="true" aria-label="크리스마스 마음 카드 안내">'
    + '<button class="x" id="lfxpX" type="button" aria-label="닫기">×</button>'
    + '<div class="stage" id="lfxpStage">'
    + '<div class="ey">사랑흐름 마음 카드 · 크리스마스</div>'
    + '<h2>크리스마스에 전한 마음,<br>새해에도 이어 가세요.</h2>'
    + '<div class="scene" id="lfxpScene">'
    + '<div class="notif" id="lfxpNotif"><i>💌</i><span><b>카드가 도착했어요</b><small>다복식당 홍길동 님이 카드를 보냈습니다</small></span></div>'
    + '<div class="env" id="lfxpEnv" role="button" tabindex="0" aria-label="봉투 열어 보기">'
    + '<div class="back"></div>'
    + '<div class="flap"><svg viewBox="0 0 100 58" preserveAspectRatio="none"><path d="M0 0 H100 L50 56 Z" fill="#a8222c"/><path d="M0 0 L50 56 L100 0" fill="none" stroke="#e7c873" stroke-width=".6"/></svg></div>'
    + '<div class="seal"></div>'
    + '<div class="front" id="lfxpWhom">다복 손님 여러분께</div>'
    + '</div>'
    + '<div class="card" id="lfxpCard">'
    + '<img alt="" id="lfxpImg">'
    + '<div class="bd" id="lfxpTxt"></div>'
    + '<div class="meta" id="lfxpMeta">다복식당 홍길동 드림</div>'
    + '<div class="acts"><span data-k="v"><b>🔊</b>목소리</span><span data-k="t"><b>📞</b>전화하기</span><span data-k="n"><b>🧭</b>내비 길안내</span><span data-k="c"><b>📇</b>내 명함</span></div>'
    + '</div>'
    + '<div class="ov" id="ovV"><span class="ex">예시</span><h4>🔊 목소리 인사</h4><div class="wave">' + new Array(15).join('<i></i>') + '</div><div class="bar"><i></i></div><p>보내신 분 목소리로 직접 인사를 들어요</p></div>'
    + '<div class="ov" id="ovT"><span class="ex" style="color:#8b97a8">예시</span><div class="ring">📞</div><h4>다복식당</h4><p>031-000-0000 · 전화 거는 중…</p></div>'
    + '<div class="ov" id="ovN"><div class="hd">🧭 <span><b>다복식당</b>까지 길안내</span></div>' + MAP + '<p>누르면 카카오맵 길찾기 · 내비가 바로 열려요</p><span class="ex" style="color:#d8e2f0">예시</span></div>'
    + '<div class="ov" id="ovC"><span class="ex">예시</span><div class="nc"><i>다복</i><span><b>다복식당 · 대표 홍길동</b><small>📞 031-000-0000<br>🧭 길안내 · 🔗 블로그 · 인스타</small></span></div><p>명함도 카드와 함께 열려요</p></div>'
    + '<div class="tap" id="lfxpTap"></div>'
    + '<button class="opn" id="lfxpOpen" type="button">✉ 봉투 열어 보기<small>🔊 소리가 나요</small></button>'
    + '</div>'
    + '</div>'
    + '<div class="body">'
    + '<ul class="pts dim" id="lfxpPts">'
    + '<li><i>✉</i><span><b>마음에 드는 카드로 골라 꾸며요</b><small>카드 그림부터 봉투 · 우표 · 직인 · 봉인 · 소리까지</small></span></li>'
    + '<li><i>✍</i><span><b>나만의 마음을 담아요</b><small>손글씨 · 목소리 녹음 · 내 사진과 얼굴 · 사업장 사진까지</small></span></li>'
    + '<li><i>🧭</i><span><b>카드 안에서 바로 연결해요</b><small>전화하기 · 내비 길안내 · 내 명함과 홈페이지 · 블로그 링크까지</small></span></li>'
    + '<li class="key"><i>🔗</i><span><b>한 장의 카드로 여러 사람에게 전해요</b><small>완성한 카드 링크 하나로 소중한 분들께</small></span></li>'
    + '</ul>'
    + '<a class="go" id="lfxpGo" href="' + MAKE + '">💌 카드 만들기</a>'
    + '<div class="two"><a class="ghost" id="lfxpSample" href="' + SAMPLE + '">견본 보기</a><button class="kakao" id="lfxpShare" type="button">💬 공유하기</button></div>'
    + '</div>'
    + '<div class="foot"><button id="lfxpToday" type="button">오늘 하루 보지 않기</button><button id="lfxpClose" type="button">닫기</button></div>'
    + '</div><div class="toast" id="lfxpToast"></div>';

  function css() { if ($('lfxpCss')) { return; } var s = document.createElement('style'); s.id = 'lfxpCss'; s.textContent = CSS; document.head.appendChild(s); }
  function toast(t) { var e = $('lfxpToast'); if (!e) { return; } e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 1800); }
  function load(src, test, cb) { if (test()) { cb(); return; } var s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s); }

  function band() {
    if ($('lfxpBand')) { return; }
    var b = document.createElement('div'); b.id = 'lfxpBand';
    b.innerHTML = '<button type="button" id="lfxpBandOpen">🎄 크리스마스 마음 카드</button><a href="' + MAKE.replace('pop', 'band') + '">카드 만들기 ›</a>';
    var m = document.querySelector('main.home') || document.querySelector('main') || document.body;
    m.insertBefore(b, m.firstChild);
    $('lfxpBandOpen').onclick = function () { tag('xpop_band_open'); show(); };
  }

  /* ── 봉투 열기 장면(손님이 누를 때만) ── */
  var P = null, T = [], typing = null, busy = false;
  function at(ms, f) { T.push(setTimeout(f, ms)); }
  function stop() { T.forEach(clearTimeout); T = []; if (typing) { clearInterval(typing); typing = null; } busy = false; }
  function cls(id, c, on) { var e = $(id); if (e) { e.classList.toggle(c, on); } }
  function ovs(id) { ['ovV', 'ovT', 'ovN', 'ovC'].forEach(function (x) { cls(x, 'on', x === id); }); }
  function finger(el, after) {
    var sc = $('lfxpScene'), t = $('lfxpTap'); if (!sc || !t || !el) { return; }
    var a = sc.getBoundingClientRect(), b = el.getBoundingClientRect();
    t.style.left = (b.left - a.left + b.width / 2) + 'px'; t.style.top = (b.top - a.top + b.height / 2) + 'px';
    t.classList.add('on');
    at(550, function () { t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); el.classList.add('hit'); snd('tok'); if (after) { after(); } at(220, function () { el.classList.remove('hit'); }); at(320, function () { t.classList.remove('on'); }); });
  }
  function act(k) { return document.querySelector('#lfxpCard .acts [data-k="' + k + '"]'); }
  function reset() {
    stop(); ovs(null);
    ['lfxpCard', 'lfxpTap', 'lfxpMeta'].forEach(function (x) { cls(x, 'on', false); });
    cls('lfxpNotif', 'off', false); cls('lfxpOpen', 'off', false);
    var e = $('lfxpEnv'); if (e) { e.classList.remove('open', 'gone'); }
    var tx = $('lfxpTxt'); if (tx) { tx.textContent = ''; }
    var tp = $('lfxpTap'); if (tp) { tp.style.left = '50%'; tp.style.top = '380px'; }
  }
  function play() {
    if (busy) { return; }
    reset(); busy = true; tag('xpop_env_open');
    cls('lfxpOpen', 'off', true);
    snd('dingdong'); var n = $('lfxpNotif'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
    at(500, function () { finger($('lfxpEnv').querySelector('.seal'), function () { snd('tuk'); cls('lfxpEnv', 'open', true); }); });
    at(1700, function () { cls('lfxpNotif', 'off', true); cls('lfxpEnv', 'gone', true); cls('lfxpTap', 'on', false); });
    at(1900, function () {
      cls('lfxpCard', 'on', true); snd('sagak'); cls('lfxpPts', 'dim', false);
      var tx = $('lfxpTxt'), i = 0;
      typing = setInterval(function () { i += 1; tx.textContent = GREET.slice(0, i); if (i >= GREET.length) { clearInterval(typing); typing = null; cls('lfxpMeta', 'on', true); snd('kung'); } }, 35);
    });
    at(4800, function () { finger(act('v'), function () { ovs('ovV'); }); });
    at(7600, function () { ovs(null); });
    at(7900, function () { finger(act('t'), function () { ovs('ovT'); }); });
    at(10300, function () { ovs(null); });
    at(10600, function () { finger(act('n'), function () { ovs('ovN'); }); });
    at(13800, function () { ovs(null); });
    at(14100, function () { finger(act('c'), function () { ovs('ovC'); }); });
    at(16500, function () {
      ovs(null); cls('lfxpTap', 'on', false); snd('bell'); busy = false; tag('xpop_play_end');
      var o = $('lfxpOpen'); o.innerHTML = '↻ 다시 보기'; o.style.bottom = '-6px'; o.style.padding = '8px 18px'; o.style.fontSize = '14px'; o.style.background = 'rgba(0,0,0,.45)';
      cls('lfxpOpen', 'off', false);
    });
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
    stop();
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
    $('lfxpX').onclick = function () { hide(false); };
    $('lfxpClose').onclick = function () { hide(false); };
    $('lfxpToday').onclick = function () { hide(true); };
    $('lfxpShare').onclick = share;
    $('lfxpGo').onclick = function () { tag('xpop_make'); };
    $('lfxpSample').onclick = function () { tag('xpop_sample'); };
    $('lfxpOpen').onclick = play;
    $('lfxpEnv').onclick = play;
    $('lfxpEnv').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } };
    w.onclick = function (e) { if (e.target === w) { hide(false); } };
    document.addEventListener('keydown', esc);
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });
    tag('xpop_show');
    load('/lf/fx.js?v=5', function () { return !!window.LFFx; }, function () { });
    load('/card/pack.js?v=4', function () { return !!window.LFPack; }, function () {
      try {
        if (window.LFPack) {
          P = LFPack.random();
          LFPack.dress($('lfxpEnv'), P, { ink: $('lfxpWhom') });
          $('lfxpMeta').innerHTML = '다복식당 홍길동 드림' + LFPack.chopHtml(P.chop, '홍길동', 1);
        }
      } catch (e) { }
    });
  }

  function start() {
    if (!force && get(KEY) === kday()) { band(); return; }
    set(KEY, kday());
    show();
  }
  function idle() { if (window.requestIdleCallback) { requestIdleCallback(start, { timeout: 2500 }); } else { setTimeout(start, 600); } }
  if (document.readyState === 'complete') { idle(); } else { window.addEventListener('load', idle); }
  window.LFXmasPop = { show: show, play: play };
})();
