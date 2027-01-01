/* ───────── 족구 (261208 · 대표 「족구」 › 시안 v0.10 · 22시 2분 「올려」) ─────────
   내 뒤에서 보는 족구장 · 나(남자팀 · 파랑 · 아래)와 사장님(여자팀 · 빨강 · 그물 건너 위) · 받는 건 선수가 알아서.
   공이 넘어오면 상대 땅에 「공이 떨어질 자리」를 찍음 › 그 ✕ 자리에 정확히 떨어짐 · 줄 밖을 찍으면 빨간 ✕ 「밖!」 · 공이 오는 동안 다시 찍으면 바뀜 · 안 찍으면 가운데로.
   상대가 받을지는 ✕ 와 상대 사이 거리 · 사장님도 내 땅에 빨간 ✕ 를 찍고 그리로 참(처음 세 점은 순하게) · 남자 친구는 나 · 여자 친구는 사장님 응원 · 5점 먼저.
   내가 선수 · 내가 감독(261209 20시 47분 대표 「둘 다 올려 · 고를 수 있게」): 감독은 화면을 돌려 우리 선수(파랑)가 위 · 다복이 아래 · 감독이 아래 다복 땅을 찍으면 우리 선수가 그리로 참 · 고른 것은 기기에 기억(nori-jk-coach) · 친구와 하기는 선수 꼴 그대로.
   ★닿기 판(261210 15시 32분 대표 「가 · 나 섞어서」): 받기 주사위 없앰 · 공이 차이면 받는 쪽은 잠깐(REACT) 뒤 달려감 · 제때 닿으면 받고 못 닿으면 두 번 튀어 점수 · 다복은 파랑에게서 먼 구석 · 줄 가까이로 · 판이 길어지면 가끔 「강타」(낮고 빠르게 내리찍음) · 감독이 다복 빈 곳을 잘 찍으면 다복도 똑같이 못 닿음(손님이 한 대로).
   사장님: BOSS.jokgu.err 실수 바탕(최소 · 최대) · 대표 「20% 더」 반영 · 12월 9일 20시 7분 「20% 향상」 한 번 더(실수 ×.64 · 차기 ×1.44) · 20시 47분 또 20%(실수 ×.512 · 차기 ×1.728 · 내 놓침 최대 .9).
   친구와: 폰 하나로 · 공이 친구 쪽이면 친구가 아래(내) 땅에 떨어질 자리를 찍음. */
var jkStart=(function(){
var X=null, CM=(function(){ try{ return localStorage.getItem('nori-jk-coach')!=='0'; }catch(e){ return true; } })();
function FL(){ return CM&&!two(); }   /* 감독 판 */
function OPN(){ return two()?'친구':shopName(); }
function CO(t){ t=String(t); if(!FL()) return t; return t.replace(/다복 땅에 (공이 )?떨어질 자리를 찍으세요/g,'우리 선수가 찰 자리를 다복 땅에 찍어 주세요').replace('찍은 ✕ 자리에 공이 떨어져요','우리 선수가 ✕ 자리로 차요').replace('찍은 ✕ 자리에 떨어져요','우리 선수가 ✕ 자리로 차요').replace('찍은 곳으로 날아가요','감독님 말대로 차요!').replace('내 서브','우리 서브').replace('내 점수!','우리 점수!').replace('내 공이','우리 공이').replace(/^공이 그물을/,'우리 공이 그물을').replace(/^밖으로 나갔어요/,'우리 공이 밖으로 나갔어요').replace(/^못 받았어요/,'우리 선수가 못 받았어요').replace(/^두 번 튀었어요/,'우리 쪽에서 두 번 튀었어요').replace('내가 찍은 곳','감독님이 찍은 곳'); }
function SAY(t){ $('say').innerHTML=esc(CO(t).replace(/다복/g,OPN())); }
var BLUE='#2F64E0', RED='#D6333F';
const sKick=s=>snd('thud',s?.9:.7), sBounce=()=>snd('tak',.8), sNet=()=>snd('miss',.45), sPoint=()=>snd('ding',.45), sLose=()=>snd('miss',.3), sCheer=()=>snd('cheer',.8);
function ac(){}
/* 코트 (미터) · 내 뒤에서 보는 원근 · x 좌우 · z 앞뒤(내 쪽 음수 · 그물 0 · 다복 쪽 양수) · y 높이 */
const CW=4.0, L=3.4, NETH=1.1, GR=9.8, ZLO=.2, ZHI=.85, REACH=.6, SIDE=.45, GOAL=5;
const RUN=[2.4,2.4], REACT=.22, BNC=.5, S0=[.03,.06], SW=.22, SPD=1.2;   /* 261210 17시 27분 대표 「다복 20% 다운 · 다른 건 손대지 마 · 속도 좋아」: 다복 받기 문턱 0 › .06 · 강타 .3 › .24 · 노리는 곳 넷 › 다섯 */   /* 261210 17시 3분 대표 「다복 20% 낮추고 속도 20% 올려」: 다복 받기 문턱 -.06 › 0 · 강타 .38 › .3 · 노리는 곳 셋 › 넷 · 놀이 빠르기 ×1.2 */   /* 닿기 판: 달리기 m/초(파랑 · 다복) · 반응 초 · 튄 뒤 앞으로 가는 몫 · 받기 문턱(여유 시간 초 · 파랑 · 다복 · 다복이 작을수록 잘 받음) · 부드러움 */
let W=0,H=0,DPR=1, F=1, D0=9.0, CAMH=6, HOR=0;
function fit(){ const bd=$('board'), cv=$('jkcv'); if(!cv) return; W=bd.clientWidth; H=bd.clientHeight; DPR=Math.min(devicePixelRatio||1,2);
  cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; X=cv.getContext('2d'); X.setTransform(DPR,0,0,DPR,0,0);
  F=Math.min(W*.86,H*.62)*D0/(CW+1.0);   /* 노트북처럼 넓고 낮은 화면에서도 코트 전체 · 머리 잘림 없음(119번) */ CAMH=(H*.66)/(F*(1/D0-1/(2*L+D0))); HOR=H*.86-CAMH*F/D0; }   // 코트가 화면 위아래를 채우게 카메라 높이를 맞춤
const sc=z=>F/(z+L+D0);                                   // 1m 가 몇 px 인지(깊이에 따라)
const P=(x,z,y)=>{ if(FL()){ x=-x; z=-z; } const k=sc(z); return [W/2+x*k, HOR+(CAMH-(y||0))*k, k]; };
/* 판 */
let G=null, fxT='', fxA=0, fxC='#1E4A76', pull=null;
function newGame(){ const lv=(BOSS.jokgu&&BOSS.jokgu.err)||[.07,.09]; G={gen:S.gen,sc:[0,0],serve:0,st:'wait',t:0,ball:null,p:[{x:0,z:-L*.55,kick:0},{x:0,z:L*.55,kick:0}],rally:0,eb:lv[0]+Math.random()*(lv[1]-lv[0])}; paint(); place(); }
function paint(){ S.sc=G.sc.slice(); vs(null); }
function fx(t,c){ fxT=t; fxC=c||'#1E4A76'; fxA=1; }
function foot(w){ const p=G.p[w]; return {x:p.x, z:p.z+(w?-.3:.3)}; }   // 발은 그물 쪽으로 0.3m 앞
function place(){ G.opPick=null; G.myPick=null; const s=G.serve; G.cpuMissed=false; G.myMiss=false; G.choice=null; G.lateRisk=false; G.st='wait'; G.t=0; G.p[0].x=0; G.p[0].z=-L*.7; G.p[1].x=0; G.p[1].z=L*.7;
  const f=foot(s); G.ball={x:f.x,z:f.z+(s?-.25:.25),y:.25,vx:0,vz:0,vy:0,side:s,bounces:0,live:false,last:s};
  SAY(s?'다복 서브 · 공이 오는 동안 다복 땅에 떨어질 자리를 찍으세요':'내 서브 · 다복 땅에 공이 떨어질 자리를 찍으세요'); }
function launch(who,tx,tz,h,strong){ const b=G.ball; h=Math.max(h,b.y+.2,NETH+(strong?.32:.55));
  let vy,t; for(let i=0;i<40;i++){ vy=Math.sqrt(2*GR*(h-b.y)); t=(vy+Math.sqrt(vy*vy+2*GR*b.y))/GR; const tn=Math.abs(b.z)/Math.max(.01,Math.abs(tz-b.z))*t, yn=b.y+vy*tn-GR*tn*tn/2; if(yn>NETH+.35) break; if(h<3.2) h+=.1; else tz+=(tz>0?.15:-.15); }   /* 그물은 꼭 넘게 · 너무 높으면 그물에서 조금 멀리 */
  G.p[1-who].go=(G.clk||0)+REACT; G.p[1-who].vs=1; b.vx=(tx-b.x)/t; b.vz=(tz-b.z)/t;
  { /* 닿기: 받는 쪽이 공 닿을 자리까지 가는 데 드는 때와 남는 때(여유)를 셈 · 여유가 적을수록 못 받음(먼 구석 · 강타 · 반대로 쏠린 자리) */
    const r=1-who, q=G.p[r], K={x:tx+b.vx*BNC*.6, z:tz+b.vz*BNC*.6}, need=REACT+Math.hypot(K.x-q.x,K.z-q.z-(r?.3:-.3))/RUN[r], slack=(t+.45)-need, easy=G.sc[0]+G.sc[1]<3, s0=S0[r]+(easy?(r?.12:-.12):0), pr=1/(1+Math.exp(-(slack-s0)/SW));
    const miss=!two()&&isIn(tx,tz,r)&&Math.random()>pr; if(r) G.cpuMissed=miss; else G.myMiss=miss; G.slk=(G.slk||[]); G.slk.push([r,+slack.toFixed(2),miss?1:0]); } b.vy=vy; b.side=1-who; b.bounces=0; b.last=who; b.live=true; b.strong=!!strong; b.volley=Math.random()<.18;
  G.p[who].kick=1; sKick(strong); }
function inZone(w){ const b=G.ball; if(!b||!b.live||b.side!==w) return false; const f=foot(w), rel=(b.z-f.z)*(w?-1:1);
  return rel>-.2&&rel<REACH&&Math.abs(b.x-f.x)<SIDE&&b.y>ZLO&&b.y<ZHI&&(b.vy<0||b.bounces===1); }
/* 과녁 다섯 · 다복 땅 (가운데 · 앞 왼 · 앞 오른 · 뒤 왼 · 뒤 오른) */
/* 찍은 곳으로: 다복 땅을 누르면 그 자리(✕)로 공이 정확히 떨어짐 */
function canPick(){ const b=G.ball; return (G.st==='wait'&&G.serve===0)||(G.st==='play'&&b.live&&b.side===0)||preT(); }
/* 미리 찍기(261211 15시 9분 대표 「넣어」 · 시안 v0.11 에서): 내 공이 다복 쪽으로 날아가는 동안에도 다음에 찰 자리를 찍어 둠 · 친구와 하기는 그대로 */
function preT(){ const b=G.ball; return !two()&&G.st==='play'&&b.live&&b.side===1; }
function toCourt(sx,sy){ const k=(sy-HOR)/CAMH; if(k<=0) return null; const x=(sx-W/2)/k, z=F/k-L-D0; return FL()?{x:-x,z:-z}:{x:x,z:z}; }   // 화면 › 땅 자리
function isIn(x,z,side){ return Math.abs(x)<=CW/2&&(side?(z>0&&z<=L):(z<0&&z>=-L)); }
function pickAt(x,z){ if(!canPick()) return;   /* 공이 오는 동안은 다시 누르면 바뀜 */ if(z<=.05) { SAY('그물 건너 다복 땅에 찍으세요'); return; } G.choice={x:x,z:Math.min(z,L+1.6)}; G.picks=(G.picks||0)+1; sBounce();
  SAY(isIn(x,z,1)?(preT()?(FL()?'미리 찍어 뒀어요 · 공이 넘어오면 우리 선수가 그 ✕ 로 차요':'미리 찍어 뒀어요 · 공이 넘어오면 그 ✕ 로 차요'):'찍은 ✕ 자리에 공이 떨어져요 · 다시 찍으면 바뀌어요'):'줄 밖이에요! 그대로 차면 밖으로 나가요 · 다시 누르면 바뀌어요');
  if(G.st==='wait') serveMe(); }
function serveMe(){ const T=G.choice; G.myPick=T; launch(0,T.x,T.z,2.3,false); G.choice=null; G.st='play'; G.rally=0; G.mine=null; }
function myKick(){ const T=G.choice||{x:0,z:L*.5}; G.myPick=T; launch(0,T.x,T.z,T.z>L*.6?2.3:2.0,false); G.choice=null; G.rally++;
  /* 다복이 받을지: ✕ 와 다복 사이가 멀수록 못 받음(가장 멀어도 열에 네 번) · 처음 세 점은 덜 놓침 */
  const p=G.p[1], d=Math.hypot(T.x-p.x,T.z-p.z), easy=!two()&&G.sc[0]+G.sc[1]<3, miss=(Math.max(0,Math.min(.4,(d-2.0)/4.0))*(easy?.6:1)+G.eb+.02*Math.min(G.rally,6))*.512;   /* v0.10 다복 20% 세게 · 261209 20시 7분 20% 더(.8×.8) */
  void miss; }   /* 닿기 판: 받을지는 launch 의 여유 셈 */
/* 다복: 빈 곳으로(내가 앞이면 깊게 · 뒤면 짧게 · 내가 한쪽이면 반대쪽) · 가끔 헛발 · 그물 · 밖 */
function friendKick(){ G.myPick=null; const T=G.choice1||{x:0,z:-L*.5}; G.choice1=null; launch(1,T.x,T.z,T.z<-L*.6?2.3:2.0,false); G.opPick=T; const me=G.p[0], d=Math.hypot(T.x-me.x,T.z-me.z); G.myMiss=false; void d; G.rally++; }
function canPick1(){ const b=G.ball; return two()&&((G.st==='wait'&&G.serve===1)||(G.st==='play'&&b.live&&b.side===1)); }
function cpuKick(){ if(two()){ friendKick(); return; } G.myPick=null; const b=G.ball, me=G.p[0], easy=G.sc[0]+G.sc[1]<3, r=Math.random();
  let tx,tz; if(easy&&r<.7){ tx=(Math.random()-.5)*.8; tz=-L*(.45+Math.random()*.2); }
  else { const C=[]; [-1.65,-.85,0,.85,1.65].forEach(x=>[-.55,-1.3,-2.1,-2.8,-3.2].forEach(z=>C.push([x,z,Math.hypot(x-me.x,z-me.z)]))); C.sort((u,v)=>v[2]-u[2]); const c=C[Math.floor(Math.random()*5)]; tx=c[0]+(Math.random()-.5)*.3; tz=c[1]+(Math.random()-.5)*.3; }   /* 파랑에게서 가장 먼 곳 셋 중 하나 · 구석 · 줄 가까이 */
  const smash=!easy&&G.rally>=2&&Math.random()<.24;   /* 나. 강타 */
  if(smash){ tx=(me.x>0?-1:1)*CW*(.2+Math.random()*.22); tz=-L*(.35+Math.random()*.45); if(Math.random()<G.eb*.8){ tz-=1.1; } fx('강타!','#C0392B'); launch(1,tx,tz,NETH+.32,true); G.opPick={x:tx,z:tz}; G.rally++; return; }
  if(Math.random()<G.eb*.6*.512){ tx+=Math.sign(tx)*1.2; }                                                                    /* 가끔 줄 밖 */
  if(Math.random()<G.eb*.5*.512){ launch(1,tx*.3,-.3,.9,false); G.myMiss=false; return; }                                     /* 가끔 그물 */
  launch(1,tx,tz,tz<-L*.6?2.3:2.0,false); G.opPick={x:tx,z:tz};
  G.rally++; }   /* 닿기 판: 받을지는 launch 의 여유 셈 */
function cpuServe(){ launch(1,(Math.random()-.5)*CW*.6,-L*(.35+Math.random()*.4),2.3,false); G.myMiss=false; G.st='play'; G.rally=0; SAY('다복 땅에 공이 떨어질 자리를 찍으세요 · 다복이 없는 곳으로'); }
function point(w,why){ if(G.st!=='play') return; G.st='pt'; G.t=0; G.sc[w]++; paint(); G.serve=w; sCheer(); (w?sLose:sPoint)(); (G.log=G.log||[]).push(w+':'+why);
  fx(CO(w?'다복 점수':'내 점수!'),w?'#1D2433':'#2E7D46'); SAY(why+' · '+G.sc[0]+' : '+G.sc[1]); }
function landAt(){ const b=G.ball, t=(b.vy+Math.sqrt(b.vy*b.vy+2*GR*Math.max(0,b.y)))/GR; return {x:b.x+b.vx*t, z:b.z+b.vz*t}; }
function step(dt){ G.t+=dt; G.clk=(G.clk||0)+dt; const b=G.ball;
  G.p.forEach(p=>p.kick=Math.max(0,p.kick-dt*3.5));
  if(G.st==='pt'){ if(G.t>1.6){ if(G.sc[0]>=GOAL||G.sc[1]>=GOAL) end(); else place(); } return; }
  if(G.st==='wait'){ if(G.serve===1&&!two()&&G.t>1.2) cpuServe(); return; }
  if(G.st!=='play') return;
  // 선수: 공이 자기 쪽이면 튄 공 꼭대기 조금 뒤에 발이 오게
  [0,1].forEach(w=>{ const p=G.p[w], sg=w?1:-1; let tx=0, tz=sg*L*.55;
    if(b.live&&b.side===w){ let ax,az; if(b.bounces===0){ const l=landAt(); ax=l.x+b.vx*.6*.4; az=l.z+b.vz*.6*.4; } else { const ta=Math.max(.05,b.vy/GR); ax=b.x+b.vx*ta; az=b.z+b.vz*ta; }
      const sp=Math.hypot(b.vx,b.vz)||1; ax+=b.vx/sp*.3; az+=b.vz/sp*.3; tx=ax; tz=az-(w?-.3:.3); }
    tx=Math.max(-CW/2-.8,Math.min(CW/2+.8,tx)); tz=w?Math.max(.5,Math.min(L+.9,tz)):Math.min(-.5,Math.max(-L-.9,tz));
    const sp=(G.clk<(p.go||0)?0:(two()?3.2:RUN[w]*(p.vs||1)))*dt, dx=tx-p.x, dz=tz-p.z, d=Math.hypot(dx,dz), mv=Math.min(d,sp); if(d>sp){ p.x+=dx/d*sp; p.z+=dz/d*sp; } else { p.x=tx; p.z=tz; } p.spd=mv/Math.max(dt,1e-4); p.ph=(p.ph||0)+mv*5; });
  // 공
  const pz=b.z; b.vy-=GR*dt; b.x+=b.vx*dt; b.z+=b.vz*dt; b.y+=b.vy*dt;
  if((pz<0)!==(b.z<0)&&b.y<NETH){ b.z=pz; b.vz*=-.2; b.vx*=.3; sNet(); point(b.last?0:1,(b.last?'다복':'내')+' 공이 그물에 걸렸어요'); return; }
  if(b.y<=0){ b.y=0; const sideNow=b.z<0?0:1;
    if(b.bounces===0&&sideNow===b.last){ point(1-b.last,(b.last?'다복 공이':'공이')+' 그물을 못 넘었어요'); return; }
    if(Math.abs(b.x)>CW/2||Math.abs(b.z)>L){ point(b.bounces===0?(b.last?0:1):(sideNow?0:1), b.bounces===0?(b.last?'다복 공이 밖으로 나갔어요':'밖으로 나갔어요'):(sideNow?'다복이 못 받았어요':'못 받았어요')); return; }
    b.bounces++; sBounce();
    if(b.bounces>=2){ point(sideNow?0:1,sideNow?'다복이 못 받았어요':'두 번 튀었어요'); return; }
    b.vy=-b.vy*.6; b.vx*=BNC; b.vz*=BNC; }
  if(b.side===1&&!G.cpuMissed&&inZone(1)&&b.bounces===1&&(b.vy<.5||b.y<.35)) cpuKick();
  if(b.side===0&&!G.myMiss&&inZone(0)&&b.bounces===1&&(b.vy<.5||b.y<.35)){ G.opPick=null; myKick(); }
  if(b.side===0&&G.myMiss&&inZone(0)&&b.bounces===1&&b.vy<0&&G.p[0].kick===0){ G.p[0].kick=1; sKick(false); fx('헛발!','#C0392B'); }
  if(b.side===1&&G.cpuMissed&&inZone(1)&&b.bounces===1&&b.vy<0&&G.p[1].kick===0){ G.p[1].kick=1; sKick(false); fx(OPN()+' 헛발!','#2E7D46'); }
  const bt=$('jkinfo'); if(bt) bt.textContent=preT()?(G.choice?'미리 찍어 둔 ✕ 로 다음에 차요':'찍은 곳으로 날아가요 · 다음 자리를 미리 찍어도 돼요'):(two()&&canPick1())?'친구 차례 · 위쪽 사람이 아래 땅에 떨어질 자리를 찍어요':canPick()?(G.choice?(isIn(G.choice.x,G.choice.z,1)?'찍은 ✕ 자리에 떨어져요':'✕ 가 줄 밖이에요!'):'다복 땅에 떨어질 자리를 찍으세요'):(G.myPick?'찍은 곳으로 날아가요':'다복이 받는 중…'); bt.classList.toggle('go',canPick()&&!preT()&&G.choice==null); if(bt) bt.textContent=CO(bt.textContent).replace(/다복/g,OPN()); }
function end(){ G.st='end'; { const bt=$('jkinfo'); if(bt) bt.textContent='겨루기 끝!'; } const a=G.sc[0], c=G.sc[1], det=(FL()?'우리 편(감독 나) ':'나 ')+a+'점 · '+OPN()+' '+c+'점'; SAY(a>c?'이겼다! '+a+' : '+c:OPN()+' 이겼다 · '+a+' : '+c); setTimeout(function(){ if(G&&G.gen===S.gen) finish(a>c,a,c,det); },900); }

/* 그림 */
function rr(x,y,w,h,r){ X.beginPath(); if(X.roundRect) X.roundRect(x,y,w,h,r); else X.rect(x,y,w,h); }
function poly(pts){ X.beginPath(); pts.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])); X.closePath(); }
function wa(x,y,t,s){ X.font='900 '+Math.round(s*.3)+'px sans-serif'; const w=X.measureText(t).width+s*.22, h=s*.4; x=Math.min(Math.max(x,w/2+4),W-w/2-4);   /* 화면 안으로 */
  X.fillStyle='#fff'; rr(x-w/2,y-h,w,h,h/2); X.fill(); X.fillStyle='#E8577A'; X.textAlign='center'; X.textBaseline='middle'; X.fillText(t,x,y-h/2); X.textBaseline='alphabetic'; }
// 사람: 등(back) 또는 앞모습 · k = 1m 당 px · kick 차는 발 · back 당겨서 뒤로 뺀 발
// 옆으로 선 응원 친구 · face 1 이면 오른쪽(코트)을 봄 · -1 이면 왼쪽
function fanSide(x,z,col,face,happy,sad,girl,t){ const q=P(x,z,0), k=q[2], h=k*1.6, hop=happy?Math.abs(Math.sin(t*10))*h*.07:0;
  X.save(); X.translate(q[0],q[1]-hop); X.scale(face,1); X.lineCap='round';
  X.strokeStyle='#24303C'; X.lineWidth=h*.075; X.beginPath(); X.moveTo(-h*.02,-h*.46); X.lineTo(-h*.06,0); X.moveTo(h*.03,-h*.46); X.lineTo(h*.06,0); X.stroke();
  X.fillStyle=col; rr(-h*.1,-h*.82,h*.2,h*.4,h*.05); X.fill(); if(girl){ X.beginPath(); X.moveTo(-h*.11,-h*.5); X.lineTo(h*.11,-h*.5); X.lineTo(h*.15,-h*.36); X.lineTo(-h*.15,-h*.36); X.closePath(); X.fill(); }
  X.strokeStyle=col; X.lineWidth=h*.065; X.beginPath(); X.moveTo(h*.02,-h*.76);
  if(happy){ X.lineTo(h*.1,-h*1.08); X.moveTo(-h*.02,-h*.76); X.lineTo(-h*.06,-h*1.08); } else if(sad){ X.lineTo(h*.08,-h*.94); } else { X.lineTo(h*.12,-h*.58); X.lineTo(h*.2,-h*.66); } X.stroke();   /* 보통 땐 손뼉 칠 준비 */
  X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,-h*.92,h*.1,0,7); X.fill(); X.beginPath(); X.arc(h*.09,-h*.9,h*.025,0,7); X.fill();   /* 코 */
  X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.02,-h*.95,h*.1,Math.PI*.85,Math.PI*1.9); X.fill(); X.fillStyle='#1F2933'; X.beginPath(); X.arc(h*.05,-h*.93,h*.013,0,7); X.fill();
  if(girl){ X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.12,-h*.9,h*.045,0,7); X.fill(); X.fillStyle='#E8577A'; X.beginPath(); X.arc(-h*.09,-h*.96,h*.025,0,7); X.fill(); }
  X.restore(); return q; }
function person(x,z,col,front,kick,back,cheer,girl,t,mv,sz){ const q=P(x,z,0), k=q[2], h=k*(sz||1.75), run=mv&&mv.spd>.4, ph=mv?mv.ph:0, sw=run?Math.sin(ph):0;
  const hop=cheer?Math.abs(Math.sin(t*10))*h*.06:(run?Math.abs(Math.sin(ph))*h*.05:(mv?Math.abs(Math.sin(t*7))*h*.025:0));   // 뛸 때 들썩 · 서 있을 때 통통 준비 자세
  X.save(); X.translate(q[0],q[1]-hop); X.lineCap='round';
  X.strokeStyle='#24303C'; X.lineWidth=h*.075; X.beginPath(); X.moveTo(-h*.06,-h*.46); X.lineTo(-h*.07+sw*h*.1,-(run?Math.max(0,-sw)*h*.08:0)); X.stroke();
  X.beginPath(); X.moveTo(h*.06,-h*.46); if(kick>0) X.lineTo(h*.09,-Math.sin((1-kick)*Math.PI)*h*.28-h*.02); else if(back>0) X.lineTo(h*.08,-h*.12*back); else X.lineTo(h*.07-sw*h*.1,-(run?Math.max(0,sw)*h*.08:0)); X.stroke();
  X.fillStyle=col; rr(-h*.13,-h*.82,h*.26,h*.4,h*.05); X.fill();
  X.strokeStyle=col; X.lineWidth=h*.065; X.beginPath(); if(cheer){ X.moveTo(-h*.11,-h*.78); X.lineTo(-h*.22,-h*1.05); X.moveTo(h*.11,-h*.78); X.lineTo(h*.22,-h*1.05); } else { X.moveTo(-h*.11,-h*.78); X.lineTo(-h*.2-sw*h*.06,-h*.5-(run?h*.06:0)); X.moveTo(h*.11,-h*.78); X.lineTo(h*.2+sw*h*.06,-h*.5-(run?h*.06:0)); } X.stroke();
  X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,-h*.92,h*.1,0,7); X.fill(); X.fillStyle='#2A2A2A';
  if(front){ X.beginPath(); X.arc(0,-h*.95,h*.1,Math.PI,0); X.fill(); X.fillStyle='#1F2933'; X.beginPath(); X.arc(-h*.035,-h*.92,h*.012,0,7); X.arc(h*.035,-h*.92,h*.012,0,7); X.fill(); }
  else { X.beginPath(); X.arc(0,-h*.93,h*.1,0,7); X.fill(); }   // 뒷머리
  if(girl){ X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.1,-h*.9,h*.035,0,7); X.arc(h*.1,-h*.9,h*.035,0,7); X.fill(); }
  X.restore(); return q; }
function tag(q,t,sz){ const h=q[2]*(sz||1.45), y=q[1]-h*1.12, fs=Math.max(12,Math.round(q[2]*.26)); X.font='900 '+fs+'px sans-serif'; const w=X.measureText(t).width+fs*.9; X.fillStyle='rgba(30,74,118,.92)'; rr(q[0]-w/2,y-fs*1.25,w,fs*1.35,fs*.6); X.fill(); X.fillStyle='#fff'; X.textAlign='center'; X.textBaseline='middle'; X.fillText(t,q[0],y-fs*.57); X.textBaseline='alphabetic'; }
function ballDraw(b,go){ const s=P(b.x,b.z,0), q=P(b.x,b.z,b.y+.16), r=q[2]*.16;   // 공 크게
  X.fillStyle='rgba(0,0,0,.2)'; X.beginPath(); X.ellipse(s[0],s[1],r*1.2*(1-Math.min(.6,b.y/4)),r*.4,0,0,7); X.fill();
  X.fillStyle='#fff'; X.beginPath(); X.arc(q[0],q[1],r,0,7); X.fill(); X.strokeStyle='#333'; X.lineWidth=1.2; X.stroke();
  X.strokeStyle='#C9A96E'; X.lineWidth=1; X.beginPath(); X.arc(q[0],q[1],r*.6,.3,2.6); X.stroke(); return q; }
function draw(){ if(!W) return; X.clearRect(0,0,W,H); const now=performance.now()/1000;
  // 하늘 · 학교 · 땅
  X.fillStyle='#DCEFF8'; X.fillRect(0,0,W,Math.max(0,HOR)); X.fillStyle='#F3E7D3'; X.fillRect(W*.08,HOR-H*.14,W*.84,H*.14); X.fillStyle='#E4D3B7'; X.fillRect(W*.08,HOR-H*.14,W*.84,H*.018);
  X.fillStyle='#9FC3DA'; for(let r=0;r<2;r++) for(let c=0;c<7;c++) X.fillRect(W*(.12+c*.115),HOR-H*(.115-r*.055),W*.07,H*.03);
  X.fillStyle='#D9B98A'; X.fillRect(0,HOR,W,H-HOR);
  // 코트
  const c=(x,z)=>{ const q=P(x,z,0); return [q[0],q[1]]; };
  X.fillStyle='#CFAE7E'; poly([c(-CW/2,-L),c(CW/2,-L),c(CW/2,L),c(-CW/2,L)]); X.fill(); X.strokeStyle='rgba(255,255,255,.85)'; X.lineWidth=2; X.stroke();
  X.beginPath(); let a1=c(-CW/2,0), a2=c(CW/2,0); X.moveTo(a1[0],a1[1]); X.lineTo(a2[0],a2[1]); X.stroke();
  if(!G) return;
  const b=G.ball, cheer=G.st==='pt'&&G.t<1.4;
  // 응원 친구들: 코트 양옆 바깥(먼 쪽부터)
  // 응원 친구: 남자 친구는 나(남자팀 · 파랑) · 여자 친구는 다복(여자팀 · 빨강) · 코트 옆에 옆으로 서서 코트를 봄
  const win=G.st==='pt'?G.serve:-1;
  [[-CW/2-.7,-L*.25,'#7FA6F0',0,1],[CW/2+.7,L*.05,'#F08A96',1,-1]].forEach((f,i)=>{ const happy=cheer&&win===i, sad=cheer&&win===1-i;
    const q=fanSide(f[0],f[1],f[2],f[4]*(FL()?-1:1),happy,sad,f[3],now+i);
    if(happy) wa(q[0],q[1]-q[2]*2.1,i?['빨강 이겨라!','와아!'][G.sc[1]%2]:['파랑 잘한다!','와아!'][G.sc[0]%2],q[2]*1.7);
    else if(sad) wa(q[0],q[1]-q[2]*2.1,'아이고',q[2]*1.5); });
  // 떨어질 자리(공이 다복 쪽에서 오면 내 땅에 그림자 미리)
  if(b.live&&b.side===0&&b.bounces===0){ const l=landAt(); if(l.z<0){ const q=P(l.x,l.z,0); X.fillStyle='rgba(30,74,118,.4)'; X.beginPath(); X.ellipse(q[0],q[1],q[2]*.34,q[2]*.12,0,0,7); X.fill(); } }
  // 먼 쪽부터: 다복 · (공이 다복 쪽이면 공) · 그물 · (공이 내 쪽이면 공) · 나
  const go=inZone(0), FLp=FL(), myTag=two()?'':(FLp?'우리 선수':'나');
  if(FLp){ if(b.z<0&&b.z<G.p[0].z) ballDraw(b,go); const bq=person(G.p[0].x,G.p[0].z,BLUE,true,G.p[0].kick,0,false,false,now,G.p[0],1.45); if(myTag) tag(bq,myTag); if(b.z<0&&b.z>=G.p[0].z) ballDraw(b,go); if(G.st==='play'&&G.opPick&&b.live&&b.side===0) mark(G.opPick.x,G.opPick.z,'#D6333F','다복이 찍은 곳'); }
  else { person(G.p[1].x,G.p[1].z,RED,true,G.p[1].kick,0,false,true,now,G.p[1],1.45); if(b.z>=0) ballDraw(b,go); }
  // 그물
  const n1=P(-CW/2-.15,0,0), n2=P(CW/2+.15,0,0), t1=P(-CW/2-.15,0,NETH), t2=P(CW/2+.15,0,NETH);
  X.fillStyle='rgba(255,255,255,.22)'; poly([[n1[0],n1[1]],[n2[0],n2[1]],[t2[0],t2[1]],[t1[0],t1[1]]]); X.fill();
  X.strokeStyle='rgba(255,255,255,.65)'; X.lineWidth=1; for(let i=1;i<16;i++){ const xx=n1[0]+(n2[0]-n1[0])*i/16; X.beginPath(); X.moveTo(xx,n1[1]); X.lineTo(xx,t1[1]); X.stroke(); }
  for(let j=1;j<5;j++){ const yy=n1[1]+(t1[1]-n1[1])*j/5; X.beginPath(); X.moveTo(n1[0],yy); X.lineTo(n2[0],yy); X.stroke(); }
  X.strokeStyle='#fff'; X.lineWidth=Math.max(4,t1[2]*.08); X.beginPath(); X.moveTo(t1[0],t1[1]); X.lineTo(t2[0],t2[1]); X.stroke();
  X.lineWidth=Math.max(4,t1[2]*.07); [[n1,t1],[n2,t2]].forEach(([u,v])=>{ X.beginPath(); X.moveTo(u[0],u[1]); X.lineTo(v[0],v[1]-3); X.stroke(); });
  // ✕ 표 그리기
  function mark(x,z,col,label){ if(label) label=label.replace(/다복/g,OPN()); const q=P(x,z,0), r=Math.max(9,q[2]*.22); X.strokeStyle=col; X.lineWidth=Math.max(4,q[2]*.07); X.lineCap='round';
    X.beginPath(); X.moveTo(q[0]-r,q[1]-r*.45); X.lineTo(q[0]+r,q[1]+r*.45); X.moveTo(q[0]+r,q[1]-r*.45); X.lineTo(q[0]-r,q[1]+r*.45); X.stroke();
    if(label){ X.fillStyle=/찍은 곳/.test(label)?'#1D2433':col; X.font='900 '+Math.round(Math.max(13,q[2]*.2))+'px sans-serif'; X.textAlign='center'; X.fillText(label,q[0],q[1]+r*2.1); } }
  // 고를 때: 다복 땅이 노랗게 반짝 · 맨 위 안내 · 처음 세 번은 손가락
  let back=0; if(canPick()){ const pul=(Math.sin(now*6)+1)/2, cc=(x,z)=>{ const q=P(x,z,0); return [q[0],q[1]]; };
    X.fillStyle='rgba(242,194,48,'+(preT()?.06+.05*pul:.12+.14*pul)+')'; poly([cc(-CW/2,.02),cc(CW/2,.02),cc(CW/2,L),cc(-CW/2,L)]); X.fill(); X.strokeStyle='rgba(242,194,48,'+(preT()?.45:.9)+')'; X.lineWidth=3; X.stroke();
    if(G.choice==null&&!preT()){ X.font='900 '+Math.round(H*.026)+'px sans-serif'; X.textAlign='center'; const t1=(FL()?'나는 감독 · 다복 땅에 찰 자리를 찍어 주세요':(two()?'공이 떨어질 자리를 다복 땅에 찍으세요':'나는 파랑 선수 · 다복 땅에 찍으세요')).replace(/다복/g,OPN()), t2=FL()?'우리 선수(파랑)가 감독이 찍은 ✕ 로 차요':'찍은 곳(✕)에 공이 떨어져요', w=Math.max(X.measureText(t1).width,X.measureText(t2).width)+24, y0=H*.02; X.fillStyle='rgba(30,74,118,.94)'; rr(W/2-w/2,y0,w,H*.082,12); X.fill(); X.fillStyle='#fff'; X.fillText(t1,W/2,y0+H*.033); X.fillStyle='#FFE58A'; X.fillText(t2,W/2,y0+H*.068);
      if((G.picks||0)<3){ const o=G.p[1], fx0=(o.x>0?-1:1)*CW*.3, fz=L*.72, q=P(fx0,fz,0), bob=Math.abs(Math.sin(now*5))*q[2]*.25; X.font=Math.round(Math.max(30,q[2]*.7))+'px sans-serif'; X.fillText('👆',q[0]+q[2]*.08,q[1]+q[2]*.6+bob); mark(fx0,fz,'rgba(184,134,11,.55)',''); } } }
  // 내가 찍은 곳 (✕ · 노랑 / 줄 밖이면 빨강)
  const mp=(canPick()&&G.choice)||(G.st==='play'&&G.myPick&&b.live&&b.side===1?G.myPick:null);
  if(mp){ const ok=isIn(mp.x,mp.z,1); mark(mp.x,mp.z,ok?'#B8860B':'#D6333F',ok?(G.choice?(FL()?'여기로 차!':'여기로!'):CO('내가 찍은 곳')):'밖!');
    if(canPick()&&G.choice){ const a=P(G.p[0].x,G.p[0].z+.3,0), c2=P(mp.x,mp.z,0); X.strokeStyle='rgba(184,134,11,.8)'; X.lineWidth=3; X.setLineDash([7,7]); X.beginPath(); X.moveTo(a[0],a[1]); X.quadraticCurveTo((a[0]+c2[0])/2,Math.min(a[1],c2[1])-H*.08,c2[0],c2[1]); X.stroke(); X.setLineDash([]); } }
  // 다복이 찍은 곳 (내 땅 · 빨강 ✕)
  if(!FLp){ if(G.st==='play'&&G.opPick&&b.live&&b.side===0) mark(G.opPick.x,G.opPick.z,'#D6333F','다복이 찍은 곳');
  if(b.z<0&&b.z>=G.p[0].z) ballDraw(b,go);
  const mq=person(G.p[0].x,G.p[0].z,BLUE,false,G.p[0].kick,back,false,false,now,G.p[0],1.45); if(myTag) tag(mq,myTag);
  if(b.z<0&&b.z<G.p[0].z) ballDraw(b,go); }
  else { if(b.z>=0&&b.z<=G.p[1].z) ballDraw(b,go); person(G.p[1].x,G.p[1].z,RED,false,G.p[1].kick,0,false,true,now,G.p[1],1.45); if(b.z>G.p[1].z) ballDraw(b,go); }
    if(fxA>0&&fxT){ X.globalAlpha=Math.min(1,fxA*1.6); X.fillStyle=fxC; X.font='900 '+Math.round(H*.06)+'px sans-serif'; X.textAlign='center'; X.fillText(fxT.replace(/다복/g,OPN()),W/2,HOR-H*.02); X.globalAlpha=1; } }


let t0=0, raf=0;
function loop(t){ if(!$('jkcv')) return; const dt=Math.min(.033,(t-(t0||t))/1000); t0=t; if(G&&G.gen===S.gen&&G.st!=='end'){ step(dt*.5*SPD); step(dt*.5*SPD); } fxA=Math.max(0,fxA-dt*1.1); draw(); raf=requestAnimationFrame(loop); }
function down(e){ e.preventDefault(); NA.unpoint(); if(!G||G.gen!==S.gen) return; const r=$('jkcv').getBoundingClientRect(), c=toCourt(e.clientX-r.left,e.clientY-r.top); if(!c) return;
  if(canPick()&&c.z>-.05){ pickAt(c.x,c.z); return; }
  if(canPick1()&&c.z<.05){ if(c.z>-.05){ SAY('그물 건너 아래 땅에 찍으세요'); return; } G.choice1={x:c.x,z:Math.max(c.z,-L-1.6)}; snd('tak',.5);
    if(G.st==='wait'){ const T=G.choice1; G.choice1=null; launch(1,T.x,T.z,2.3,false); G.opPick=T; G.myMiss=false; G.st='play'; G.rally=0; } return; }
  if(canPick()) SAY('그물 건너 다복 땅에 찍으세요'); }
function swPaint(){ const w=$('jksw'); if(!w) return; w.querySelectorAll('button').forEach(b=>b.classList.toggle('on',(b.dataset.m==='1')===CM)); }
return function(){ const bd=$('board'); bd.classList.add('jk'); bd.innerHTML='<canvas id="jkcv"></canvas>'; S.u='점';
  $('act').innerHTML=(two()?'':'<div class="jksw" id="jksw"><button type="button" data-m="0">⚽ 내가 선수</button><button type="button" data-m="1">📋 내가 감독</button></div>')+'<div class="jkinfo" id="jkinfo">'+esc(CO(OPN()+' 땅에 떨어질 자리를 찍으세요').replace(/다복/g,OPN()))+'</div>'; swPaint(); fit(); newGame();
  if($('jksw')) $('jksw').onclick=function(e){ const bt=e.target.closest('button'); if(!bt) return; const m=bt.dataset.m==='1'; if(m===CM) return; CM=m; try{ localStorage.setItem('nori-jk-coach',m?'1':'0'); }catch(er){} swPaint(); snd('tak',.5); newGame(); { const ji=$('jkinfo'); if(ji){ ji.textContent=CO(OPN()+' 땅에 떨어질 자리를 찍으세요').replace(/다복/g,OPN()); ji.classList.add('go'); } } SAY(m?'나는 감독 · 우리 선수(파랑)는 그물 건너 위에서 감독이 찍은 곳으로 차요':'나는 파랑 선수 · 다복 땅에 공이 떨어질 자리를 찍으세요'); };
  $('jkcv').addEventListener('pointerdown',down); cancelAnimationFrame(raf); t0=0; raf=requestAnimationFrame(loop);
  try{ new ResizeObserver(fit).observe(bd); }catch(e){}
  window.__jk={get G(){ return G; },pickAt:pickAt,canPick:canPick,isIn:isIn}; };
})();
