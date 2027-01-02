/* 그때 그 놀이 · 골목 놀이를 놀이판 안에서 (v1 · 261217 · 총괄-1217-15 ⑤) — /nori/ 놀이 창에서 열린 골목 놀이 여덟에만 들어감(따로 연 /nori/play/* 는 그대로)
   끝 판(#pEnd)이 뜨면 결과를 바깥 놀이판에 알리고(판 기록 · 선물) 잠깐 뒤 다른 놀이와 같은 결과 카드를 엶. 카드는 nav.js 것을 그대로 씀. */
(function(){
  var d=document, G=window.NORI_PLAY||{}, pe=d.getElementById('pEnd'), pi=d.getElementById('pIntro'); if(!pe||!window.noriNav) return;
  window.alert=function(m){ var t=d.getElementById('npT'); if(!t){ t=d.createElement('div'); t.id='npT'; t.style.cssText='position:fixed;left:50%;bottom:84px;transform:translateX(-50%);background:#2E3A46;color:#fff;font:700 14.5px "Noto Sans KR",sans-serif;padding:11px 16px;border-radius:14px;z-index:99;max-width:88vw;text-align:center'; d.body.appendChild(t); } t.innerHTML=String(m).replace(/<(?!br>)[^>]*>/g,''); t.style.display='block'; clearTimeout(t._t); t._t=setTimeout(function(){ t.style.display='none'; },2400); };
  var dn=d.createElement('div'); dn.className='done'; dn.innerHTML='<button type="button">다시 하기</button>'; d.body.appendChild(dn);
  dn.firstChild.addEventListener('click',function(){ dn.classList.remove('on'); var b=d.getElementById('btnAgain'); if(b) b.click(); });
  try{ delete window.noriSideInit; }catch(e){} window.noriSideInit=null;
  noriNav({here:function(){ return G.k; },onNew:function(){ dn.firstChild.click(); }});
  var st=d.createElement('style'); st.textContent='body{padding:0!important}.nbar{display:none!important}body.ncard-on .nbar{display:flex!important}.ncard{top:0!important;z-index:95!important}.nbar{z-index:96!important}.nrule{z-index:97!important}#nExit{z-index:98!important}body.ncard-on .mdg{display:none}'; d.head.appendChild(st);
  /* 상대 이름(사업장 상호)이 길거나 화면이 좁아도 점수와 안 겹치게: 이름만 줄임 */
  var op=d.getElementById('scOp'), nm=d.getElementById('nOp'); if(op&&!nm){ [].forEach.call(op.childNodes,function(n){ if(!nm&&n.nodeType===3&&n.nodeValue.trim()){ nm=d.createElement('span'); nm.className='npN'; nm.textContent=n.nodeValue.trim(); op.replaceChild(nm,n); } }); } else if(nm) nm.classList.add('npN');
  st.textContent+='#scOp{display:flex!important;align-items:baseline;justify-content:flex-end;gap:3px;white-space:nowrap;overflow:hidden}#scOp>*{flex:none}#scOp .npN{flex:0 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis}';
  function fitN(){ var n=op&&op.querySelector('.npN'), t=d.getElementById('tOp'); if(!n||!t) return; t.style.display=''; if(n.scrollWidth>n.clientWidth+1) t.style.display='none'; } [60,600].forEach(function(ms){ setTimeout(fitN,ms); }); window.addEventListener('resize',fitN); if(op&&d.getElementById('tOp')) new MutationObserver(fitN).observe(d.getElementById('tOp'),{childList:true,characterData:true,subtree:true});
  var bk=d.getElementById('bk'); if(bk) bk.addEventListener('click',function(e){ e.preventDefault(); if(window.__noriPlaying) noriAskExit(); else noriHome(); });
  /* 끝 판의 「놀이판으로」(v3.73 · 그때-0101-10 ②): 놀이판 속에 놀이판을 또 열지 않고, 위 「‹ 놀이판」처럼 이 놀이 창을 닫음 */
  [].forEach.call(pe.querySelectorAll('a[href]'),function(a){ if(!/놀이판으로/.test(a.textContent)) return; a.addEventListener('click',function(e){ e.preventDefault(); noriHome(); }); });
  var tm=0;
  if(pi) new MutationObserver(function(){ window.__noriPlaying=pi.classList.contains('hidden')&&pe.classList.contains('hidden'); }).observe(pi,{attributes:true,attributeFilter:['class']});
  new MutationObserver(function(){ clearTimeout(tm); if(pe.classList.contains('hidden')){ dn.classList.remove('on'); return; }
    var t=(d.getElementById('endTitle')||{}).textContent||'', s=(d.getElementById('endSub')||{}).textContent||'', m=/나 ([\d.]+)(m|번|자|초|단|점|%) · (.+?) ([\d.]+)\2\s*$/.exec(s); if(!m) return;
    var two=m[3]==='친구', out=/비겼/.test(t)?'draw':/내가 이겼/.test(t)?'win':'lose'; window.__noriPlaying=false;
    noriResult({game:G.k,gname:G.n,opp:m[3],lv:two?'two':'cpu1',win:out==='win',out:out,sc:[m[1],m[4]],u:m[2],detail:m[1]+m[2]+' : '+m[4]+m[2]});
    tm=setTimeout(function(){ if(!pe.classList.contains('hidden')) dn.classList.add('on'); },2400);
  }).observe(pe,{attributes:true,attributeFilter:['class']});
})();
