/* 12/20 대표 「응원은 편 가르지 않고 내내」: 선수가 있는 동안 친구들 모두 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
/* ★ 현재 버전 ▶ nori/play/board/index.html 의 engine.js · v1.0.1 · 261219 · 대표 12:06 「한 바퀴 돌았는데 세 바퀴?」 → 손을 뗄 때 막 넘긴 바퀴(0.22바퀴 안)는 거기서 멈춤(전엔 한 바퀴를 더 돌았음) · 「○ 바퀴!」 글이 사라진 뒤 다시 보이던 흠 고침
   (이전) v1.0 · 261219 · 스포츠 첫째 「스노보드 하늘 돌기」(대표 11:57 「생각보다 훌륭해요 · 올리세요」 · 시안 아티팩트 v0.5 그대로)
   대표 말씀 차례(12/19 11:19 ~ 11:51):
   - 11:19 스키 · 스노보드처럼 공중에서 휙 도는 것 · 박진감 / 11:25 다치는 모습은 빼고 안전하게 안착 · 높이 떠올랐다 휙 · 쉽게 · 분류는 「스포츠」
   - 11:36 삼각형 눈 언덕을 둥글게 · 착지 뒤 당구알처럼 쭉 미끄러짐(넘어져도 미끄러지며) · 언제 · 어떻게 누르는지 알게 · 빨간 경고 지움
   - 11:40 분홍 옷 여자 아이(나) · 펜스 뒤 친구들 · 흰둥이 · 누렁이 · 새 / 11:44 응원은 다음 차례까지 계속 · 강아지는 멀찍이
   - 11:51 이름표(나 · 상대) · 점수판 색 = 옷 색 · 응원 글 색을 나 분홍 · 상대 초록 · 단추는 처음부터 살아 있음 · 너무 일찍 누르면 가다가 넘어짐 · 「지금 누르세요」 알림 없음
   놀이: 세 번씩 번갈아 · 꾹 = 웅크려 빙글 · 떼면 남은 바퀴를 마저 돌아 바르게 · 점프대 끝에서 맞춰 누르면 「멋진 도약」(더 높이) · 너무 일찍 / 너무 오래 = 데구루루(0점)
   점수 = 바퀴 × 100 + 깔끔함(0~50) + 높이 · 상대 이름은 #opN 글(놀이판 안에서는 사업장 이름) */
(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();

/* 땅 모양: 왼쪽 위에서 내려오는 길 · 점프대 · 착지 비탈 · 평지 */
const LIP=-55,SL=0.5;
function herm(x,x0,y0,m0,x1,y1,m1){const h=x1-x0,t=(x-x0)/h,t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*y0+(t3-2*t2+t)*h*m0+(-2*t3+3*t2)*y1+(t3-t2)*h*m1}
const KN=30,KY=-55-0.79*30+0.79/60*900,SH=200,RUN=1150,RUN2=1550,FL=0.03;
function gy(x){
  if(x<-260)return (x+260)*0.42-26;
  if(x<-140)return herm(x,-260,-26,0.42,-140,0,0.05);
  if(x<=0){const u=(x+140)/140;return -55*u*u}
  if(x<=KN)return -55-0.79*x+0.79/60*x*x;                 /* 점프대 끝을 둥글게 */
  if(x<=SH)return herm(x,KN,KY,0,SH,30+SH*SL,SL);         /* 둥근 어깨로 내려감 */
  if(x<=RUN)return 30+x*SL;                               /* 착지 비탈 */
  if(x<=RUN2)return herm(x,RUN,30+RUN*SL,SL,RUN2,30+RUN*SL+(RUN2-RUN)*0.22,FL); /* 완만해짐 */
  return 30+RUN*SL+(RUN2-RUN)*0.22+(x-RUN2)*FL;           /* 거의 평평한 끝 */
}
function gang(x){const d=1;return Math.atan2(gy(x+d)-gy(x-d),2*d)}
const LAND=Math.atan(SL);

/* 소리 */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-board-snd')==='0'}catch(e){}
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
  G.mood=null;pop.textContent='';
  G.dogs=[{x:1980,home:1980,col:'#ffffff',run:false,dir:-1},{x:2130,home:2130,col:'#D9A441',run:false,dir:-1}];
  G.perch=[{x:1640,y:gy(1640)-21,i:0},{x:1652,y:gy(1652)-21,i:1},{x:2470,y:gy(2470)-21,i:2}];
  G.R={who,x:-760,v:120,ph:'wait',t:0,spin:0,tuck:0,held:false,fin:false,trail:[],vx:0,vy:0,y:gy(-760),th:gang(-760),maxH:0,lastK:0,ai:null,score:0,ok:false};
  if(who==='db'){const k=[1,2,2,3,3][Math.floor(Math.random()*5)];G.R.ai={k,rel:(k-0.55+Math.random()*0.25)*Math.PI*2,at:Math.random()<0.13?-260+Math.random()*120:Math.random()<0.5?-40+Math.random()*30:999}}
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say(who==='me'?'나의 '+n+' 뛰기':OPN+'의 '+n+' 뛰기',who==='me'?'꾹 누르는 동안 빙글빙글 · 떼면 바르게 서요<br>언제 누를지는 내가 골라요':OPN+' 차례예요');
  setGo();
  setTimeout(()=>{G.R.ph='ride';hideSay();setGo()},1300);
}
const msgB=document.getElementById('msgB'),pop=document.getElementById('pop'),hud=document.getElementById('hud'),go=document.getElementById('go');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
function setGo(){const R=G.R;
  if(!R||R.who==='db'){go.className='wait';go.innerHTML=OPN+' 차례<small>보고 있어요</small>';return}
  if(R.ph==='air'&&R.held){go.className='on';go.innerHTML='빙글빙글 도는 중<small>손을 떼면 바르게 서요</small>'}
  else if(R.ph==='air'&&R.spin>=0.3){go.className='';go.innerHTML='착지 자세<small>다시 누르면 또 돌아요</small>'}
  else if(R.ph==='air'||R.ph==='ride'){go.className='';go.innerHTML='꾹 누르면 빙글<small>떼면 바르게 서요</small>'}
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
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-board-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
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
    if(pr){if(R.x<-100){rampFall(R);return}if(R.x>-50)R.pop=true;if(R.who==='me')R.held=true}
    R.v=Math.min(520,R.v+dt*260);R.x+=R.v*dt*Math.cos(gang(R.x));R.y=gy(R.x);R.th=gang(R.x);
    if(Math.random()<dt*20)G.parts.push({x:R.x-20,y:R.y,vx:-60-Math.random()*60,vy:-40-Math.random()*40,l:0.6,s:2+Math.random()*2});
    if(R.x>=0){R.ph='air';R.x=0;R.y=LIP;R.vx=270;R.vy=R.pop?-650:-560;R.base0=R.th;R.t=0;sWhoosh();if(R.pop){popText('멋진 도약!');tone(700,0.3,0.2)}if(R.who==='me'&&down)R.held=true;setGo();if(R.who==='me')say('','');hideSay()}
  }else if(R.ph==='air'){
    ts=0.55+0.45*Math.min(1,Math.abs(R.vy)/350);const d=dt*ts;
    R.t+=d;R.x+=R.vx*d;R.vy+=500*d;R.y+=R.vy*d;
    const prog=Math.min(1,R.x/783);const base=R.base0+(LAND-R.base0)*prog;
    if(R.who==='db'){R.held=R.spin<R.ai.rel&&(R.pop||R.t>0.15)}
    if(R.held){R.spin+=SPIN*d;R.fin=false;R.tgt=null}
    else{ /* 손을 떼는 순간 갈 곳을 한 번 정함: 한 바퀴를 막 넘긴 정도(0.22바퀴 안)면 그 바퀴에서 멈춤 · 아니면 다음 바퀴까지 */
      if(R.tgt==null){const k=Math.floor(R.spin/TAU),f=R.spin/TAU-k;R.tgt=(f<0.22?k:k+1)*TAU}
      const dd=R.tgt-R.spin;if(Math.abs(dd)>0.001){R.spin+=Math.sign(dd)*Math.min(Math.abs(dd),FIN*d);R.fin=true}else R.fin=false}
    const k=Math.floor((R.spin+0.15)/TAU);
    if(k>R.lastK){R.lastK=k;popText(['','한 바퀴!','두 바퀴!!','세 바퀴!!!','네 바퀴!!!!'][Math.min(4,k)]);tone(520+k*140,0.25,0.25)}
    R.th=base-R.spin;
    if(!(R.held||R.fin))R.tuck=Math.max(0,R.tuck-d*5);else R.tuck=Math.min(1,R.tuck+d*8);
    const h=Math.max(0,(gy(R.x)-R.y))/22;R.maxH=Math.max(R.maxH,h);
    hud.innerHTML='높이 '+h.toFixed(1)+' m<br><b>'+Math.floor((R.spin+0.15)/TAU)+' 바퀴</b>';
    if(G.frame%2===0){R.trail.push({x:R.x,y:R.y,th:R.th,tuck:R.tuck});if(R.trail.length>7)R.trail.shift()}
    if(R.y>=gy(R.x)){land(R)}
  }else if(R.ph==='slide'||R.ph==='roll'||R.ph==='sit'){
    /* 비탈을 따라 당구알처럼: 내리막 힘 · 눈 마찰 · 바람 · 끝에서 옆으로 서며 멈춤 */
    const a=gang(R.x),fall=R.ph!=='slide';
    const mu=R.ph==='roll'?0.22:R.ph==='sit'?0.3:0.06,brake=(R.x>RUN+150&&R.ph==='slide')?220:0;
    R.v+=dt*(500*Math.sin(a)-mu*500*Math.cos(a)-0.00035*R.v*R.v-brake);
    if(R.v<0)R.v=0;
    R.x+=R.v*Math.cos(a)*dt;R.y=gy(R.x);R.t+=dt;
    if(R.ph==='roll'){R.rot+=R.v*dt/22;R.th=a+R.rot;R.tuck=1;if(R.v<260&&R.t>0.6){R.ph='sit';R.tuck=0;R.th=a;if(!R.early)say(R.who==='me'?'데구루루 · 괜찮아요!':OPN+' 데구루루!',R.who==='me'?'조금 더 일찍 손을 떼면 바르게 서요':'이번엔 0점')}}
    else R.th=a;
    R.skid=brake>0&&R.v>30;
    if(R.v>30&&Math.random()<dt*(R.skid?70:28))G.parts.push({x:R.x+(R.skid?24:-18),y:R.y,vx:R.skid?R.v*0.5+40:-R.v*0.25,vy:-70-Math.random()*(R.skid?160:60),l:0.8,s:2+Math.random()*3});
    if(R.v<=0.5){R.still=(R.still||0)+dt;if(R.still>0.9&&R.ph2!==1){R.ph2=1;nextTurn()}}
    if(R.t>9&&R.ph2!==1){R.ph2=1;nextTurn()}
  }
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}
  G.parts=G.parts.filter(p=>p.l>0);
  /* 카메라 */
  /* 떠 있을 때는 땅이 함께 보이게: 사람과 땅 사이를 가운데로 · 높을수록 멀리 */
  const gap=Math.max(0,gy(R.x)-R.y);
  const zt=R.ph==='air'?Math.max(0.42,Math.min(0.95,H*0.6/(gap+150))):0.95;G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const tx=R.x+(R.ph==='air'?40:120),ty=R.ph==='air'?(R.y+gy(R.x))/2-20:R.y-60;
  G.cam.x+=(tx-G.cam.x)*Math.min(1,dt*4);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*4);
}
function land(R){
  const off=R.spin-Math.round(R.spin/TAU)*TAU;R.y=gy(R.x);
  const turns=Math.round(R.spin/TAU);
  R.ok=Math.abs(off)<0.6;R.t=0;R.trail=[];hud.textContent='';R.held=false;
  for(let i=0;i<26;i++)G.parts.push({x:R.x+(Math.random()-0.5)*30,y:R.y,vx:(Math.random()-0.2)*220,vy:-80-Math.random()*200,l:0.9,s:2+Math.random()*3});
  sLand();
  const ga=gang(R.x);R.v=Math.max(150,R.vx*Math.cos(ga)+R.vy*Math.sin(ga))*(R.ok?0.9:0.75);
  if(R.ok){R.ph='slide';R.th=ga;
    const clean=Math.round(50*(1-Math.abs(off)/0.6));R.score=turns*100+clean+Math.round(R.maxH*2);
    say(turns?turns+' 바퀴 · 착지 성공!':'바르게 착지!','점수 '+R.score+' (바퀴 '+turns*100+' · 깔끔함 '+clean+' · 높이 '+Math.round(R.maxH*2)+')');sCheer();G.mood={k:'yay',t0:G.clock,who:R.who}}
  else{R.ph='roll';R.rot=R.th-ga;R.score=0;hideSay();sSlide();G.mood={k:'oh',t0:G.clock,who:R.who}}
  G.res[R.who].push({ok:R.ok,score:R.score});drawBoard();setGo();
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
    $('endTitle').textContent=a>b?'내가 이겼어요! 🏂':a===b?'비겼어요':'아쉽게 졌어요';
    $('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}

/* 그리기 */
function rider(x,y,th,tuck,who,alpha,sit){
  cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(1.35,1.35);cx.globalAlpha=alpha;
  const girl=who==='me',jk=girl?'#D9488B':'#E8692A',pt=girl?'#5B4A8A':'#2B3A55';
  /* 보드 */
  cx.fillStyle=girl?'#7FC8E8':'#1E3A5F';cx.beginPath();cx.roundRect(-32,-4,64,7,4);cx.fill();
  cx.fillStyle='#fff';cx.fillRect(-14,-3,28,2);
  const hipY=sit?-8:-22+tuck*9,shY=hipY-(sit?18:22-tuck*8),lean=sit?-10:tuck*7;
  /* 다리 */
  cx.strokeStyle=pt;cx.lineWidth=7;cx.lineCap='round';
  const kneeOut=4+tuck*9;
  cx.beginPath();cx.moveTo(-10,-4);cx.lineTo(-10-kneeOut*0.3,(hipY-4)/2-kneeOut*0.4+(-4)/2);cx.lineTo(-3,hipY);cx.stroke();
  cx.beginPath();cx.moveTo(10,-4);cx.lineTo(10+kneeOut*0.3,(hipY-4)/2-kneeOut*0.4+(-4)/2);cx.lineTo(3,hipY);cx.stroke();
  /* 몸 */
  cx.strokeStyle=jk;cx.lineWidth=13;cx.beginPath();cx.moveTo(0,hipY);cx.lineTo(lean,shY);cx.stroke();
  /* 팔 */
  cx.lineWidth=5.5;cx.beginPath();
  if(tuck>0.4){cx.moveTo(lean,shY+3);cx.lineTo(14,hipY+4);cx.lineTo(20,-4);cx.moveTo(lean,shY+3);cx.lineTo(-12,hipY+2);cx.lineTo(-18,-4)}
  else if(sit){cx.moveTo(lean,shY+3);cx.lineTo(-22,-6);cx.moveTo(lean,shY+3);cx.lineTo(16,-12)}
  else{cx.moveTo(lean,shY+3);cx.lineTo(-20,shY-4);cx.lineTo(-30,shY-10);cx.moveTo(lean,shY+3);cx.lineTo(18,shY+2);cx.lineTo(28,shY-2)}
  cx.stroke();
  /* 장갑 */
  /* 머리 · 헬멧 · 고글 */
  const hx=lean+(tuck*4),hy=shY-11;
  if(girl){/* 헬멧 밑으로 늘어진 머리 (뒤로 날림) */
    const fl=(G&&G.R&&G.R.ph==='air')?6:0;
    cx.strokeStyle='#4a2c1d';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(hx-7,hy+1);cx.quadraticCurveTo(hx-16-fl,hy+6,hx-20-fl*1.5,hy+14-fl);cx.stroke();
    cx.fillStyle='#F2C14E';cx.beginPath();cx.arc(hx-8,hy+2,2.4,0,TAU);cx.fill();
    /* 목도리 */
    cx.strokeStyle='#F6E7A8';cx.lineWidth=4;cx.beginPath();cx.moveTo(lean-5,shY+1);cx.lineTo(lean+5,shY+1);cx.stroke()}
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(hx,hy,9,0,TAU);cx.fill();
  cx.fillStyle=girl?'#F4F0FA':'#f2f2f2';cx.beginPath();cx.arc(hx,hy-1,10,Math.PI,0);cx.fill();
  cx.fillStyle=girl?'#D9488B':'#ffd23f';cx.fillRect(hx-1,hy-11,2,4);
  cx.fillStyle='#24303f';cx.beginPath();cx.roundRect(hx+1,hy-3,10,6,3);cx.fill();
  cx.fillStyle='#8fd3ff';cx.beginPath();cx.roundRect(hx+3,hy-2,7,4,2);cx.fill();
  cx.restore();
}
const FANS=[[1680,'#3E7CB1','#E04B4B',1],[1735,'#F2A541','#3E7CB1',0],[1800,'#8E5BB5','#F6E7A8',1],[1870,'#E04B4B','#E8692A',0],[1935,'#E8692A','#E04B4B',1],[2010,'#F2A541','#8E5BB5',0],[2085,'#3E7CB1','#F2A541',1],[2160,'#D9488B','#3E7CB1',0],[2240,'#5B4A8A','#F2A541',1],[2320,'#E04B4B','#F6E7A8',0],[2400,'#E8692A','#D9488B',1]];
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
function bird(x,y,t,i,s){const f=Math.sin(t*14+i)*5;cx.strokeStyle='#3a3a4a';cx.lineWidth=2.2*s;cx.lineCap='round';cx.beginPath();cx.moveTo(x-8*s,y-f*s);cx.quadraticCurveTo(x-3*s,y-2*s,x,y);cx.quadraticCurveTo(x+3*s,y-2*s,x+8*s,y-f*s);cx.stroke()}
function tree(x,y,s){cx.fillStyle='#6b4a2e';cx.fillRect(x-2*s,y-8*s,4*s,8*s);cx.fillStyle='#2f6b4f';
  for(let i=0;i<3;i++){cx.beginPath();cx.moveTo(x,y-(30-i*7)*s-8*s);cx.lineTo(x-(9+i*4)*s,y-(12-i*6)*s-8*s+10*s);cx.lineTo(x+(9+i*4)*s,y-(12-i*6)*s-8*s+10*s);cx.fill()}
  cx.fillStyle='#fff';cx.beginPath();cx.moveTo(x,y-38*s);cx.lineTo(x-4*s,y-32*s);cx.lineTo(x+4*s,y-32*s);cx.fill()}
function draw(){
  const R=G.R,cam=G.cam;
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
  for(let x=Math.floor(L/90)*90;x<Rr;x+=90){if(x>-150&&x<20)continue;tree(x+((x*7)%30),gy(x)-6,0.8)}
  /* 눈 언덕 */
  cx.fillStyle='#ffffff';cx.beginPath();cx.moveTo(L,gy(L)+2000);
  for(let x=L;x<=Rr;x+=6){cx.lineTo(x,gy(x))}
  cx.lineTo(Rr,gy(Rr)+2000);cx.fill();
  cx.strokeStyle='#cfe1f0';cx.lineWidth=3;cx.beginPath();for(let x=L;x<=Rr;x+=8){const y=gy(x);x===L?cx.moveTo(x,y):cx.lineTo(x,y)}cx.stroke();
  /* 점프대 앞면 */
  /* 착지 표시 선 · 깃발 */
  for(const [fx,c] of [[620,'#B5307A'],[900,'#1E3A5F']]){cx.strokeStyle='#666';cx.lineWidth=2;cx.beginPath();cx.moveTo(fx,gy(fx));cx.lineTo(fx,gy(fx)-46);cx.stroke();cx.fillStyle=c;cx.beginPath();cx.moveTo(fx,gy(fx)-46);cx.lineTo(fx+22,gy(fx)-40);cx.lineTo(fx,gy(fx)-34);cx.fill()}
  cx.fillStyle='#B5307A33';for(let x=500;x<1000;x+=40){cx.fillRect(x,gy(x)-1,20,3)}
  /* 구경꾼(펜스 뒤) */
  const T=G.clock||0,mood=!G.mood?(G.R?'yay':''):(G.mood.k==='oh'&&T-G.mood.t0<1.4)?'oh':'yay';
  FANS.forEach((f,i)=>fan(f[0],gy(f[0])-4,f[1],f[2],f[3],T,mood,i));
  /* 응원 말풍선: 다음 차례 화면까지 계속 */
  if(mood==='yay'){const ok=!G.mood||G.mood.k==='yay',W2=!G.mood?['힘내!','와아!','잘한다!','할 수 있어!']:ok?['잘했어!','와아!','최고!','멋져!','한 번 더!']:['괜찮아!','힘내!','다음엔 된다!','잘했어!'];
    cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
    FANS.forEach((f,i)=>{const ph=(T*0.9+i*0.37)%2;if(ph>1)return;const y=gy(f[0])-78-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
      cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();cx.fillStyle=G.mood&&G.mood.who==='db'?'#E8692A':'#D9488B';cx.fillText(w,f[0],y);cx.globalAlpha=1})}
  /* 구경꾼 펜스 */
  cx.fillStyle='#e8742a';for(let x=1600;x<2600;x+=14){cx.fillRect(x,gy(x)-20,3,20)}for(let x=1600;x<2600;x+=14)cx.fillRect(x,gy(x)-18,14,3);
  /* 흰둥이 · 누렁이 */
  for(const d of G.dogs)dog(d.x,gy(d.x)+2,d.col,T,d.run,d.dir);
  /* 펜스 위 참새 · 하늘 새 */
  for(const b of G.perch){if(b.fly)bird(b.x,b.y,T,b.i,1);else{cx.fillStyle='#7a5a3a';cx.beginPath();cx.ellipse(b.x,b.y,5,4,0,0,TAU);cx.fill();cx.beginPath();cx.arc(b.x+4,b.y-3,3,0,TAU);cx.fill();cx.fillStyle='#E8A23A';cx.fillRect(b.x+7,b.y-3,3,1.5)}}
  for(let i=0;i<4;i++){const span=2600,px=((T*70+i*160)%span)-400,py=-430-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.1)}
  if(R){
    /* 그림자 */
    if(R.ph==='air'){const sy=gy(R.x);cx.fillStyle='#0000001a';cx.beginPath();cx.ellipse(R.x,sy,30*Math.max(0.3,1-(sy-R.y)/500),5,LAND,0,TAU);cx.fill()}
    R.trail.forEach((p,i)=>rider(p.x,p.y-4,p.th,p.tuck,R.who,0.08+i*0.03,false));
    if(R.ph==='roll'){cx.save();cx.translate(R.x,R.y-30);cx.rotate(R.th);cx.translate(0,26);rider(0,0,0,1,R.who,1,false);cx.restore()}
    else rider(R.x,R.y-5,R.th,R.tuck,R.who,1,R.ph==='sit');
    { const nm=R.who==='me'?'나':OPN,z=G.cam.z,ny=-(R.ph==='sit'?62:R.ph==='roll'?70:92)*z-16;
      cx.save();cx.translate(R.x,R.y);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(-tw/2,ny-17,tw,24,12);cx.fill();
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
