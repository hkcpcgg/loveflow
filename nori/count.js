/* ★ 현재 버전 ▶ nori/count.js · v1.0 · 261228 · 총괄-1228-08 ⑦ · 놀이판 · 전체 놀이 · 놀이 화면의 방문 세기(newyear v1.7 과 같은 꼴)
   우리 기기 표시(lf/me.html)를 연 브라우저와 자동 점검은 「내부」로 따로 셈 · 주소의 사업장 번호(?c=)와 물음표 뒤 글은 보내지 않음
   놀이판 안(srcdoc)에서 열린 놀이는 놀이판이 부른 것을 함께 써서 한 분을 두 번 세지 않음 · 이름은 이 줄을 부른 곳의 data-item
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function(){
  var ID='G-DWCSSE71NS',me=document.currentScript,item=(me&&me.getAttribute('data-item'))||'nori',top_=null;
  try{if(window.parent!==window&&typeof window.parent.gtag==='function')top_=window.parent;}catch(e){}
  if(top_){try{top_.gtag('event','lf_go',{item:item,from:'nori'});}catch(e){}return;}
  window.dataLayer=window.dataLayer||[];
  if(!window.gtag)window.gtag=function(){window.dataLayer.push(arguments);};
  try{if(localStorage.getItem('lf_me')==='1'||navigator.webdriver)window.gtag('set',{traffic_type:'internal'});}catch(e){}
  window.gtag('js',new Date());
  window.gtag('config',ID,{page_location:location.origin+location.pathname,page_referrer:String(document.referrer||'').split('?')[0]});
  window.gtag('event','lf_go',{item:item,from:(location.search.match(/[?&]from=([a-z0-9_]+)/i)||[])[1]||'direct'});
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.appendChild(s);
})();
