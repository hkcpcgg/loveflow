/* 12/20 대표 「응원은 편 가르지 않고 내내」: 선수가 있는 동안 친구들 모두 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
/* ★ 현재 버전 ▶ nori/play/ski/index.html 의 engine.js · v1.0 · 261219 · 스포츠 둘째 「스키 점프」(대표 14:08 「좋습니다 · 올리시고」 · 시안 아티팩트 v0.8 그대로)
   대표 말씀 차례(12/19 12:51 ~ 13:57): 까마득한 높이 · 활강 → 끝에서 하늘로 치솟았다 떨어짐 → 끝을 더 치켜 올림 · 실수 더 → 넘어지면 별 빙글빙글 + 안전요원
   → 활주로 아래 바닥 넉넉하게 · 점프대 길게 → 날카로운 곳 모두 둥글게 · 활주로 위에서는 안 넘어짐 · 안전요원 둘이 아래에서(위에서 내려오면 부딪침) · 들것 없음
   → 점프대 모양 B(두툼한 판 · 굵은 기둥 · 둥근 아치 · 끝이 둥글게 휘어 내려가는 기둥 · 출발 집도 두툼하게 · 사람 중심 · 안전 중심)
   놀이: 세 번씩 번갈아 · 꾹 = 몸을 숙여 바람 탐 · 떼면 착지 자세 · 늦게 떼면 스키가 비탈과 나란하지 않아 데구루루(0점) · 점프대 끝에서 맞춰 누르면 「멋진 도약」
   점수 = 거리(16px = 1m) + 사뿐 착지 15 · K 170m · HS 195m · 상대 이름은 #opN 글(놀이판 안에서는 사업장 이름) */
(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();

/* 땅 모양: 높은 출발대 · 길고 가파른 활주로 · 점프대(수평) · 둥근 어깨 · 긴 착지 비탈 · 평평한 끝 */
const LIP=0,SL=0.72,PX=16,KX=170*16,HSX=195*16,X0=-2400;
function herm(x,x0,y0,m0,x1,y1,m1){const h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1}
const RUN=3400,RUN2=4000,Y260=424,YR=Y260+(RUN-260)*SL,YR2=YR+(RUN2-RUN)*0.3;
/* 높은 출발 탑에서 내려오는 가파른 활주로(기둥 위) · 수평 점프대 · 아주 길고 가파른 착지 비탈 · 멀리 아래 평평한 끝 */
function gy(x){
  if(x<-1400)return -205+(x+1400)*0.9;                       /* 가파른 활주로 */
  if(x<=-450)return herm(x,-1400,-205,0.9,-450,225,0);       /* 넉넉하게 휘어 내려가는 바닥 */
  if(x<=0)return herm(x,-450,225,0,0,0,-1.0);                 /* 길게 하늘 쪽으로 치켜 오르는 점프대 */
  if(x<=260)return herm(x,0,320,0.1,260,Y260,SL);            /* 점프대 끝보다 한참 아래에서 시작하는 착지 비탈 */
  if(x<=RUN)return Y260+(x-260)*SL;
  if(x<=RUN2)return herm(x,RUN,YR,SL,RUN2,YR2,0.02);
  return YR2+(x-RUN2)*0.02;
}
/* 활주로 밑 실제 땅(산비탈) */
function tr(x){if(x>=0)return gy(x);if(x>=-450)return herm(x,-450,420,0,0,320,0.1);return gy(x)+60+Math.min(420,-x*0.3)}
function gang(x){const d=1;return Math.atan2(gy(x+d)-gy(x-d),2*d)}
const LAND=Math.atan(SL);

/* 소리 */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-ski-snd')==='0'}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function noise(dur,f0,f1,q,vol,type){const a=ac();if(!a||muted)return;const n=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource();s.buffer=n;const f=a.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,a.currentTime);f.frequency.exponentialRampToValueAtTime(f1,a.currentTime+dur);
  const g=a.createGain();g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(vol,a.currentTime+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
function tone(fr,dur,vol){const a=ac();if(!a||muted)return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(fr,a.currentTime);o.frequency.exponentialRampToValueAtTime(fr*1.5,a.currentTime+dur);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+dur)}
const sWhoosh=()=>noise(0.9,300,2400,1.2,0.35);
const sSlide=()=>noise(0.6,900,500,0.7,0.12);
const sLand=()=>noise(0.5,1800,300,0.6,0.5,'lowpass');
const sCheer=()=>{noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)};

/* 놀이 상태 */
const ORDER=['me','db','me','db','me','db'];
let G;
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],pops:[],cam:{x:-600,y:-200,z:1},clock:0,mood:null,dogs:[],perch:[],snow:Array.from({length:60},()=>({x:Math.random(),y:Math.random(),s:0.4+Math.random()}))};drawBoard();if(go)startTurn()}
function startTurn(){
  const who=ORDER[G.turn];
  G.mood=null;pop.textContent='';G.medic=null;G.cam.x=X0+90;G.cam.y=gy(X0)-190;G.cam.z=0.5;G.medics=null;
  G.dogs=[{x:4500,home:4500,col:'#ffffff',run:false,dir:-1},{x:4650,home:4650,col:'#D9A441',run:false,dir:-1}];
  G.perch=[{x:4160,y:gy(4160)-21,i:0},{x:4172,y:gy(4172)-21,i:1},{x:4990,y:gy(4990)-21,i:2}];
  G.R={who,x:X0,v:200,ph:'wait',t:0,spin:0,tuck:0,lean:0,held:false,fin:false,trail:[],vx:0,vy:0,y:gy(X0),th:gang(X0),maxH:0,lastK:0,ai:null,score:0,ok:false};
  if(who==='db'){G.R.ai={gap:Math.random()<0.15?-1:110+Math.random()*160,at:Math.random()<0.08?-420+Math.random()*200:Math.random()<0.5?-75+Math.random()*65:999}}
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say(who==='me'?'나의 '+n+' 뛰기':OPN+'의 '+n+' 뛰기',who==='me'?'까마득한 출발대예요 · 꾹 누르는 동안 몸을 숙여 바람을 타요<br>땅에 닿기 전에 떼야 바르게 내려요':OPN+' 차례예요');
  setGo();
  setTimeout(()=>{G.R.ph='ride';hideSay();setGo()},2000);
}
const msgB=document.getElementById('msgB'),pop=document.getElementById('pop'),hud=document.getElementById('hud'),go=document.getElementById('go');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
function setGo(){const R=G.R;
  if(!R||R.who==='db'){go.className='wait';go.innerHTML=OPN+' 차례<small>보고 있어요</small>';return}
  if(R.ph==='air'&&R.held){go.className='on';go.innerHTML='몸을 숙여 바람 타는 중<small>떼면 착지 자세</small>'}
  else if(R.ph==='air'&&R.leaned){go.className='';go.innerHTML='착지 자세<small>다시 누르면 또 숙여요</small>'}
  else if(R.ph==='air'||R.ph==='ride'){go.className='';go.innerHTML='꾹 누르면 몸을 숙여 멀리<small>떼면 착지 자세</small>'}
  else if(R.ph==='wait'){go.className='wait';go.innerHTML='준비<small>곧 출발해요</small>'}
  else{go.className='wait';go.innerHTML='쭈욱 미끄러지는 중<small>잠깐 기다려요</small>'}}
function drawBoard(){
  for(const w of['me','db']){const el=document.getElementById(w==='me'?'dMe':'dDb');let h='';
    for(let i=0;i<3;i++){const r=G.res[w][i];const now=ORDER[G.turn]===w&&Math.floor(G.turn/2)===i&&!r;
      h+='<i class="'+(r?(r.ok?'ok':'no'):'')+(now?' now':'')+'">'+(r?(r.ok?r.score:'·'):'')+'</i>'}
    el.innerHTML=h;document.getElementById(w==='me'?'sMe':'sDb').textContent=G.res[w].reduce((a,r)=>a+r.score,0)}
}

/* 누르기 */
let down=false;
function press(v){if(v)ac();down=v;if(G&&G.R&&G.R.who==='me'){G.R.held=v&&G.R.ph==='air';setGo()}}
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);press(true)});
cv.addEventListener('pointerdown',e=>{e.preventDefault();press(true)});
for(const ev of['pointerup','pointercancel'])addEventListener(ev,()=>press(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-ski-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});

const TAU=Math.PI*2,SPIN=TAU/0.8,FIN=TAU/0.85;
function step(dt){
  G.clock=(G.clock||0)+dt;
  const R=G.R;if(!R)return;
  if(G.mood&&G.clock-(G.mood.last||G.mood.t0)>1.6&&G.clock-G.mood.t0>1.2){G.mood.last=G.clock;noise(1.2,1300+Math.random()*400,1500,0.8,0.1)}
  /* 강아지: 사람이 가까이 오면 같이 달림 */
  for(const d of G.dogs){const near=(R.ph==='slide'||R.ph==='roll'||R.ph==='sit')&&R.x>d.home-380;
    const tx=near?R.x-150-(d.col==='#ffffff'?0:70):d.home;const dx=tx-d.x;d.run=Math.abs(dx)>4;d.dir=dx>=0?1:-1;d.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*(near?Math.max(160,R.v+40):90))}
  /* 참새: 가까이 오면 날아감 */
  for(const b of G.perch){if(!b.fly&&(R.ph==='slide'||R.ph==='roll'||R.ph==='sit')&&R.x>b.x-260)b.fly=true;if(b.fly){b.x+=dt*120;b.y-=dt*90}}
  let ts=1;
  if(R.ph==='ride'){
    const pr=R.who==='me'?down:R.x>=R.ai.at;
    if(pr){if(R.x>-90)R.pop=true;if(R.who==='me')R.held=true}
    R.v=Math.min(620,R.v+dt*330);R.x+=R.v*dt*Math.cos(gang(R.x));R.y=gy(R.x);R.th=gang(R.x);R.tuck=1;
    if(Math.random()<dt*20)G.parts.push({x:R.x-30,y:R.y,vx:-60-Math.random()*60,vy:-40-Math.random()*40,l:0.6,s:2+Math.random()*2});
    if(R.x>=0){R.ph='air';R.x=0;R.y=LIP;R.vx=R.pop?490:470;R.vy=R.pop?-545:-480;R.t=0;R.tuck=0;sWhoosh();if(R.pop){popText('멋진 도약!');tone(700,0.3,0.2)}if(R.who==='me'&&down)R.held=true;setGo();hideSay()}
  }else if(R.ph==='air'){
    const d=dt*(0.6+0.4*Math.min(1,Math.abs(R.vy)/300));   /* 꼭대기에서 살짝 느리게 */
    if(R.who==='db'){const gp=gy(R.x)-R.y;R.held=R.ai.gap<0?R.t>0.12:(R.t>0.12&&!(R.t>1.0&&gp<R.ai.gap))}
    if(R.held){R.lean=Math.min(1,R.lean+d*4);R.leaned=true;R.rel=0}else{R.lean=Math.max(0,R.lean-d*3);R.rel=(R.rel||0)+d}
    R.t+=d;R.x+=R.vx*d;R.vy+=520*(1-0.3*R.lean)*d;R.vy=Math.min(R.vy,700);R.y+=R.vy*d;R.vx-=R.vx*0.03*(1-R.lean)*d;
    const ga=gang(R.x),fa=Math.atan2(R.vy,R.vx);R.th+=((R.lean>0.3?Math.max(fa,ga)-0.3:(R.vy<0?fa*0.6:ga))-R.th)*Math.min(1,d*2.5);
    const dist=R.x/PX;
    if(!R.top&&R.vy>=0){R.top=1;popText('하늘 높이!');tone(600,0.35,0.2)}
    if(!R.kp&&R.x>=KX){R.kp=1;popText('K 포인트 넘었다!');tone(660,0.3,0.22)}
    if(R.kp===1&&R.x>=HSX){R.kp=2;popText('대단해요!!');tone(880,0.3,0.22)}
    hud.innerHTML='거리 <b>'+dist.toFixed(1)+' m</b>';
    if(G.frame%2===0){R.trail.push({x:R.x,y:R.y,th:R.th,tuck:R.tuck,lean:R.lean});if(R.trail.length>6)R.trail.shift()}
    if(R.y>=gy(R.x)){land(R)}
  }else if(R.ph==='slide'||R.ph==='roll'||R.ph==='sit'){
    /* 비탈을 따라 당구알처럼: 내리막 힘 · 눈 마찰 · 바람 · 끝에서 옆으로 서며 멈춤 */
    const a=gang(R.x),fall=R.ph!=='slide';
    const mu=R.ph==='roll'?0.22:R.ph==='sit'?0.3:0.06,brake=(R.x>RUN+150&&R.ph==='slide')?220:0;
    R.v+=dt*(500*Math.sin(a)-mu*500*Math.cos(a)-0.00035*R.v*R.v-brake);
    if(R.v<0)R.v=0;
    R.x+=R.v*Math.cos(a)*dt;R.y=gy(R.x);R.t+=dt;
    if(R.ph==='roll'){R.rot+=R.v*dt/22;R.th=a+R.rot;R.tuck=1;if(R.v<260&&R.t>0.6){R.ph='sit';R.tuck=0;R.lean=0;R.th=a;if(!R.early)say(R.who==='me'?'데구루루 · 괜찮아요!':OPN+' 데구루루!',R.who==='me'?'조금 더 일찍 손을 떼면 바르게 서요':'이번엔 0점')}}
    else R.th=a;
    R.skid=brake>0&&R.v>30;
    if(R.v>30&&Math.random()<dt*(R.skid?70:28))G.parts.push({x:R.x+(R.skid?24:-18),y:R.y,vx:R.skid?R.v*0.5+40:-R.v*0.25,vy:-70-Math.random()*(R.skid?160:60),l:0.8,s:2+Math.random()*3});
    const MS=G.medics,mst=MS?MS[0].st:'';
    if(R.v<=0.5){R.still=(R.still||0)+dt;if((!MS||mst==='done')&&R.still>0.9&&R.ph2!==1){R.ph2=1;nextTurn()}}
    /* 안전요원 둘: 아래 펜스 쪽에서 뛰어 올라와 앞에 섬 · 「괜찮아요?」 · 엄지 척 (위 비탈에서 내려오면 부딪치니 아래에서) */
    if(MS){for(const M of MS){M.t+=dt;
      if(M.st==='go'){const tx=R.x+M.off,dx=tx-M.x;M.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*Math.max(300,R.v+60));M.near=Math.abs(dx)<3}}
      const L0=MS[0];
      if(L0.st==='go'&&MS.every(m=>m.near)&&R.v<=0.5){for(const m of MS){m.st='help';m.t=0}hideSay();tone(520,0.2,0.15);setTimeout(()=>tone(660,0.25,0.15),180)}
      else if(L0.st==='help'&&L0.t>1.8){for(const m of MS){m.st='ok';m.t=0}R.dizzy=0;R.ph='sit'}
      else if(L0.st==='ok'&&L0.t>1.4){for(const m of MS)m.st='done'}}
    if(R.ph==='sit'&&(!MS||mst==='go'||mst==='help'))R.dizzy=1;
    if(R.t>12&&R.ph2!==1){R.ph2=1;nextTurn()}
  }
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}
  G.parts=G.parts.filter(p=>p.l>0);
  /* 카메라 */
  /* 떠 있을 때는 땅이 함께 보이게: 사람과 땅 사이를 가운데로 · 높을수록 멀리 */
  const gap=Math.max(0,gy(R.x)-R.y);
  const zt=R.ph==='wait'?0.5:R.ph==='ride'?(R.x<-1400?0.55:0.6):R.ph==='air'?Math.max(0.3,Math.min(0.75,H*0.55/(gap+280))):0.8;G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const tx=R.ph==='wait'?R.x+90:R.x+(R.ph==='air'?200:R.ph==='ride'?220:120),ty=R.ph==='wait'?R.y-190:R.ph==='air'?Math.min((R.y+gy(R.x+200))/2,R.y+0.12*H/Math.max(0.3,G.cam.z)):R.ph==='ride'?R.y+120:R.y-60;
  const dz=R.dizzy&&R.v<=0.5,tx2=dz?R.x+40:tx,ty2=dz?R.y-60:ty;if(dz)G.cam.z+=(1.05-G.cam.z)*Math.min(1,dt*2);
  G.cam.x+=(tx2-G.cam.x)*Math.min(1,dt*4);G.cam.y+=(ty2-G.cam.y)*Math.min(1,dt*4);
}
function land(R){
  R.y=gy(R.x);const dist=Math.round(R.x/PX*10)/10;
  const tg=gang(R.x);R.ok=!R.held&&R.lean<0.25&&Math.abs(R.th-tg)<0.3;R.t=0;R.trail=[];hud.textContent='';R.held=false;
  for(let i=0;i<26;i++)G.parts.push({x:R.x+(Math.random()-0.5)*40,y:R.y,vx:(Math.random()-0.2)*220,vy:-80-Math.random()*200,l:0.9,s:2+Math.random()*3});
  sLand();
  const ga=gang(R.x);R.v=Math.min(720,Math.max(150,R.vx*Math.cos(ga)+R.vy*Math.sin(ga))*(R.ok?0.85:0.7));
  if(R.ok){R.ph='slide';R.th=ga;
    const tele=(R.leaned&&R.rel<=1.0)?15:0;R.score=Math.round(dist)+tele;
    say(dist.toFixed(1)+' m · 착지 성공!','점수 '+R.score+' (거리 '+Math.round(dist)+(tele?' · 사뿐 착지 '+tele:'')+')');sCheer();G.mood={k:'yay',t0:G.clock,who:R.who}}
  else{R.ph='roll';R.rot=R.th-ga;R.score=0;hideSay();sSlide();G.mood={k:'oh',t0:G.clock,who:R.who};G.medics=[{x:4250,off:58,st:'go',t:0,i:0},{x:4330,off:112,st:'go',t:0,i:1}];
    say(R.who==='me'?'앗, 착지 자세가 늦었어요!':OPN+', 착지가 늦었어요!',R.who==='me'?'땅이 가까워지기 전에 조금 더 일찍 손을 떼요':'이번엔 0점');R.early=true}
  G.res[R.who].push({ok:R.ok,score:R.score,d:dist});drawBoard();setGo();
}
function rampFall(R){
  R.ph='roll';R.rot=0;R.t=0;R.score=0;R.ok=false;R.held=false;R.v=Math.max(R.v,260);R.early=true;
  for(let i=0;i<16;i++)G.parts.push({x:R.x+(Math.random()-0.5)*30,y:R.y,vx:(Math.random()-0.2)*160,vy:-60-Math.random()*140,l:0.8,s:2+Math.random()*3});
  sSlide();G.mood={k:'oh',t0:G.clock,who:R.who};
  say(R.who==='me'?'앗, 너무 일찍 눌렀어요!':OPN+', 너무 일찍 눌렀어요!',R.who==='me'?'몇 번 뛰어 보면 언제 누를지 알게 돼요':'이번엔 0점');
  G.res[R.who].push({ok:false,score:0});drawBoard();setGo();
}
function nextTurn(){
  hideSay();G.turn++;
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요! 🎿':a===b?'비겼어요':'아쉽게 졌어요';
    $('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}

/* 그리기 */
function lp(a,b,t){return a+(b-a)*t}
function rider(x,y,th,tuck,who,alpha,sit,lean){
  lean=lean||0;
  const zs=Math.min(1.8,Math.max(1,0.7/((G&&G.cam&&G.cam.z)||1)))*1.25;cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(zs,zs);cx.globalAlpha=alpha;
  const girl=who==='me',jk=girl?'#D9488B':'#2F8F5B',pt=girl?'#5B4A8A':'#2B3A55',sk=girl?'#7FC8E8':'#1E3A5F';
  /* 스키 두 짝 (날 때 V 꼴로 살짝 벌어짐) */
  cx.strokeStyle=sk;cx.lineWidth=4;cx.lineCap='round';
  const v=lean*0.07;
  cx.save();cx.rotate(-v);cx.beginPath();cx.moveTo(-30,0);cx.lineTo(48,0);cx.quadraticCurveTo(54,0,56,-4);cx.stroke();cx.restore();
  cx.save();cx.rotate(v);cx.strokeStyle=girl?'#5FAFD4':'#2C4E78';cx.beginPath();cx.moveTo(-30,2);cx.lineTo(48,2);cx.quadraticCurveTo(54,2,56,-2);cx.stroke();cx.restore();
  /* 자세: 선 자세 · 웅크림(활주) · 앞으로 숙임(날기) · 앉음 */
  const P={up:{hx:0,hy:-30,kx:4,ky:-15,sx:4,sy:-55,ax:-18,ay:-46,bx:22,by:-48},
           cr:{hx:-10,hy:-16,kx:6,ky:-12,sx:12,sy:-28,ax:-14,ay:-22,bx:-18,by:-20},
           fl:{hx:8,hy:-28,kx:3,ky:-14,sx:36,sy:-42,ax:-8,ay:-30,bx:-6,by:-26},
           st:{hx:-6,hy:-7,kx:8,ky:-14,sx:-2,sy:-30,ax:-20,ay:-6,bx:14,by:-14}};
  let a=P.up,b=tuck>0?P.cr:P.up,q={};for(const k in a)q[k]=lp(a[k],b[k],tuck);
  for(const k in q)q[k]=lp(q[k],P.fl[k],lean);
  if(sit)q=P.st;
  /* 다리 */
  cx.strokeStyle=pt;cx.lineWidth=7;cx.beginPath();cx.moveTo(0,-3);cx.lineTo(q.kx,q.ky);cx.lineTo(q.hx,q.hy);cx.stroke();
  /* 몸 */
  cx.strokeStyle=jk;cx.lineWidth=13;cx.beginPath();cx.moveTo(q.hx,q.hy);cx.lineTo(q.sx,q.sy);cx.stroke();
  /* 팔 */
  cx.lineWidth=5.5;cx.beginPath();cx.moveTo(q.sx,q.sy+3);cx.lineTo(q.ax,q.ay);cx.moveTo(q.sx,q.sy+3);cx.lineTo(q.bx,q.by);cx.stroke();
  /* 머리 · 헬멧 · 고글 */
  const ang=Math.atan2(q.sy-q.hy,q.sx-q.hx)+Math.PI/2,hx=q.sx+Math.sin(ang)*12,hy=q.sy-Math.cos(ang)*12;
  if(girl){const fl=(G&&G.R&&G.R.ph==='air')?6:0;
    cx.strokeStyle='#4a2c1d';cx.lineWidth=5;cx.beginPath();cx.moveTo(hx-7,hy+1);cx.quadraticCurveTo(hx-16-fl,hy+6,hx-20-fl*1.5,hy+14-fl);cx.stroke();
    cx.fillStyle='#F2C14E';cx.beginPath();cx.arc(hx-8,hy+2,2.4,0,TAU);cx.fill()}
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(hx,hy,9,0,TAU);cx.fill();
  cx.fillStyle=girl?'#F4F0FA':'#f2f2f2';cx.beginPath();cx.arc(hx,hy-1,10,Math.PI,0);cx.fill();
  cx.fillStyle=girl?'#D9488B':'#ffd23f';cx.fillRect(hx-1,hy-11,2,4);
  cx.fillStyle='#24303f';cx.beginPath();cx.roundRect(hx+1,hy-3,10,6,3);cx.fill();
  cx.fillStyle='#8fd3ff';cx.beginPath();cx.roundRect(hx+3,hy-2,7,4,2);cx.fill();
  cx.restore();
}
const FANS=[[4200,'#3E7CB1','#E04B4B',1],[4255,'#F2A541','#3E7CB1',0],[4320,'#8E5BB5','#F6E7A8',1],[4390,'#E04B4B','#2F8F5B',0],[4455,'#2F8F5B','#E04B4B',1],[4530,'#F2A541','#8E5BB5',0],[4605,'#3E7CB1','#F2A541',1],[4680,'#D9488B','#3E7CB1',0],[4760,'#5B4A8A','#F2A541',1],[4840,'#E04B4B','#F6E7A8',0],[4920,'#2F8F5B','#D9488B',1]];
function fan(x,y,jk,hat,girl,t,mood,i){
  const bob=mood==='yay'?-Math.abs(Math.sin(t*9+i))*10:Math.sin(t*2+i)*1.2;
  cx.save();cx.translate(x,y+bob);cx.scale(1.15,1.15);
  cx.strokeStyle='#3a3a4a';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-4,0);cx.lineTo(-3,-14);cx.moveTo(4,0);cx.lineTo(3,-14);cx.stroke();
  cx.fillStyle=jk;cx.beginPath();cx.roundRect(-9,-34,18,22,7);cx.fill();
  cx.strokeStyle=jk;cx.lineWidth=5;cx.beginPath();
  if(mood==='yay'){const w=Math.sin(t*14+i)*4;cx.moveTo(-7,-30);cx.lineTo(-13+w,-46);cx.moveTo(7,-30);cx.lineTo(13-w,-46)}
  else if(mood==='oh'){cx.moveTo(-7,-30);cx.lineTo(-6,-40);cx.lineTo(-2,-44);cx.moveTo(7,-30);cx.lineTo(6,-40);cx.lineTo(2,-44)}
  else{cx.moveTo(-7,-30);cx.lineTo(-11,-18);cx.moveTo(7,-30);cx.lineTo(11,-18)}cx.stroke();
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(0,-41,7.5,0,TAU);cx.fill();
  if(girl){cx.fillStyle='#4a2c1d';cx.beginPath();cx.arc(-6,-36,4,0,TAU);cx.arc(6,-36,4,0,TAU);cx.fill()}
  cx.fillStyle=hat;cx.beginPath();cx.arc(0,-43,8,Math.PI,0);cx.fill();cx.beginPath();cx.arc(0,-52,3,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.fillRect(-3,-42,1.6,1.6);cx.fillRect(2,-42,1.6,1.6);
  if(mood==='yay'){cx.beginPath();cx.arc(0,-38,2.4,0,Math.PI);cx.fill()}
  cx.restore();
}
function dog(x,y,col,t,run,dir){
  const b=run?-Math.abs(Math.sin(t*16))*7:0;
  cx.save();cx.translate(x,y+b);cx.scale(dir,1);
  cx.fillStyle=col;cx.strokeStyle='#00000022';cx.lineWidth=1;
  const lg=run?Math.sin(t*16)*5:0;
  cx.fillRect(-11+lg,-8,4,8);cx.fillRect(7-lg,-8,4,8);
  cx.beginPath();cx.ellipse(0,-12,14,8,0,0,TAU);cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(14,-20,8,7,0,0,TAU);cx.fill();cx.stroke();
  cx.fillStyle=col==='#ffffff'?'#e8ddd0':'#9a6a2c';cx.beginPath();cx.ellipse(10,-25,3.5,6,-0.4,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.beginPath();cx.arc(17,-21,1.5,0,TAU);cx.arc(22,-19,2,0,TAU);cx.fill();
  cx.strokeStyle=col;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(-13,-14);cx.lineTo(-20,-22+Math.sin(t*12)*4);cx.stroke();
  cx.restore();
}
function star(x,y,r,c){cx.fillStyle=c;cx.strokeStyle='#B8860B';cx.lineWidth=1;cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill();cx.stroke()}
function medic(M,R){
  const zs=Math.min(1.8,Math.max(1,0.7/G.cam.z))*1.25,y=gy(M.x),a=gang(M.x),T2=G.clock,go=M.st==='go',bob=go?Math.sin(T2*14)*2:0;
  cx.save();cx.translate(M.x,y-4+bob);cx.rotate(go?a:0);cx.scale(-zs,zs);
  cx.strokeStyle='#E8742A';cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(-28,0);cx.lineTo(34,0);cx.quadraticCurveTo(39,0,41,-4);cx.stroke();
  cx.strokeStyle='#2B3A55';cx.lineWidth=7;cx.beginPath();cx.moveTo(-6,-3);cx.lineTo(go?2:-2,-15);cx.lineTo(0,-28);cx.moveTo(6,-3);cx.lineTo(go?10:6,-15);cx.lineTo(2,-28);cx.stroke();
  cx.fillStyle='#D6333F';cx.beginPath();cx.roundRect(-9,-54,20,28,7);cx.fill();
  cx.fillStyle='#fff';cx.fillRect(-2,-46,6,14);cx.fillRect(-6,-42,14,6);
  cx.strokeStyle='#D6333F';cx.lineWidth=5.5;cx.beginPath();
  if(M.st==='ok'){cx.moveTo(8,-48);cx.lineTo(20,-60)}else if(go){cx.moveTo(-6,-48);cx.lineTo(-20,-38);cx.moveTo(8,-48);cx.lineTo(22,-40)}else{cx.moveTo(8,-48);cx.lineTo(24,-38)}cx.stroke();
  cx.fillStyle='#F2A541';cx.beginPath();cx.roundRect(go?-26:20,go?-44:-42,14,11,3);cx.fill();cx.fillStyle='#fff';cx.fillRect((go?-26:20)+5,(go?-44:-42)+2,4,7);cx.fillRect((go?-26:20)+3,(go?-44:-42)+4,8,3);
  if(M.st==='ok'){cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(21,-62,3.5,0,TAU);cx.fill()}
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(1,-63,8.5,0,TAU);cx.fill();
  cx.fillStyle='#fff';cx.beginPath();cx.arc(1,-64,9.5,Math.PI,0);cx.fill();cx.fillStyle='#D6333F';cx.fillRect(-1,-72,4,7);cx.fillRect(-2.5,-70,7,3);
  cx.fillStyle='#222';cx.fillRect(4,-63,1.8,1.8);
  cx.restore();
  /* 말풍선 */
  const msg=M.i===0?(go?(M.t%1<0.5?'괜찮아요?!':'갑니다!'):M.st==='help'?'괜찮아요?':M.st==='ok'?'괜찮대요! 👍':''):(go?(M.t%1<0.5?'':'비켜 주세요!'):M.st==='help'?'어디 봐요':M.st==='ok'?'👍':'');
  if(msg){const zb=1/G.cam.z;cx.save();cx.translate(M.x,y-(M.i?118:95)*zs);cx.scale(zb,zb);cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(msg).width+16;
    cx.fillStyle='#fff';cx.strokeStyle='#D6333F';cx.lineWidth=2;cx.beginPath();cx.roundRect(-tw/2,-18,tw,26,12);cx.fill();cx.stroke();cx.fillStyle='#D6333F';cx.fillText(msg,0,1);cx.restore()}
}
function bird(x,y,t,i,s){const f=Math.sin(t*14+i)*5;cx.strokeStyle='#3a3a4a';cx.lineWidth=2.2*s;cx.lineCap='round';cx.beginPath();cx.moveTo(x-8*s,y-f*s);cx.quadraticCurveTo(x-3*s,y-2*s,x,y);cx.quadraticCurveTo(x+3*s,y-2*s,x+8*s,y-f*s);cx.stroke()}
function tree(x,y,s){cx.fillStyle='#6b4a2e';cx.fillRect(x-2*s,y-8*s,4*s,8*s);cx.fillStyle='#2f6b4f';
  for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(x,y-(30-i*7)*s-8*s);cx.lineTo(x-(9+i*4)*s,y-(12-i*6)*s-8*s+10*s);cx.lineTo(x+(9+i*4)*s,y-(12-i*6)*s-8*s+10*s);cx.fill()}
  cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x,y-38*s);cx.lineTo(x-4*s,y-32*s);cx.lineTo(x+4*s,y-32*s);cx.fill()}
function draw(){
  const R=G.R,cam=G.cam;if(!R){cam.x=X0+90;cam.y=gy(X0)-190;cam.z=0.5}
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#6fb4e8');sky.addColorStop(0.6,'#cfe6f7');sky.addColorStop(1,'#eef6fc');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.2,26,0,TAU);cx.fill();
  /* 먼 산 */
  for(const [k,col,hh] of [[0.15,'#b9d3ea',0.5],[0.3,'#9fc0de',0.62]]){
    cx.fillStyle=col;cx.beginPath();cx.moveTo(0,H);
    for(let i=0;i<=W+40;i+=40){const wx=i+cam.x*k;cx.lineTo(i,H*hh-60*Math.abs(Math.sin(wx*0.004))-30*Math.abs(Math.sin(wx*0.011))-cam.y*k*0.2)}
    cx.lineTo(W,H);cx.fill();
    cx.fillStyle='#fff';cx.globalAlpha=0.7;cx.beginPath();
    for(let i=0;i<=W+40;i+=40){const wx=i+cam.x*k,yy=H*hh-60*Math.abs(Math.sin(wx*0.004))-30*Math.abs(Math.sin(wx*0.011))-cam.y*k*0.2;if(i===0)cx.moveTo(i,yy);else cx.lineTo(i,yy)}
    for(let i=W+40;i>=0;i-=40){const wx=i+cam.x*k,yy=H*hh-60*Math.abs(Math.sin(wx*0.004))-30*Math.abs(Math.sin(wx*0.011))-cam.y*k*0.2+12;cx.lineTo(i,yy)}
    cx.fill();cx.globalAlpha=1}
  /* 세상 */
  cx.save();cx.translate(W/2,H*0.44);cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const L=cam.x-W/cam.z,Rr=cam.x+W/cam.z;
  /* 뒤 나무 */
  for(let x=Math.floor(L/90)*90;x<Rr;x+=90){if(x>-150&&x<60)continue;tree(x+((x*7)%30),tr(x)-6,0.8)}
  /* 눈 언덕 */
  cx.fillStyle='#ffffff';cx.beginPath();cx.moveTo(L,tr(L)+3000);
  for(let x=L;x<=Rr;x+=6){cx.lineTo(x,tr(x))}
  cx.lineTo(Rr,tr(Rr)+3000);cx.fill();
  /* 활주로: 기둥 · 띠 */
  if(L<0){cx.save();cx.lineCap='round';cx.lineJoin='round';
    const TH=46,post='#9AA9BB',foot='#7d8da0',deckCol='#C9D6E3',deckDark='#8A9BAE';
    const P=[];for(let x=-2280;x<=-380;x+=330)P.push(x);
    /* 출발 집: 두툼한 다리 · 둥근 모서리 · 난간 */
    {const hx=X0-70,hy=gy(X0)-6,gb=tr(X0-70);
      cx.fillStyle=post;for(const lx of [hx-46,hx+36]){cx.beginPath();cx.roundRect(lx,hy,26,gb-hy+6,12);cx.fill();cx.fillStyle=foot;cx.beginPath();cx.roundRect(lx-10,gb-4,46,16,8);cx.fill();cx.fillStyle=post}
      cx.strokeStyle=post;cx.lineWidth=12;cx.beginPath();cx.moveTo(hx-33,hy+40);cx.lineTo(hx+49,gb-40);cx.moveTo(hx+49,hy+40);cx.lineTo(hx-33,gb-40);cx.stroke();
      cx.fillStyle='#E9EEF4';cx.beginPath();cx.roundRect(hx-70,hy-96,150,96,18);cx.fill();
      cx.strokeStyle=deckDark;cx.lineWidth=4;cx.stroke();
      cx.fillStyle='#8fd3ff';for(const wx of [hx-50,hx-12]){cx.beginPath();cx.roundRect(wx,hy-74,28,24,6);cx.fill()}
      cx.fillStyle='#B5307A';cx.beginPath();cx.roundRect(hx+30,hy-62,30,56,10);cx.fill();
      cx.fillStyle='#D6333F';cx.beginPath();cx.ellipse(hx+5,hy-96,88,38,0,Math.PI,0);cx.fill();
      cx.strokeStyle='#7d8da0';cx.lineWidth=5;cx.beginPath();cx.moveTo(hx+80,hy-30);cx.lineTo(hx+130,hy-30);for(const rx of [hx+92,hx+116]){cx.moveTo(rx,hy-30);cx.lineTo(rx,hy)}cx.stroke()}
    /* 기둥 + 둥근 아치 */
    cx.fillStyle=post;
    for(const px of P){const top=gy(px)+TH-4,bot=tr(px)+6;cx.beginPath();cx.roundRect(px-22,top,44,bot-top,16);cx.fill();
      cx.fillStyle=foot;cx.beginPath();cx.roundRect(px-34,bot-10,68,20,10);cx.fill();cx.fillStyle=post}
    for(let i=0;i<P.length-1;i++){const a=P[i]+18,b=P[i+1]-18,dep=Math.min(170,(b-a)*0.4);
      cx.beginPath();for(let x=a;x<=b;x+=6){const y=gy(x)+TH-2;x<=a?cx.moveTo(x,y):cx.lineTo(x,y)}
      for(let x=b;x>=a;x-=6){const t=(x-a)/(b-a);cx.lineTo(x,gy(x)+TH-2+dep*(1-Math.pow(Math.sin(t*Math.PI),0.6)))}
      cx.closePath();cx.fill()}
    /* 끝: 판 아래가 둥글게 휘어 내려가 굵은 기둥이 되어 땅까지 */
    {const ly=gy(0),fx=8,bx=-62,yb=ly+TH;
      cx.beginPath();cx.moveTo(-230,gy(-230)+TH-2);
      cx.bezierCurveTo(-120,gy(-120)+TH+6,bx,yb+30,bx,yb+150);
      cx.lineTo(bx,tr(bx)+4);cx.lineTo(fx,tr(fx)+4);
      cx.lineTo(fx,yb+20);cx.quadraticCurveTo(fx+4,ly+6,0,ly+2);
      cx.lineTo(-230,gy(-230)+2);cx.closePath();cx.fill();
      cx.fillStyle=foot;cx.beginPath();cx.roundRect(bx-16,tr(bx)-6,fx-bx+32,20,10);cx.fill()}
    /* 활주로 판(두툼) · 끝은 둥근 코 */
    cx.fillStyle=deckCol;cx.beginPath();
    for(let x=X0-10;x<=0;x+=6){x<=X0-10?cx.moveTo(x,gy(x)):cx.lineTo(x,gy(x))}
    {const ly=gy(0);cx.quadraticCurveTo(16,ly+TH*0.45,4,ly+TH)}
    for(let x=-4;x>=X0-10;x-=6)cx.lineTo(x,gy(x)+TH);cx.closePath();cx.fill();
    cx.strokeStyle=deckDark;cx.lineWidth=5;cx.beginPath();for(let x=X0-10;x<=-240;x+=6){x<=X0-10?cx.moveTo(x,gy(x)+TH):cx.lineTo(x,gy(x)+TH)}cx.stroke();
    cx.strokeStyle='#ffffff';cx.lineWidth=4;cx.beginPath();for(let x=X0-10;x<=-4;x+=6){x<=X0-10?cx.moveTo(x,gy(x)+2):cx.lineTo(x,gy(x)+2)}cx.stroke();
    cx.restore()}
  cx.strokeStyle='#cfe1f0';cx.lineWidth=3;cx.beginPath();for(let x=Math.max(L,1);x<=Rr;x+=8){const y=gy(x);x<=Math.max(L,1)?cx.moveTo(x,y):cx.lineTo(x,y)}cx.stroke();
  /* 점프대 앞면 */
  /* 착지 표시 선 · 깃발 */
  for(const [fx,c,t] of [[KX,'#D6333F','K'],[HSX,'#1E4A76','HS']]){const y0=gy(fx);cx.strokeStyle=c;cx.lineWidth=4;cx.beginPath();cx.moveTo(fx-6,y0-4);cx.lineTo(fx+6,y0+4);cx.stroke();
    cx.strokeStyle='#666';cx.lineWidth=2;cx.beginPath();cx.moveTo(fx,y0);cx.lineTo(fx,y0-50);cx.stroke();cx.fillStyle=c;cx.beginPath();cx.moveTo(fx,y0-50);cx.lineTo(fx+26,y0-43);cx.lineTo(fx,y0-36);cx.fill();
    cx.font='800 13px sans-serif';cx.textAlign='left';cx.fillText(t,fx+4,y0-54)}
  const fz=Math.round(13/Math.max(0.3,G.cam.z));cx.font='800 '+fz+'px sans-serif';cx.textAlign='center';cx.fillStyle='#7a8aa0';
  for(let m=80;m<=230;m+=10){const x=m*PX;cx.fillText(m+'',x,gy(x)+fz*1.3);cx.fillRect(x-2,gy(x)-1,4,fz*0.4)}
  /* 구경꾼(펜스 뒤) */
  const T=G.clock||0,mood=!G.mood?(G.R?'yay':''):(G.mood.k==='oh'&&T-G.mood.t0<1.4)?'oh':'yay';
  FANS.forEach((f,i)=>fan(f[0],gy(f[0])-4,f[1],f[2],f[3],T,mood,i));
  /* 응원 말풍선: 다음 차례 화면까지 계속 */
  if(mood==='yay'){const ok=!G.mood||G.mood.k==='yay',W2=!G.mood?['힘내!','와아!','잘한다!','할 수 있어!']:ok?['잘했어!','와아!','최고!','멋져!','한 번 더!']:['괜찮아!','힘내!','다음엔 된다!','잘했어!'];
    cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
    FANS.forEach((f,i)=>{const ph=(T*0.9+i*0.37)%2;if(ph>1)return;const y=gy(f[0])-78-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
      cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();cx.fillStyle=G.mood&&G.mood.who==='db'?'#2F8F5B':'#D9488B';cx.fillText(w,f[0],y);cx.globalAlpha=1})}
  /* 구경꾼 펜스 */
  cx.fillStyle='#e8742a';for(let x=4120;x<5120;x+=14){cx.fillRect(x,gy(x)-20,3,20)}for(let x=4120;x<5120;x+=14)cx.fillRect(x,gy(x)-18,14,3);
  /* 흰둥이 · 누렁이 */
  for(const d of G.dogs)dog(d.x,gy(d.x)+2,d.col,T,d.run,d.dir);
  /* 펜스 위 참새 · 하늘 새 */
  for(const b of G.perch){if(b.fly)bird(b.x,b.y,T,b.i,1);else{cx.fillStyle='#7a5a3a';cx.beginPath();cx.ellipse(b.x,b.y,5,4,0,0,TAU);cx.fill();cx.beginPath();cx.arc(b.x+4,b.y-3,3,0,TAU);cx.fill();cx.fillStyle='#E8A23A';cx.fillRect(b.x+7,b.y-3,3,1.5)}}
  for(let i=0;i<4;i++){const span=2600,px=((T*70+i*160)%span)-400,py=-430-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.1)}
  if(R){
    /* 그림자 */
    if(R.ph==='air'){const sy=gy(R.x);cx.fillStyle='#0000001a';cx.beginPath();cx.ellipse(R.x,sy,30*Math.max(0.3,1-(sy-R.y)/500),5,LAND,0,TAU);cx.fill()}
    R.trail.forEach((p,i)=>rider(p.x,p.y-4,p.th,p.tuck,R.who,0.08+i*0.03,false,p.lean));
    if(R.ph==='roll'){cx.save();cx.translate(R.x,R.y-30);cx.rotate(R.th);cx.translate(0,26);rider(0,0,0,1,R.who,1,false,0);cx.restore()}
    else rider(R.x,R.y-5,R.th,R.tuck,R.who,1,R.ph==='sit',R.lean);
    /* 어질어질: 머리 위로 별이 빙글빙글 */
    if(R.dizzy){const T2=G.clock,zs=Math.min(1.8,Math.max(1,0.7/G.cam.z))*1.25,cxh=R.x+Math.sin(R.th)*40*zs,cyh=R.y-5-Math.cos(R.th)*48*zs;
      for(let i=0;i<4;i++){const a=T2*5+i*TAU/4,sx=cxh+Math.cos(a)*28*zs,sy=cyh-6*zs+Math.sin(a)*8*zs,dep=Math.sin(a)>0?1:0.6;star(sx,sy,8*zs*dep,'#FFD23F')}
      cx.strokeStyle='#7a6a9a';cx.lineWidth=2;cx.beginPath();for(let k=0;k<30;k++){const a=T2*-6+k*0.5,r=k*0.35*zs;cx.lineTo(cxh+16*zs+Math.cos(a)*r,cyh-14*zs+Math.sin(a)*r)}cx.stroke()}
    if(G.medics)for(const M of G.medics)medic(M,R);
    { const nm=R.who==='me'?'나':OPN,z=G.cam.z,ny=-(R.dizzy?100:R.ph==='sit'?62:R.ph==='roll'?70:R.lean>0.5?70:92)*z-16;
      cx.save();cx.translate(R.x,R.y);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#2F8F5B';cx.beginPath();cx.roundRect(-tw/2,ny-17,tw,24,12);cx.fill();
      cx.beginPath();cx.moveTo(-5,ny+7);cx.lineTo(5,ny+7);cx.lineTo(0,ny+13);cx.fill();
      cx.fillStyle='#fff';cx.fillText(nm,0,ny+1);cx.restore() }
    if(R.ph==='ride'&&R.v>300){cx.strokeStyle='#ffffffaa';cx.lineWidth=2;for(let i=0;i<5;i++){const yy=R.y-10-i*9;cx.beginPath();cx.moveTo(R.x-50-i*12,yy);cx.lineTo(R.x-90-i*12,yy);cx.stroke()}}
  }
  for(const p of G.parts){cx.fillStyle='rgba(255,255,255,'+Math.min(1,p.l*1.5)+')';cx.beginPath();cx.arc(p.x,p.y,p.s,0,TAU);cx.fill()}
  cx.restore();
  /* 내리는 눈 */
  cx.fillStyle='#ffffffcc';for(const s of G.snow){s.y+=0.0015*s.s;s.x+=0.0004*Math.sin(s.y*20);if(s.y>1)s.y=0;cx.beginPath();cx.arc(((s.x*W)+W)%W,s.y*H,1.3*s.s,0,TAU);cx.fill()}
}
let last=0;
function loop(t){const dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
