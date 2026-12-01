/* 사랑흐름 공통 부품 · 서비스 띠 (lf/svc-strip.js)
 * v1.0 · 2026-12-01 14:40 · 총괄 지음 · 대표님 OK(14시 19분)
 * 쓰는 법(각 방): 완제품 화면 맨 아래 · 바닥글 바로 위에 두 줄
 *   <div data-lf-svc="상품표"></div>
 *   <script src="https://www.loveflow.ai.kr/lf/svc-strip.js" defer><\/script>
 *   상품표 = card(명함) · home · poster · season · room · nori · sol · map · set · memoir · life  (어느 화면에서 눌렀는지 셈)
 * 평소엔 접힘 · 「펼치기 ▾」 / 「접기 ▴」 · 처음엔 늘 접힌 채 · 저절로 펼치지 않음
 * 아이콘 · 주소 · 이름은 아래 S 한 곳만 고치면 모든 상품에 한꺼번에 바뀜
 */
(function(){
  if (window.__lfSvc) return; window.__lfSvc = 1;
  var LF='https://www.loveflow.ai.kr', UR='https://uriyagi.kr', KK='http://pf.kakao.com/_ExndxfX/chat';
  var CARD="<svg width='24' height='18' viewBox='0 0 24 18' aria-hidden='true'><rect x='1' y='1' width='22' height='16' rx='2.5' fill='#fff' stroke='#1E4A76' stroke-width='1.6'/><circle cx='7.5' cy='7' r='2.4' fill='#1E4A76'/><path d='M3.8 13.2c.7-2.2 2.2-3.1 3.7-3.1s3 .9 3.7 3.1' fill='#1E4A76'/><rect x='13' y='5.2' width='7' height='1.6' rx='.8' fill='#C9A96E'/><rect x='13' y='8.6' width='6' height='1.3' rx='.6' fill='#4A525C'/><rect x='13' y='11.4' width='4.5' height='1.3' rx='.6' fill='#4A525C'/></svg>";
  /* [상품표, 아이콘, 윗줄, 아랫줄, 주소] */
  var BIZ=[
    ['card',CARD,'디지털','명함',UR+'/card/'],
    ['home','🏠','모바일','홈페이지',UR+'/home/'],
    ['poster','📣','디지털','전단지',LF+'/card/poster-sample.html'],
    ['season','💌','시즌','카드',LF+'/card/'],
    ['room','📔','우리','이야기방',UR+'/'],
    ['nori','🪀','그때 그','놀이',LF+'/nori/'],
    ['sol','🧩','통합','솔루션',KK]];
  var REC=[
    ['map','🗺️','마음','여행지도',LF+'/item/map/'],
    ['set','✉️','마음','여행',LF+'/item/set/'],
    ['memoir','📖','한 편의','기록',LF+'/item/memoir/'],
    ['life','🧳','두 분의','여정',LF+'/item/life/']];

  var css=''+
  '.lfsv{border-top:1px solid #F4EEE4;background:#FBF8F2;font-family:"Noto Sans KR",system-ui,sans-serif;color:#2E3A46;text-align:center}'+
  '.lfsv *{box-sizing:border-box;margin:0;padding:0}'+
  '.lfsv-h{position:relative;width:100%;display:block;border:0;background:none;cursor:pointer;font-family:inherit;color:inherit;padding:12px 16px 10px;min-height:56px}'+
  '.lfsv-lg{display:block;font-weight:800;font-size:14px;color:#1E4A76;letter-spacing:.3px}.lfsv-lg b{color:#C9A96E}'+
  '.lfsv-tx{display:block;font-size:13px;color:#4A525C;margin-top:2px;word-break:keep-all}.lfsv-tx em{font-style:normal;color:#A8823F;font-weight:700}'+
  '.lfsv-tg{display:inline-block;margin-top:8px;font-size:12px;color:#1E4A76;border:1px solid #E6DCCB;border-radius:14px;padding:4px 9px;background:#fff;white-space:nowrap}'+
  '.lfsv-b{max-height:0;overflow:hidden;transition:max-height .4s ease}'+
  '.lfsv.on .lfsv-b{max-height:520px}'+
  '.lfsv-in{padding:2px 8px 6px}'+
  '.lfsv-r{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:2px}'+
  '.lfsv-r.rec{grid-template-columns:repeat(4,minmax(0,1fr))}'+
  '.lfsv-st{font-size:11px;color:#7a5c22;font-weight:700;margin:10px 0 4px;padding-top:8px;border-top:1px dashed #E6DCCB}'+
  '.lfsv a{display:flex;flex-direction:column;align-items:center;gap:3px;text-decoration:none;color:#4A525C;padding:6px 0;border-radius:10px;min-height:48px}'+
  '.lfsv a:active,.lfsv a:hover{background:#fff}'+
  '.lfsv-g{width:36px;height:36px;display:flex;align-items:center;justify-content:center;font-size:20px;border-radius:50%;background:#fff;border:1px solid #E6DCCB}'+
  '.lfsv-n{font-size:10.5px;line-height:1.25;word-break:keep-all}'+
  '.lfsv-c{display:inline-block;margin:10px 0 12px;border:0;background:none;cursor:pointer;font-family:inherit;font-size:13px;color:#1E4A76;padding:8px 18px;min-height:40px}'+
  '@media (prefers-reduced-motion:reduce){.lfsv-b{transition:none}}';

  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function link(d,at){
    var u=d[4]; if(u.indexOf(KK)!==0){u+=(u.indexOf('?')<0?'?':'&')+'from=svc&at='+encodeURIComponent(at||'')}
    return '<a href="'+u+'" target="_blank" rel="noopener" data-to="'+d[0]+'"><span class="lfsv-g">'+d[1]+'</span><span class="lfsv-n">'+esc(d[2])+'<br>'+esc(d[3])+'</span></a>';
  }
  function build(box){
    var at=box.getAttribute('data-lf-svc')||'';
    box.className='lfsv';
    box.innerHTML=
      '<button type="button" class="lfsv-h" aria-expanded="false">'+
        '<span class="lfsv-lg">사랑<b>흐름</b></span>'+
        '<span class="lfsv-tx">다양한 <em>디지털</em> 도구로 당신의 사업을 응원합니다</span>'+
        '<span class="lfsv-tg">펼치기 ▾</span>'+
      '</button>'+
      '<div class="lfsv-b"><div class="lfsv-in">'+
        '<div class="lfsv-r">'+BIZ.map(function(d){return link(d,at)}).join('')+'</div>'+
        '<p class="lfsv-st">사랑흐름 여행</p>'+
        '<div class="lfsv-r rec">'+REC.map(function(d){return link(d,at)}).join('')+'</div>'+
        '<button type="button" class="lfsv-c">접기 ▴</button>'+
      '</div></div>';
    var h=box.querySelector('.lfsv-h'), tg=box.querySelector('.lfsv-tg');
    function set(open){
      box.classList.toggle('on',open); h.setAttribute('aria-expanded',open);
      tg.textContent=open?'접기 ▴':'펼치기 ▾';
      if(open){setTimeout(function(){try{box.scrollIntoView({behavior:'smooth',block:'nearest'})}catch(e){}},300)}
    }
    h.addEventListener('click',function(){set(!box.classList.contains('on'))});
    box.querySelector('.lfsv-c').addEventListener('click',function(){set(false);try{h.focus()}catch(e){}});
  }
  function run(){
    if(!document.getElementById('lfsv-css')){var st=document.createElement('style');st.id='lfsv-css';st.textContent=css;document.head.appendChild(st)}
    var list=document.querySelectorAll('[data-lf-svc]');
    for(var i=0;i<list.length;i++){if(!list[i].__lf){list[i].__lf=1;build(list[i])}}
  }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run)}else{run()}
})();
