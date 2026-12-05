/* ★ 현재 버전 ▶ lf/xmas-pop.js · v0.8.1 · 261205 · [총괄 · 소통 582 ② · 590번 · 대표 12월 5일 13시 47분 「최대한 깔끔하게」] 큰 창 아래 한 줄 「여러 경로로 여러 분께 한 번에 전해요」 › 「그림 고르고 인사 쓰고, 💬 카톡 단추 한 번이면 끝」(카드 받는 화면 v3.24 · done.js v0.5 와 같은 말) · [무손] 그 밖 v0.8 전부 */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.8 · 261203 · [대표 19시 8분 「포지션이 일반적이지 않음」 → 고름 「가운데 창」] 작은 팝업을 화면 가운데(너비 82% · 최대 330px · 뒤는 살짝 어둡게 · 어두운 곳 누르면 닫힘) · 맨 아래 「오늘 하루 보지 않기 | 닫기」 한 줄 · 위 ✕ 그대로 · [무손] 그 밖 v0.7.2 전부 */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.7.2 · 261203 · 「오늘 하루 보지 않기」 기억 이름을 lfXmasPopOff 로(옛 판이 띄울 때마다 적은 lfXmasPop 때문에 오늘 본 분께 작은 팝업이 안 뜨던 것) */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.7.1 · 261203 · [대표 18시 57분 「오늘 하루 보지 않기는 넣어 놔야지 · 선택권을 줘야지」] 작은 팝업 · 큰 창 모두 「오늘 하루 보지 않기」(고른 날만 안 뜸 · 위 띠는 남음) · 그냥 ✕ · 닫기는 다음에 또 뜸 */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.7 · 261203 · [대표 18시 53분 「한 번 열었던 데는 팝업이 안 뜸 · 그럴 필요 없음 · 계속 노출 · 사이즈를 줄여 왼쪽 아래에 팝업인 줄 알게 · 열어 보고 닫게 · 매일 · 누가 보든 · 시즌마다 다른 카드」] 들어올 때마다 작은 팝업(왼쪽 아래 · 화면 너비 2/3 · 최대 300px · 「🎄 크리스마스 마음 카드 ✕」 · 「💌 카드가 도착했어요 · 열어 보기」) · 누르면 큰 창 그대로 · 큰 창을 닫으면 작은 팝업으로 돌아감 · ✕ 는 그 화면에서만 닫음(다음에 또 뜸) · 「오늘 하루 보지 않기」 없앰 · ?xpop=1 은 바로 큰 창 · [무손] 그 밖 v0.6 전부 */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.6 · 261202 · [대표 19시 23분 · 총괄 425 ② 모든 방 같은 꼴: 다 적을 때 「프로방스 마을 복요리 맛집 다복」 · 짧게 「복요리 맛집 다복」] v0.5 의 「프로방스 복요리 맛집 다복」(마을 빠짐 · 틀린 꼴)을 짧은 꼴 「복요리 맛집 다복」으로. [무손] 그 밖 v0.5 전부. */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.5 · 261202 · [대표 18시 29분 「다복식당 홍길동 하지 말고 통일시켜 프로방스 복요리 맛집 다복 · 광고가 되게」] 보낸 곳 · 드림 · 명함 칸 · 내비 · 명함 이름을 「프로방스 복요리 맛집 다복」로 통일(드림 줄에서 사람 이름 뺌 · 명함 칸 「대표 유형숙」은 그대로). [무손] 그 밖 v0.4 전부. */
/* (이전) ★ 현재 버전 ▶ lf/xmas-pop.js · v0.4 · 261202 · [대표 12월 2일 10시 59분 · 11시 9분 · 11시 12분 「복요리 맛집 다복 · 대표 유형숙 · 매봉길 17-13 주소를 박아 직접 광고 · 예약은 네이버 스마트플레이스 바깥 링크 · 전화 화면은 그냥 「다복」 · 내비 끝 지점에도 「다복」 · 지도 느낌 말고 내비게이션 · 얼굴과 가게가 빠졌잖아 · 여러 사람에게 뿌리는 것을 보여 줘 · 작은 글씨 빼고 아이콘으로 · 고객에게 특별한 나만의 카드를 선물 · 카톡 · 문자 · 이메일」 + 다복 도장 · 유형숙 대표 그림 첨부]
   메인 처음 들어오면 뜨는 크리스마스 마음 카드 안내 창. 대표 OK 전 시안(브랜치 holdpop).
   첫 화면(움직임 없음): 다복 로고 + 「💌 카드가 도착했어요 · 복요리 맛집 다복에서 카드를 보냈어요」 + 봉투 + 「✉ 봉투 열어 보기」.
   누르면(손님이 누른 뒤라 휴대폰에서도 소리 · 약 25초):
     띵동 › 봉인 툭 · 덮개 열림 › 카드 펼침(인사말 한 글자씩 · 「복요리 맛집 다복 유형숙 드림」 + 다복 도장 쿵) · 카드 안 명함 칸(유형숙 대표 얼굴 · 매봉길 17-13 · 음식 사진)
     › 🔊 목소리 인사 › 📅 예약하기(네이버 예약 바깥 링크로 넘어가는 모습) › 📞 전화하기(「다복」에 전화 거는 화면) › 🧭 내비게이션(내비 화면 · 도착 지점 「다복」)
     › 📇 내 명함 › 카드가 링크 하나로 접혀 카카오톡 · 문자 · 이메일로 단골 손님 여러 분께 › 낮은 종 · 「↻ 다시 보기」.
   장면 속 예약 · 전화 · 내비 · 명함 화면은 「예시」 그림(실제로 열지 않음). 그림은 card/img/dabok(README) · 올리기 전 대표님 확인.
   아래: 「고객에게 특별한 나만의 카드를 선물하세요」 · 아이콘 넷(카드를 골라요 · 나의 마음을 담아요 · 카드 한 장으로 예약까지 · 여러 분께 보내 드려요) · 카카오톡 · 문자 · 이메일 · 링크 · 💌 카드 만들기 · 견본 보기 · 💬 공유하기. 값은 넣지 않음.
   틀(자리 · 닫기 · 띠 · 끄는 날 · 속도)은 총괄 시안 v0.1 그대로 · 휴대폰은 화면 전체 · 하루 한 번 · 12월 25일(한국 시각) 지나면 꺼짐.
   주소 꼬리 ?xpop=1 = 오늘 본 것과 날짜를 무시하고 띄움(시험) · ?xpop=0 = 띄우지 않음.
   v0.4 고침(11시 24분 대표 OK 「브라보 · 이대로 가자 · 영상을 봤으면 바로 가기가 있어야지」): 장면이 끝나면 그 자리에 「💌 고객께 보내는 카드 만들기 ›」(만들기 화면 ?from=popend) + 「↻ 다시 보기」.
   (이전) v0.3 · 261202 · [대표 10시 43분 · 44분 · 50분] 봉투 열어 보기 장면 · 휴대폰 화면 전체.
   (이전) v0.2 · 261202 · [소통 377 ③ · 380] 봉투를 눌러 열면 카드 · 강점 넷 · 단추. */
(function () {
  'use strict';
  var END = Date.UTC(2026, 11, 25, 15, 0, 0);          /* 12월 26일 0시(한국 시각) */
  var KEY = 'lfXmasPopOff';   /* v0.7.2 새 이름 — 옛 판이 「한 번 띄운 날」을 적어 둔 lfXmasPop 은 보지 않음(오늘 한 번 본 분도 다시 뜸) */
  var IMG = '/card/img/xmas/xmas_b06.jpg', TH = '/card/img/xmas/thumb/xmas_b06_t.jpg';
  var D = '/card/img/dabok/';
  var FACE = D + 'face1.jpg', LOGO = D + 'logo.png', FOOD = D + 'food1.jpg', CHOP = D + 'chop.png';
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
    + '#lfxpDim{position:fixed;inset:0;z-index:9989;background:rgba(10,16,24,.5);opacity:0;transition:opacity .3s}#lfxpDim.on{opacity:1}'
    + '#lfxpMini{position:fixed;left:50%;top:50%;width:min(82vw,330px);z-index:9990;border-radius:18px;overflow:hidden;background:#13243A;color:#fff;box-shadow:0 18px 44px rgba(10,20,35,.5);border:2px solid #E7C873;transform:translate(-50%,-46%);opacity:0;transition:transform .35s ease,opacity .35s ease;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}'
    + '#lfxpMini.on{transform:translate(-50%,-50%);opacity:1}#lfxpMini .ft{display:flex;border-top:1px solid rgba(255,255,255,.15)}#lfxpMini .ft button{all:unset;flex:1;cursor:pointer;text-align:center;padding:13px 0;font-size:14px;color:#C9D3DF}#lfxpMini .ft button+button{border-left:1px solid rgba(255,255,255,.15);color:#fff;font-weight:800}'
    + '#lfxpMini .hd{display:flex;align-items:center;justify-content:space-between;padding:7px 8px 7px 12px;background:#C8202F;font:800 12.5px/1.2 inherit}'
    + '#lfxpMini .hd button{all:unset;cursor:pointer;width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,.25);text-align:center;line-height:28px;font-size:15px;font-weight:900}'
    + '#lfxpMini .bd{all:unset;display:block;width:100%;box-sizing:border-box;cursor:pointer;padding:0 0 12px;text-align:center}'
    + '#lfxpMini .pic{height:150px;background:#20324A center/cover no-repeat;position:relative}'
    + '#lfxpMini .pic::after{content:"✉";position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;line-height:54px;border-radius:50%;background:rgba(200,32,47,.95);font-size:24px;box-shadow:0 6px 14px rgba(0,0,0,.35);animation:lfxpPulse 1.6s ease-in-out infinite}'
    + '@keyframes lfxpPulse{50%{transform:translate(-50%,-50%) scale(1.12)}}'
    + '#lfxpMini b{display:block;margin:10px 10px 2px;font-size:15px}#lfxpMini span{display:block;margin:0 10px;font-size:12.5px;color:#F3E3C0;word-break:keep-all}'
    + '#lfxpMini i{display:inline-block;margin-top:10px;font-style:normal;background:#fff;color:#C8202F;border-radius:999px;padding:8px 18px;font-weight:900;font-size:14px}'
    + '#lfxpBand{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:8px 12px 0;padding:10px 14px;border-radius:12px;background:linear-gradient(90deg,#14365a,#1E4A76);color:#fff;font-size:14px;box-shadow:0 2px 8px rgba(20,54,90,.18)}'
    + '#lfxpBand button{all:unset;cursor:pointer;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#lfxpBand a{color:#E7C873;font-weight:800;text-decoration:none;white-space:nowrap}'
    + '#lfxp{position:fixed;inset:0;z-index:9990;background:rgba(10,18,30,.58);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}'
    + '#lfxp.on{opacity:1}'
    + '#lfxp .pop{position:relative;width:100%;max-width:440px;max-height:94vh;overflow-y:auto;background:#FFFCF7;border-radius:22px 22px 0 0;transform:translateY(40px);transition:transform .3s ease;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1f2933;-webkit-overflow-scrolling:touch}'
    + '#lfxp.on .pop{transform:none}'
    + '@media(max-width:639px){#lfxp .pop{height:100%;max-height:100%;border-radius:0;display:flex;flex-direction:column}#lfxp .stage{flex:0 0 auto;padding-top:max(20px,env(safe-area-inset-top))}#lfxp .body{flex:1 0 auto}}'
    + '@media(min-width:640px){#lfxp{align-items:center}#lfxp .pop{border-radius:22px}}'
    + '#lfxp .x{position:absolute;top:10px;right:10px;z-index:30;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:22px;line-height:40px;cursor:pointer}'
    + '#lfxp .stage{position:relative;padding:20px 14px 16px;background:#14213D center/cover no-repeat;color:#fff;text-align:center;overflow:hidden}'
    + '#lfxp .stage::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(12,22,40,.6),rgba(12,22,40,.3) 40%,rgba(12,22,40,.72))}'
    + '#lfxp .stage>*{position:relative}'
    + '#lfxp .ey{color:#E7C873;font-size:13px;font-weight:700;letter-spacing:.02em}'
    + '#lfxp h2{margin:6px 0 12px;font:700 21px/1.4 "Gowun Batang","Noto Serif KR",serif;word-break:keep-all;text-shadow:0 1px 3px rgba(0,0,0,.4)}'
    /* 장면 */
    + '#lfxp .scene{position:relative;height:470px;margin:0 auto;max-width:330px;transition:height .35s ease}#lfxp .scene.ended{height:516px}'
    + '#lfxp .notif{position:absolute;left:4px;right:4px;top:0;z-index:12;display:flex;gap:10px;align-items:center;text-align:left;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.96);color:#1f2933;box-shadow:0 8px 20px rgba(0,0,0,.3);transition:transform .4s,opacity .3s}'
    + '#lfxp .notif.bump{animation:lfxpBump .5s ease}'
    + '@keyframes lfxpBump{30%{transform:translateY(-6px) scale(1.03)}}'
    + '#lfxp .notif.off{opacity:0;transform:translateY(-120%)}'
    + '#lfxp .notif img{width:40px;height:40px;border-radius:10px;background:#fff;object-fit:contain;border:1px solid #eee}'
    + '#lfxp .notif b{display:block;font-size:14px}#lfxp .notif small{display:block;font-size:12.5px;color:#5b6470}'
    + '#lfxp .env{position:absolute;left:50%;top:100px;width:250px;margin-left:-125px;aspect-ratio:4/3;cursor:pointer;perspective:800px;transition:opacity .35s,transform .35s}'
    + '#lfxp .env.gone{opacity:0;transform:translateY(30px) scale(.94);pointer-events:none}'
    + '#lfxp .env .back{position:absolute;inset:0;border-radius:12px;box-shadow:0 14px 30px rgba(0,0,0,.35)}'
    + '#lfxp .env .flap{position:absolute;left:0;right:0;top:0;height:58%;z-index:3;transform-origin:top;transition:transform .8s ease,opacity .3s ease .5s}'
    + '#lfxp .env .flap svg{width:100%;height:100%;display:block}'
    + '#lfxp .env .seal{position:absolute;left:50%;top:56%;transform:translate(-50%,-50%);width:48px;height:48px;z-index:4;transition:opacity .3s,transform .3s}'
    + '#lfxp .env .front{position:absolute;inset:0;z-index:2;display:flex;align-items:flex-end;justify-content:center;padding:0 12px 14px;font:700 16px "Gowun Batang",serif}'
    + '#lfxp .env.open .flap{transform:rotateX(180deg);opacity:0}#lfxp .env.open .seal{opacity:0;transform:translate(-50%,-50%) scale(1.4)}'
    + '#lfxp .opn{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);z-index:11;white-space:nowrap;padding:12px 24px;border-radius:999px;border:1px solid #E7C873;background:#C8202F;color:#fff;font:700 16px "Noto Sans KR";cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:opacity .3s}'
    + '#lfxp .opn.off{opacity:0;pointer-events:none}'
    + '#lfxp .end{position:absolute;left:0;right:0;top:410px;z-index:22;display:flex;flex-direction:column;align-items:center;gap:8px;opacity:0;pointer-events:none;transform:translateY(10px);transition:opacity .35s,transform .35s}'
    + '#lfxp .end.on{opacity:1;pointer-events:auto;transform:none}'
    + '#lfxp .end a{display:flex;align-items:center;justify-content:center;gap:6px;width:250px;height:50px;border-radius:999px;background:#C8202F;border:1px solid #E7C873;color:#fff;font:800 17px "Noto Sans KR";text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.4);animation:lfxpPulse 1.6s ease-in-out infinite}'
    + '@keyframes lfxpPulse{50%{transform:scale(1.04)}}'
    + '#lfxp .end button{border:0;background:rgba(0,0,0,.45);color:#fff;border-radius:999px;padding:7px 16px;font:600 13.5px "Noto Sans KR";cursor:pointer}'
    + '#lfxp .opn small{display:block;font-weight:400;font-size:12px;color:#ffe6c8;margin-top:2px}'
    + '#lfxp .card{position:absolute;left:50%;top:0;width:286px;margin-left:-143px;border-radius:12px;overflow:hidden;background:#FFFDF8;color:#1f2933;text-align:left;box-shadow:0 14px 34px rgba(0,0,0,.4);border:6px solid transparent;border-image:repeating-linear-gradient(45deg,#c62b34 0 10px,#fff 10px 20px) 6;opacity:0;transform:translateY(120px) scale(.86);pointer-events:none;transition:opacity .45s,transform .7s cubic-bezier(.2,.9,.3,1.1)}'
    + '#lfxp .card.on{opacity:1;transform:none;pointer-events:auto}'
    + '#lfxp .card.fold{opacity:0;transform:scale(.18) translateY(-200px);transition:opacity .5s ease .2s,transform .7s cubic-bezier(.5,0,.7,.4)}'
    + '#lfxp .card>img{display:block;width:100%;height:112px;object-fit:cover}'
    + '#lfxp .card .bd{padding:8px 12px 0;font:14px/1.55 "Gowun Batang",serif;white-space:pre-line;min-height:66px}'
    + '#lfxp .card .meta{display:flex;justify-content:flex-end;align-items:center;gap:6px;font:600 12px "Gowun Batang",serif;color:#5B6273;padding:0 10px 4px;opacity:0;transition:opacity .4s}'
    + '#lfxp .card .meta.on{opacity:1}'
    + '#lfxp .card .meta img{width:54px;height:auto;transform:rotate(-4deg) scale(1.4);opacity:0;transition:transform .25s cubic-bezier(.2,.9,.3,1.4),opacity .15s}'
    + '#lfxp .card .meta.on img{transform:rotate(-4deg);opacity:.92}'
    + '#lfxp .biz{display:flex;align-items:center;gap:8px;margin:0 8px 6px;padding:6px 8px;border-radius:10px;background:#F6F1E7;opacity:0;transform:translateY(6px);transition:opacity .4s,transform .4s}'
    + '#lfxp .biz.on{opacity:1;transform:none}'
    + '#lfxp .biz .fc{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.2);flex:0 0 auto}'
    + '#lfxp .biz .tx{flex:1;min-width:0;line-height:1.3}'
    + '#lfxp .biz b{display:block;font-size:12.5px;color:#1E4A76}#lfxp .biz small{display:block;font-size:11px;color:#8a8f98;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
    + '#lfxp .biz .fd{width:46px;height:42px;border-radius:6px;object-fit:cover;flex:0 0 auto}'
    + '#lfxp .vc{display:flex;align-items:center;gap:6px;margin:0 8px 6px;padding:5px 10px;border-radius:999px;background:#fff;border:1.5px solid #e4cfc2;font:600 11.5px "Noto Sans KR";color:#7d1520;transition:transform .15s,background .15s}'
    + '#lfxp .vc.hit{transform:scale(.95);background:#fbe9e4}'
    + '#lfxp .vc .mini{display:flex;gap:2px;align-items:center;height:14px;margin-left:auto}#lfxp .vc .mini i{display:block;width:3px;height:5px;border-radius:2px;background:#C8202F}'
    + '#lfxp .vc.play .mini i{animation:lfxpW2 .8s ease-in-out infinite}#lfxp .vc .mini i:nth-child(2n){animation-delay:.2s}#lfxp .vc .mini i:nth-child(3n){animation-delay:.4s}'
    + '@keyframes lfxpW2{50%{height:14px}}'
    + '#lfxp .card .acts{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:0 8px 9px}'
    + '#lfxp .card .acts span{position:relative;display:block;text-align:center;font:700 11px/1.3 "Noto Sans KR";color:#7d1520;background:#fff;border:1.5px solid #e4cfc2;border-radius:10px;padding:6px 1px;transition:transform .15s,background .15s;white-space:nowrap}'
    + '#lfxp .card .acts span.hit{transform:scale(.92);background:#fbe9e4}'
    + '#lfxp .card .acts span.rv{background:#03C75A;border-color:#03C75A;color:#fff}'
    + '#lfxp .card .acts b{display:block;font-size:17px;margin-bottom:2px}'
    /* 손가락 */
    + '#lfxp .tap{position:absolute;z-index:25;left:50%;top:420px;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;background:rgba(255,255,255,.55);border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);opacity:0;pointer-events:none;transition:left .5s ease,top .5s ease,opacity .25s}'
    + '#lfxp .tap.on{opacity:1}'
    + '#lfxp .tap::after{content:"";position:absolute;inset:-2px;border-radius:50%;border:2px solid #fff;opacity:0}'
    + '#lfxp .tap.hit::after{animation:lfxpRip .5s ease-out}'
    + '@keyframes lfxpRip{from{opacity:.9;transform:scale(1)}to{opacity:0;transform:scale(2.3)}}'
    /* 펼쳐지는 화면(예시) */
    + '#lfxp .ov{position:absolute;left:4px;right:4px;bottom:4px;z-index:20;border-radius:16px;background:#fff;color:#1f2933;box-shadow:0 -6px 28px rgba(0,0,0,.35);transform:translateY(115%);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.05),opacity .3s;text-align:center;overflow:hidden}'
    + '#lfxp .ov.on{transform:none;opacity:1}'
    + '#lfxp .ov .ex{position:absolute;top:8px;right:10px;font-size:10.5px;color:#9aa0aa;z-index:2}'
    + '#lfxp .ov h4{margin:0;font-size:15px}#lfxp .ov p{margin:4px 0 0;font-size:13px;color:#5b6470}'
    /* 예약(네이버 예약 바깥 링크) */
    + '#lfxp #ovR{padding:0 0 12px;text-align:left}'
    + '#lfxp #ovR .hd{display:flex;align-items:center;gap:8px;padding:10px 12px;background:#03C75A;color:#fff;font:700 13.5px "Noto Sans KR"}'
    + '#lfxp #ovR .hd i{font-style:normal;width:22px;height:22px;border-radius:5px;background:#fff;color:#03C75A;display:grid;place-items:center;font:900 13px "Noto Sans KR"}'
    + '#lfxp #ovR .pl{display:flex;gap:10px;align-items:center;padding:10px 12px}#lfxp #ovR .pl img{width:44px;height:44px;border-radius:8px;object-fit:cover}'
    + '#lfxp #ovR .pl b{display:block;font-size:14px}#lfxp #ovR .pl small{font-size:11.5px;color:#8a8f98}'
    + '#lfxp #ovR .days{display:grid;grid-template-columns:repeat(5,1fr);gap:5px;padding:0 12px}'
    + '#lfxp #ovR .days span{display:block;text-align:center;padding:6px 0;border-radius:8px;border:1px solid #e3e6ea;font:600 12px "Noto Sans KR";color:#333}'
    + '#lfxp #ovR .days span.sel{background:#03C75A;border-color:#03C75A;color:#fff}'
    + '#lfxp #ovR .rbtn{margin:10px 12px 0;padding:9px 0;border-radius:10px;background:#03C75A;color:#fff;text-align:center;font:700 14px "Noto Sans KR"}'
    + '#lfxp #ovR p{padding:0 12px;font-size:12px;text-align:center}'
    /* 전화 */
    + '#lfxp #ovT{padding:22px 14px 18px;background:linear-gradient(#1d2b3f,#0f1826);color:#fff}'
    + '#lfxp #ovT h4{font-size:24px;letter-spacing:.06em}#lfxp #ovT p{color:#c9d2de}'
    + '#lfxp .ring{width:58px;height:58px;margin:0 auto 10px;border-radius:50%;background:#2fb55a;display:grid;place-items:center;font-size:26px;position:relative}'
    + '#lfxp #ovT.on .ring::before,#lfxp #ovT.on .ring::after{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #2fb55a;animation:lfxpRing 1.4s ease-out infinite}'
    + '#lfxp #ovT.on .ring::after{animation-delay:.7s}'
    + '@keyframes lfxpRing{from{opacity:.8;transform:scale(1)}to{opacity:0;transform:scale(1.8)}}'
    /* 내비게이션 */
    + '#lfxp #ovN{background:#20262F;color:#fff;text-align:left}'
    + '#lfxp #ovN .turn{display:flex;align-items:center;gap:10px;padding:10px 12px;background:#2C6BEA}'
    + '#lfxp #ovN .turn svg{width:34px;height:34px;flex:0 0 auto}'
    + '#lfxp #ovN .turn b{display:block;font-size:16px}#lfxp #ovN .turn small{font-size:12px;color:#dbe6ff}'
    + '#lfxp #ovN .road{display:block;width:100%;height:170px}'
    + '#lfxp #ovN .rt{stroke-dasharray:330;stroke-dashoffset:330}'
    + '#lfxp #ovN.on .rt{transition:stroke-dashoffset 2.2s ease .3s;stroke-dashoffset:0}'
    + '#lfxp #ovN .car{transform:translateY(0)}'
    + '#lfxp #ovN.on .car{transition:transform 2.2s ease .3s;transform:translateY(-6px)}'
    + '#lfxp #ovN .dest{opacity:0;transform:scale(.4)}'
    + '#lfxp #ovN.on .dest{transition:opacity .3s ease 2.2s,transform .4s cubic-bezier(.2,.9,.3,1.6) 2.2s;opacity:1;transform:none}'
    + '#lfxp #ovN .ft{display:flex;justify-content:space-between;padding:8px 12px 10px;font-size:12px;color:#c9d2de}'
    /* 명함 */
    + '#lfxp #ovC{padding:14px;background:#F6F1E7}'
    + '#lfxp .nc{display:flex;gap:12px;align-items:center;text-align:left;padding:12px;border-radius:12px;background:#fff;box-shadow:0 4px 14px rgba(0,0,0,.12);transform:rotateY(80deg);transition:transform .6s ease .15s}'
    + '#lfxp #ovC.on .nc{transform:none}'
    + '#lfxp .nc .fc{width:62px;height:62px;border-radius:50%;object-fit:cover;flex:0 0 auto}'
    + '#lfxp .nc b{display:block;font-size:15px}#lfxp .nc small{display:block;font-size:12px;color:#5b6470;line-height:1.5}'
    + '#lfxp .nc .lg{width:44px;height:44px;object-fit:contain;margin-left:auto}'
    + '#lfxp #ovC p{margin-top:10px}'
    /* 여러 분께 보내기 */
    + '#lfxp .send{position:absolute;inset:0;z-index:18;pointer-events:none;opacity:0;transition:opacity .3s}'
    + '#lfxp .send.on{opacity:1}'
    + '#lfxp .send .lk{position:absolute;left:50%;top:150px;margin-left:-70px;width:140px;padding:9px 0;border-radius:999px;background:#fff;color:#1E4A76;font:800 14px "Noto Sans KR";box-shadow:0 6px 20px rgba(0,0,0,.35);transform:scale(.3);opacity:0;transition:transform .45s cubic-bezier(.2,.9,.3,1.5),opacity .3s}'
    + '#lfxp .send.on .lk{transform:none;opacity:1}'
    + '#lfxp .send .ch{position:absolute;top:240px;width:72px;margin-left:-36px;text-align:center;font:700 12px "Noto Sans KR";color:#fff;opacity:0;transform:translateY(-60px) scale(.5);transition:opacity .3s,transform .5s cubic-bezier(.2,.9,.3,1.3)}'
    + '#lfxp .send .ch i{display:grid;place-items:center;width:46px;height:46px;margin:0 auto 4px;border-radius:14px;font-style:normal;font-size:22px;box-shadow:0 4px 12px rgba(0,0,0,.3)}'
    + '#lfxp .send.go2 .ch{opacity:1;transform:none}'
    + '#lfxp .send .c2{transition-delay:.12s}#lfxp .send .c3{transition-delay:.24s}'
    + '#lfxp .send .pp{position:absolute;top:350px;left:0;right:0;display:flex;justify-content:center;gap:8px}'
    + '#lfxp .send .pp span{position:relative;width:36px;height:36px;border-radius:50%;background:#F3E7C8;display:grid;place-items:center;font-size:18px;opacity:0;transform:translateY(-40px);transition:opacity .3s,transform .4s cubic-bezier(.2,.9,.3,1.4)}'
    + '#lfxp .send.go3 .pp span{opacity:1;transform:none}'
    + '#lfxp .send .pp span::after{content:"✓";position:absolute;right:-3px;bottom:-3px;width:15px;height:15px;border-radius:50%;background:#2fb55a;color:#fff;font:800 10px/15px "Noto Sans KR";text-align:center;opacity:0;transition:opacity .2s}'
    + '#lfxp .send.go4 .pp span::after{opacity:1}'
    + '#lfxp .send .pp span:nth-child(2){transition-delay:.08s}#lfxp .send .pp span:nth-child(3){transition-delay:.16s}#lfxp .send .pp span:nth-child(4){transition-delay:.24s}#lfxp .send .pp span:nth-child(5){transition-delay:.32s}#lfxp .send .pp span:nth-child(6){transition-delay:.4s}'
    + '#lfxp .send .say{position:absolute;top:404px;left:0;right:0;font:700 15px "Noto Sans KR";color:#fff;text-shadow:0 1px 3px rgba(0,0,0,.5);opacity:0;transition:opacity .4s}'
    + '#lfxp .send.go4 .say{opacity:1}'
    + '#lfxp .send svg.fly{position:absolute;inset:0;width:100%;height:100%}'
    + '#lfxp .send .fl{stroke-dasharray:6 6;opacity:0}#lfxp .send.go2 .fl{opacity:.8;animation:lfxpDash 1s linear infinite}'
    + '@keyframes lfxpDash{to{stroke-dashoffset:-24}}'
    /* 아래 */
    + '#lfxp .body{padding:18px 18px 6px}'
    + '#lfxp .lead{margin:0 0 14px;text-align:center;font:700 19px/1.45 "Gowun Batang","Noto Serif KR",serif;color:#1E4A76;word-break:keep-all}'
    + '#lfxp .g4{list-style:none;margin:0 0 16px;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}'
    + '#lfxp .g4 li{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:92px;padding:12px 6px;border-radius:14px;background:#fff;border:1px solid #eee3d0;text-align:center;font:700 15.5px/1.35 "Noto Sans KR";color:#1f2933;word-break:keep-all;transition:opacity .4s}'
    + '#lfxp .g4 li i{font-style:normal;font-size:30px;line-height:1}'
    + '#lfxp .g4.dim li{opacity:.45}'
    + '#lfxp .g4 li.key{background:#FFF3F0;border-color:#f2c9c0;color:#B3261E}'
    + '#lfxp .g4 li:nth-child(2){transition-delay:.12s}#lfxp .g4 li:nth-child(3){transition-delay:.24s}#lfxp .g4 li:nth-child(4){transition-delay:.36s}'
    + '#lfxp .ways{display:flex;justify-content:center;gap:16px;margin:0 0 6px}'
    + '#lfxp .ways span{display:flex;flex-direction:column;align-items:center;gap:4px;font:600 12.5px "Noto Sans KR";color:#4b5563}'
    + '#lfxp .ways i{display:grid;place-items:center;width:46px;height:46px;border-radius:14px;font-style:normal;font-size:22px}'
    + '#lfxp .wtx{margin:0 0 14px;text-align:center;font:600 14.5px "Noto Sans KR";color:#4b5563;word-break:keep-all}'
    + '#lfxp .k{background:#FEE500}#lfxp .s{background:#34C759}#lfxp .m{background:#4A7BF7}#lfxp .l{background:#1E4A76}'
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

  /* 내비 화면: 앞으로 뻗은 길(원근) · 파란 안내선 · 끝에 「다복」 */
  var NAVI = '<svg class="road" viewBox="0 0 300 170" aria-hidden="true">'
    + '<rect width="300" height="170" fill="#2A313B"/>'
    + '<path d="M0 50 L300 50" stroke="#3a4350" stroke-width="18"/>'
    + '<path d="M110 170 L140 40 L160 40 L190 170 Z" fill="#454E5B"/>'
    + '<path d="M150 170 L150 44" stroke="#d9dee6" stroke-width="2" stroke-dasharray="8 8"/>'
    + '<path d="M40 170 L120 70 M260 170 L180 70" stroke="#3a4350" stroke-width="10"/>'
    + '<path class="rt" d="M150 160 L150 70 Q150 50 170 50 L235 50" stroke="#3D8BFF" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
    + '<g class="car"><path d="M150 140 l-11 20 l11 -6 l11 6 z" fill="#fff" stroke="#3D8BFF" stroke-width="2"/></g>'
    + '<g class="dest" style="transform-origin:236px 44px"><circle cx="236" cy="50" r="7" fill="#FF4D4F" stroke="#fff" stroke-width="3"/>'
    + '<rect x="204" y="12" width="64" height="26" rx="13" fill="#FF4D4F"/><text x="236" y="30" text-anchor="middle" font-family="Noto Sans KR" font-weight="800" font-size="15" fill="#fff">다복</text>'
    + '<path d="M230 37 L236 44 L242 37 Z" fill="#FF4D4F"/></g>'
    + '</svg>';

  var HTML = ''
    + '<div class="pop" role="dialog" aria-modal="true" aria-label="크리스마스 마음 카드 안내">'
    + '<button class="x" id="lfxpX" type="button" aria-label="닫기">×</button>'
    + '<div class="stage" id="lfxpStage">'
    + '<div class="ey">사랑흐름 마음 카드 · 크리스마스</div>'
    + '<h2>크리스마스에 전한 마음,<br>새해에도 이어 가세요.</h2>'
    + '<div class="scene" id="lfxpScene">'
    + '<div class="notif" id="lfxpNotif"><img alt="" src="' + LOGO + '"><span><b>💌 카드가 도착했어요</b><small>복요리 맛집 다복에서 카드를 보냈어요</small></span></div>'
    + '<div class="env" id="lfxpEnv" role="button" tabindex="0" aria-label="봉투 열어 보기">'
    + '<div class="back"></div>'
    + '<div class="flap"><svg viewBox="0 0 100 58" preserveAspectRatio="none"><path d="M0 0 H100 L50 56 Z" fill="#a8222c"/><path d="M0 0 L50 56 L100 0" fill="none" stroke="#e7c873" stroke-width=".6"/></svg></div>'
    + '<div class="seal"></div>'
    + '<div class="front" id="lfxpWhom">다복 손님 여러분께</div>'
    + '</div>'
    + '<div class="card" id="lfxpCard">'
    + '<img alt="" id="lfxpImg">'
    + '<div class="bd" id="lfxpTxt"></div>'
    + '<div class="meta" id="lfxpMeta"><span>복요리 맛집 다복 드림</span><img alt="다복 도장" src="' + CHOP + '"></div>'
    + '<div class="biz" id="lfxpBiz"><img class="fc" alt="" src="' + FACE + '"><div class="tx"><b>복요리 맛집 다복</b><small>대표 유형숙</small><small>파주 탄현면 매봉길 17-13</small></div><img class="fd" alt="" src="' + FOOD + '"></div>'
    + '<div class="vc" id="lfxpVc"><span>🔊</span><span>유형숙 대표 목소리 인사</span><span class="mini">' + new Array(7).join('<i></i>') + '</span></div>'
    + '<div class="acts"><span data-k="r" class="rv"><b>📅</b>예약하기</span><span data-k="t"><b>📞</b>전화하기</span><span data-k="n"><b>🧭</b>내비게이션</span><span data-k="c"><b>📇</b>내 명함</span></div>'
    + '</div>'
    + '<div class="ov" id="ovR"><div class="hd"><i>N</i>네이버 예약으로 넘어가요</div><div class="pl"><img alt="" src="' + FOOD + '"><span><b>복요리 맛집 다복</b><small>파주시 탄현면 매봉길 17-13</small></span></div>'
    + '<div class="days"><span>목</span><span class="sel">금</span><span>토</span><span>일</span><span>월</span></div><div class="rbtn">예약하기</div><p>네이버 예약 · 신청 주소로 바로 이어져요</p><span class="ex" style="color:#e6fff0">예시</span></div>'
    + '<div class="ov" id="ovT"><span class="ex" style="color:#8b97a8">예시</span><div class="ring">📞</div><h4>다복</h4><p>031-948-2714 · 전화 거는 중…</p></div>'
    + '<div class="ov" id="ovN"><div class="turn"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20V12a4 4 0 0 1 4-4h8"/><path d="M14 4l4 4-4 4"/></svg><span><b>목적지 · 다복</b><small>안내를 시작합니다</small></span></div>' + NAVI + '<div class="ft"><span>🧭 카카오내비 · 카카오맵 길찾기로 이어져요</span><span>예시</span></div></div>'
    + '<div class="ov" id="ovC"><span class="ex">예시</span><div class="nc"><img class="fc" alt="" src="' + FACE + '"><span><b>유형숙 대표</b><small>복요리 맛집 다복<br>📞 031-948-2714</small></span><img class="lg" alt="" src="' + LOGO + '"></div><p>명함도 카드와 함께 열려요</p></div>'
    + '<div class="send" id="lfxpSend">'
    + '<svg class="fly" viewBox="0 0 330 470" preserveAspectRatio="none" aria-hidden="true"><path class="fl" d="M165 190 L70 262" stroke="#fff" stroke-width="2" fill="none"/><path class="fl" d="M165 190 L165 262" stroke="#fff" stroke-width="2" fill="none"/><path class="fl" d="M165 190 L260 262" stroke="#fff" stroke-width="2" fill="none"/></svg>'
    + '<div class="lk">🔗 카드 링크 하나</div>'
    + '<div class="ch" style="left:21%"><i class="k">💬</i>카카오톡</div><div class="ch c2" style="left:50%"><i class="s">✉️</i>문자</div><div class="ch c3" style="left:79%"><i class="m">📧</i>이메일</div>'
    + '<div class="pp"><span>🙂</span><span>😊</span><span>🧑</span><span>👵</span><span>👨</span><span>👩</span></div>'
    + '<div class="say">고객 여러분께 한 번에</div>'
    + '</div>'
    + '<div class="tap" id="lfxpTap"></div>'
    + '<div class="end" id="lfxpEnd"><a id="lfxpEndGo" href="' + MAKE.replace('pop', 'popend') + '">💌 고객께 보내는 카드 만들기 ›</a><button type="button" id="lfxpAgain">↻ 다시 보기</button></div>'
    + '<button class="opn" id="lfxpOpen" type="button">✉ 봉투 열어 보기<small>🔊 소리가 나요</small></button>'
    + '</div>'
    + '</div>'
    + '<div class="body">'
    + '<p class="lead">고객에게 특별한<br>나만의 카드를 선물하세요</p>'
    + '<ul class="g4 dim" id="lfxpPts">'
    + '<li><i>🖼️</i>카드를 골라요</li>'
    + '<li><i>✍️</i>나의 마음을 담아요</li>'
    + '<li><i>📅</i>카드 한 장으로<br>예약까지</li>'
    + '<li class="key"><i>📤</i>여러 분께<br>보내 드려요</li>'
    + '</ul>'
    + '<div class="ways"><span><i class="k">💬</i>카카오톡</span><span><i class="s">✉️</i>문자</span><span><i class="m">📧</i>이메일</span><span><i class="l">🔗</i>링크</span></div>'
    + '<p class="wtx">그림 고르고 인사 쓰고,<br>💬 카톡 단추 한 번이면 끝</p>'
    + '<a class="go" id="lfxpGo" href="' + MAKE + '">💌 카드 만들기</a>'
    + '<div class="two"><a class="ghost" id="lfxpSample" href="' + SAMPLE + '">견본 보기</a><button class="kakao" id="lfxpShare" type="button">💬 공유하기</button></div>'
    + '</div>'
    + '<div class="foot"><button id="lfxpToday" type="button">오늘 하루 보지 않기</button><button id="lfxpClose" type="button">닫기</button></div>'
    + '</div><div class="toast" id="lfxpToast"></div>';

  function css() { if ($('lfxpCss')) { return; } var s = document.createElement('style'); s.id = 'lfxpCss'; s.textContent = CSS; document.head.appendChild(s); }
  function toast(t) { var e = $('lfxpToast'); if (!e) { return; } e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 1800); }
  function load(src, test, cb) { if (test()) { cb(); return; } var s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s); }

  /* v0.7 작은 팝업(대표 18시 53분 「한 번 열었던 데는 안 뜸 · 그럴 필요 없음 · 들어올 때마다 · 왼쪽 아래 · 팝업인 줄 알게 · 열어 보고 닫게」) */
  function mini() {
    if ($('lfxpMini') || $('lfxp')) { return; }
    css();
    var m = document.createElement('div'); m.id = 'lfxpMini'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', '크리스마스 마음 카드 안내');
    m.innerHTML = '<div class="hd"><span>🎄 크리스마스 마음 카드</span><button type="button" aria-label="닫기">✕</button></div>'
      + '<button type="button" class="bd"><div class="pic" style="background-image:url(' + TH + ')"></div><b>💌 카드가 도착했어요</b><span>복요리 맛집 다복에서 카드를 보냈어요</span><i>열어 보기</i></button><div class="ft"><button type="button" class="td">오늘 하루 보지 않기</button><button type="button" class="cl">닫기</button></div>';
    var dm = document.createElement('div'); dm.id = 'lfxpDim'; document.body.appendChild(dm);
    document.body.appendChild(m);
    function gone(mk) { m.classList.remove('on'); dm.classList.remove('on'); setTimeout(function () { [m, dm].forEach(function (x) { if (x.parentNode) { x.parentNode.removeChild(x); } }); }, 350); if (mk !== false) { band(); } }
    dm.onclick = function () { tag('xpop_mini_close'); gone(); };
    m.querySelector('.cl').onclick = function () { tag('xpop_mini_close'); gone(); };
    m.querySelector('.hd button').onclick = function () { tag('xpop_mini_close'); gone(); };
    m.querySelector('.td').onclick = function () { set(KEY, kday()); tag('xpop_mini_today'); gone(); };
    m.querySelector('.bd').onclick = function () { tag('xpop_mini_open'); gone(false); show(); };
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add('on'); dm.classList.add('on'); }); });
    tag('xpop_mini_show');
  }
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
  function ovs(id) { ['ovR', 'ovT', 'ovN', 'ovC'].forEach(function (x) { cls(x, 'on', x === id); }); }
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
    ['lfxpCard', 'lfxpTap', 'lfxpMeta', 'lfxpBiz', 'lfxpSend'].forEach(function (x) { cls(x, 'on', false); });
    ['go2', 'go3', 'go4'].forEach(function (c) { cls('lfxpSend', c, false); });
    cls('lfxpCard', 'fold', false); cls('lfxpVc', 'play', false);
    cls('lfxpNotif', 'off', false); cls('lfxpOpen', 'off', false); cls('lfxpEnd', 'on', false); cls('lfxpScene', 'ended', false);
    var e = $('lfxpEnv'); if (e) { e.classList.remove('open', 'gone'); }
    var tx = $('lfxpTxt'); if (tx) { tx.textContent = ''; }
    var tp = $('lfxpTap'); if (tp) { tp.style.left = '50%'; tp.style.top = '420px'; }
  }
  function play() {
    if (busy) { return; }
    reset(); busy = true; tag('xpop_env_open');
    cls('lfxpOpen', 'off', true);
    snd('dingdong'); var n = $('lfxpNotif'); n.classList.remove('bump'); void n.offsetWidth; n.classList.add('bump');
    at(500, function () { finger($('lfxpEnv').querySelector('.seal'), function () { snd('tuk'); cls('lfxpEnv', 'open', true); }); });
    at(1700, function () { cls('lfxpNotif', 'off', true); cls('lfxpEnv', 'gone', true); });
    at(1900, function () {
      cls('lfxpCard', 'on', true); snd('sagak'); cls('lfxpPts', 'dim', false);
      var tx = $('lfxpTxt'), i = 0;
      typing = setInterval(function () { i += 1; tx.textContent = GREET.slice(0, i); if (i >= GREET.length) { clearInterval(typing); typing = null; cls('lfxpMeta', 'on', true); snd('kung'); } }, 32);
    });
    at(4300, function () { cls('lfxpBiz', 'on', true); });
    at(5200, function () { finger($('lfxpVc'), function () { cls('lfxpVc', 'play', true); }); });
    at(7600, function () { cls('lfxpVc', 'play', false); finger(act('r'), function () { ovs('ovR'); }); });
    at(10300, function () { ovs(null); });
    at(10600, function () { finger(act('t'), function () { ovs('ovT'); }); });
    at(13000, function () { ovs(null); });
    at(13300, function () { finger(act('n'), function () { ovs('ovN'); }); });
    at(16700, function () { ovs(null); });
    at(17000, function () { finger(act('c'), function () { ovs('ovC'); }); });
    at(19300, function () { ovs(null); });
    /* 카드가 링크 하나로 접혀 여러 분께 */
    at(19700, function () { cls('lfxpCard', 'fold', true); snd('sagak'); });
    at(20300, function () { cls('lfxpSend', 'on', true); snd('tok'); });
    at(20900, function () { cls('lfxpSend', 'go2', true); snd('tok'); });
    at(21700, function () { cls('lfxpSend', 'go3', true); snd('dingdong'); });
    at(22600, function () { cls('lfxpSend', 'go4', true); });
    at(25200, function () {
      cls('lfxpSend', 'on', false); cls('lfxpCard', 'fold', false); snd('bell'); busy = false; tag('xpop_play_end');
      cls('lfxpScene', 'ended', true); cls('lfxpEnd', 'on', true);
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
    if (today) { set(KEY, kday()); tag('xpop_today'); } else { tag('xpop_close'); }   /* v0.7.1 하루 보지 않기는 손님이 고를 때만 · 그냥 닫으면 작은 팝업으로 */
    w.classList.remove('on'); setTimeout(function () { if (w.parentNode) { w.parentNode.removeChild(w); } }, 260);
    document.removeEventListener('keydown', esc);
    if (today) { band(); } else { setTimeout(mini, 300); }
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
    $('lfxpAgain').onclick = function () { tag('xpop_replay'); play(); };
    $('lfxpEndGo').onclick = function () { tag('xpop_end_make'); };
    $('lfxpEnv').onclick = play;
    $('lfxpEnv').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } };
    w.onclick = function (e) { if (e.target === w) { hide(false); } };
    document.addEventListener('keydown', esc);
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });
    tag('xpop_show');
    load('/lf/fx.js?v=5', function () { return !!window.LFFx; }, function () { });
    load('/card/pack.js?v=4', function () { return !!window.LFPack; }, function () {
      try { if (window.LFPack) { P = LFPack.random(); LFPack.dress($('lfxpEnv'), P, { ink: $('lfxpWhom') }); } } catch (e) { }
    });
  }

  function start() {
    if (force) { show(); return; }   /* ?xpop=1(홍보 주소 · 카드 입구 「받는 분 화면 보기」)은 바로 큰 창 */
    if (get(KEY) === kday()) { band(); return; }   /* v0.7.1 손님이 「오늘 하루 보지 않기」를 고른 날만 쉼 */
    mini();   /* v0.7 들어올 때마다 작은 팝업(왼쪽 아래) */
  }
  function idle() { if (window.requestIdleCallback) { requestIdleCallback(start, { timeout: 2500 }); } else { setTimeout(start, 600); } }
  if (document.readyState === 'complete') { idle(); } else { window.addEventListener('load', idle); }
  window.LFXmasPop = { show: show, play: play };
})();
