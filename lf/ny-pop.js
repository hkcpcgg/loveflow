/* ★ 현재 버전 ▶ lf/ny-pop.js · v2.0 · 270102 · 2번 상품창 · [대표 1/2 12:14 「배너는 계속 올릴 거야」 · 12:51 「각 방에서 다 할 수 있는」] 처음 뜨는 창의 영상을 lf/banner.json 목록에서 읽음(영상마다 버튼 · 갈 곳 · 시작 날 · 끝 날). 배너를 바꿀 때 이 파일과 index.html 은 안 고침 · 큰 창(?nypop=1)은 그대로 */
/* (이전) lf/ny-pop.js · v1.4 · 270102 · 2번 상품창 · [대표 1/2 00:07 「랜덤으로 · 옆으로 자동 슬라이딩 · 너무 빨리 말고 · 끝나면 다시 이어지게」 · 01:40 「좌우만 줄이고 세로형 · 센터」 · 01:50 「이대로 걸고」] 처음 뜨는 창 = 세로 직사각형 하나에 영상 셋(羊 새해 인사 · 한 분 한 분께 · 만드는 법)이 옆으로 이어 흐름 · 누르면 가운데에서 크게 재생 · 뒤 메인은 안 덮음 · 맨 위 띠를 걷음(대표 01:24) · [무손] 만드는 법 큰 창(?nypop=1) · 꺼지는 날 · 그 밖 v1.3 전부 */
/* (이전) v1.3 261231 · 2번 상품창 · 영상 창 · 맨 위 띠 · 끝 화면의 「새해 카드 만들기」 넷이 테마 고르는 화면으로(밖에 내는 링크와 같은 화면 · 대표 17:44 · 총괄-1231-44 ②) · 무료 길은 안 바꿈 · (이전) v1.2 · 처음 뜨는 작은 창을 새해 인사 영상으로(누르면 그 자리에서 재생) · 다복 만드는 법은 닫은 뒤 맨 위 띠에서 그대로 열림 · [무손] 그 밖 v1.1 전부
   (이전) v1.1 · 261229 · 차례 번호를 뺌(만들기가 네 칸으로 바뀌어도 맞게 · 상품-1229-04 ⑬) · 0번 총괄창 · 메인에 걸기(마케-1228-23 · 26 · 운영-1228-18 ②) · 시안에서 바꾼 것 셋: 봉투 부품 번호 3.19 · 띠 꼬리표 popband · 휴대폰 뒤로 가기는 창만 닫음 · 메인은 결제 길(길 표 10줄)
   (이전) 시안 v0.1 · 261228 · 6번 마케창 · [대표 12/28 18:29 「크리스마스에 메인에 걸었던 것 · 거기서 부품 떼다가」] lf/xmas-pop.js v0.9 의 틀과 부품 그대로 · 새해 옷(청사초롱 밤 · 떡국 그림 · 비단 구름 봉투 · 붉은 양 우표) · 다복 새해 카드 만드는 차례 일곱 · 전화 거는 장면 뺌 · 예약하기 · 무료 · 선물 글자 없음 · 1월 16일 0시에 꺼짐 · ?nypop=1 시험 */
(function () {
  'use strict';
  var END = Date.UTC(2027, 0, 15, 15, 0, 0);   /* 안 씀(처음 뜨는 창의 날짜는 lf/banner.json) */
  var KEY = 'lfNyPopOff';
  var IMG = '/card/img/ny/ny_36.jpg', TH = IMG, PIC = '/card/img/ny/ny_37.jpg';
  var D = '/card/img/dabok/';
  var FACE = D + 'face1.jpg', LOGO = D + 'logo.png', FOOD = 'https://uriyagi.kr/card/C-1003/p/set3.jpg', CHOP = D + 'chop.png';
  var MAKE = '/newyear/?from=pop', SAMPLE = '/card/sample.html?from=pop', HOME = 'https://www.loveflow.ai.kr/card/';
  var GREET = '늘 고마운 다복 손님 여러분께\n새해에도 더 맛있고 반갑게\n맞이하겠습니다.\n새해 복 많이 받으세요.';
  var q = location.search, force = /[?&]nypop=1/.test(q);
  if (/[?&]nypop=0/.test(q)) { return; }

  function kday() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }
  function $(id) { return document.getElementById(id); }
  function tag(e) { try { if (window.gtag) { gtag('event', e); } } catch (er) { } }
  function snd(k) { try { if (window.LFFx && LFFx.sfx) { LFFx.sfx(k); } } catch (e) { } }

  var CSS = ''
    + '#lfxpDim{position:fixed;inset:0;z-index:9989;background:rgba(10,16,24,.5);opacity:0;transition:opacity .3s}#lfxpDim.on{opacity:1}'
    /* v1.4 세로 창 하나에 영상 셋 */
    + '#lfxpMini,#lfxpMini *{box-sizing:border-box}'
    + '#lfxpMini{position:fixed;left:50%;transform:translateX(-50%) translateY(10px);z-index:9990;border-radius:14px;overflow:hidden;background:#FFF4E3;box-shadow:0 0 0 1.5px #1E4A76,0 12px 30px rgba(10,20,35,.4);opacity:0;transition:transform .35s ease,opacity .35s ease;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}'
    + '#lfxpMini.on{transform:translateX(-50%);opacity:1}#lfxpMini button{all:unset;box-sizing:border-box;cursor:pointer}#lfxpMini button:focus-visible,#lfxpMini a:focus-visible{outline:3px solid #E7A92B;outline-offset:-3px}'
    + '#lfxpMini .st{position:relative;aspect-ratio:9/16;overflow:hidden;touch-action:pan-y;-webkit-user-select:none;user-select:none;cursor:pointer}'
    + '#lfxpMini .it{position:absolute;inset:0;overflow:hidden;background:#FFF4E3}#lfxpMini .it.mv{transition:transform 1.1s cubic-bezier(.65,0,.35,1)}'
    + '#lfxpMini .it i{position:absolute;inset:-16px;background:center/cover;filter:blur(12px)}#lfxpMini .it img{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:contain;pointer-events:none}'
    + '#lfxpMini .hl{position:absolute;left:0;right:0;top:0;height:32px;padding-left:10px;display:flex;align-items:center;background:rgba(20,40,70,.74);color:#fff;font-weight:800;font-size:15px;line-height:1;white-space:nowrap;z-index:2}#lfxpMini .hl~img{top:32px;height:calc(100% - 32px)}'
    + '#lfxpMini video{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#FFF4E3;z-index:5}'
    + '#lfxpMini .x{position:absolute;right:0;top:0;width:40px;height:36px;display:grid;place-items:center;z-index:7}#lfxpMini .x span{width:24px;height:24px;border-radius:50%;background:rgba(20,40,70,.72);color:#fff;font-size:13px;line-height:24px;text-align:center}'
    + '#lfxpMini .ar{position:absolute;top:50%;width:40px;height:56px;margin-top:-28px;display:flex;align-items:center;z-index:4}#lfxpMini .pv{left:0;padding-left:4px}#lfxpMini .nx{right:0;padding-right:4px;justify-content:flex-end}#lfxpMini .ar span{width:24px;height:36px;border-radius:12px;background:rgba(20,40,70,.42);color:#fff;font-size:20px;line-height:33px;text-align:center}'
    + '#lfxpMini .pl{position:absolute;left:3px;bottom:5px;width:30px;height:30px;border-radius:50%;background:rgba(20,40,70,.74);display:grid;place-items:center;z-index:4}#lfxpMini .pl::after{content:"";margin-left:3px;border:6px solid transparent;border-left:10px solid #fff;border-right:0}'
    + '#lfxpMini .dt{position:absolute;left:0;right:0;bottom:4px;display:flex;justify-content:center;gap:5px;z-index:4;pointer-events:none}#lfxpMini .dt b{width:6px;height:6px;border-radius:6px;background:#fff;box-shadow:0 0 0 1px #1E4A76;transition:width .3s}#lfxpMini .dt b.on{width:14px;background:#1E4A76;box-shadow:0 0 0 1px #fff}'
    + '#lfxpMini .ft{display:flex;justify-content:space-between;height:40px;padding:0 9px;white-space:nowrap;font-size:13.5px;letter-spacing:-.02em}#lfxpMini .ft button,#lfxpMini .ft a{display:flex;align-items:center;color:#4A525C;text-decoration:none}#lfxpMini .ft a{color:#1E4A76;font-weight:800}#lfxpMini .ft .no{visibility:hidden}#lfxpMini.sm .ft{padding:0 7px;font-size:12px;letter-spacing:-.05em}'
    + '#lfxpMini.big .ar,#lfxpMini.big .dt,#lfxpMini.big .pl,#lfxpMini.big .ft{display:none}'
    + '@media(prefers-reduced-motion:reduce){#lfxpMini,#lfxpMini .it.mv{transition-duration:0s}}'
    + '#lfxp{position:fixed;inset:0;z-index:9990;background:rgba(10,18,30,.58);display:flex;align-items:flex-end;justify-content:center;opacity:0;transition:opacity .25s}'
    + '#lfxp.on{opacity:1}'
    + '#lfxp .pop{position:relative;width:100%;max-width:440px;max-height:94vh;overflow-y:auto;background:#FFFCF7;border-radius:22px 22px 0 0;transform:translateY(40px);transition:transform .3s ease;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1f2933;-webkit-overflow-scrolling:touch}'
    + '#lfxp.on .pop{transform:none}'
    + '@media(max-width:639px){#lfxp .pop{height:100%;max-height:100%;border-radius:0;display:flex;flex-direction:column}#lfxp .stage{flex:0 0 auto;padding-top:max(20px,env(safe-area-inset-top))}#lfxp .body{flex:1 0 auto}}'
    + '@media(min-width:640px){#lfxp{align-items:center}#lfxp .pop{border-radius:22px}}'
    + '#lfxp .x{position:absolute;top:10px;right:10px;z-index:30;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.35);color:#fff;font-size:22px;line-height:40px;cursor:pointer}'
    + '#lfxp .stage{position:relative;padding:20px 11px 14px;background:#14213D 50% 100%/auto 122% no-repeat;color:#fff;text-align:center;overflow:hidden}'
    + '#lfxp .stage::before{content:"";position:absolute;inset:0;background:linear-gradient(rgba(12,22,40,.72),rgba(12,22,40,.22) 38%,rgba(12,22,40,.6))}'
    + '#lfxp .stage>*{position:relative}'
    + '#lfxp .ey{color:#E7C873;font-size:13px;font-weight:700;letter-spacing:.02em}'
    + '#lfxp h2{margin:6px 0 12px;font:700 21px/1.4 "Gowun Batang","Noto Serif KR",serif;word-break:keep-all;text-shadow:0 1px 3px rgba(0,0,0,.4)}'
    /* 장면 */
    + '#lfxp .scene{position:relative;height:470px;margin:0 auto;max-width:330px;transition:height .35s ease}#lfxp .scene.ended{height:522px}'
    + '#lfxp .notif{position:absolute;left:4px;right:4px;top:0;z-index:12;display:flex;gap:10px;align-items:center;text-align:left;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.96);color:#1f2933;box-shadow:0 8px 20px rgba(0,0,0,.3);transition:transform .4s,opacity .3s}'
    + '#lfxp .notif.bump{animation:lfxpBump .5s ease}'
    + '@keyframes lfxpBump{30%{transform:translateY(-6px) scale(1.03)}}'
    + '#lfxp .notif.off{opacity:0;transform:translateY(-120%)}'
    + '#lfxp .notif img{width:40px;height:40px;border-radius:10px;background:#fff;object-fit:contain;border:1px solid #eee}'
    + '#lfxp .notif b{display:block;font-size:14px}#lfxp .notif small{display:block;font-size:12.5px;color:#5b6470}'
    + '#lfxp .xenv{position:absolute;left:50%;top:100px;width:300px;margin-left:-150px;aspect-ratio:4/3;cursor:pointer;perspective:800px;transition:opacity .35s,transform .35s}'
    + '#lfxp #lfxpEh,#lfxp #lfxpEh.cepv{width:100%;max-width:none;margin:0}#lfxp .xenv.gone{opacity:0;transform:translateY(30px) scale(.94);pointer-events:none}'
    + '#lfxp .opn{position:absolute;left:50%;bottom:40px;transform:translateX(-50%);z-index:11;white-space:nowrap;padding:12px 24px;border-radius:999px;border:1px solid #E7C873;background:#C8202F;color:#fff;font:700 16px "Noto Sans KR";cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:opacity .3s}'
    + '#lfxp .opn.off{opacity:0;pointer-events:none}'
    + '#lfxp .end{position:absolute;left:0;right:0;top:424px;z-index:22;display:flex;flex-direction:column;align-items:center;gap:8px;opacity:0;pointer-events:none;transform:translateY(10px);transition:opacity .35s,transform .35s}'
    + '#lfxp .end.on{opacity:1;pointer-events:auto;transform:none}'
    + '#lfxp .end a{display:flex;align-items:center;justify-content:center;gap:6px;width:250px;height:50px;border-radius:999px;background:#C8202F;border:1px solid #E7C873;color:#fff;font:800 17px "Noto Sans KR";text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.4);animation:lfxpPulse 1.6s ease-in-out infinite}'
    + '@keyframes lfxpPulse{50%{transform:scale(1.04)}}'
    + '#lfxp .end button{border:0;background:rgba(0,0,0,.45);color:#fff;border-radius:999px;padding:7px 16px;font:600 13.5px "Noto Sans KR";cursor:pointer}'
    + '#lfxp .opn small{display:block;font-weight:400;font-size:12px;color:#ffe6c8;margin-top:2px}'
    + '#lfxp .card{position:absolute;left:50%;top:70px;width:286px;margin-left:-143px;border-radius:12px;overflow:hidden;background:#FFFDF8;color:#1f2933;text-align:left;box-shadow:0 14px 34px rgba(0,0,0,.4);border:6px solid transparent;border-image:linear-gradient(135deg,#C8202F,#E7A93C,#2F7A4F,#2C5FA8,#B8447A) 6;opacity:0;transform:translateY(120px) scale(.86);pointer-events:none;transition:opacity .45s,transform .7s cubic-bezier(.2,.9,.3,1.1)}'
    + '#lfxp .card.on{opacity:1;transform:none;pointer-events:auto}#lfxp .card.up{top:0;transition:opacity .45s,transform .7s,top .5s}#lfxp .card .ph{position:relative;height:112px;background:#EFE7DA}#lfxp .card .ph::after{content:"그림";position:absolute;inset:0;display:grid;place-items:center;font:700 15px "Noto Sans KR";color:#b6a98f}#lfxp .card .ph img{position:relative;z-index:1;display:block;width:100%;height:112px;object-fit:cover;object-position:50% 66%;opacity:0;transform:scale(1.12);transition:opacity .4s,transform .6s}#lfxp .card .ph.on img{opacity:1;transform:none}#lfxp .vc,#lfxp .card .acts{opacity:0;transform:translateY(8px);transition:opacity .4s,transform .4s,background .15s}#lfxp .vc.in,#lfxp .card .acts.in{opacity:1;transform:none}#lfxp #ovP{padding:12px 12px 14px;text-align:left}#lfxp #ovP h4{margin:0 0 10px}#lfxp #ovP .gr{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}#lfxp #ovP .gr span{position:relative;display:block;border-radius:9px;overflow:hidden;border:3px solid transparent;height:96px}#lfxp #ovP .gr img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 70%}#lfxp #ovP .gr span.sel{border-color:#C8202F}#lfxp #ovP .my{display:grid;place-items:center;background:#F6F1E7;font:700 12.5px/1.5 "Noto Sans KR";color:#1E4A76;text-align:center}'
    + '#lfxp .card.up .ph,#lfxp .card.up .ph img{height:84px}#lfxp .stage.dk::before{background:rgba(12,22,40,.62)}#lfxp .card.fold{opacity:0;transform:scale(.18) translateY(-200px);transition:opacity .5s ease .2s,transform .7s cubic-bezier(.5,0,.7,.4)}'
    + '#lfxp .card>img{display:block;width:100%;height:112px;object-fit:cover}'
    + '#lfxp .card .bd{padding:8px 12px 0;font:14px/1.55 "Gowun Batang",serif;white-space:pre-line;min-height:96px}'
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
    + '#lfxp .card .acts{display:grid;grid-template-columns:repeat(3,1fr);gap:5px;padding:0 8px 9px}'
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
    + '<div class="pop" role="dialog" aria-modal="true" aria-label="새해 마음 카드 안내">'
    + '<button class="x" id="lfxpX" type="button" aria-label="닫기">×</button>'
    + '<div class="stage" id="lfxpStage">'
    + '<div class="ey">사랑흐름 마음 카드 · 새해</div>'
    + '<h2>늘 고마운 손님께<br>새해 인사를 전해 보세요</h2>'
    + '<div class="scene" id="lfxpScene">'
    + '<div class="notif" id="lfxpNotif"><img alt="" src="' + LOGO + '"><span><b>복요리 맛집 다복</b><small id="lfxpNs">새해 카드, 이렇게 만들어요</small></span></div>'
    + '<div class="xenv" id="lfxpEnv" role="button" tabindex="0" aria-label="만드는 법 보기"><div id="lfxpEh"></div></div>'     + '<div class="card" id="lfxpCard">'
    + '<div class="ph" id="lfxpPh"><img alt="" id="lfxpImg"></div>'
    + '<div class="bd" id="lfxpTxt"></div>'
    + '<div class="meta" id="lfxpMeta"><span>복요리 맛집 다복 드림</span><img alt="다복 도장" src="' + CHOP + '"></div>'
    + '<div class="biz" id="lfxpBiz"><img class="fc" alt="" src="' + FACE + '"><div class="tx"><b>복요리 맛집 다복</b><small>대표 유형숙</small><small>파주 탄현면 매봉길 17-13</small></div><img class="fd" alt="" src="' + FOOD + '"></div>'
    + '<div class="vc" id="lfxpVc"><span>🔊</span><span>유형숙 대표 목소리 인사</span><span class="mini">' + new Array(7).join('<i></i>') + '</span></div>'
    + '<div class="acts"><span data-k="r" class="rv"><b>📅</b>예약하기</span><span data-k="n"><b>🧭</b>내비게이션</span><span data-k="c"><b>📇</b>내 명함</span></div>'
    + '</div>'
    + '<div class="ov" id="ovR"><div class="hd"><i>N</i>네이버 예약으로 넘어가요</div><div class="pl"><img alt="" src="' + FOOD + '"><span><b>복요리 맛집 다복</b><small>파주시 탄현면 매봉길 17-13</small></span></div>'
    + '<div class="days"><span>목</span><span class="sel">금</span><span>토</span><span>일</span><span>월</span></div><div class="rbtn">예약하기</div><p>네이버 예약 · 신청 주소로 바로 이어져요</p><span class="ex" style="color:#e6fff0">예시</span></div>'
    + '<div class="ov" id="ovP"><h4>🖼️ 새해 그림 고르기</h4><div class="gr"><span><img alt="" src="/card/img/ny/ny_46.jpg"></span><span data-k="p"><img alt="" src="/card/img/ny/ny_37.jpg"></span><span><img alt="" src="/card/img/ny/ny_50.jpg"></span><span class="my">📷<br>내 사진</span></div></div>'
    + '<div class="ov" id="ovN"><div class="turn"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20V12a4 4 0 0 1 4-4h8"/><path d="M14 4l4 4-4 4"/></svg><span><b>목적지 · 다복</b><small>안내를 시작합니다</small></span></div>' + NAVI + '<div class="ft"><span>🧭 카카오내비 · 카카오맵 길찾기로 이어져요</span><span>예시</span></div></div>'
    + '<div class="ov" id="ovC"><span class="ex">예시</span><div class="nc"><img class="fc" alt="" src="' + FACE + '"><span><b>유형숙 대표</b><small>복요리 맛집 다복<br>📞 031-948-2714</small></span><img class="lg" alt="" src="' + LOGO + '"></div><p>명함도 카드와 함께 열려요</p></div>'
    + '<div class="send" id="lfxpSend">'
    + '<svg class="fly" viewBox="0 0 330 470" preserveAspectRatio="none" aria-hidden="true"><path class="fl" d="M165 190 L70 262" stroke="#fff" stroke-width="2" fill="none"/><path class="fl" d="M165 190 L165 262" stroke="#fff" stroke-width="2" fill="none"/><path class="fl" d="M165 190 L260 262" stroke="#fff" stroke-width="2" fill="none"/></svg>'
    + '<div class="lk">🔗 카드 링크 하나</div>'
    + '<div class="ch" style="left:21%"><i class="k">💬</i>카카오톡</div><div class="ch c2" style="left:50%"><i class="s">✉️</i>문자</div><div class="ch c3" style="left:79%"><i class="m">📧</i>이메일</div>'
    + '<div class="pp"><span>🙂</span><span>😊</span><span>🧑</span><span>👵</span><span>👨</span><span>👩</span></div>'
    + '<div class="say">여러 손님께 한 번에</div>'
    + '</div>'
    + '<div class="tap" id="lfxpTap"></div>'
    + '<div class="end" id="lfxpEnd"><a id="lfxpEndGo" href="' + MAKE.replace('pop', 'popend') + '">💌 새해 카드 만들기 ›</a><button type="button" id="lfxpAgain">↻ 다시 보기</button></div>'
    + '<button class="opn" id="lfxpOpen" type="button">▶ 만드는 법 보기<small>🔊 소리가 나요</small></button>'
    + '</div>'
    + '</div>'
    + '<div class="body">'
    + '<p class="lead">고객에게 특별한<br>나만의 새해 카드를 보내세요</p>'
    + '<ul class="g4" id="lfxpPts">'
    + '<li><i>🖼️</i>카드를 골라요</li>'
    + '<li><i>✍️</i>나의 마음을 담아요</li>'
    + '<li><i>📅</i>카드에서 바로<br>예약까지</li>'
    + '<li class="key"><i>📤</i>여러 분께<br>보내 드려요</li>'
    + '</ul>'
    + '<div class="ways"><span><i class="k">💬</i>카카오톡</span><span><i class="s">✉️</i>문자</span><span><i class="m">📧</i>이메일</span><span><i class="l">🔗</i>링크</span></div>'
    + '<p class="wtx">그림 고르고 인사 쓰고,<br>💬 카톡으로 보내세요</p>'
    + '<a class="go" id="lfxpGo" href="' + MAKE + '">💌 카드 만들기</a>'
    + '<div class="two"><button class="ghost" id="lfxpSample" type="button">↻ 만드는 법 보기</button><button class="kakao" id="lfxpShare" type="button">💬 공유하기</button></div>'
    + '</div>'
    + '<div class="foot"><button id="lfxpToday" type="button">오늘 하루 보지 않기</button><button id="lfxpClose" type="button">닫기</button></div>'
    + '</div><div class="toast" id="lfxpToast"></div>';

  function css() { if ($('lfxpCss')) { return; } var s = document.createElement('style'); s.id = 'lfxpCss'; s.textContent = CSS; document.head.appendChild(s); }
  function toast(t) { var e = $('lfxpToast'); if (!e) { return; } e.textContent = t; e.classList.add('on'); setTimeout(function () { e.classList.remove('on'); }, 1800); }
  function load(src, test, cb) { if (test()) { cb(); return; } var s = document.createElement('script'); s.src = src; s.onload = cb; s.onerror = cb; document.head.appendChild(s); }

  /* v1.0 휴대폰 뒤로 가기 = 창만 닫힘(앞의 gift-pop.js 와 같음 · 사이트 밖으로 안 나감) */
  var held = false, shutMini = null;
  function hold() { if (held) { return; } try { history.pushState({ lfNyPop: 1 }, '', location.href); held = true; } catch (e) { } }
  function free() { if (!held) { return; } held = false; try { history.back(); } catch (e) { } }
  window.addEventListener('popstate', function () { if (!held) { return; } held = false; if ($('lfxp')) { hide(false); } else if (shutMini) { shutMini(); } });

  /* v1.4 처음 뜨는 창: 세로 직사각형 · 영상 셋이 5초마다 옆으로 이어 흐름(되감지 않음) · 첫 영상은 들어올 때마다 다름
     메인은 누구나 보는 곳이라 羊 영상에 선물권을 안 붙임 */
  var VID = [], U = 0;
  function list(done) {
    if (!window.fetch) { return; }
    fetch('/lf/banner.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (o) {
      var now = Date.now();
      VID = (o && o.items || []).filter(function (x) { return x.video && x.poster && !(x.from && now < Date.parse(x.from)) && !(x.to && now >= Date.parse(x.to)); });
      U = VID.length; if (U === 2) { VID = VID.concat(VID); }   /* 둘이면 두 번 이어 놓아야 한쪽으로만 흐름 */
      if (U) { done(); }
    }).catch(function () { });
  }
  function mini() {
    if ($('lfxpMini') || $('lfxp')) { return; }
    css();
    var N = VID.length, pos = Math.floor(Math.random() * N), vid = null, tm = null, rest = false, dx = null, mv = 0;
    var still = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
    var m = document.createElement('div'); m.id = 'lfxpMini'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', '사랑흐름 소식 영상');
    m.innerHTML = '<button type="button" class="x" aria-label="닫기"><span>✕</span></button><div class="st">'
      + VID.map(function (o) { return '<div class="it">' + (o.head ? '<b class="hl">' + o.name + '</b><i style="background-image:url(' + o.poster + ')"></i>' : '') + '<img src="' + o.poster + '" alt="' + o.name + '" draggable="false"></div>'; }).join('')
      + (U > 1 ? '<button type="button" class="ar pv" aria-label="앞 영상"><span>‹</span></button><button type="button" class="ar nx" aria-label="다음 영상"><span>›</span></button>' : '')
      + '<button type="button" class="pl" aria-label="영상 보기"></button><div class="dt">' + (U > 1 ? new Array(U + 1).join('<b></b>') : '') + '</div></div>'
      + '<div class="ft"><button type="button" class="td">오늘 하루 보지 않기</button><a class="mk" href="/"></a></div>';
    var dm = document.createElement('div'); dm.id = 'lfxpDim'; dm.style.display = 'none';
    document.body.appendChild(dm); document.body.appendChild(m);
    function one(c) { return m.querySelector(c); }
    function all(c) { return Array.prototype.slice.call(m.querySelectorAll(c)); }
    var st = one('.st'), its = all('.it'), dots = all('.dt b'), at3 = its.map(function () { return 0; });
    function mod(a) { return ((a % N) + N) % N; }
    /* 자리: 영상 하나가 -1 · 0 · 1 가운데 한 곳에 놓임. 끝에서 반대쪽으로 넘어가는 것은 안 보이는 자리에서 옮기므로 되감기지 않음 */
    function put(p, glide) {
      its.forEach(function (e, i) {
        var k = mod(i - p + N / 2) - N / 2;
        e.classList.toggle('mv', !!glide && Math.abs(k - at3[i]) < 1.5); at3[i] = k;
        e.style.transform = 'translate3d(' + (k * 100) + '%,0,0)';
      });
      var c = mod(Math.round(p));
      dots.forEach(function (d, i) { d.classList.toggle('on', i === c % U); });
      var b = one('.mk'), o = VID[c]; b.classList.toggle('no', !o.btn); if (o.btn && b.textContent !== o.btn + ' ›') { b.textContent = o.btn + ' ›'; } if (o.go) { b.href = o.go; }
    }
    function wait() { clearTimeout(tm); if (!still && !vid && U > 1) { tm = setTimeout(function () { if (rest || dx !== null || document.hidden) { wait(); } else { go(pos + 1); } }, 5000); } }
    function go(n) { pos = Math.round(n); put(pos, true); wait(); }
    /* 크기와 자리: 폭은 화면의 56%(넓은 화면 280px) · 사진 중간쯤에서 시작 · 화면 밖으로 안 나가게 줄임 */
    function place() {
      var W = window.innerWidth, H = window.innerHeight, w, t;
      if (vid) { w = Math.min(W * .88, 350, (H - 60) * .5625); t = (H - w / .5625) / 2; }
      else { w = Math.max(Math.min(176, (H - 50) * .5625), Math.min(W * .56, 280, (H - 190 - 52) * .5625)); t = Math.max(6, Math.min(190, H - w / .5625 - 52)); }
      m.classList.toggle('sm', w < 198); m.style.width = Math.round(w) + 'px'; m.style.top = Math.round(t) + 'px';
    }
    function small() { if (!vid) { return; } vid.pause(); vid.parentNode.removeChild(vid); vid = null; m.classList.remove('big'); dm.classList.remove('on'); dm.style.display = 'none'; place(); wait(); }
    function play3() {
      if (vid) { return; }
      var o = VID[mod(pos)]; clearTimeout(tm); put(pos); tag('nypop_video_play'); tag('nypop_video_' + o.id);
      vid = document.createElement('video'); vid.src = o.video; vid.poster = o.poster; vid.controls = true; vid.autoplay = true; vid.setAttribute('playsinline', ''); vid.onended = small;
      st.appendChild(vid); m.classList.add('big'); dm.style.display = ''; place(); dm.classList.add('on'); hold();
      var p = vid.play(); if (p && p.catch) { p.catch(function () { }); }
    }
    function gone() {
      clearTimeout(tm); if (vid) { vid.pause(); } window.removeEventListener('resize', place); document.removeEventListener('keydown', key);
      m.classList.remove('on'); dm.classList.remove('on'); shutMini = null; free();
      setTimeout(function () { [m, dm].forEach(function (x) { if (x.parentNode) { x.parentNode.removeChild(x); } }); }, 350);
    }
    function shut() { if (vid) { small(); } else { tag('nypop_mini_close'); gone(); } }
    function key(e) { if (e.key === 'Escape') { shut(); } }
    dm.onclick = small; one('.x').onclick = shut;
    one('.td').onclick = function () { set(KEY, kday()); tag('nypop_mini_today'); gone(); };
    one('.mk').onclick = function () { var o = VID[mod(pos)]; tag(/^\/newyear\//.test(o.go) ? 'nypop_mini_make' : 'nypop_go_' + o.id); };
    if (U > 1) { one('.pv').onclick = function () { go(pos - 1); }; one('.nx').onclick = function () { go(pos + 1); }; }
    st.addEventListener('click', function (e) { if (vid || Math.abs(mv) > 8 || (e.target.closest && e.target.closest('.ar'))) { return; } play3(); });
    m.addEventListener('mouseenter', function () { rest = true; }); m.addEventListener('mouseleave', function () { rest = false; });
    /* 손으로 밀기 */
    st.addEventListener('touchstart', function (e) { mv = 0; dx = vid ? null : e.touches[0].clientX; }, { passive: true });
    st.addEventListener('touchmove', function (e) { if (dx !== null && U > 1) { mv = e.touches[0].clientX - dx; put(pos - mv / st.clientWidth); } }, { passive: true });
    function up() { if (dx !== null) { dx = null; if (Math.abs(mv) > 8) { go(Math.abs(mv) > 30 ? pos - (mv > 0 ? 1 : -1) : pos); } } }
    st.addEventListener('touchend', up); st.addEventListener('touchcancel', up);
    window.addEventListener('resize', place); document.addEventListener('keydown', key);
    place(); put(pos); wait();
    requestAnimationFrame(function () { requestAnimationFrame(function () { m.classList.add('on'); }); });
    /* 뒤로 가기: 영상을 보는 중이면 작은 창으로, 아니면 창을 닫음 */
    shutMini = function () { if (vid) { small(); hold(); } else { gone(); } }; hold(); tag('nypop_mini_show');
  }

  /* ── 봉투 열기 장면(손님이 누를 때만) ── */
  var P = null, EH = null, T = [], typing = null, busy = false;
  function at(ms, f) { T.push(setTimeout(f, ms)); }
  function stop() { T.forEach(clearTimeout); T = []; if (typing) { clearInterval(typing); typing = null; } busy = false; }
  function cls(id, c, on) { var e = $(id); if (e) { e.classList.toggle(c, on); } }
  function ovs(id) { ['ovR', 'ovP', 'ovN', 'ovC'].forEach(function (x) { cls(x, 'on', x === id); }); }
  function finger(el, after) {
    var sc = $('lfxpScene'), t = $('lfxpTap'); if (!sc || !t || !el) { return; }
    var a = sc.getBoundingClientRect(), b = el.getBoundingClientRect();
    t.style.left = (b.left - a.left + b.width / 2) + 'px'; t.style.top = (b.top - a.top + b.height / 2) + 'px';
    t.classList.add('on');
    at(550, function () { t.classList.remove('hit'); void t.offsetWidth; t.classList.add('hit'); el.classList.add('hit'); snd('tok'); if (after) { after(); } at(220, function () { el.classList.remove('hit'); }); at(320, function () { t.classList.remove('on'); }); });
  }
  function act(k) { return document.querySelector('#lfxpCard .acts [data-k="' + k + '"]'); }
  function step(n, t, d) { var e = $('lfxpNotif'); if (!e) { return; } e.querySelector('b').textContent = n ? n + ' ' + t : t; $('lfxpNs').textContent = d; e.classList.remove('off', 'bump'); void e.offsetWidth; e.classList.add('bump'); }
  function reset() {
    stop(); ovs(null);
    ['lfxpCard', 'lfxpTap', 'lfxpMeta', 'lfxpBiz', 'lfxpSend', 'lfxpPh'].forEach(function (x) { cls(x, 'on', false); });
    ['go2', 'go3', 'go4'].forEach(function (c) { cls('lfxpSend', c, false); });
    cls('lfxpCard', 'fold', false); cls('lfxpCard', 'up', false); cls('lfxpVc', 'play', false); cls('lfxpVc', 'in', false);
    var ac = document.querySelector('#lfxpCard .acts'); if (ac) { ac.classList.remove('in'); }
    var sp = document.querySelector('#ovP [data-k="p"]'); if (sp) { sp.classList.remove('sel'); }
    cls('lfxpStage', 'dk', false); cls('lfxpNotif', 'off', false); cls('lfxpOpen', 'off', false); cls('lfxpEnd', 'on', false); cls('lfxpScene', 'ended', false);
    var e = $('lfxpEnv'); if (e) { e.classList.remove('open', 'gone'); } if (EH) { EH.shut(); }
    var tx = $('lfxpTxt'); if (tx) { tx.textContent = ''; }
    var tp = $('lfxpTap'); if (tp) { tp.style.left = '50%'; tp.style.top = '420px'; }
  }
  /* 만드는 차례 일곱 — 크리스마스 창의 부품 그대로 · 전화 거는 장면은 뺌(대표 12/28 18:29) */
  function play() {
    if (busy) { return; }
    reset(); busy = true; tag('nypop_play');
    cls('lfxpOpen', 'off', true); snd('dingdong');
    at(500, function () { cls('lfxpEnv', 'gone', true); });
    at(750, function () { step('', '그림을 골라요', '새해 그림이나 내 사진으로'); cls('lfxpCard', 'on', true); snd('sagak'); });
    at(1400, function () { ovs('ovP'); });
    at(2000, function () { var p = document.querySelector('#ovP [data-k="p"]'); finger(p, function () { p.classList.add('sel'); }); });
    at(3100, function () { ovs(null); cls('lfxpPh', 'on', true); snd('tok'); });
    at(4200, function () {
      step('', '인사말을 적어요', '받는 분을 떠올리며'); cls('lfxpPts', 'dim', false);
      var tx = $('lfxpTxt'), i = 0;
      typing = setInterval(function () { i += 1; tx.textContent = GREET.slice(0, i); if (i >= GREET.length) { clearInterval(typing); typing = null; } }, 40);
    });
    at(7100, function () { step('', '이름과 도장을 담아요', '다복 도장을 꾹'); });
    at(7600, function () { cls('lfxpMeta', 'on', true); snd('kung'); });
    at(8300, function () { cls('lfxpBiz', 'on', true); });
    at(9500, function () { step('', '목소리도 담아요', '내 목소리로 새해 인사'); cls('lfxpVc', 'in', true); });
    at(10100, function () { finger($('lfxpVc'), function () { cls('lfxpVc', 'play', true); }); });
    at(12300, function () { cls('lfxpVc', 'play', false); step('', '예약하기를 달아요', '손님이 카드에서 바로 예약'); var ac = document.querySelector('#lfxpCard .acts'); ac.classList.add('in'); });
    at(12900, function () { finger(act('r'), function () { ovs('ovR'); }); });
    at(16300, function () { ovs(null); });
    at(16800, function () { step('', '봉투에 담아요', '받는 분 이름을 적어서'); cls('lfxpCard', 'fold', true); snd('sagak'); });
    at(17300, function () { cls('lfxpEnv', 'gone', false); snd('tok'); });
    at(19300, function () { cls('lfxpEnv', 'gone', true); step('', '손님께 보내요', '카카오톡 · 문자 · 이메일로'); });
    at(19600, function () { cls('lfxpSend', 'on', true); cls('lfxpStage', 'dk', true); snd('tok'); });
    at(20200, function () { cls('lfxpSend', 'go2', true); snd('tok'); });
    at(21000, function () { cls('lfxpSend', 'go3', true); snd('dingdong'); });
    at(21900, function () { cls('lfxpSend', 'go4', true); });
    at(24000, function () {
      cls('lfxpSend', 'on', false); cls('lfxpStage', 'dk', false); cls('lfxpNotif', 'off', true); cls('lfxpCard', 'up', true); cls('lfxpCard', 'fold', false); snd('bell'); busy = false; tag('nypop_play_end');
      cls('lfxpScene', 'ended', true); cls('lfxpEnd', 'on', true);
    });
  }

  function share() {
    tag('nypop_share');
    var H = HOME + '?from=share';
    function fb() {
      try {
        if (navigator.share) { navigator.share({ title: '사랑흐름 마음 카드 · 새해', text: '늘 고마운 분께 새해 인사를 전해 보세요.', url: H })['catch'](function () { }); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(H).then(function () { toast('링크를 복사했어요'); }, function () { prompt('링크를 복사해 주세요', H); }); return; }
      } catch (e) { }
      prompt('링크를 복사해 주세요', H);
    }
    function send() {
      try {
        if (!Kakao.isInitialized()) { Kakao.init('0c7493c2a8668712a43ccb9cf17387c8'); }
        Kakao.Share.sendDefault({ objectType: 'feed',
          content: { title: '사랑흐름 마음 카드 · 새해', description: '늘 고마운 분께 새해 인사를 전해 보세요.', imageUrl: 'https://www.loveflow.ai.kr/card/og.jpg?v=1', link: { mobileWebUrl: H, webUrl: H } },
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
    if (today) { set(KEY, kday()); tag('nypop_today'); } else { tag('nypop_close'); }   /* v0.7.1 하루 보지 않기는 손님이 고를 때만 · 그냥 닫으면 작은 팝업으로 */
    w.classList.remove('on'); setTimeout(function () { if (w.parentNode) { w.parentNode.removeChild(w); } }, 260);
    document.removeEventListener('keydown', esc);
    if (today) { free(); } else { setTimeout(function () { list(mini); }, 300); }
  }
  function esc(e) { if (e.key === 'Escape') { hide(false); } }

  function show() {
    if ($('lfxp')) { return; }
    css();
    var w = document.createElement('div'); w.id = 'lfxp'; w.innerHTML = HTML; document.body.appendChild(w);
    var st = $('lfxpStage');
    st.style.backgroundImage = 'url(' + TH + ')';
    var big = new Image(); big.onload = function () { st.style.backgroundImage = 'url(' + IMG + ')'; }; big.src = IMG;
    $('lfxpImg').src = PIC;
    $('lfxpX').onclick = function () { hide(false); };
    $('lfxpClose').onclick = function () { hide(false); };
    $('lfxpToday').onclick = function () { hide(true); };
    $('lfxpShare').onclick = share;
    $('lfxpGo').onclick = function () { tag('nypop_make'); };
    $('lfxpSample').onclick = function () { tag('nypop_how'); $('lfxpStage').scrollIntoView({ block: 'start' }); play(); };
    $('lfxpOpen').onclick = play;
    $('lfxpAgain').onclick = function () { tag('nypop_replay'); play(); };
    $('lfxpEndGo').onclick = function () { tag('nypop_end_make'); };
    $('lfxpEnv').onclick = play;
    $('lfxpEnv').onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); play(); } };
    w.onclick = function (e) { if (e.target === w) { hide(false); } };
    document.addEventListener('keydown', esc);
    requestAnimationFrame(function () { requestAnimationFrame(function () { w.classList.add('on'); }); });
    hold(); tag('nypop_show');
    load('/lf/fx.js?v=5', function () { return !!window.LFFx; }, function () { });
    load('https://uriyagi.kr/card/env.js?v=3.19', function () { return !!window.CardEnv && !!CardEnv.inline; }, function () {   /* ★v0.9 봉투 원본 하나(대표 12/18 16:33) */
      try { EH = CardEnv.inline($('lfxpEh'), { rcv: '다복 손님께', name: '유형숙', paid: 1, pk: { env: 'silk-3', stamp: 'nysheep', chop: 'name', seal: 'lfh', sound: 'dingdong' } }, { still: 1 }); } catch (e) { }
    });
  }

  function start() {
    if (force) { show(); return; }   /* ?nypop=1(홍보 주소 · 카드 입구 「받는 분 화면 보기」)은 바로 큰 창 */
    if (get(KEY) === kday()) { return; }   /* v0.7.1 손님이 「오늘 하루 보지 않기」를 고른 날만 쉼 */
    list(mini);   /* 들어올 때마다 뜸 */
  }
  function idle() { if (window.requestIdleCallback) { requestIdleCallback(start, { timeout: 2500 }); } else { setTimeout(start, 600); } }
  if (document.readyState === 'complete') { idle(); } else { window.addEventListener('load', idle); }
  window.LFNyPop = { show: show, play: play };
})();
/* © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
