/* 사랑흐름 공통 부품 · 서비스 띠 (lf/svc-strip.js)
 * v1.3 · 2026-12-05 14:45 · 상품 공사(대장에 누가 올림) · 대표님 14시 36분 「펼치기 너무 커 · 아래 아이콘 중 겹치는 것을 펼쳐 보기로 대체 · 하단 깔끔하게」 → 아래 길목 띠가 있는 화면은 이 띠를 숨김 · 길목 띠 「일곱 서비스」 칸 이름 → 「펼쳐 보기」(products.js)
 * v1.2 · 2026-12-03 14:55 · 총괄 · 대표님 14시 25분 「일곱 아이템에서 수정이 일어나면 모든 링크에 반영 · 독립된 창으로 넘어가 낭떠러지」
 *   ① 일곱 상품 칸을 상품 원장(lf/products.js · 아이콘 lf/icons.js)에서 읽음 — 이름 · 아이콘 · 주소를 여기 따로 적지 않음(아래 BIZ 는 원장을 못 불렀을 때만)
 *   ② 새 창(_blank) 걷음 — 같은 창으로 감(뒤로 가기 · 위 로고로 돌아옴)
 * v1.1 · 2026-12-01 20:20 · 총괄 지음 · 소통 대장 311번 공지 · 다섯 방 받음 뒤
 *   ① 「통합 솔루션」 칸 주소 https://cwp-dev.pages.dev/#/intro (284 · 326번) · # 앞에 셈 꼬리를 붙여 앱 길이 깨지지 않게
 *   ② 다시 그리기 window.LFSvc.paint() (302번 · 한 페이지 안에서 화면이 바뀌는 앱)
 *   ③ 접힌 띠 두 줄: 1줄 「사랑흐름 [펼치기 ▾]」 · 2줄 「다양한 디지털 도구로 당신의 사업을 응원합니다」 (306번 · 대표님 17시 12분)
 *   [무손] 아이콘 · 이름 · 순서 · 색 · 펼친 모양 · 셈 꼬리 이름 그대로
 * (이전) v1.0 · 2026-12-01 14:40 · 총괄 지음 · 대표님 OK(14시 19분)
 * 쓰는 법(각 방): 완제품 화면 맨 아래 · 바닥글 바로 위에 두 줄
 *   <div data-lf-svc="상품표"></div>
 *   <script src="https://www.loveflow.ai.kr/lf/svc-strip.js" defer><\/script>
 *   상품표 = card(명함) · scan(종이 명함 찍어 저장) · home · poster · season · room · nori · sol · map · set · memoir · life  (어느 화면에서 눌렀는지 셈)
 * 평소엔 접힘 · 「펼치기 ▾」 / 「접기 ▴」 · 처음엔 늘 접힌 채 · 저절로 펼치지 않음
 * 아이콘 · 주소 · 이름은 아래 S 한 곳만 고치면 모든 상품에 한꺼번에 바뀜
 */
(function(){
  if (window.__lfSvc) return; window.__lfSvc = 1;
  /* ★v1.4 261213 이사회 121차 · 대표 OK 「서비스 본문 안 다른 서비스 링크 없음」 — 띠를 그리지 않음 · 서비스 사이 이동은 위 띠 · 아래 띠 「전체 서비스」 */
  window.LFSvc = { paint: function () {} }; [].forEach.call(document.querySelectorAll('[data-lf-svc]'), function (e) { e.style.display = 'none'; }); return;
  var LF='https://www.loveflow.ai.kr', UR='https://uriyagi.kr', KK='https://pf.kakao.com/_ExndxfX/chat', SOL='https://cwp-dev.pages.dev/#/intro';
  var CARD="<svg width='24' height='18' viewBox='0 0 24 18' aria-hidden='true'><rect x='1' y='1' width='22' height='16' rx='2.5' fill='#fff' stroke='#1E4A76' stroke-width='1.6'/><circle cx='7.5' cy='7' r='2.4' fill='#1E4A76'/><path d='M3.8 13.2c.7-2.2 2.2-3.1 3.7-3.1s3 .9 3.7 3.1' fill='#1E4A76'/><rect x='13' y='5.2' width='7' height='1.6' rx='.8' fill='#C9A96E'/><rect x='13' y='8.6' width='6' height='1.3' rx='.6' fill='#4A525C'/><rect x='13' y='11.4' width='4.5' height='1.3' rx='.6' fill='#4A525C'/></svg>";
  /* [상품표, 아이콘, 윗줄, 아랫줄, 주소] */
  var BIZ=[
    ['card',CARD,'디지털','명함',UR+'/card/'],
    ['home','🏠','모바일','홈페이지',UR+'/home/'],
    ['poster','📣','모바일','홍보 페이지',LF+'/card/poster-sample.html'],
    ['season','💌','시즌','카드',LF+'/card/'],
    ['room','📔','우리','이야기방',UR+'/'],
    ['nori','🪀','그때 그','놀이',LF+'/nori/'],
    ['sol','🧩','통합','솔루션',SOL]];
  var REC=[
    ['map','🗺️','마음','여행지도',LF+'/item/map/'],
    ['set','✉️','마음','여행',LF+'/item/set/'],
    ['memoir','📖','한 편의','기록',LF+'/item/memoir/'],
    ['life','🧳','두 분의','여정',LF+'/item/life/']];

  var css=''+
  '.lfsv{border-top:1px solid #F4EEE4;background:#FBF8F2;font-family:"Noto Sans KR",system-ui,sans-serif;color:#2E3A46;text-align:center}'+
  '.lfsv *{box-sizing:border-box;margin:0;padding:0}'+
  '.lfsv-h{position:relative;width:100%;display:block;border:0;background:none;cursor:pointer;font-family:inherit;color:inherit;padding:10px 16px 10px;min-height:56px}'+
  '.lfsv-row{display:flex;align-items:center;justify-content:center;gap:10px}'+
  '.lfsv-lg{display:inline-block;font-weight:800;font-size:14px;color:#1E4A76;letter-spacing:.3px}.lfsv-lg b{color:#C9A96E}'+
  '.lfsv-tx{display:block;font-size:13px;color:#4A525C;margin-top:4px;word-break:keep-all}.lfsv-tx em{font-style:normal;color:#A8823F;font-weight:700}'+
  '.lfsv-tg{display:inline-block;margin-top:0;font-size:12px;color:#1E4A76;border:1px solid #E6DCCB;border-radius:14px;padding:4px 9px;background:#fff;white-space:nowrap}'+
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
    if(!d[4]) return '<span class="lfsv-soon" style="display:flex;flex-direction:column;align-items:center;gap:3px;padding:6px 0;opacity:.6"><span class="lfsv-g">'+d[1]+'</span><span class="lfsv-n">'+esc(d[2])+'<br>'+esc(d[3])+'<br><small style="font-size:9.5px;color:#7d6f60">준비 중</small></span></span>';
    var u=d[4]; if(u.indexOf(KK)!==0){var hs='',hi=u.indexOf('#');if(hi>=0){hs=u.slice(hi);u=u.slice(0,hi)}u+=(u.indexOf('?')<0?'?':'&')+'from=svc&at='+encodeURIComponent(at||'')+hs}
    return '<a href="'+u+'" data-to=""'+d[0]+'"><span class="lfsv-g">'+d[1]+'</span><span class="lfsv-n">'+esc(d[2])+'<br>'+esc(d[3])+'</span></a>';
  }
  function build(box){
    var at=box.getAttribute('data-lf-svc')||'';
    box.className='lfsv';
    box.innerHTML=
      '<button type="button" class="lfsv-h" aria-expanded="false">'+
        '<span class="lfsv-row"><span class="lfsv-lg">사랑<b>흐름</b></span>'+
        '<span class="lfsv-tg">펼치기 ▾</span></span>'+
        '<span class="lfsv-tx">다양한 <em>디지털</em> 도구로 당신의 사업을 응원합니다</span>'+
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
  function fromLedger(){ var P=window.LFProd; if(!P) return; var b=[];
    P.all.forEach(function(p){ var u=P.go(p); var n=p.n, i=n.lastIndexOf(' '); b.push([p.k, P.ic(p)||'•', i>0?n.slice(0,i):n, i>0?n.slice(i+1):'', u||'']); });
    if(b.length) BIZ=b; }
  var LFO='https://www.loveflow.ai.kr';
  function need(src,ok,cb){ if(ok()) return cb(); var sc=document.createElement('script'); sc.src=LFO+src; sc.onload=cb; sc.onerror=cb; document.head.appendChild(sc); }
  function run0(){ if(!document.querySelector('[data-lf-svc]')) return; need('/lf/icons.js?v=2',function(){return !!window.LFIcon},function(){ need('/lf/products.js?v=5',function(){return !!window.LFProd},function(){ fromLedger(); run(); }); }); }
  function hasDock(){ return !!document.querySelector('.lfx-tab') || !!document.querySelector('script[src*="lf/frame.js"]'); }
  function run(){
    /* v1.3 대표 12/5 14:36 「펼치기 띠가 너무 커 · 아래 아이콘 다섯과 겹침 · 하단 치렁치렁」 → 아래 길목 띠(frame)가 있는 화면은 띠를 그리지 않음(같은 것 = 아래 「펼쳐 보기」 칸) · 길목 띠 없는 화면은 그대로 */
    if(hasDock()){ var ls=document.querySelectorAll('[data-lf-svc]'); for(var j=0;j<ls.length;j++){ ls[j].style.display='none'; } return; }
    if(!document.getElementById('lfsv-css')){var st=document.createElement('style');st.id='lfsv-css';st.textContent=css;document.head.appendChild(st)}
    var list=document.querySelectorAll('[data-lf-svc]');
    for(var i=0;i<list.length;i++){if(!list[i].__lf){list[i].__lf=1;build(list[i])}}
  }
  /* v1.1 ② 한 페이지 안에서 화면이 바뀌는 곳(앱)은 새 화면을 그린 뒤 window.LFSvc.paint() 한 번 · 새로 생긴 자리만 그림 */
  window.LFSvc={paint:run,ver:'1.3'};
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',run0)}else{run0()}
})();
