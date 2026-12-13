/* 사랑흐름 공통 부품 · 기록 상품 입구 「한 화면에 하나씩」 (lf/pages-rec.js)
 * v2 · 2026-12-13 11:40 · 총괄 · 대표 11:12 「권고대로」 · 「이어지는 기록」 장 걷음(다른 상품 링크) · 무료로 써 보기 · 시작하기(값) 두 장으로 나눔 · 「바로 시작하기」는 시작하기 장으로 · 아래 「‹ 이전 장 · 점 · 다음 장 ›」 작게 · 끝 장은 다음 장 감춤 · 손가락으로 밀어 넘김
 * (이전) v1 · 2026-12-12 16:40 · 총괄 · 대표 16:36 OK(시안 「입구 시안 · 한 화면에 하나씩」 ②)
 * 기록 상품(마음 여행지도 · 마음여행 · 한 편의 기록 · 두 분의 여정 · /item/*) 전용 · 일곱 상품 · 패키지는 붙지 않음
 * 화면: 이렇게 받아요(제목 · 첫 결과물) › 받는 것 더 보기(남은 결과물 · 한 화면 넘으면 둘로) › 이런 여행 · 이렇게 진행돼요 › 왜 믿을 수 있나요(근거 · 「근거 자세히 보기 ›」로 펼침) › (무료로 써 보고) 시작하기 › 이어지는 기록(다른 기록 상품)
 * 쓰는 법: item 화면 </body> 바로 앞에 <script src="/lf/pages-rec.js?v=1" defer></script> 한 줄 · 화면 내용은 그대로 · ?lfi=old 면 예전 꼴
 * 꼴은 lf/intro.js v1.1 pages 와 같음(위 「n / N · 이름」 + 막대 · 아래 「‹ 이전 · 다음 ›」 · 위 「바로 시작하기 ›」)
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function(){function go(){setTimeout(function(){(function(){
if(/[?&]lfi=old/.test(location.search)||window.__lfRecPg)return;window.__lfRecPg=1;
var X=[['map','마음 여행지도','그분과의 기억을 따라 마음의 지도를 받아요.','/item/map/'],['set','마음여행','여행지도에 편지를 더해 그분께 보내요.','/item/set/'],['memoir','한 편의 기록','살아오신 이야기를 한 권의 기록으로.','/item/memoir/'],['life','두 분의 여정','두 분의 이야기를 지도 · 편지 · 기록으로.','/item/life/']];
var me=location.pathname.split('/')[2];
var C=document.querySelector('.wrap > [class^="p-"]'); if(!C) return;
var kids=[].slice.call(C.children);
function byH(t){return kids.filter(function(k){var h=k.querySelector('h2,h3');return k.classList.contains('sec')&&h&&h.textContent.indexOf(t)>=0;})[0];}
var cards=kids.filter(function(k){return k.classList.contains('card');});
var rest=cards.slice(1).concat([byH('여행 뒤에')]).filter(Boolean),ch=[],cur=[],hh=0;
rest.forEach(function(e){var h=e.getBoundingClientRect().height+16;if(cur.length&&hh+h>620){ch.push(cur);cur=[];hh=0;}cur.push(e);hh+=h;});if(cur.length){if(ch.length&&hh<260)ch[ch.length-1]=ch[ch.length-1].concat(cur);else ch.push(cur);}var tiny=ch.length===1&&hh<260?ch.pop():null;
var g=[
 ['이렇게 받아요',[C.querySelector('.lead'),C.querySelector('.smp-h'),C.querySelector('.smp-n'),cards[0]]]].concat(ch.map(function(c,i){return [ch.length>1?'받는 것 더 보기 ('+(i+1)+'/'+ch.length+')':'받는 것 더 보기',c];})).concat([
 [tiny?'받는 것 · 이런 여행':'이런 여행 · 이렇게 진행돼요',(tiny||[]).concat([byH('이런 여행'),byH('이렇게 진행')])],
 ['왜 믿을 수 있나요',[C.querySelector('[data-lf-research]')]],
 ['무료로 써 보기',[C.querySelector('.try')]],
 ['시작하기',[C.querySelector('.buy')]]
]).map(function(x){return [x[0],x[1].filter(Boolean)];}).filter(function(x){return x[1].length;});
var st=document.createElement('style');st.textContent='.lfp{--lc:#1E4A76}.pgt{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:2px 0 12px}.pgn{flex:1;font-size:15px;font-weight:800;color:#1E4A76}.pgn em{font-style:normal;color:#8A94A0;margin-right:6px}.pgj{border:0;background:none;font:inherit;font-size:14px;font-weight:800;color:#1E4A76;text-decoration:underline}.pgb{flex:0 0 100%;display:block;height:5px;border-radius:3px;background:#E8E2D6;overflow:hidden}.pgb u{display:block;height:100%;background:#1E4A76}.pgs[hidden]{display:none!important}.pgw{display:flex;align-items:center;gap:8px;margin:16px 0 0;padding:8px 16px;position:sticky;bottom:var(--lfpb,0px);z-index:5;background:rgba(255,255,255,.97);border-top:1px solid #EEE7DA}.pgw button{flex:0 0 auto;width:auto;white-space:nowrap;padding:9px 14px;border-radius:20px;font:inherit;font-size:14.5px;font-weight:800;cursor:pointer;border:1.5px solid #1E4A76;background:#fff;color:#1E4A76}.pgw .pgx{background:#1E4A76;color:#fff}.pgw button[disabled]{visibility:hidden}.pgd{flex:1;display:flex;justify-content:center;align-items:center;gap:6px}.pgd i{display:block;width:7px;height:7px;border-radius:50%;background:#D8D0C2}.pgd i.on{width:18px;border-radius:4px;background:#1E4A76}.nx a{display:block;background:#fff;border:1px solid #E6DDCF;border-radius:14px;padding:14px 16px;margin:10px 0;text-decoration:none;color:#2E3A46}.nx b{display:block;font-size:17px;color:#1E4A76}.nx span{font-size:14.5px;color:#4A525C}';document.head.appendChild(st);
var nx=document.createElement('div');nx.className='nx';nx.innerHTML='<h2 style="font-size:19px;color:#1E4A76;margin:4px 0 6px">이어지는 기록</h2><p style="font-size:14.5px;color:#4A525C;margin:0 0 6px">지도에서 시작해 편지 · 기록으로 이어 갈 수 있어요.</p>'+X.filter(function(x){return x[0]!==me;}).map(function(x){return '<a href="'+x[3]+'"><b>'+x[1]+' ›</b><span>'+x[2]+'</span></a>';}).join('');
/* ★v2 「이어지는 기록」(다른 상품 링크 · 거미줄) 장 걷음 · 대표 261213 */
var N=g.length,box=document.createElement('div');box.className='lfp';
box.innerHTML='<div class="pgc" style="margin:0 0 6px;font-size:13px;color:#6B7580"><a href="/" style="color:#6B7580;text-decoration:none">사랑흐름 여행</a> › <b style="color:#1E4A76">'+((document.title||'').split(' · ')[0])+'</b></div><div class="pgt"><span class="pgn"></span><button class="pgj">바로 시작하기 ›</button><i class="pgb"><u></u></i></div>';
C.insertBefore(box,C.firstChild);
var S=g.map(function(x,k){var s=document.createElement('section');s.className='pgs';s.dataset.name=x[0];x[1].forEach(function(e){s.appendChild(e);});box.appendChild(s);return s;});
var w=document.createElement('div');w.className='pgw';w.innerHTML='<button class="pgp">‹ 이전 장</button><span class="pgd"></span><button class="pgx">다음 장 ›</button>';box.appendChild(w);
var n=0,mi=g.map(function(x){return x[0]==='시작하기';}).indexOf(true);
function show(k){n=Math.max(0,Math.min(N-1,k));S.forEach(function(x,j){x.hidden=j!==n;});box.querySelector('.pgn').innerHTML='<em>'+(n+1)+' / '+N+'</em>'+g[n][0];box.querySelector('.pgb u').style.width=((n+1)/N*100)+'%';w.querySelector('.pgp').disabled=n===0;w.querySelector('.pgx').disabled=n===N-1;var dd=w.querySelector('.pgd');if(dd)dd.innerHTML=S.map(function(x,j){return '<i'+(j===n?' class="on"':'')+'></i>';}).join('');box.querySelector('.pgj').hidden=n===mi;scrollTo(0,0);}
w.querySelector('.pgp').onclick=function(){show(n-1)};w.querySelector('.pgx').onclick=function(){show(n+1)};box.querySelector('.pgj').onclick=function(){show(mi)};
kids.forEach(function(k){if(!box.contains(k)&&k.parentNode===C&&k.getAttribute('data-lf-resume')!=='top')k.style.display='none';});/* ★v2 아래 「이어서 쓰기」 상자는 감춤 · 이 휴대폰이 사랑흐름 여권을 기억할 때 맨 위 한 줄만 */
var m=0;[].forEach.call(document.body.querySelectorAll('*'),function(x){if(box.contains(x))return;var cs=getComputedStyle(x);if(cs.position!=='fixed'||cs.display==='none')return;var r=x.getBoundingClientRect();if(r.height>0&&r.height<innerHeight*.3&&r.width>innerWidth*.6&&Math.abs(r.bottom-innerHeight)<4)m=Math.max(m,r.height);});box.style.setProperty('--lfpb',m+'px');
var R=C.querySelector('[data-lf-research]');if(R&&R.getBoundingClientRect||1){R.style.maxHeight='520px';R.style.overflow='hidden';R.style.position='relative';var mb=document.createElement('button');mb.textContent='근거 자세히 보기 ›';mb.style.cssText='display:block;width:100%;margin:10px 0 0;padding:13px;border-radius:12px;border:1.5px solid #1E4A76;background:#fff;color:#1E4A76;font:inherit;font-weight:800;font-size:15.5px';mb.onclick=function(){R.style.maxHeight='none';mb.remove();};R.parentNode.insertBefore(mb,R.nextSibling);}window.__pgN=N;var x0=null,y0=0;box.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;},{passive:true});box.addEventListener('touchend',function(e){if(x0==null)return;var dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)show(n+(dx<0?1:-1));},{passive:true});show(0);addEventListener('resize',function(){});
})();},300);}if(document.readyState==='complete')go();else addEventListener('load',go);})();
