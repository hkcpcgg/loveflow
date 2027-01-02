/* 자동으로 지음 — 손으로 고치지 말 것: cat nori/src/emit.js nav.js playcard.js (261217) */
/* 놀이 결과를 손님 입구에 알리고, 「선물 받기」를 입구의 선물 창으로 넘김 */
window.noriResult=function(r){ window.__noriLast=r; try{ if(window.parent!==window){ window.parent.postMessage({nori:'result',r:r},'*'); } }catch(e){} };
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('.gift'); if(!b) return;
  var framed=false; try{ framed=window.parent!==window; }catch(x){ framed=true; }
  if(framed){ try{ window.parent.postMessage({nori:'gift'},'*'); }catch(x){} return; }
  var t=document.getElementById('noriToast'); if(!t){ t=document.createElement('div'); t.id='noriToast'; t.style.cssText='position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:#16181D;color:#fff;font:700 14px "Noto Sans KR",sans-serif;padding:11px 16px;border-radius:14px;z-index:99;max-width:88vw;text-align:center'; document.body.appendChild(t); }
  t.textContent='선물은 손님 입구(다복 · 그때 그 놀이)에서 받아요'; t.style.display='block'; clearTimeout(t._t); t._t=setTimeout(function(){ t.style.display='none'; },2400); });
/* 그때 그 놀이 · 아래 막대(모든 놀이 공통) — 「놀이 방법」 「그때 그 놀이(홈, 가운데)」 「새 판」 (261122 v5)
   손님 입구 안에서 열렸으면 입구에게 알리고, 따로 열렸으면 그 놀이 주소로 옮김 */
/* ★ 사장님 세기 설정표 (049 원칙 · 261123) — 놀이마다 사장님 세기는 여기 한 곳에서만 고침.
   lv: 0 하수 · 1 중수 · 2 고수 — 손님 화면 사장님 = 「중상급」 1.5(중수와 고수 사이) · 판마다 컨디션 ±sway 로 조금씩 들쭉날쭉(손님은 모름).
   손님 승률 목표 약 45% · 운 놀이(가위바위보 · 홀짝 · 엿치기)는 50% 그대로. 승률 기록이 쌓이면 아래 숫자만 조금씩 맞춤. */
window.BOSS=window.BOSS||{lv:1.5, sway:.2,
  arm:[6,7],        /* 팔씨름: 사장님이 1초에 두드리는 횟수(최소 · 최대) */
  sab:.72,          /* 사방치기: 사장님이 던져 칸에 넣는 비율 */
  sugLap:1.8,       /* 수건돌리기: 술래 한 바퀴 초 */
  jegi:[9,16],      /* 제기차기: 사장님 연속 차기(최소 · 최대) */
  gong:.75,         /* 공기놀이: 사장님이 한 번 줍고 받기에 성공하는 비율(단계마다 조금씩 내려감) */
  mugung:{say:[1.0,3.0],cyc:5,need:30},  /* 무궁화꽃: 술래가 한 번 외는 초(최소 · 최대) · 외는 횟수 · 술래까지 걸음 */
  run:[6.0,7.0],    /* 운동회 달리기: 사장님이 1초에 내딛는 걸음(최소 · 최대) · 마흔 걸음 = 100m · 승률 기록 보고 맞춤 */
  bak:{t:[1.0,1.3],hit:[.5,.6]},  /* 박 터뜨리기: 사장님이 한 번 던지는 사이(초 · 최소 최대) · 맞히는 비율(판마다 그 안에서) · 여섯 번에 박 ≈ 12초 · 사람 손(한 번 1.3초 · 60%)과 비슷 · 승률 기록 보고 맞춤 */
  gul:[.99,.97,.95,.92,.88,.84],  /* 굴렁쇠: 사장님이 10m 칸마다(60m 골목 · 여섯 칸) 실수 없이 지나는 비율 · 승률 기록 보고 맞춤 */
  ball:{r:[4.2,5.2],ok:[.86,.93]},
  brick:{miss:[.14,.20]},
  pong:{err:[.035,.045]},
  rope:{target:[15,40]},
  jokgu:{err:[.07,.09]},
  badminton:{err:[.012,.018]},  /* 배드민턴: 사장님 실수 바탕(최소 · 최대) · 시안 v0.5 대표 「2단계 더」 반영 · 승률 기록 보고 맞춤 */  /* 족구: 사장님 실수 바탕(최소 · 최대) · 대표 261208 「20% 더」 반영 · 승률 기록 보고 맞춤 */  /* 줄넘기: 사장님이 넘다가 걸리는 수(최소 · 최대) · 사람은 보통 20~50개 · 승률 기록 보고 맞춤 */
  pk:{react:[.12,.18],save:[.72,.78]},  /* 승부차기: 사장님 골키퍼가 공을 보고 가는 비율 · 같은 쪽으로 날았을 때 막는 비율(최소 · 최대) · 위 구석은 못 막음 · 승률 기록 보고 맞춤 */  /* 탁구: 사장님이 공 받으러 갈 때 어긋나는 폭(탁구대 너비의 몫 · 최소 · 최대) · 오래 주고받을수록 조금씩 커짐 · 승률 기록 보고 맞춤 */  /* 벽돌깨기: 사장님이 공을 받으러 갈 때 놓치는 비율(최소 · 최대) · 공 세 개 · 1분 · 승률 기록 보고 맞춤 */  /* 공 굴리기: 사장님이 1초에 미는 횟수(최소 · 최대) · 쏠린 반대쪽을 맞게 누르는 비율 · 서른 번 = 30m · 승률 기록 보고 맞춤 */
  chil:{t:[[45,85],[75,135]]},  /* 칠교놀이: 사장님이 다 맞추는 데 걸리는 초(쉬운 모양 · 어려운 모양 · 최소 · 최대) · 승률 기록 보고 맞춤 */
  blk:{err:[.28,.40]},  /* 돌담 쌓기(261211 블록 맞추기 바꿈): 사장님이 좋은 자리 대신 아무 자리에 놓는 비율(최소 · 최대) · 1분 · 승률 기록 보고 맞춤 */
  gomu:[.99,.98,.96,.93,.89,.84],  /* 고무줄놀이: 사장님이 단마다(발목 · 무릎 · 허벅지 · 허리 · 가슴 · 머리) 한 박을 맞히는 비율 · 한 단 = 여덟 박 · 승률 기록 보고 맞춤 */
  yut:{in:.9,smart:.85}  /* 윷놀이: 사장님이 초록 안에서 떼는 비율(나머지는 낙) · 말 고를 때 좋은 수를 두는 비율 */
  };
(function(){ function pick(){ BOSS.cur=Math.max(1,Math.min(2,BOSS.lv+(Math.random()*2-1)*BOSS.sway)); } pick(); BOSS.pick=pick;
  document.addEventListener('click',function(e){ var b=e.target&&e.target.closest&&e.target.closest('button[data-a=new]'); if(b) pick(); },true); })();
/* 세기 표(하수 · 중수 · 고수 세 값)에서 지금 사장님 값 고르기 — 중수(1) 자리는 그 판 컨디션(1~2)으로 사이 값을 씀 */
window.bossV=function(arr,L){ if(L!==1||!BOSS.cur) return arr[L]; var x=BOSS.cur, i=Math.min(arr.length-2,Math.floor(x)), f=x-i; return arr[i]+(arr[i+1]-arr[i])*f; };
/* 좌우 점수 기둥 (261122 v5) — 나·내 편 = 왼쪽 파랑, 사장님·친구 = 오른쪽 빨강. 위 점수줄(.vs)의 이름·점수를 옮겨 보이고 그 줄은 숨김. 차례인 쪽이 진하게 */
(function(){
  var d=document, st=null, W=null, LAB='', RN='';
  function opp(){ if(RN) return RN; if(window.__naTwo) return '친구'; var s=d.querySelector('.shopN'); return (s&&s.textContent.trim()?s.textContent.trim():'다복')+' 사장님'; }
  function init(){ if(st) return st;
    var css=d.createElement('style');   /* 270101 사람 이름은 빨간 글씨로 쓰지 않음(지적 125 · 222) */
    css.textContent='.hd.b small,.mark.b,.bub.b,.vs .b,.vs .p.b span,.jgtot .b b,.ynres.b b,.pkdots .b b,.sbc.dn.b,.kgh.op span,.ynrow>span.now.b,.bnsc .b.now,.word.lose{color:#1D2433!important}.say em{color:#1D2433!important;background:linear-gradient(transparent 62%,#FFE08A 62%)}.nside{position:fixed;top:10px;bottom:calc(66px + env(safe-area-inset-bottom,0px));width:32px;z-index:20;border-radius:12px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 0;pointer-events:none;font-family:"Noto Sans KR",system-ui,sans-serif;transition:background .2s,color .2s}'
     +'.nside.l{left:2px;background:#E4EBFB;color:#2457D6}.nside.r{right:2px;background:#FBE4E5;color:#1D2433}'
     +'.nside.l.on{background:#2457D6;color:#fff}.nside.r.on{background:#E1262D;color:#fff}'
     +'.nside .nm{writing-mode:vertical-rl;font-weight:800;font-size:11px;letter-spacing:.06em;max-height:34%;overflow:hidden;white-space:nowrap}'
     +'.nside .sc{font-weight:900;font-size:19px;line-height:1;font-variant-numeric:tabular-nums}.nside .sc:empty{display:none}'
     +'.nside .un{font-weight:800;font-size:11px;line-height:1;margin-top:-3px}.nside .ex{font-weight:800;font-size:11px;line-height:1;opacity:.85}'
     +'.nside .tn{margin-top:auto;writing-mode:vertical-rl;font-weight:900;font-size:12px;letter-spacing:.1em;opacity:0}.nside.on .tn{opacity:1}'
     +'body.nside-on{padding-left:38px!important;padding-right:38px!important}body.ncard-on .nside{display:none}'
     +'.act .spd>span{display:none!important}.act .spd button{white-space:nowrap}'
     +'.nside-hide{display:none!important}.vs.nside-mid{grid-template-columns:1fr!important}.vs.nside-mid .p{display:none!important}';
    if(window.NORI_A){ css.textContent+='.nside{bottom:auto;width:26px;border-radius:13px;padding:7px 0;gap:4px;overflow:hidden}'
      +'.nside.l{left:7px;background:#E6EDFC;color:#2F64E0}.nside.r{right:7px;background:#FCE8E8;color:#1D2433}.nside.l.on{background:#2F64E0;color:#fff}.nside.r.on{background:#E04848;color:#fff}'
      +'.nside .nm{font-size:10.5px}.nside .sc{font-size:16px}.nside .un{font-size:10px;margin-top:-2px}.nside .ex{font-size:10px}'
      +'.nside .tn{margin-top:4px;font-size:10px;letter-spacing:.06em}.nside .bat{position:relative;margin-top:auto;width:10px;flex:0 0 40%;border-radius:6px;background:rgba(255,255,255,.8);overflow:hidden}'
      +'.nside .bat i{position:absolute;left:0;right:0;bottom:0;height:0;border-radius:4px;transition:height .06s linear}.nside.l .bat i{background:#2F64E0}.nside.r .bat i{background:#E04848}.nside.on .bat i{background:#FFC21A}'
      +'.nside.na-gone{visibility:hidden}.nside .bat .gz{position:absolute;left:0;right:0;background:rgba(46,158,79,.55);display:none;z-index:1;border-radius:3px}.nside .bat i{z-index:0}'; }
    d.head.appendChild(css);
    function col(c){ var e=d.createElement('div'); e.className='nside '+c; e.innerHTML='<span class="nm"></span><b class="sc"></b><span class="un"></span><span class="ex"></span><span class="tn"></span>'+(window.NORI_A?'<div class="bat"><b class="gz"></b><i></i></div>':''); d.body.appendChild(e); return e; }
    st={l:col('l'),r:col('r')}; d.body.classList.add('nside-on');
    if(window.NORI_A){ setInterval(align,400); }
    var mo=new MutationObserver(function(){ paint(); });
    [].slice.call(d.querySelectorAll('.vs,#aC1,#aC2,#cnt')).forEach(function(v){ mo.observe(v,{childList:true,subtree:true,characterData:true}); });
    window.addEventListener('resize',paint); window.addEventListener('resize',align);
    return st; }
  /* A: 기둥은 놀이판 높이만큼만 · 놀이판 양옆에 붙임 (모든 놀이 같은 너비) */
  function board(){ var L=[].slice.call(d.querySelectorAll('.na-penl .na-pens')).concat([].slice.call(d.querySelectorAll(window.NORI_BOARD||'.board'))); for(var i=0;i<L.length;i++){ var rr=L[i].getBoundingClientRect(); if(rr.height>20&&rr.width>20) return L[i]; } return null; }
  function align(){ if(!st||!window.NORI_A) return; var b=board(), r=b&&b.getBoundingClientRect();
    if(!r||!r.height){ st.l.classList.add('na-gone'); st.r.classList.add('na-gone'); return; } st.l.classList.remove('na-gone'); st.r.classList.remove('na-gone');
    [st.l,st.r].forEach(function(c){ c.style.top=r.top+'px'; c.style.height=r.height+'px'; });
    st.l.style.left=Math.max(2,r.left-26-6)+'px'; st.r.style.right='auto'; st.r.style.left=Math.min(innerWidth-28,r.right+6)+'px'; }
  var OVR={l:null,r:null};
  function q(el,s){ return el?el.querySelector(s):null; }
  function part(c,side,def){
    var nm=q(side,'span'), em=q(side,'em'), t=em?em.textContent:'', main=t.split('·')[0].trim(), ex=(t.split('·')[1]||'').trim(), m=main.match(/(-?\d+)\s*([^\d\s]*)\s*$/);
    c.querySelector('.nm').textContent=nm?nm.textContent:def;
    var U={rp:'승',mj:'승',br:'승',hj:'알'}, hk=window.__nhere?window.__nhere():'';
    setSc(c, m?m[1]:'', m?(m[2]||U[hk]||''):'');
    c.querySelector('.ex').textContent=ex; }
  function setSc(c,v,u){ var e=c.querySelector('.sc'); e.textContent=v; e.style.fontSize=(String(v).length>=3?'14px':(String(v).length===2?'17px':'19px')); c.querySelector('.un').textContent=v===''?'':u; }
  function txt(id){ var e=d.getElementById(id); return e&&e.offsetParent!==null?e.textContent:null; }
  function paint(){ if(!st) return;
    var v=[].slice.call(d.querySelectorAll('.vs')).filter(function(x){ return x.offsetParent!==null||x.classList.contains('nside-hide'); });
    var vis=null; v.forEach(function(x){ var p=x.closest('.pane,.panel,[role=tabpanel]'); if(!p||p.offsetParent!==null){ vis=vis||x; } });
    if(vis){ var mid=q(vis,'.mid'); if(mid){ vis.classList.add('nside-mid'); } else { vis.classList.add('nside-hide'); }
      part(st.l,q(vis,'.a'),'나'); part(st.r,q(vis,'.b'),opp()); }
    else if(txt('aC1')!==null){ st.l.querySelector('.nm').textContent='나'; st.r.querySelector('.nm').textContent=opp(); setSc(st.l,txt('aC1'),'알'); setSc(st.r,txt('aC2')||'','알'); st.l.querySelector('.ex').textContent=''; st.r.querySelector('.ex').textContent=''; }
    else if(txt('cnt')!==null){ var mm=(txt('cnt')||'').match(/(\d+)/); st.l.querySelector('.nm').textContent='나'; st.r.querySelector('.nm').textContent=opp(); setSc(st.l,mm?mm[1]:'','장'); setSc(st.r,'',''); st.l.querySelector('.ex').textContent=''; st.r.querySelector('.ex').textContent=''; }
    else { st.l.querySelector('.nm').textContent='나'; st.r.querySelector('.nm').textContent=opp(); ['sc','un','ex'].forEach(function(k){ st.l.querySelector('.'+k).textContent=''; st.r.querySelector('.'+k).textContent=''; }); }
    st.l.classList.toggle('on',OVR.l!=null?OVR.l:W===0); st.r.classList.toggle('on',OVR.r!=null?OVR.r:W===1); align();
    st.l.querySelector('.tn').textContent=W===0?(LAB||'내 차례'):''; st.r.querySelector('.tn').textContent=W===1?(LAB||'상대 차례'):''; }
  window.noriSide=function(w,lab){ init(); W=(w===0||w===1)?w:null; LAB=lab||''; if(W===1&&LAB&&!/^내 /.test(LAB)){ RN=LAB.replace(/\s*차례$/,''); } paint(); };
  window.noriSideInit=function(){ init(); paint(); };
  /* 벌칙 · 힘: 기둥 불 · 배터리 (on:null 이면 차례 표시로 되돌림) */
  window.noriCol=function(s,o){ init(); var c=st[s]; if(!c) return; if('on' in o){ OVR[s]=o.on; paint(); } if('pw' in o){ var i=c.querySelector('.bat i'); if(i) i.style.height=Math.max(0,Math.min(1,o.pw||0))*100+'%'; }
    if('good' in o){ var gz=c.querySelector('.bat .gz'); if(gz){ if(o.good){ gz.style.display='block'; gz.style.bottom=(o.good[0]*100)+'%'; gz.style.height=((o.good[1]-o.good[0])*100)+'%'; } else { gz.style.display='none'; } } } };
})();
window.noriNav=function(o){
  /* 261122 v5 — 아래 막대 「놀이 방법 · 그때 그 놀이(홈, 가운데) · 새 판」, 「다른 놀이」 창 없앰. 끝 화면: 선물 받기 · 이야기방에 남기기 · 다시 하기 · 그때 그 놀이(홈) */
  var HOME='https://www.loveflow.ai.kr/nori/';
  /* 남기기 방 (v3.12 · 서버 v9): 바깥 화면 NORI_ROOM(서버 info.room)을 그때그때 읽음 · 초대 링크를 여기 적지 않음 · 비면 「이야기방에 올리기」 단추를 감춤 */
  function STORY(){ try{ if(window.parent&&window.parent!==window&&('NORI_ROOM' in window.parent)) return window.parent.NORI_ROOM||''; }catch(e){} return window.NORI_ROOM||''; }
  var RULE={plane:'비행기를 접고, 뒤로 당겼다 놓아 날려요. 세 번씩 날려 가장 멀리 간 쪽이 이겨요.',
    skip:'납작한 돌을 골라 뒤로 당겼다 놓아요. 물 위에서 많이 튄 쪽이 이겨요.',
    jachi:'한 번 눌러 알을 튀기고, 초록 고리일 때 다시 눌러 쳐요. 멀리 보낸 쪽이 이겨요.',
    top:'끈을 당겨 팽이를 돌리고, 고리가 초록일 때 눌러 쳐 줘요. 오래 버틴 쪽이 이겨요.',
    biseok:'뒤로 당겼다 놓아 비석을 맞혀 쓰러뜨려요. 먼저 5단까지 깨거나 더 많이 깬 쪽이 이겨요.',
    disc:'뒤로 당겼다 놓아 원반을 과녁 가운데로 던져요. 점수가 높은 쪽이 이겨요.',
    ttang:'돌을 세 번 튕겨 한 바퀴 돌아 집으로 오면 그만큼 내 땅이 돼요. 땅이 넓은 쪽이 이겨요.',
    jjim:'공이 동그라미 한가운데 올 때 눌러 주먹으로 쳐요. 홈까지 많이 들어온 쪽이 이겨요.',
    tower:'토막을 길이 방향으로 살살 밀어 빼서 맨 위에 올려요. 탑을 돌려 가며 받침이 남는 토막을 고르고, 무너뜨리는 쪽이 져요.',
    pipe:'벽 아래 빛나는 노란 곳을 지날 때 버튼을 누르고 있으면 힘이 모여요. 하늘로 솟으면 다시 누르고 있다가, 한 바퀴 돌면 내려오기 전에 손을 떼요.',
    tramp:'판에 닿을 때 「뛰기」 버튼을 눌러 점점 높이 뛰어요. 3m 넘게 뜨면 「돌기」 버튼이 켜져요. 누르고 있는 동안 돌고, 한 바퀴 돌면 내려오기 전에 손을 떼요.',
    neol:'널에 내려앉을 때 「뛰기」 버튼을 누르면 짝꿍이 높이 뜨고, 짝꿍이 내려올 때 내가 더 높이 솟아요. 3m 넘게 뜨면 「돌기」 버튼을 누르고 있다가 한 바퀴 돌면 손을 떼요.',
    swing:'그네가 맨 아래를 지날 때 「구르기」 버튼을 눌러 점점 높이 올라요. 앞으로 올라 발이 방울에 닿을 때 「차기」 버튼을 눌러요. 높은 방울일수록 점수가 많아요.',
    vault:'구름판을 밟을 때 「뛰기」 버튼을 눌러 높이 뛰어요. 뜀틀을 넘으면 「돌기」 버튼을 누르고 있다가 매트에 닿기 전에 손을 떼요.',
    sled:'「속도」 버튼을 누르고 있으면 빨라져요. 빛나는 둔덕 꼭대기에서 손을 뗐다가 다시 누르면 하늘로 떠요. 하늘에서 「돌기」 버튼을 누르고 있다가 눈에 닿기 전에 손을 떼요.',
    rope:'줄이 발밑으로 올 때 「뛰기」 버튼을 눌러요. 다섯 번 넘으면 「돌기」 버튼이 켜져요. 줄이 오기 조금 전에 누르면 높이 뛰며 한 바퀴 돌아요. 줄은 점점 빨라져요.',
    bob:'출발할 때 동그라미가 닿을 때마다 「밀기」 버튼을 눌러요. 길이 굽는 쪽으로 「왼쪽」 또는 「오른쪽」 버튼을 누르고, 「속도」 버튼을 누르고 있으면 빨라져요.',
    srace:'「출발!」 소리에 맞춰 「출발」 버튼을 눌러요. 길이 굽는 쪽으로 「왼쪽」 또는 「오른쪽」 버튼을 누르고, 「속도」 버튼을 누르고 있으면 빨라져요. 먼저 도착하면 그 판을 이겨요.',
    dive:'준비되면 버튼을 눌러 시작해요. 동그라미가 겹칠 때 구르기 버튼을 누르면 높이 뛰어요. 떨어지는 동안 뒤로 돌기 또는 앞으로 돌기 버튼을 누르고 있으면 돌아요. 물에 닿기 조금 전에 입수 버튼을 눌러요. 높이 뛰기 100점까지, 한 바퀴 50점, 입수 200점까지예요.',
    bike:'페달 버튼을 누른 채 「왼쪽」 또는 「오른쪽」 버튼으로 운전해요. 굽은 길에서 벗어나면 매트에 데구루루 굴러요. 언덕에서 날아오르면 왼쪽 또는 오른쪽 버튼을 한 번 눌러 공중에서 한 바퀴 돌아요. 홍시 20점, 한 바퀴 30점, 1m 날 때마다 5점, 먼저 도착하면 100점이에요.',
    flume:'「왼쪽」 또는 「오른쪽」 버튼으로 별 쪽으로 가면서 「속도」 버튼을 같이 눌러요. 별은 10점, 속도 버튼을 누르는 동안에는 20점이에요. 폭포에서 떨어질 때 속도 버튼을 누른 만큼 300점까지, 먼저 도착하면 100점이에요.',
    viking:'배가 내려갈 때 「밀기」 버튼을, 꼭대기에서는 「만세」 버튼을 누르고 있어요. 많이 밀수록 더 크게 흔들려요. 누른 만큼 한 번에 50점까지, 점수가 높은 쪽이 이겨요.',
    coaster:'내리막과 회전이 시작되면 「만세」 버튼을 누르고 끝날 때까지 손을 떼지 않아요. 굽은 길에서는 굽는 쪽으로 「왼쪽」 또는 「오른쪽」 버튼을 누르고 있어요. 누른 만큼 한 곳에 100점, 점수가 높은 쪽이 이겨요.',
    slalom:'「출발!」 소리에 맞춰 「출발」 버튼을 눌러요. 노란 화살표가 있는 깃발 문 쪽으로 「왼쪽」 또는 「오른쪽」 버튼을 눌러요. 문을 놓치면 0.5초가 더해져요. 「속도」 버튼을 누르고 있으면 빨라져요.',
    ski:'점프대 끝에서 맞춰 꾹 누르면 더 높이 솟아요. 누르는 동안 몸을 숙여 바람을 타고, 땅에 닿기 전에 손을 떼야 바르게 내려요. 세 번씩 뛰어 더 멀리 간 쪽이 이겨요.',
    board:'점프대 끝에서 맞춰 꾹 누르면 더 높이 떠요. 누르는 동안 빙글빙글 돌고 손을 떼면 바르게 서서 착지해요. 세 번씩 뛰어 점수가 높은 쪽이 이겨요.',
    kite:'풀기를 꾹 눌러 연을 높이 띄우고, 가고 싶은 쪽 하늘을 누른 채 감기를 꾹 눌러 연을 달려가게 해요. 줄이 걸리면 계속 풀거나 감아 상대 줄을 끊으면 이겨요.',
    om:'가로·세로·대각선 어느 쪽이든 내 돌 다섯 개를 먼저 한 줄로 이으면 이겨요. 한 수 무르기는 세 번까지 돼요.',
    ak:'내 알을 손가락으로 끌었다 놓아 튕겨요. 상대 알을 판 밖으로 쳐내고, 상대 알을 먼저 다 떨어뜨리면 이겨요.',
    rd:'서로 딱지를 한 장씩 내요. 정한 기준(글자 많기 · 숫자 높기)으로 센 쪽이 딱지를 가져가고, 다섯 판 뒤 많이 딴 사람이 이겨요.'};
  var framed=false; try{ framed=window.parent!==window; }catch(e){ framed=true; }
  function goHome(){ if(framed){ try{ window.parent.postMessage('nori-close','*'); return; }catch(e2){} } try{ window.open(HOME,'_top'); }catch(e3){ location.href=HOME; } }
  /* 나가기 확인 창이 떠 있는 동안 놀이를 멈춤 (마케-1230-01 ⑧ · 261230): 그리기 · 정한 때에 도는 일 · 놀이 시계 · 소리 */
  var nPause=(function(){ var on=false,q=[],t0=0,off=0,AL=[],W=window; if(W.__nPause) return W.__nPause;
    var raf=W.requestAnimationFrame.bind(W), st=W.setTimeout.bind(W), si=W.setInterval.bind(W), pn=W.performance&&performance.now?performance.now.bind(performance):null;
    if(pn){ try{ performance.now=function(){ return (on?t0:pn())-off; }; }catch(e){} }
    W.requestAnimationFrame=function(f){ return raf(function(t){ if(on) q.push(function(){ W.requestAnimationFrame(f); }); else f(t-off); }); };
    W.setTimeout=function(f,ms){ if(typeof f!=='function') return st(f,ms); var a=[].slice.call(arguments,2); return st(function(){ if(on) q.push(function(){ f.apply(W,a); }); else f.apply(W,a); },ms); };
    W.setInterval=function(f,ms){ if(typeof f!=='function') return si(f,ms); var a=[].slice.call(arguments,2); return si(function(){ if(!on) f.apply(W,a); },ms); };
    ['AudioContext','webkitAudioContext'].forEach(function(n){ var A=W[n]; if(!A) return; var B=function(o){ var c=o===undefined?new A():new A(o); AL.push(c); return c; }; B.prototype=A.prototype; try{ W[n]=B; }catch(e){} });
    return W.__nPause=function(v){ v=!!v; if(v===on) return; if(v){ t0=pn?pn():0; on=true; AL.forEach(function(c){ if(c.state==='running'){ c.__np=1; c.suspend(); } }); }
      else { on=false; if(pn) off+=pn()-t0; AL.forEach(function(c){ if(c.__np){ c.__np=0; c.resume(); } }); var k=q; q=[]; k.forEach(function(g){ try{ g(); }catch(e){ st(function(){ throw e; },0); } }); } }; })();
  /* 나가기 확인 창 (v0.2 6장 4 · 3장 4 · 대표 승인 261124) — 판이 진행 중일 때만 · 「취소 / 나가기」 */
  window.noriAskExit=function(){ if(document.getElementById('nExit')) return; var o=document.createElement('div'); o.id='nExit';
    o.style.cssText='position:fixed;inset:0;z-index:95;background:rgba(46,58,70,.35);display:flex;align-items:center;justify-content:center;font-family:"Noto Sans KR",system-ui,sans-serif';
    o.innerHTML='<div style="background:#fff;border-radius:20px;padding:20px 16px 14px;width:min(300px,86vw);text-align:center"><b style="font-size:17px;color:#2E3A46">놀이에서 나갈까요?</b><p style="margin:8px 0 14px;font-size:14px;line-height:1.6;color:#4A525C">나가면 진행 중인 판은 처음부터 다시 시작해요.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><button type="button" data-x="no" style="min-height:48px;border:0;border-radius:14px;background:#F4EEE4;font:800 15px \'Noto Sans KR\',sans-serif;color:#2E3A46;cursor:pointer">취소</button><button type="button" data-x="go" style="min-height:48px;border:0;border-radius:14px;background:#1E4A76;font:800 15px \'Noto Sans KR\',sans-serif;color:#fff;cursor:pointer">나가기</button></div></div>';
    document.body.appendChild(o); nPause(true); o.addEventListener('click',function(e){ var b=e.target.closest('[data-x]'); if(!b&&e.target!==o) return; var go=b&&b.getAttribute('data-x')==='go'; o.remove(); nPause(false); if(go){ window.__noriPlaying=false; goHome(); } }); };
  function goStory(){ var S=STORY(); if(!S) return; if(framed){ try{ window.parent.postMessage({nori:'story'},'*'); return; }catch(e){} } try{ window.open(S,'_blank'); }catch(e2){ location.href=S; } }
  window.noriHome=goHome;
  var css=document.createElement('style');
  css.textContent='.nbar{position:fixed;left:0;right:0;bottom:0;z-index:40;display:flex;justify-content:center;background:rgba(22,24,29,.96);padding:6px 10px calc(6px + env(safe-area-inset-bottom,0px))}'
   +'.nbar>div{width:100%;max-width:480px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}'
   +'.nbar button{font:inherit;font-family:"Noto Sans KR",system-ui,sans-serif;font-size:14px;font-weight:800;color:#fff;background:rgba(255,255,255,.1);border:0;border-radius:12px;min-height:44px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}'
   +'.nbar button svg{width:18px;height:18px;fill:none;stroke:#FFC21A;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}'
   +'.nbar button.home{background:#FFC21A;color:#16181D;font-family:"Song Myung",serif;font-weight:400;font-size:15px;letter-spacing:-.03em;white-space:nowrap;gap:4px;padding:0 4px}'
   +'.nbar button.home svg{stroke:#16181D}'
   +'.nrule{position:fixed;inset:0;z-index:45;background:rgba(22,24,29,.55);display:none;align-items:flex-end;justify-content:center}.nrule.on{display:flex}'
   +'.nrule>div{width:100%;max-width:480px;background:#FFF8E6;border-radius:22px 22px 0 0;padding:20px 18px calc(84px + env(safe-area-inset-bottom,0px));font-family:"Noto Sans KR",system-ui,sans-serif}'
   +'.nrule h3{margin:0 0 10px;text-align:center;font-family:"Song Myung",serif;font-weight:400;font-size:24px;color:#1B1A1F}.nrule p{margin:0 0 16px;font-size:16px;line-height:1.6;color:#1B1A1F;word-break:keep-all}'
   +'.nrule button{width:100%;min-height:48px;border:0;border-radius:14px;background:#16181D;color:#fff;font:800 16px "Noto Sans KR",sans-serif}'
   +'body{padding-bottom:calc(60px + env(safe-area-inset-bottom,0px));padding-left:16px!important;padding-right:16px!important}body.nside-on{padding-left:38px!important;padding-right:38px!important}';
  if(window.NORI_A){ css.textContent+='.nbar{background:#fff;padding:6px 8px calc(8px + env(safe-area-inset-bottom,0px))}.nbar>div{grid-template-columns:1fr 1.15fr 1fr}'
     +'.nbar button{background:transparent;color:#7A6E55;font-size:11.5px;flex-direction:column;gap:2px;min-height:48px}.nbar button svg{width:21px;height:21px;stroke:currentColor;stroke-width:2}'
     +'.nbar button.home{background:#FFC21A;color:#1C1D21}.nbar button.home svg{width:26px;height:26px;stroke:#1C1D21}'
     +'body{padding-bottom:calc(62px + env(safe-area-inset-bottom,0px))}'
     +'.nrule{background:rgba(28,29,33,.3);z-index:72}.nrule>div{background:#fff;border-radius:24px 24px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom,0px))}.nrule h3{font-family:"Noto Sans KR",sans-serif;font-weight:900;font-size:17px}.nrule p{font-size:15px}.nrule button{background:#F6F1E6;color:#1C1D21}'; }
  document.head.appendChild(css);
  var IH='<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7M6 9.5V20h12V9.5M10 20v-6h4v6"/></svg>';
  var bar=document.createElement('div'); bar.className='nbar';
  if(window.NORI_A){ bar.innerHTML='<div><button type="button" data-a="help"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6M12 17h.01"/></svg><span>놀이 방법</span></button>'
    +'<button type="button" data-a="list" class="home" aria-label="그때 그 놀이 처음 화면">'+IH+'</button>'
    +'<button type="button" data-a="new"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg><span>다시 하기</span></button></div>'; } else
  bar.innerHTML='<div><button type="button" data-a="help"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.6M12 17h.01"/></svg>놀이 방법</button>'
    +'<button type="button" data-a="list" class="home">'+IH+'그때 그 놀이</button>'
    +'<button type="button" data-a="new"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v5h5"/></svg>새 판</button></div>';
  document.body.appendChild(bar);
  var rs=document.createElement('div'); rs.className='nrule'; rs.setAttribute('role','dialog'); document.body.appendChild(rs);
  function vis(el){ return el&&el.offsetParent!==null; }
  function help(){
    if(o.onHelp){ o.onHelp(); return; }
    var c=[document.getElementById('helpBtn')].concat([].slice.call(document.querySelectorAll('.hb'))).filter(Boolean);
    for(var i=0;i<c.length;i++){ var p=c[i].closest('.pane,[role=tabpanel]'); if(!p||p.offsetParent!==null){ c[i].click(); return; } }
    var t=RULE[o.here&&o.here()]||'운영하는 분 또는 친구와 번갈아 겨뤄요.';
    rs.innerHTML='<div><h3>놀이 방법</h3><p>'+t+'</p><button type="button">알겠어요</button></div>'; rs.classList.add('on'); }
  rs.addEventListener('click',function(e){ if(e.target===rs||e.target.tagName==='BUTTON'){ rs.classList.remove('on'); } });
  bar.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; var a=b.getAttribute('data-a');
    if(a==='list'){ if(window.__noriPlaying&&!cd.classList.contains('on')) noriAskExit(); else goHome(); } else if(a==='help'){ help(); } else if(a==='new'){ if(cd.classList.contains('on')) return; if(o.onNew) o.onNew(); } });
  if(window.noriSideInit){ noriSideInit(); }
  window.__nhere=o.here;
  [300,1200].forEach(function(ms){ setTimeout(function(){ try{ window.dispatchEvent(new Event('resize')); }catch(e){} },ms); });
  /* ── 단추 한 벌 (261122 v6): 놀이 안 「? · 놀이 방법 · 새 판」과 옛 끝 화면은 숨기고 아래 막대 · 결과 카드만 ── */
  var hide=document.createElement('style');
  hide.textContent='#helpBtn,.hb,#pNew,#bNew,#oNew,#aNew,#pCard,#bCard,.done{display:none!important}#oRow{grid-template-columns:1fr!important}.act{grid-template-columns:1fr!important}'
   +'.ncard{position:fixed;left:0;right:0;top:0;bottom:calc(56px + env(safe-area-inset-bottom,0px));z-index:30;background:#FFF8E6;overflow:auto;padding:12px 14px 14px;display:none;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1B1A1F}.ncard.on{display:block}'
   +'.ncard .cd{max-width:440px;margin:0 auto;background:#fff;border-radius:18px;padding:12px}'
   +'.ncard .hd{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:12px;color:#6B5A30;font-weight:700}.ncard .hd b{color:#16181D;font-size:15px}'
   +'.ncard .gn{margin:2px 0 0;font-size:13px;font-weight:800;color:#6B5A30}'
   +'.ncard .ph{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;margin:10px 0;height:clamp(130px,24vh,220px);border-radius:14px;background:#EFEAE0;color:#8A7A50;font-weight:800;font-size:15px;overflow:hidden;cursor:pointer}'
   +'.ncard .ph i{font-style:normal;font-size:36px;line-height:1}.ncard .ph small{font-size:11.5px;font-weight:700}'
   +'.ncard .ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:none}.ncard .ph.has img{display:block}.ncard .ph input{position:absolute;opacity:0;width:1px;height:1px}'
   +'.ncard .ph .re{position:absolute;right:8px;bottom:8px;background:rgba(22,24,29,.75);color:#fff;font-size:12px;padding:5px 9px;border-radius:10px;display:none}.ncard .ph.has .re{display:block}'
   +'.ncard .sc{display:grid;grid-template-columns:1fr auto 1fr;align-items:end;text-align:center}.ncard .sc .a{color:#2457D6}.ncard .sc .b{color:#C75B0A}.ncard .sc .b small{color:#1D2433!important}'
   +'.ncard .sc em{display:block;font-style:normal;font-size:34px;font-weight:900;line-height:1.05;font-variant-numeric:tabular-nums}.ncard .sc em u{text-decoration:none;font-size:15px;margin-left:2px}'
   +'.ncard .sc small{font-size:12.5px;font-weight:800}.ncard .sc .c{font-size:26px;color:#B9A67A;font-weight:900;padding-bottom:22px}'
   +'.ncard .big{text-align:center;font-size:30px;font-weight:900;margin:6px 0}'
   +'.ncard .res{text-align:center;font-size:20px;font-weight:900;margin:4px 0 8px}.ncard .res.win{color:#E1262D}.ncard .res.lose{color:#4B4F58}.ncard .res.draw{color:#6B5A30}'
   +'.ncard .memo{width:100%;border:0;border-radius:10px;background:#F6F2E8;padding:10px;font:600 14.5px "Noto Sans KR",sans-serif;color:#1B1A1F}.ncard .memo::placeholder{color:#A8996F}.ncard .memo:focus{outline:none;background:#EFE6D2}'
   +'.ncard .ft{display:flex;justify-content:space-between;font-size:11.5px;color:#8A7A50;margin-top:8px}.ncard .ft b{color:#16181D;letter-spacing:.08em}'
   +'.ncard .lure{max-width:440px;margin:8px auto 0;text-align:center;font-size:13.5px;color:#4B4F58}.ncard .lure b{color:#E1262D}'
   +'.ncard .nlinks{display:flex!important;justify-content:center;gap:4px;margin:6px 0 0;flex-wrap:wrap}.ncard .nlinks button{background:none!important;border:0!important;box-shadow:none!important;min-height:48px;padding:0 12px;font:700 14px "Noto Sans KR",sans-serif;color:#7A6E55;cursor:pointer}.ncard .nlinks button:active{color:#1C1D21}.ncard .nlinks a{display:inline-flex;align-items:center;min-height:48px;padding:0 12px;font:800 14px "Noto Sans KR",sans-serif;color:#1E4A76;text-decoration:none}'
   +'.ncard .bt2{max-width:440px;margin:0 auto}.ncard .bt2 button{display:flex;align-items:center;justify-content:center;width:100%;border:0;border-radius:14px;min-height:48px;font:800 16px "Noto Sans KR",sans-serif;margin-top:8px;cursor:pointer}'
   +'.ncard .bt2 .gift{background:#E1262D;color:#fff;font-size:17px}.ncard .bt2 .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ncard .bt2 .row button{background:#EFEAE0;color:#1B1A1F;font-size:14.5px}'
   +'.ncard .tip{max-width:440px;margin:8px auto 0;font-size:11.5px;color:#8A7A50;text-align:center;line-height:1.5}';
  if(window.NORI_A){ hide.textContent+='.ncard{top:calc(48px + env(safe-area-inset-top,0px));bottom:calc(62px + env(safe-area-inset-bottom,0px));color:#1C1D21}'
     +'.ncard{padding-top:10px}.ncard .ph{height:clamp(96px,19vh,200px)!important;margin:8px 0}.ncard .sc em{font-size:30px}.ncard .res{font-size:18px;margin:2px 0 6px}.ncard .lure{margin-top:6px;font-size:12.5px}.ncard .bt2 button{min-height:46px;margin-top:6px}.ncard .hd{color:#7A6E55}.ncard .gn{color:#7A6E55}.ncard .ph{background:#F6F1E6;color:#7A6E55}.ncard .sc .a{color:#2F64E0}.ncard .sc .b{color:#C75B0A}.ncard .sc .c{color:#C9BFA8}'
     +'.ncard .res.win{color:#E04848}.ncard .res.lose{color:#7A6E55}.ncard .memo{background:#F6F1E6}.ncard .ft{color:#7A6E55}'
     +'.ncard .mq{font-size:13.5px;font-weight:800;color:#7A3520;margin:4px 2px 6px;text-align:center;word-break:keep-all}.ncard .row.nmemo[hidden],.ncard .tip.nmemo[hidden]{display:none!important}'
     +'.ncard .lure{color:#7A6E55}.ncard .lure b{color:#E04848}.ncard .bt2 .gift{background:#FFC21A;color:#1C1D21;font-weight:900}.ncard .bt2 .row button{background:#F6F1E6;color:#1C1D21}.ncard .tip{color:#9A8E70}'; }
  document.head.appendChild(hide);
  /* 결과에 카드 번호(확인 번호)를 붙여 선물 기록과 맞춰 볼 수 있게 */
  var _nr=window.noriResult;
  if(_nr&&!_nr.__w){ window.noriResult=function(r){ window.__noriPlaying=false; try{ if(r&&!r.card){ r.card='K'+(Date.now()%60466176).toString(36).toUpperCase().padStart(5,'0'); r.t=Date.now(); r.detail=String(r.detail||'')+' · 카드 '+r.card; } }catch(e){} return _nr.apply(this,arguments); }; window.noriResult.__w=1; }
  function esc2(t){ return String(t==null?'':t).replace(/[&<>"]/g,function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]; }); }
  function shop(){ var e=document.querySelector('.shopN'); return e&&e.textContent.trim()?e.textContent.trim():'다복'; }
  function when(t){ var d=new Date(t||Date.now()), W='일월화수목금토'; function p(n){ return (n<10?'0':'')+n; } return d.getFullYear()+'.'+p(d.getMonth()+1)+'.'+p(d.getDate())+' ('+W[d.getDay()]+') '+p(d.getHours())+':'+p(d.getMinutes()); }
  var OUT={win:'이겼어요!',lose:'아쉽게 졌어요',draw:'비겼어요'};
  var cd=document.createElement('div'); cd.className='ncard'; cd.setAttribute('role','dialog'); cd.setAttribute('aria-label','결과 카드'); document.body.appendChild(cd);
  var R=null, photo=null, againBtn=null;
  function outOf(r){ if(r.out) return r.out; return r.win?'win':'lose'; }
  function resText(r){ var o2=outOf(r); if(r.opp==='친구'){ return o2==='draw'?'비겼어요':(o2==='win'?'내가 이겼어요!':'친구 이겼어요!'); } return OUT[o2]; }
  function scoreHTML(r){ var u=r.u?'<u>'+esc2(r.u)+'</u>':'';
    if(r.sc&&r.sc[1]!=null){ return '<div class="sc"><div class="a"><em>'+esc2(r.sc[0])+u+'</em><small>나</small></div><div class="c">:</div><div class="b"><em>'+esc2(r.sc[1])+u+'</em><small>'+esc2(r.opp||'상대')+'</small></div></div>'; }
    if(r.sc){ return '<div class="big">'+esc2(r.detail.split(' · 카드')[0])+'</div>'; }
    return '<div class="big">'+esc2(String(r.detail||'').split(' · 카드')[0])+'</div>'; }
  function openCard(){ var r=window.__noriLast; if(!r){ return; } R=r; photo=null;
    cd.innerHTML='<div class="cd"><div class="hd"><span class="pl" data-plan="paid" hidden></span><b>그때 그 놀이 · '+esc2(shop())+'</b><span>'+when(r.t)+'</span></div><div class="gn">'+esc2((r.gname||'')+(window.__noriBetName?' · '+window.__noriBetName:''))+'</div>'
      +'<div class="ph"><img alt="현장 사진"><i>📷</i>현장 사진 넣기<div class="pb"><label>📷 지금 찍기<input type="file" accept="image/*" capture="environment"></label><label>🖼 앨범에서<input type="file" accept="image/*"></label></div><small>사진은 이 폰 안에서만 결과 사진에 합쳐요 · 서버로 보내지 않아요</small><label class="re">사진 바꾸기<input type="file" accept="image/*"></label></div>'
      +scoreHTML(r)+'<div class="res '+outOf(r)+'">'+esc2(resText(r))+'</div>'
      +(function(){ var T=!(window.noriStoryOff&&noriStoryOff())&&window.NORI_STORY&&window.NORI_STORY[r.game]; return T?'<div class="mq">✏ '+esc2(T.q)+'</div><input class="memo" maxlength="40" placeholder="떠오르는 사람이나 장소를 한 줄로 적어 보세요">':'<input class="memo" maxlength="40" placeholder="✏ 추억 한 줄 (이름 · 전화번호는 빼고 적어 주세요)">'; })()
      +'<div class="ft"><span>확인 번호</span><b>'+esc2(r.card||'')+'</b></div></div>'
      +(noriEdu()||noGift()?'':'<p class="lure">'+esc2(shop())+'에서 준비한 <b>푸짐한 선물</b> 받아가세요</p>')
      +'<div class="bt2">'+(noriEdu()||noGift()?'':'<button type="button" class="gift">선물 받기</button>')+'<div class="row"><button type="button" data-c="save">결과 사진 저장</button><button type="button" data-c="share">공유하기</button></div></div>'
      /* 사랑흐름-놀이-005 (GPT · 총괄 · 261125): 큰 단추는 셋까지 · 「이야기방에 올리기」 「사랑흐름 둘러보기」는 맨 아래 작은 글줄 · 「자서전 둘러보기」 걷음 */
      /* 사랑흐름-총괄-050 (261126 대표 19:11): 놀이 흐름 안에 다른 서비스 칸 두지 않음 → 「사랑흐름 둘러보기」 걷음 (다른 서비스 길은 첫 화면 아래 「함께하는 곳」 · 바닥글) */
      /* v3.14 · 가게 명함 보기 ›(261202 · 총괄 444번 ④): 이 가게 명함이 이어져 있을 때만 · 맨 아래 작은 글줄 · 명함에서 온 손님은 같은 창, 아니면 새 창 */
      +(function(){ var W=window; try{ if(window.parent&&window.parent!==window&&('NORI_CARD' in window.parent)) W=window.parent; }catch(e){} var bk=W.noriCardBack?W.noriCardBack():'', u=bk||W.NORI_CARD||'', st=STORY(); if(!u&&!st) return '';
        return '<p class="nlinks">'+(st?'<button type="button" data-c="story">이야기방에 올리기 ›</button>':'')+(u?'<a class="ncardlk" href="'+esc2(u)+'"'+(bk?' target="_top"':' target="_blank" rel="noopener"')+'>'+esc2(shop())+' 가게 명함 보기 ›</a>':'')+'</p>'; })()
      +(STORY()?'<p class="tip">이야기방에는 저장된 결과 사진을 골라 올려 주세요.</p>':'');
    var ph=cd.querySelector('.ph'), im=ph.querySelector('img');
    im.onload=function(){ photo=im; ph.classList.add('has'); };
    [].forEach.call(ph.querySelectorAll('input[type=file]'),function(inp){ inp.addEventListener('change',function(){ var f=inp.files&&inp.files[0]; if(!f) return; im.src=URL.createObjectURL(f); window.__noriCardPhoto=im.src; }); });   /* v3.43 포도송이 공유에 이 사진을 그대로 씀 */
    window.__noriCardPhoto=window.__noriPhoto||'';
    if(window.__noriPhoto){ im.src=window.__noriPhoto; }
    MEMO_AT=-1; var mi=cd.querySelector('.memo'); if(mi){ mi.addEventListener('input',function(){ }); mi.addEventListener('change',memoKeep); }
    cd.classList.add('on'); document.body.classList.add('ncard-on'); cd.scrollTop=0; setNew(true);
    try{ if(window.SND&&SND.tap){} }catch(e){} }
  /* 「그때 이야기」 한 줄을 이 폰에 적어 둠 (사랑흐름-놀이-003 · 자서전이 나중에 불러옴 · 서버로 보내지 않음) */
  var MEMO_AT=-1;
  function memoKeep(){ try{ var inp=cd.querySelector('.memo'), a=inp?inp.value.trim():'', T=!(window.noriStoryOff&&noriStoryOff())&&window.NORI_STORY&&R&&window.NORI_STORY[R.game]; if(!T) return;
      var L=JSON.parse(localStorage.getItem('lfNoriMemo')||'[]'); if(!Array.isArray(L)) L=[];
      var d=new Date(), at=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2), it={g:T.g,q:T.q,a:a,s:T.n,at:at};
      if(MEMO_AT>=0&&L[MEMO_AT]&&L[MEMO_AT].g===it.g&&L[MEMO_AT].q===it.q){ if(a) L[MEMO_AT]=it; else { L.splice(MEMO_AT,1); MEMO_AT=-1; } }
      else if(a){ L.push(it); while(L.length>50) L.shift(); MEMO_AT=L.length-1; }
      localStorage.setItem('lfNoriMemo',JSON.stringify(L)); }catch(e){} }
  /* 261231 선물을 안 정한 가게 · 없는 가게 번호에서는 선물 버튼을 안 보임(gift.js giftFix) */
  function noGift(){ try{ return !!(window.NORI_NOGIFT||(window.parent&&window.parent!==window&&window.parent.NORI_NOGIFT)); }catch(e){ return false; } }
  function noriEdu(){ try{ return !!(window.NORI_EDU||(window.parent&&window.parent!==window&&window.parent.NORI_EDU)); }catch(e){ return false; } }
  function closeCard(){ cd.classList.remove('on'); document.body.classList.remove('ncard-on'); setNew(false); }
  function setNew(on){ if(window.NORI_A) return; var b=bar.querySelector('[data-a=new]'); b.lastChild.textContent= on?'다시 하기':'새 판'; }
  /* 카드 그림 만들기 (1080×1440) — 폰 안에서만 */
  function rr(x,c,X,Y,W,H,R2){ x.beginPath(); x.moveTo(X+R2,Y); x.arcTo(X+W,Y,X+W,Y+H,R2); x.arcTo(X+W,Y+H,X,Y+H,R2); x.arcTo(X,Y+H,X,Y,R2); x.arcTo(X,Y,X+W,Y,R2); x.closePath(); x.fillStyle=c; x.fill(); }
  function draw(cb){ var r=R, W=1080, H=1440, c=document.createElement('canvas'); c.width=W; c.height=H; var x=c.getContext('2d'), F='"Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    var CB=window.NORI_A?'#2F64E0':'#2457D6', CR=window.NORI_A?'#E04848':'#E1262D', CO='#C75B0A', CN='#1D2433', CS=window.NORI_A?'#7A6E55':'#6B5A30', CP=window.NORI_A?'#F6F1E6':'#EFEAE0', LK=window.NORI_LK||null, SM=LK&&!photo&&LK.img&&LK.img.naturalWidth?LK.img:photo, HT='그때 그 놀이 · '+shop(), HS=46;
    if(LK){ CB=CR=CO=CN=LK.ink; CS=LK.ink; CP=LK.bg; }   /* 261230 저장한 그림도 화면의 결과 카드와 같은 가게 색 · 가게 사진 */
    x.fillStyle=LK?LK.bg:'#FFF8E6'; x.fillRect(0,0,W,H); rr(x,'#fff',40,40,W-80,H-80,40);
    x.fillStyle='#16181D'; x.font='900 46px '+F; x.textBaseline='alphabetic'; x.textAlign='left'; while(HS>26&&x.measureText(HT).width>W-168-430){ HS-=2; x.font='900 '+HS+'px '+F; } x.fillText(HT,84,118);
    x.fillStyle=CS; x.font='700 30px '+F; x.textAlign='right'; x.fillText(when(r.t),W-84,116); x.textAlign='left'; x.font='800 32px '+F; x.fillText(r.gname||'',84,166);
    var PX=84,PY=196,PW=W-168,PH=720; x.save(); rr(x,CP,PX,PY,PW,PH,28); x.clip();
    if(SM){ var iw=SM.naturalWidth, ih=SM.naturalHeight, s2=Math.max(PW/iw,PH/ih), dw=iw*s2, dh=ih*s2; x.drawImage(SM,PX+(PW-dw)/2,PY+(PH-dh)/2,dw,dh); }
    else { x.fillStyle='#A8996F'; x.font='800 40px '+F; x.textAlign='center'; x.fillText('그때 그 놀이 겨루기',W/2,PY+PH/2); }
    x.restore(); x.textAlign='center';
    var y=PY+PH+130;
    if(r.sc&&r.sc[1]!=null){ x.font='900 128px '+F; x.fillStyle=CB; x.fillText(String(r.sc[0]),W*0.27,y); x.fillStyle=CO; x.fillText(String(r.sc[1]),W*0.73,y); x.fillStyle='#B9A67A'; x.font='900 80px '+F; x.fillText(':',W/2,y-14);
      x.font='800 34px '+F; x.fillStyle=CB; x.fillText('나'+(r.u?' · '+r.u:''),W*0.27,y+52); x.fillStyle=CN; x.fillText((r.opp||'상대')+(r.u?' · '+r.u:''),W*0.73,y+52); y+=128; }
    else { x.font='900 76px '+F; x.fillStyle='#16181D'; x.fillText(String(r.detail||'').split(' · 카드')[0],W/2,y-30); y+=60; }
    var o2=outOf(r); x.font='900 58px '+F; x.fillStyle=o2==='win'?CR:(o2==='lose'?CS:CS); x.fillText(resText(r),W/2,y); y+=70;
    var m=(cd.querySelector('.memo')||{}).value||''; if(m){ x.font='700 36px '+F; x.fillStyle='#1B1A1F'; x.fillText('“'+m+'”',W/2,y); }
    x.font='700 28px '+F; x.fillStyle='#8A7A50'; x.textAlign='left'; x.fillText('확인 번호 '+(r.card||''),84,H-76); x.textAlign='right'; x.fillText('loveflow.ai.kr/nori',W-84,H-76);
    c.toBlob(function(b){ cb(b,m); },'image/png'); }
  function fname(){ return 'geuttae-nori-'+(R&&R.card||Date.now())+'.png'; }
  function dl(b){ var u=URL.createObjectURL(b), a=document.createElement('a'); a.href=u; a.download=fname(); document.body.appendChild(a); a.click(); setTimeout(function(){ URL.revokeObjectURL(u); a.remove(); },4000); }
  function toast2(m){ try{ (window.NA&&NA.toast)?NA.toast(m):alert(m); }catch(e2){} }
  /* 261126 · 서버 v7 퍼짐 셈: 누름을 판 기록에 한 줄 (gift.js noriEv) · 공유 주소에 ?from=share (가게 번호 ?c 는 그대로) */
  function ev(k){ try{ var f=window.noriEv||(window.parent&&window.parent!==window&&window.parent.noriEv); if(f) f(k); }catch(e){} }
  function shareURL(){ var u=HOME; try{ u=(window.parent&&window.parent.NORI_URL)||window.NORI_URL||HOME; }catch(e){ u=window.NORI_URL||HOME; } if(!/^https:\/\/www\.loveflow\.ai\.kr\/nori\//.test(u)){ u=HOME; } u=u.replace(/#.*$/,'').replace(/([?&])from=[^&]*&?/,'$1').replace(/[?&]$/,''); return u+(u.indexOf('?')<0?'?':'&')+'from=share'; }
  function stxt(){ return shop()+'에서 그때 그 놀이 겨루기! '+(R&&R.gname?R.gname+' ':'')+(R?resText(R):'')+' · 나도 해 보기 '+shareURL(); }
  /* 카드 저장: 카드 그림을 이 폰에 저장만 함 */
  function save(){ ev('save'); draw(function(b){ dl(b); toast2('결과 사진을 폰에 저장했어요'); }); }
  /* 공유하기: 휴대폰 공유 창(그림을 함께 보낼 수 있으면 그림까지) · 공유 창이 없으면 링크 복사 */
  function share(){ ev('share'); var txt=stxt();
    draw(function(b){ var f=null; try{ f=new File([b],fname(),{type:'image/png'}); }catch(e){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f],text:txt})){ navigator.share({files:[f],title:'그때 그 놀이 결과 사진',text:txt}).catch(function(){}); return; }
      if(navigator.share){ navigator.share({title:'그때 그 놀이',text:txt,url:shareURL()}).catch(function(){}); return; }
      if(navigator.clipboard){ navigator.clipboard.writeText(txt).then(function(){ toast2('링크를 복사했어요<br>카톡에 붙여 넣어 보내 주세요'); },function(){ toast2('링크를 복사하지 못했어요'); }); }
      else { toast2('링크를 복사하지 못했어요'); } }); }
  /* v3.12 · 무료 하루 한 건(총괄 65번): 바깥 화면이 서버 storyOk 로 먼저 물음 · 닿으면 바깥 화면이 안내를 띄우고 창을 닫음 */
  function story(){ var w0=null; try{ w0=window.open('about:blank','_blank'); }catch(e){}
    var ask=window.noriStoryOk; try{ if(!ask&&window.parent&&window.parent!==window) ask=window.parent.noriStoryOk; }catch(e){}
    if(!ask){ story2(w0); return; }
    ask(function(okk){ if(okk){ story2(w0); } else { try{ w0&&w0.close(); }catch(e){} } }); }
  function story2(w0){ ev('story'); var r=R, ttl=('그때 그 놀이 · '+(r.gname||'')+(r.sc&&r.sc[1]!=null?' '+r.sc[0]+':'+r.sc[1]:'')+' '+resText(r)).slice(0,60);
    var w=w0;
    draw(function(b,m){ dl(b); var t=((m?m+' — ':'')+shop()+' · '+when(r.t)+' · 확인 번호 '+(r.card||'')).slice(0,3000);
      var SR=STORY(); if(!SR){ try{ w&&w.close(); }catch(e){} return; } var u=SR+(SR.indexOf('?')<0?'?':'&')+'w='+encodeURIComponent('사진')+'&tt='+encodeURIComponent(ttl)+'&t='+encodeURIComponent(t);
      if(w){ try{ w.location.href=u; }catch(e){ w=window.open(u,'_blank'); } } else { w=window.open(u,'_blank'); }
      /* 우리 이야기가 받을 준비가 되면 카드 그림을 바로 넘김 (우리 이야기 쪽 받는 입구가 생기면 작동 · 없으면 아무 일 없음) */
      try{ var fr=new FileReader(); fr.onload=function(){ var n=0, iv=setInterval(function(){ n++; try{ w&&w.postMessage({uriyagi:'card-image',name:fname(),type:'image/png',data:fr.result,title:ttl,text:t},'https://uriyagi.kr'); }catch(e){} if(n>24) clearInterval(iv); },500); }; fr.readAsDataURL(b); }catch(e){} }); }
  cd.addEventListener('click',function(e){ var b=e.target.closest('button[data-c]'); if(!b) return; var c=b.getAttribute('data-c'); memoKeep(); if(c==='save') save(); else if(c==='share') share(); else if(c==='story') story(); else if(c==='lf'){ var mu='https://www.loveflow.ai.kr/'; try{ var kk=/KAKAOTALK/i.test(navigator.userAgent), top2=window.parent||window; if(kk&&top2.LFKakaoOut){ top2.LFKakaoOut(mu); } else { window.open(mu,'_blank'); } }catch(x){ try{ window.open(mu,'_blank'); }catch(y){} } } });
  function againOf(){ var ds=[].slice.call(document.querySelectorAll('.done.on')); for(var i=0;i<ds.length;i++){ var bs=ds[i].querySelectorAll('button'); for(var j=0;j<bs.length;j++){ if(/다시/.test(bs[j].textContent)) return bs[j]; } } return null; }
  /* 옛 끝 화면이 열리면(.done.on) 결과 카드를 엶 */
  var penning=false;
  var dmo=new MutationObserver(function(){ var on=!!document.querySelector('.done.on'); if(on&&!cd.classList.contains('on')){ if(penning) return; againBtn=againOf();
      if(window.__naPen){ penning=true; window.__naPen(function(){ penning=false; if(document.querySelector('.done.on')) openCard(); }); } else { openCard(); } }
    else if(!on){ penning=false; if(cd.classList.contains('on')) closeCard(); } });
  [].slice.call(document.querySelectorAll('.done')).forEach(function(d){ dmo.observe(d,{attributes:true,attributeFilter:['class']}); });
  bar.addEventListener('click',function(e){ var b=e.target.closest('button[data-a=new]'); if(!b||!cd.classList.contains('on')) return; var a=againOf()||againBtn; closeCard(); if(a){ a.click(); } else if(o.onNew){ o.onNew(); } },true);
  /* ══ 디자인 A 공통 (261122 2차) ══ */
  if(!window.NORI_A||!window.NA) return;
  var tp=document.querySelector('.top'), tr=null;
  if(tp&&!tp.querySelector('.na-tr')){ tr=document.createElement('span'); tr.className='na-tr'; tp.appendChild(tr);
    /* 대표 261123: 놀이 중에도 바로 찍어서 남기기 · 앨범에서만 고르는 게 아니라 */
    var cam=document.createElement('label'); cam.className='na-cam'; cam.setAttribute('aria-label','현장 사진 찍기');
    cam.innerHTML='<input type="file" accept="image/*" capture="environment"><svg viewBox="0 0 24 24"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>';
    cam.querySelector('input').addEventListener('change',function(){ var f=this.files&&this.files[0]; if(!f) return; try{ if(window.__noriPhoto) URL.revokeObjectURL(window.__noriPhoto); }catch(x){} window.__noriPhoto=URL.createObjectURL(f); cam.classList.add('has'); NA.toast('📷 사진을 담았어요<br>결과 사진에 들어가요'); this.value=''; });
    tr.appendChild(cam); NA.sndBtn(tr);
    var cc=document.createElement('style'); cc.textContent='.top .na-tr{position:absolute;right:8px;top:calc(7px + env(safe-area-inset-top,0px));display:flex;gap:6px;z-index:3}.top .na-tr .na-snd{position:static!important}'
      +'.na-cam{height:34px;width:34px;border-radius:50%;background:rgba(255,255,255,.5);color:#1C1D21;display:flex;align-items:center;justify-content:center;cursor:pointer;font-family:"Noto Sans KR",sans-serif}.na-cam input{position:absolute;opacity:0;width:1px;height:1px}'
      +'.na-cam svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2;stroke-linejoin:round}.na-cam small{font:700 11.5px "Noto Sans KR",sans-serif;opacity:.6}.na-cam.has{background:#fff}.na-cam.has small{opacity:1}'
      +'.ncard .ph .pb{display:flex;gap:8px;margin-top:6px}.ncard .ph .pb label{position:relative;display:flex;align-items:center;gap:4px;background:#fff;color:#1C1D21;border-radius:999px;padding:7px 12px;font-size:13px;font-weight:800;cursor:pointer}.ncard .ph .pb input{position:absolute;opacity:0;width:1px;height:1px}.ncard .ph.has .pb{display:none}';
    document.head.appendChild(cc); }
  window.addEventListener('message',function(e){ if(e.data==='nori-open'){ if(o.onOpen){ o.onOpen(); } else if(window.__naOpen){ window.__naOpen(); } } });
  if(window.NORI_PEN_SELF) return;
  var ac=document.createElement('style');
  ac.textContent='html,body{background:#FFFCF7!important}.app{background:transparent!important}body *{box-shadow:none!important;text-shadow:none!important}'
   +'body.nside-on .app>.top{margin-left:-38px;margin-right:-38px}'
   +'@media (max-height:700px){.say{font-size:13px!important;line-height:1.45!important;padding:6px 10px!important}}'
   +'.top{background:#1E4A76!important;color:#fff!important;height:48px!important}.top .ttl,.top>span{color:#fff!important}.top::after,.top::before{display:none!important}.top .ttl{font-family:"Song Myung",serif;font-size:20px;letter-spacing:0;color:#fff}'
   +'.top .snd{display:none!important}.top .na-snd{position:absolute;right:8px;top:calc(7px + env(safe-area-inset-top,0px));z-index:3}'
   +'#pick{display:none!important}'
   +'.who span.now{background:#FFC21A!important;color:#1C1D21!important}.rules button[aria-pressed=true]{background:#FFC21A!important;color:#1C1D21!important}'
   +'.na-strip{display:flex;justify-content:center;gap:6px;padding:6px 0 0;flex:none}.na-strip span{font:800 11.5px "Noto Sans KR",sans-serif;padding:4px 10px;border-radius:999px;background:#F2EBDB;color:#7A6E55;white-space:nowrap}'
   +'.top .na-strip.in{position:absolute;left:8px;top:calc(11px + env(safe-area-inset-top,0px));padding:0}.top .na-strip.in span{background:rgba(255,255,255,.5);color:#1C1D21;padding:5px 9px;font-size:11px}'
   +'.na-penl{position:fixed;z-index:19;left:40px;right:40px;display:flex;flex-direction:column;gap:6px;font-family:"Noto Sans KR",sans-serif}'
   +'.na-penl .na-penh{flex:none;text-align:center;font-size:14px;font-weight:800;color:#7A6E55}.na-penl .na-penh b{color:#2F64E0}.na-penl .na-penh em{font-style:normal;color:#1D2433}'
   +'.na-penl .na-pens{flex:1;min-height:0;position:relative;background:#fff;border-radius:18px;overflow:hidden}'
   +'.na-pdim{position:fixed;left:0;right:0;bottom:0;z-index:18;background:#FFF8E6}'
   +'.ncard .bt2 .row{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;flex-direction:row!important}.ncard .bt2 .row.one{grid-template-columns:1fr!important}.ncard .bt2 .row button{margin-top:6px}';
  document.head.appendChild(ac);
  var strip=null; if(tp&&tp.parentNode){ strip=document.createElement('div'); strip.className='na-strip'; tp.parentNode.insertBefore(strip,tp.nextSibling); }
  /* 화면이 한 장을 넘으면(골프 · 활쏘기 작은 폰) 「걸린 것」을 머리 막대 왼쪽으로 올림 */
  function hidden2(){ var bt=bar.getBoundingClientRect().top; return [].slice.call(document.querySelectorAll('.btn,#go,#fire,#act button,.act button')).some(function(e){ var r=e.getBoundingClientRect(); return r.height>0&&r.bottom>bt+1; }); }
  function fitStrip(){ if(!strip||!tp||strip.classList.contains('in')) return; if(document.documentElement.scrollHeight-innerHeight>0||hidden2()){ strip.classList.add('in'); tp.appendChild(strip); try{ window.dispatchEvent(new Event('resize')); }catch(e2){} } }
  [400,1200,2500].forEach(function(ms){ setTimeout(fitStrip,ms); }); window.addEventListener('resize',function(){ setTimeout(fitStrip,50); });
  function setBet(b){ window.__noriBet=b; window.__noriBetName=b==='none'?'':NA.betName(b); if(strip){ strip.innerHTML='<span>걸린 것 · '+NA.betName(b)+'</span>'; } }
  setBet(NA.bet());
  var pk=document.getElementById('pick'), asked=false;
  function oppName(){ var e=pk&&pk.querySelector('[data-v=cpu1] b'); return e&&e.textContent.trim()?e.textContent.trim():shop()+' 사장님'; }
  function ask(){ NA.pre({who:!!pk, opp:oppName(), onGo:function(b,w){ asked=true; window.__naTwo=(w==='two'); setBet(b); if(pk){ var x=pk.querySelector('[data-v='+(w==='two'?'two':'cpu1')+']'); if(x) x.click(); } try{ window.dispatchEvent(new Event('resize')); }catch(e2){} },
    onCancel:function(){ asked=false; goHome(); }}); }
  if(pk){ new MutationObserver(function(){ if(pk.classList.contains('on')&&!cd.classList.contains('on')){ asked=false; ask(); } }).observe(pk,{attributes:true,attributeFilter:['class']}); if(pk.classList.contains('on')){ ask(); } }
  else { setTimeout(function(){ if(!asked) ask(); },250); }
  window.__naOpen=function(){ if(cd.classList.contains('on')||PL) return; if(pk?pk.classList.contains('on'):!asked){ ask(); } };
  /* 벌칙: 옛 끝 화면(.done.on)이 열리면 결과 카드 전에 — 놀이판은 그대로 두고 그 위에 벌칙 무대를 띄움 */
  var PL=null, PD=null;
  function penOff(){ if(PL){ try{ PEN.stop(); }catch(e2){} PL.remove(); PL=null; } if(PD){ PD.remove(); PD=null; } }
  window.__naPen=function(next){ var r=window.__noriLast, b=window.__noriBet;
    if(!r||!b||b==='none'||!window.PEN||!PEN.has(b)||r.out==='draw'){ next(); return; }
    var two=r.opp==='친구', won=r.out==='win', who=r.opp||(shop()+' 사장님');
    var o2= two ? {me:true,victim:won?'친구':'나',side:won?'l':'r'} : (won?{me:true,victim:who,side:'l'}:{me:false,victim:'나',side:'r'});
    var t0=(tp?tp.getBoundingClientRect().bottom:0)+10;
    PD=document.createElement('div'); PD.className='na-pdim'; PD.style.top=(tp?tp.getBoundingClientRect().bottom:0)+'px'; document.body.appendChild(PD);
    PL=document.createElement('div'); PL.className='na-penl'; PL.style.top=t0+'px'; PL.style.bottom='calc(70px + env(safe-area-inset-bottom,0px))';
    PL.innerHTML='<div class="na-penh">'+(two?(won?'<b>내가 이겼다!</b> 친구에게 ':'<em>친구 이겼다!</em> 나에게 '):(won?'<b>이겼다!</b> 이제 '+esc2(who)+'께 ':'<em>졌다…</em> '+esc2(who)+'한테 '))+PEN.name(b)+(won||two?'!':' 😣')+'</div><div class="na-pens"></div>';
    document.body.appendChild(PL); try{ window.dispatchEvent(new Event('resize')); }catch(e2){}
    PEN.run(PL.querySelector('.na-pens'),b,o2,function(){ penOff(); next(); }); };
  bar.addEventListener('click',function(){ penOff(); },true);
  /* 「누구랑」 창이 없는 놀이(동그란 딱지): 다시 → 시작 전 창 */
  if(!pk){ bar.addEventListener('click',function(e){ var b=e.target.closest('button[data-a=new]'); if(b){ setTimeout(function(){ asked=false; ask(); },250); } }); }
};
/* 261125 한 화면 점검: 화면이 낮은 폰에서 결과 카드가 한 화면에 들도록 줄임 (사진 칸 · 글자 사이 · 단추 한 줄) */
(function(){ var st=document.createElement('style'); st.textContent='@media (max-height:700px){'
 +'.ncard.on{padding:8px 12px 10px!important}.ncard.on .cd{padding:10px 12px!important}'
 +'.ncard.on .gn{margin:0!important}.ncard.on .hd{flex-direction:row!important;flex-wrap:nowrap!important;white-space:nowrap}.ncard.on .hd b{font-size:13.5px!important}.ncard.on .hd>span:last-child{font-size:11px}'
 +'.ncard.on .ph{height:clamp(84px,17vh,140px)!important;margin:6px 0!important}.ncard.on .ph>i{font-size:26px!important}.ncard.on .ph small{display:none!important}'
 +'.ncard.on .big{font-size:24px!important;margin:2px 0!important}.ncard.on .sc em{font-size:28px!important}.ncard.on .sc .c{padding-bottom:16px!important}'
 +'.ncard.on .res{font-size:17px!important;margin:2px 0 4px!important}'
 +'.ncard.on .mq{font-size:12.5px!important;margin:2px 0 4px!important}.ncard.on .memo{padding:8px 10px!important}'
 +'.ncard.on .ft{margin-top:4px!important}'
 +'.ncard.on .lure{margin:6px auto 0!important;font-size:12.5px!important}'
 +'.ncard.on .bt2{display:grid;grid-template-columns:1.15fr 1fr 1fr;gap:6px}.ncard.on .bt2 .row{display:contents!important}.ncard.on .bt2 button{margin-top:6px!important;font-size:13.5px!important;white-space:nowrap;padding:0 4px!important;letter-spacing:-.02em}.ncard.on .bt2 .gift{font-size:15px!important}'
 +'.ncard.on .nlinks{margin:0!important}.ncard.on .nlinks button,.ncard.on .nlinks a{min-height:40px!important}.ncard.on .tip{margin:0 auto!important;font-size:11px!important}.ncard.on .bt2:not(:has(.gift)){grid-template-columns:1fr 1fr}'
 +'}@media (max-height:600px){.ncard.on .ph{height:72px!important;flex-direction:row!important;gap:8px!important;padding:0 10px!important;white-space:nowrap;font-size:13.5px!important}.ncard.on .ph .pb{gap:6px!important}.ncard.on .ph .pb label{padding:7px 10px!important;font-size:13px!important;white-space:nowrap}.ncard.on .ph>i{font-size:22px!important}.ncard.on .lure{margin-top:4px!important}.ncard.on .tip{display:none!important}'
 +'}';
  document.head.appendChild(st); })();
/* 아래 막대 끝 */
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
