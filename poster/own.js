/* ★ 현재 버전 ▶ poster/own.js · v1.0 · 261230 · 2번 상품창 · [총괄-1229-14 ⑥ · 우리-1229-03 ⑧ · 대표 12/29 13:26 「부품으로 사용할 수 있게」]
   홍보 페이지 만든 분 화면을 명함 · 모바일 홈페이지와 같은 구성으로: 홍보 페이지 › 보내기 › 관리 › 맨 아래 작은 글씨 한 줄.
   그리는 것은 1번 우리창의 공통 부품(https://uriyagi.kr/card/mini.js · LFMini.bar · LFMini.foot) — 여기서 따로 그리지 않음.
   쓰는 법: LFPosterOwn(보내기 자리, 맨 아래 자리, {edit:주소, send, copy, qr, home, move, unpaid}, 되면, 안 되면)
   부품을 못 받으면(4초) 「안 되면」을 불러 앞의 단추를 그대로 보임 */
(function(){
  var SRC='https://uriyagi.kr/card/mini.js?v=7';
  function load(ok,no){
    if(window.LFMini){ ok(); return; }
    var s=document.createElement('script'), end=0, t=setTimeout(function(){ fin(no); },4000);
    function fin(f){ if(end){ return; } end=1; clearTimeout(t); f(); }
    s.src=SRC; s.onload=function(){ fin(window.LFMini?ok:no); }; s.onerror=function(){ fin(no); }; document.head.appendChild(s);
  }
  window.LFPosterOwn=function(bar,foot,o,ok,no){
    load(function(){
      try{
        var up=!!o.unpaid, more=[];
        if(!up){
          more.push({k:'cp',t:'링크 복사',s:'단체방 · 메일 · 블로그에 붙여 넣기',f:o.copy});
          more.push({k:'qr',t:'QR 내려받기',s:'현수막 · 인쇄물에 넣기 · 내용을 수정해도 QR은 그대로',f:o.qr});
        }
        if(o.move){ more.push({k:'mv',t:'다른 기기로 옮기기',s:'새 휴대폰에서도 수정할 수 있게',f:function(){ location.href='/card/move.html'; }}); }
        if(!document.getElementById('ownC')){ var st=document.createElement('style'); st.id='ownC'; st.textContent='.lfminib,.lfminib .m-rw,.lfminib .m-rw span,.lfminib .m-tl button[aria-expanded=true]{color:#2E3A46}.lfminib .m-rw small,.lfminif,.lfminif .f-t small{color:#4A525C}'; document.body.appendChild(st); }   /* 글자 색은 사랑흐름 표준 색으로 */
        LFMini.bar(bar,{what:'홍보 페이지',l:{admin:'내 홍보 페이지 관리'},fixs:'사진 · 제목 · 날짜 · 장소',send:o.send,
          home:(o.home&&!up)?function(){ LFMini.homeAdd(); }:null, edit:function(){ location.href=o.edit; }, more:more});
        if(up){ var g=bar.querySelector('.m-go'); if(g){ g.style.display='none'; } }   /* 공개 전에는 보낼 수 없으니 누를 단추를 안 둠 */
        if(foot){ LFMini.foot(foot,{guide:o.guide||null,guideT:o.guideT,title:'함께하는 비즈니스 도구',tools:[
          {t:'디지털 명함',s:'휴대폰으로 건네는 내 명함',u:'https://uriyagi.kr/card/'},
          {t:'모바일 홈페이지',s:'주소만 누르면 열리는 우리 가게 홈페이지',u:'https://uriyagi.kr/home/'},
          {t:'내가 하는 일에 맞게 더하기',s:'하는 일에 어울리는 것만 골라 더함',u:'/use/pack/'}]}); }
        ok&&ok();
      }catch(e){ no&&no(); }
    },function(){ no&&no(); });
  };
})();
