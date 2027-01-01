/* ───────── 배드민턴 (261209 · 대표 「배드민턴」 › 시안 v0.5 · 19시 30분 「올려 ok」) ─────────
   족구에서 대표가 고른 방식 그대로: 내 뒤에서 보는 동네 공원 코트 · 받는 건 선수가 알아서 · 상대 땅에 「셔틀콕이 떨어질 자리」를 찍으면 그 ✕ 자리로 정확히.
   배드민턴다운 것: 땅에 닿으면 끝(튀지 않음) · 올라갈 때 빠르고 꼭대기에서 툭 꺾여 천천히 떨어짐 · 그물 1.55m
     · 찍는 자리에 따라 치는 법이 저절로: 뒤쪽 깊게 = 높이 멀리 · 그물 바로 뒤 = 살짝 · 가운데 = 빠르게 · 높이 뜬 공이 앞으로 오면 「스매시!」
   사장님: BOSS.badminton.err 실수 바탕(최소 · 최대) · 시안 v0.5(대표 16시 52분 「2단계 더」) 그대로 · 승률 기록 보고 맞춤.
   친구와: 폰 하나로 · 셔틀콕이 친구 쪽이면 친구가 아래(내) 땅에 떨어질 자리를 찍음.
   화면: 노트북처럼 넓고 낮아도 코트 전체가 들어옴(F = min(W, H) 꼴 · 119번 1절). */
var bdStart=(function(){
var X=null;
function OPN(){ return two()?'친구':shopName(); }
function SAY(t){ $('say').innerHTML=esc(String(t).replace(/다복/g,OPN())); }
var BLUE='#2F64E0', RED='#D6333F';
const sHit=s=>snd(s?'smash':'shuttle',.9), sNet=()=>snd('miss',.45), sPoint=()=>snd('ding',.45), sLose=()=>snd('miss',.3), sCheer=()=>snd('cheer',.8);
/* 코트 (미터) · 내 뒤에서 보는 원근 · x 좌우 · z 앞뒤(내 쪽 음수 · 그물 0 · 다복 쪽 양수) · y 높이 */
const CW=4.0, L=3.6, NETH=1.55, HITH=1.25, GOAL=5;
let W=0,H=0,DPR=1, F=1, D0=40.0, CAMH=6, HOR=0; const NEAR=.68;   /* 내 쪽 땅 줄이는 몫(저쪽이 더 넓어 보이게) */
function fit(){ const bd=$('board'), cv=$('bdcv'); if(!cv) return; W=bd.clientWidth; H=bd.clientHeight; DPR=Math.min(devicePixelRatio||1,2);
  cv.width=W*DPR; cv.height=H*DPR; cv.style.width=W+'px'; cv.style.height=H+'px'; X=cv.getContext('2d'); X.setTransform(DPR,0,0,DPR,0,0);
  F=Math.min(W*.8,H*.6)*D0/(CW+1.0); CAMH=(H*.68)/(F*(1/D0-1/((1+NEAR)*L+D0))); HOR=H*.86-CAMH*F/D0; }
const zz=z=>z<0?z*NEAR:z, sc=z=>F/(zz(z)+NEAR*L+D0);
const P=(x,z,y)=>{ const k=sc(z); return [W/2+x*k, HOR+(CAMH-(y||0))*k, k]; };
/* 판 · 셔틀콕 비행: 한 번 날아가는 길을 u(0~1)로 · 앞으로 가는 건 처음엔 빠르고 끝은 느림 */
let G=null, fxT='', fxA=0, fxC='#1E4A76';
function newGame(){ const lv=(BOSS.badminton&&BOSS.badminton.err)||[.012,.018]; G={gen:S.gen,sc:[0,0],serve:0,st:'wait',t:0,fl:null,p:[{x:0,z:-L*.55,sw:0},{x:0,z:L*.55,sw:0}],rally:0,eb:lv[0]+Math.random()*(lv[1]-lv[0])}; paint(); place(); }
function paint(){ S.sc=G.sc.slice(); vs(null); }
function fx(t,c){ fxT=t; fxC=c||'#1E4A76'; fxA=1; }
function place(){ const s=G.serve; G.st='wait'; G.t=0; G.choice=null; G.choice1=null; G.myPick=null; G.opPick=null; G.fl=null; G.smashNext=false;
  G.p[0].x=0; G.p[0].z=-L*.7; G.p[1].x=0; G.p[1].z=L*.7; G.sh={x:G.p[s].x+(s?-.25:.25), z:G.p[s].z+(s?-.35:.35), y:1.0};
  SAY(s?(two()?'친구 서브 · 친구가 아래 땅에 떨어질 자리를 찍어요':'다복 서브 · 셔틀콕이 오는 동안 다복 땅에 떨어질 자리를 찍으세요'):'내 서브 · 다복 땅에 셔틀콕이 떨어질 자리를 찍으세요'); }
const KIND={clear:{H:4.6,T:1.75,nm:'높이 멀리'},drop:{H:2.4,T:1.35,nm:'살짝'},drive:{H:2.15,T:.95,nm:'빠르게'},smash:{H:0,T:.6,nm:'스매시!'},serve:{H:3.4,T:1.5,nm:''}};
function kindFor(z,smash){ if(smash) return 'smash'; const d=Math.abs(z)/L; return d>.68?'clear':(d<.36?'drop':'drive'); }
function shoot(who,tx,tz,kind){ if(kind==='smash') G.sh={x:G.sh.x,z:G.sh.z,y:2.7}; const s=G.sh, k=KIND[kind]; G.fl={who,fx:s.x,fz:s.z,fy:s.y,tx,tz,kind,T:k.T,H:kind==='smash'?0:Math.max(k.H,NETH+.7),u:0};
  G.p[who].sw=1; sHit(kind==='smash'); if(kind==='smash') fx('스매시!','#C0392B'); }
const pu=u=>1-(1-u)*(1-u)*(1-.35*u);
function flPos(f,u){ const p=pu(u), x=f.fx+(f.tx-f.fx)*p, z=f.fz+(f.tz-f.fz)*p;
  let y; if(f.kind==='smash') y=f.fy*(1-u)+.9*4*u*(1-u); else { const A=f.H-f.fy*.5; y=f.fy*(1-u)+4*A*u*(1-u)*(1-u*.25); }
  return {x,z,y:Math.max(0,y)}; }
function hitU(f){ for(let u=.55;u<.99;u+=.005){ if(flPos(f,u).y<=HITH) return u; } return .95; }
function isIn(x,z,side){ return Math.abs(x)<=CW/2&&(side?(z>0&&z<=L):(z<0&&z>=-L)); }
function canPick(){ return (G.st==='wait'&&G.serve===0)||(G.st==='play'&&G.fl&&G.fl.who===1); }
function canPick1(){ return two()&&((G.st==='wait'&&G.serve===1)||(G.st==='play'&&G.fl&&G.fl.who===0)); }
function toCourt(sx,sy){ const k=(sy-HOR)/CAMH; if(k<=0) return null; const q=F/k-NEAR*L-D0; return {x:(sx-W/2)/k, z:q<0?q/NEAR:q}; }
function pickAt(x,z){ if(!canPick()) return; if(z<=.05){ SAY('그물 건너 다복 땅에 찍으세요'); return; }
  G.choice={x,z:Math.min(z,L+1.6)}; G.picks=(G.picks||0)+1; snd('tak',.4);
  SAY(isIn(x,z,1)?'✕ 자리에 떨어져요 · '+KIND[kindFor(z,G.smashNext)].nm+(G.smashNext?'':' 쳐요'):'줄 밖이에요! 다시 찍으면 바뀌어요');
  if(G.st==='wait'){ const T=G.choice; G.choice=null; G.myPick=T; shoot(0,T.x,T.z,'serve'); G.st='play'; G.rally=0; G.cpuMiss=decideMiss(1,T,'serve'); } }
/* 받을지: 떨어질 자리와 받는 사람 사이 거리 · 스매시면 더 놓침 · 밖이면 안 받음(그대로 밖) */
function decideMiss(w,T,kind){ const p=G.p[w], d=Math.hypot(T.x-p.x,T.z-p.z);
  if(!isIn(T.x,T.z,w)) return true;
  if(w===1&&!two()){ const easy=G.sc[0]+G.sc[1]<3; let m=Math.max(0,Math.min(.18,(d-3.0)/6))*(easy?.7:1)+G.eb+.035*Math.max(0,G.rally-4); if(kind==='smash') m+=.12; if(kind==='drop') m+=.02; return Math.random()<m; }
  let m=Math.max(0,Math.min(.5,(d-2.0)/3.6)); if(kind==='smash') m+=.25; return Math.random()<m; }
function myHit(){ const smash=G.smashNext; const T=G.choice||{x:0,z:L*.55}; const kind=kindFor(T.z,smash);
  G.myPick=T; G.choice=null; G.smashNext=false; shoot(0,T.x,T.z,kind); G.rally++; G.cpuMiss=decideMiss(1,T,kind); G.cpuSmash=!two()&&!G.cpuMiss&&kind==='drive'&&Math.random()<.25; }
function friendHit(){ G.myPick=null; const T=G.choice1||{x:0,z:-L*.55}; G.choice1=null; const kind=kindFor(T.z,false); G.opPick=T; shoot(1,T.x,T.z,kind); G.rally++; G.myMiss=decideMiss(0,T,kind); }
/* 다복: 내가 없는 곳 · 처음 두 점은 순하게 · 가끔 높이 짧게 띄움(내 스매시 기회) */
function cpuHit(){ if(two()){ friendHit(); return; } G.myPick=null; const me=G.p[0], easy=G.sc[0]+G.sc[1]<2, r=Math.random(); let tx,tz,kind;
  if(G.cpuSmash){ G.cpuSmash=false; tx=(me.x>0?-1:1)*CW*(.2+Math.random()*.2); tz=-L*(.45+Math.random()*.35); kind='smash'; }
  else if(easy&&r<.6){ tx=(Math.random()-.5)*1.2; tz=-L*(.45+Math.random()*.3); kind=kindFor(tz); }
  else { tx=(me.x>0?-1:1)*CW*(.3+Math.random()*.16); tz=me.z>-L*.5?-L*(.75+Math.random()*.2):-L*(.15+Math.random()*.2); kind=kindFor(tz); }
  if(Math.random()<.07&&kind!=='smash'){ tz=-L*(.35+Math.random()*.15); kind='clear'; G.smashNext=true; } else G.smashNext=false;
  if(Math.random()<G.eb*.6) tx+=Math.sign(tx||1)*1.3;
  const T={x:tx,z:tz}; G.opPick=T; shoot(1,tx,tz,kind); G.myMiss=decideMiss(0,T,kind); }
function cpuServe(){ const T={x:(Math.random()-.5)*CW*.5,z:-L*(.5+Math.random()*.35)}; G.opPick=T; shoot(1,T.x,T.z,'serve'); G.st='play'; G.rally=0; G.myMiss=decideMiss(0,T,'serve'); G.smashNext=false; SAY('셔틀콕이 오는 동안 다복 땅에 떨어질 자리를 찍으세요'); }
function point(w,why){ if(G.st!=='play') return; G.st='pt'; G.t=0; G.sc[w]++; paint(); G.serve=w; sCheer(); (w?sLose:sPoint)(); (G.log=G.log||[]).push(w+':'+why);
  fx(w?'다복 점수':'내 점수!',w?'#1D2433':'#2E7D46'); SAY(why+' · '+G.sc[0]+' : '+G.sc[1]); }
function step(dt){ G.t+=dt; G.p.forEach(p=>p.sw=Math.max(0,p.sw-dt*3));
  if(G.st==='pt'){ if(G.t>1.6){ if(G.sc[0]>=GOAL||G.sc[1]>=GOAL) end(); else place(); } return; }
  if(G.st==='wait'){ G.sh={x:G.p[G.serve].x+(G.serve?-.25:.25),z:G.p[G.serve].z+(G.serve?-.35:.35),y:1.0}; if(G.serve===1&&!two()&&G.t>1.2) cpuServe(); info(); return; }
  if(G.st!=='play'||!G.fl) return; const f=G.fl, rw=1-f.who, miss=rw===1?G.cpuMiss:G.myMiss;
  f.u+=dt/f.T; const hu=hitU(f), q=flPos(f,Math.min(1,f.u)); G.sh=q;
  const hp=flPos(f,hu), p=G.p[rw], tx=hp.x, tz=hp.z+(rw?.35:-.35), want={x:miss?p.x+(tx-p.x)*.55:tx, z:miss?p.z+(tz-p.z)*.55:tz};
  [0,1].forEach(w=>{ const pp=G.p[w], tg=w===rw?want:{x:0,z:(w?1:-1)*L*.55}, sp=(w?4.2:4.8)*dt, dx=tg.x-pp.x, dz=tg.z-pp.z, d=Math.hypot(dx,dz), mv=Math.min(d,sp);
    if(d>1e-3){ pp.x+=dx/d*mv; pp.z+=dz/d*mv; } pp.spd=mv/Math.max(dt,1e-4); pp.ph=(pp.ph||0)+mv*5; });
  if(f.u<1){ const pz=flPos(f,Math.max(0,f.u-dt/f.T)).z; if((pz<0)!==(q.z<0)&&q.y<NETH){ sNet(); point(f.who?0:1,(f.who?'다복':'내')+' 셔틀콕이 그물에 걸렸어요'); return; } }
  if(!miss&&f.u>=hu){ if(rw===0) myHit(); else cpuHit(); return; }
  if(miss&&f.u>=hu&&!f.whiff){ f.whiff=true; G.p[rw].sw=1; if(isIn(f.tx,f.tz,rw)) fx('헛스윙!','#C0392B'); }
  if(f.u>=1){ const inn=isIn(f.tx,f.tz,rw); point(inn?f.who:rw, inn?(rw?'다복이 못 받았어요':'못 받았어요'):(f.who?'다복 셔틀콕이 밖으로 나갔어요':'밖으로 나갔어요')); return; }
  info(); }
function info(){ const bt=$('bdinfo'); if(!bt||!G) return;
  bt.textContent=(two()&&canPick1())?'친구 차례 · 위쪽 사람이 아래 땅에 떨어질 자리를 찍어요':canPick()?(G.choice?(isIn(G.choice.x,G.choice.z,1)?'찍은 ✕ 자리에 떨어져요':'✕ 가 줄 밖이에요!'):(G.smashNext?'스매시 기회! 떨어질 자리를 찍으세요':'다복 땅에 떨어질 자리를 찍으세요')):(G.myPick?'찍은 곳으로 날아가요':'다복이 받는 중…');
  bt.textContent=bt.textContent.replace(/다복/g,OPN()); bt.classList.toggle('go',canPick()&&G.choice==null); }
function end(){ G.st='end'; { const bt=$('bdinfo'); if(bt) bt.textContent='끝!'; } const a=G.sc[0], c=G.sc[1], det='나 '+a+'점 · '+OPN()+' '+c+'점'; SAY(a>c?'이겼다! '+a+' : '+c:OPN()+' 이겼다 · '+a+' : '+c); setTimeout(function(){ if(G&&G.gen===S.gen) finish(a>c,a,c,det); },900); }

/* 그림 (시안 v0.5 그대로 · 「다복」 글씨는 상대 이름으로) */
function rr(x,y,w,h,r){ X.beginPath(); if(X.roundRect) X.roundRect(x,y,w,h,r); else X.rect(x,y,w,h); }
function poly(pts){ X.beginPath(); pts.forEach((q,i)=>i?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1])); X.closePath(); }
function wa(x,y,t,s){ X.font='900 '+Math.round(s*.3)+'px sans-serif'; const w=X.measureText(t).width+s*.22, h=s*.4; x=Math.min(Math.max(x,w/2+4),W-w/2-4);
  X.fillStyle='#fff'; rr(x-w/2,y-h,w,h,h/2); X.fill(); X.fillStyle='#E8577A'; X.textAlign='center'; X.textBaseline='middle'; X.fillText(t,x,y-h/2); X.textBaseline='alphabetic'; }
function fanSide(x,z,col,face,happy,sad,girl,t){ const q=P(x,z,0), k=q[2], h=k*1.6, hop=happy?Math.abs(Math.sin(t*10))*h*.07:0;
  X.save(); X.translate(q[0],q[1]-hop); X.scale(face,1); X.lineCap='round';
  X.strokeStyle='#24303C'; X.lineWidth=h*.075; X.beginPath(); X.moveTo(-h*.02,-h*.46); X.lineTo(-h*.06,0); X.moveTo(h*.03,-h*.46); X.lineTo(h*.06,0); X.stroke();
  X.fillStyle=col; rr(-h*.1,-h*.82,h*.2,h*.4,h*.05); X.fill(); if(girl){ X.beginPath(); X.moveTo(-h*.11,-h*.5); X.lineTo(h*.11,-h*.5); X.lineTo(h*.15,-h*.36); X.lineTo(-h*.15,-h*.36); X.closePath(); X.fill(); }
  X.strokeStyle=col; X.lineWidth=h*.065; X.beginPath(); X.moveTo(h*.02,-h*.76);
  if(happy){ X.lineTo(h*.1,-h*1.08); X.moveTo(-h*.02,-h*.76); X.lineTo(-h*.06,-h*1.08); } else if(sad){ X.lineTo(h*.08,-h*.94); } else { X.lineTo(h*.12,-h*.58); X.lineTo(h*.2,-h*.66); } X.stroke();
  X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,-h*.92,h*.1,0,7); X.fill(); X.beginPath(); X.arc(h*.09,-h*.9,h*.025,0,7); X.fill();
  X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.02,-h*.95,h*.1,Math.PI*.85,Math.PI*1.9); X.fill(); X.fillStyle='#1F2933'; X.beginPath(); X.arc(h*.05,-h*.93,h*.013,0,7); X.fill();
  if(girl){ X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.12,-h*.9,h*.045,0,7); X.fill(); X.fillStyle='#E8577A'; X.beginPath(); X.arc(-h*.09,-h*.96,h*.025,0,7); X.fill(); }
  X.restore(); return q; }
function person(x,z,col,front,cheer,girl,t,mv,sz){ const q=P(x,z,0), k=q[2], h=k*(sz||1.75), run=mv&&mv.spd>.4, ph=mv?mv.ph:0, sw=run?Math.sin(ph):0;
  const hop=cheer?Math.abs(Math.sin(t*10))*h*.06:(run?Math.abs(Math.sin(ph))*h*.05:(mv?Math.abs(Math.sin(t*7))*h*.025:0));
  X.save(); X.translate(q[0],q[1]-hop); X.lineCap='round';
  X.strokeStyle='#24303C'; X.lineWidth=h*.075; X.beginPath(); X.moveTo(-h*.06,-h*.46); X.lineTo(-h*.07+sw*h*.1,-(run?Math.max(0,-sw)*h*.08:0)); X.stroke();
  X.beginPath(); X.moveTo(h*.06,-h*.46); X.lineTo(h*.07-sw*h*.1,-(run?Math.max(0,sw)*h*.08:0)); X.stroke();
  X.fillStyle=col; rr(-h*.13,-h*.82,h*.26,h*.4,h*.05); X.fill();
  X.strokeStyle=col; X.lineWidth=h*.065; X.beginPath(); if(cheer){ X.moveTo(-h*.11,-h*.78); X.lineTo(-h*.22,-h*1.05); X.moveTo(h*.11,-h*.78); X.lineTo(h*.22,-h*1.05); } else { X.moveTo(-h*.11,-h*.78); X.lineTo(-h*.2-sw*h*.06,-h*.5-(run?h*.06:0)); X.moveTo(h*.11,-h*.78); X.lineTo(h*.2+sw*h*.06,-h*.5-(run?h*.06:0)); } X.stroke();
  X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,-h*.92,h*.1,0,7); X.fill(); X.fillStyle='#2A2A2A';
  if(front){ X.beginPath(); X.arc(0,-h*.95,h*.1,Math.PI,0); X.fill(); X.fillStyle='#1F2933'; X.beginPath(); X.arc(-h*.035,-h*.92,h*.012,0,7); X.arc(h*.035,-h*.92,h*.012,0,7); X.fill(); }
  else { X.beginPath(); X.arc(0,-h*.93,h*.1,0,7); X.fill(); }
  if(girl){ X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.1,-h*.9,h*.035,0,7); X.arc(h*.1,-h*.9,h*.035,0,7); X.fill(); }
  X.restore(); return q; }
function racket(q,w,sw){ const k=q[2], h=k*1.45, side=w?-1:1, hx=q[0]+side*h*.2, hy=q[1]-h*.55, a=side*(1.0-(sw>0?Math.sin((1-sw)*Math.PI)*1.3:0));   /* 오른손 · 옆으로 비스듬히(V) */
  const ex=hx+Math.sin(a)*h*.45, ey=hy-Math.cos(a)*h*.45; X.strokeStyle='#555'; X.lineWidth=Math.max(1.5,k*.03); X.beginPath(); X.moveTo(hx,hy); X.lineTo(ex,ey); X.stroke();
  X.save(); X.translate(ex+Math.sin(a)*h*.09,ey-Math.cos(a)*h*.09); X.rotate(a); X.strokeStyle='#E8577A'; X.lineWidth=Math.max(2,k*.035); X.beginPath(); X.ellipse(0,0,h*.075,h*.1,0,0,7); X.stroke();
  X.strokeStyle='rgba(255,255,255,.7)'; X.lineWidth=.8; for(let i=-2;i<=2;i++){ X.beginPath(); X.moveTo(i*h*.028,-h*.09); X.lineTo(i*h*.028,h*.09); X.stroke(); } X.restore(); }
function shuttle(s){ const g=P(s.x,s.z,0), q=P(s.x,s.z,s.y), k=q[2], r=Math.max(4,k*.13);
  X.fillStyle='rgba(0,0,0,.18)'; X.beginPath(); X.ellipse(g[0],g[1],r*1.5,r*.5,0,0,7); X.fill();
  X.save(); X.translate(q[0],q[1]); X.fillStyle='#fff'; X.strokeStyle='#888'; X.lineWidth=1;
  X.beginPath(); X.moveTo(-r*1.1,-r*1.6); X.lineTo(r*1.1,-r*1.6); X.lineTo(r*.45,0); X.lineTo(-r*.45,0); X.closePath(); X.fill(); X.stroke();
  X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,r*.25,r*.5,0,7); X.fill(); X.stroke(); X.restore(); }
function draw(){ if(!W||!X) return; X.clearRect(0,0,W,H); const now=performance.now()/1000, on=OPN();
  X.fillStyle='#DCEFF8'; X.fillRect(0,0,W,Math.max(0,HOR+H*.02));
  X.fillStyle='#8FC27A'; X.fillRect(0,HOR,W,H-HOR);
  for(let i=0;i<7;i++){ const x=W*(.04+i*.155), y=HOR+H*.01; X.fillStyle='#7A5A3A'; X.fillRect(x-3,y-H*.05,6,H*.05); X.fillStyle=i%2?'#5E9E5A':'#6DAE6B'; X.beginPath(); X.arc(x,y-H*.07,H*.045,0,7); X.fill(); }
  const c=(x,z)=>{ const q=P(x,z,0); return [q[0],q[1]]; };
  X.fillStyle='#7DB56A'; poly([c(-CW/2,-L),c(CW/2,-L),c(CW/2,L),c(-CW/2,L)]); X.fill(); X.strokeStyle='rgba(255,255,255,.9)'; X.lineWidth=2; X.stroke();
  { let a1=c(0,-L), a2=c(0,-L*.22); X.beginPath(); X.moveTo(a1[0],a1[1]); X.lineTo(a2[0],a2[1]); X.stroke(); a1=c(0,L*.22); a2=c(0,L); X.beginPath(); X.moveTo(a1[0],a1[1]); X.lineTo(a2[0],a2[1]); X.stroke();
    [-1,1].forEach(sg=>{ const b1=c(-CW/2,sg*L*.22), b2=c(CW/2,sg*L*.22); X.beginPath(); X.moveTo(b1[0],b1[1]); X.lineTo(b2[0],b2[1]); X.stroke(); }); }
  if(!G) return;
  const cheer=G.st==='pt'&&G.t<1.4, win=G.st==='pt'?G.serve:-1;
  [[-CW/2-.8,-L*.3,'#7FA6F0',0,1],[CW/2+.8,L*.1,'#F08A96',1,-1]].forEach((f,i)=>{ const happy=cheer&&win===i, sad=cheer&&win===1-i; const q=fanSide(f[0],f[1],f[2],f[4],happy,sad,f[3],now+i);
    if(happy) wa(q[0],q[1]-q[2]*2.1,i?['빨강 이겨라!','와아!'][G.sc[1]%2]:['파랑 잘한다!','와아!'][G.sc[0]%2],q[2]*1.7); else if(sad) wa(q[0],q[1]-q[2]*2.1,'아이고',q[2]*1.5); });
  const mark=(x,z,col,label)=>{ if(label) label=label.replace(/다복/g,on); const q=P(x,z,0), r=Math.max(9,q[2]*.22); X.strokeStyle=col; X.lineWidth=Math.max(4,q[2]*.07); X.lineCap='round';
    X.beginPath(); X.moveTo(q[0]-r,q[1]-r*.45); X.lineTo(q[0]+r,q[1]+r*.45); X.moveTo(q[0]+r,q[1]-r*.45); X.lineTo(q[0]-r,q[1]+r*.45); X.stroke();
    if(label){ X.fillStyle=/찍은 곳/.test(label)?'#1D2433':col; X.font='900 '+Math.round(Math.max(13,q[2]*.2))+'px sans-serif'; X.textAlign='center'; X.fillText(label,q[0],q[1]+r*2.1); } };
  const s=G.sh||{x:0,z:0,y:1};
  const oq=person(G.p[1].x,G.p[1].z,RED,true,false,true,now,G.p[1],1.45); racket(oq,1,G.p[1].sw);
  if(s.z>=0) shuttle(s);
  const n1=P(-CW/2-.2,0,0), n2=P(CW/2+.2,0,0), t1=P(-CW/2-.2,0,NETH), t2=P(CW/2+.2,0,NETH), m1=P(-CW/2-.2,0,NETH*.45);
  X.fillStyle='rgba(255,255,255,.22)'; poly([[m1[0],m1[1]],[n2[0],m1[1]+(n2[1]-n1[1])],[t2[0],t2[1]],[t1[0],t1[1]]]); X.fill();
  X.strokeStyle='rgba(255,255,255,.65)'; X.lineWidth=1; for(let i=1;i<18;i++){ const xx=n1[0]+(n2[0]-n1[0])*i/18; X.beginPath(); X.moveTo(xx,m1[1]); X.lineTo(xx,t1[1]); X.stroke(); }
  for(let j=0;j<5;j++){ const yy=m1[1]+(t1[1]-m1[1])*j/5; X.beginPath(); X.moveTo(n1[0],yy); X.lineTo(n2[0],yy); X.stroke(); }
  X.strokeStyle='#fff'; X.lineWidth=Math.max(4,t1[2]*.07); X.beginPath(); X.moveTo(t1[0],t1[1]); X.lineTo(t2[0],t2[1]); X.stroke();
  X.strokeStyle='#5A6470'; X.lineWidth=Math.max(3,t1[2]*.05); [[n1,t1],[n2,t2]].forEach(([u,v])=>{ X.beginPath(); X.moveTo(u[0],u[1]); X.lineTo(v[0],v[1]-3); X.stroke(); });
  if(canPick()||canPick1()){ const pul=(Math.sin(now*6)+1)/2, mine=canPick(), z0=mine?.02:-.02, z1=mine?L:-L;
    X.fillStyle='rgba(242,194,48,'+(.12+.14*pul)+')'; poly([c(-CW/2,z0),c(CW/2,z0),c(CW/2,z1),c(-CW/2,z1)]); X.fill(); X.strokeStyle='rgba(242,194,48,.9)'; X.lineWidth=3; X.stroke();
    if(mine&&G.choice==null){ X.font='900 '+Math.round(Math.max(13,Math.min(H*.026,W*.038)))+'px sans-serif'; X.textAlign='center'; const t1s=G.smashNext?'스매시 기회! 떨어질 자리를 찍으세요':'셔틀콕이 떨어질 자리를 '+on+' 땅에 찍으세요', t2s='찍은 곳(✕)에 셔틀콕이 떨어져요', w=Math.min(W-8,Math.max(X.measureText(t1s).width,X.measureText(t2s).width)+24), y0=H*.02;
      X.fillStyle=G.smashNext?'rgba(192,57,43,.94)':'rgba(30,74,118,.94)'; rr(W/2-w/2,y0,w,H*.082,12); X.fill(); X.fillStyle='#fff'; X.fillText(t1s,W/2,y0+H*.033); X.fillStyle='#FFE58A'; X.fillText(t2s,W/2,y0+H*.068);
      if((G.picks||0)<3){ const o=G.p[1], fx0=(o.x>0?-1:1)*CW*.3, fz=L*.72, q=P(fx0,fz,0), bob=Math.abs(Math.sin(now*5))*q[2]*.25; X.font=Math.round(Math.max(30,q[2]*.7))+'px sans-serif'; X.fillText('👆',q[0]+q[2]*.08,q[1]+q[2]*.6+bob); mark(fx0,fz,'rgba(184,134,11,.55)',''); } } }
  const f=G.fl, mp=(canPick()&&G.choice)||(G.st==='play'&&f&&f.who===0?G.myPick:null);
  if(mp){ const ok=isIn(mp.x,mp.z,1); mark(mp.x,mp.z,ok?'#B8860B':'#D6333F',ok?(G.choice?'여기로!':'내가 찍은 곳'):'밖!'); }
  if(G.st==='play'&&f&&f.who===1&&G.opPick) mark(G.opPick.x,G.opPick.z,'#D6333F','다복이 찍은 곳');
  if(two()&&canPick1()&&G.choice1){ const ok=isIn(G.choice1.x,G.choice1.z,0); mark(G.choice1.x,G.choice1.z,ok?'#D6333F':'#999',ok?'친구가 찍은 곳':'밖!'); }
  if(s.z<0&&s.z>=G.p[0].z) shuttle(s);
  const mq=person(G.p[0].x,G.p[0].z,BLUE,false,false,false,now,G.p[0],1.45); racket(mq,0,G.p[0].sw);
  if(s.z<0&&s.z<G.p[0].z) shuttle(s);
  if(fxA>0&&fxT){ X.globalAlpha=Math.min(1,fxA*1.6); X.fillStyle=fxC; X.font='900 '+Math.round(Math.min(H*.06,W*.09))+'px sans-serif'; X.textAlign='center'; X.fillText(fxT.replace(/다복/g,on),W/2,H*.2); X.globalAlpha=1; } }

let t0=0, raf=0;
function loop(t){ if(!$('bdcv')) return; const dt=Math.min(.033,(t-(t0||t))/1000); t0=t; if(G&&G.gen===S.gen&&G.st!=='end'){ step(dt*.5); if(G.st!=='end') step(dt*.5); } fxA=Math.max(0,fxA-dt*1.1); draw(); raf=requestAnimationFrame(loop); }
function down(e){ e.preventDefault(); NA.unpoint(); if(!G||G.gen!==S.gen) return; const r=$('bdcv').getBoundingClientRect(), c=toCourt(e.clientX-r.left,e.clientY-r.top); if(!c) return;
  if(canPick()&&c.z>-.05){ pickAt(c.x,c.z); return; }
  if(canPick1()&&c.z<.05){ if(c.z>-.05){ SAY('그물 건너 아래 땅에 찍으세요'); return; } G.choice1={x:c.x,z:Math.max(c.z,-L-1.6)}; snd('tak',.4);
    if(G.st==='wait'){ const T=G.choice1; G.choice1=null; G.opPick=T; shoot(1,T.x,T.z,'serve'); G.st='play'; G.rally=0; G.myMiss=decideMiss(0,T,'serve'); } return; }
  if(canPick()) SAY('그물 건너 다복 땅에 찍으세요'); }
return function(){ const bd=$('board'); bd.classList.add('bd'); bd.innerHTML='<canvas id="bdcv"></canvas>'; S.u='점';
  $('act').innerHTML='<div class="jkinfo" id="bdinfo">'+esc(OPN())+' 땅에 떨어질 자리를 찍으세요</div>'; fit(); newGame();
  $('bdcv').addEventListener('pointerdown',down); cancelAnimationFrame(raf); t0=0; raf=requestAnimationFrame(loop);
  try{ new ResizeObserver(fit).observe(bd); }catch(e){}
  window.__bd={get G(){ return G; },pickAt:pickAt,canPick:canPick,isIn:isIn}; };
})();
