/* 12/20 대표 「응원은 편 가르지 않고 내내」: 선수가 있는 동안 친구들 모두 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
/* ★ 현재 버전 ▶ nori/play/vault/index.html 의 engine.js · v1.2 · 261219 · 스포츠 일곱째 「뜀틀 넘기」(시안 아티팩트 v0.4 그대로)
   대표 19:49 「너무 과장 · 학교 건물보다 높고 매트 끝에 떨어짐 · 가운데에 떨어지게 거꾸로 셈」 → 구름판 힘 = 뜀틀 가운데에서 짚는 데 드는 힘에서 거꾸로 셈 · 짚은 뒤 높이 = 땅에서 170 ~ 220(건물보다 낮게) · 떨어지는 곳 = 매트 가운데(구름판이 어긋날수록 조금 앞) · 앞돌기는 한 바퀴까지
   (이전) v1.1 = 시안 v0.3(19:15 「잘 튀게」) · v1.0 · 대표 19:02 「올려」 · 시안 v0.2
   대표 말씀: 18:35 다리는 옆모습(두 발 앞 · 두 무릎 앞으로 굽음) / 19:15 「구름판에서 너무 안 튀어 · 잘 맞출 수가 없어 · 박진감」
     → 구름판 판정 넓힘(가운데 ±25 만점 · 앞 180 ~ 뒤 50 까지 넘음) · 구름판 출렁 크게 · 짚고 크게 튀어 오름(약 5 ~ 8m) · 「통」 · 「탁」 때 잠깐 느리게 + 화면 흔들림 · 두 바퀴도 됨
   놀이: 학교 운동장 · 달리기 › 구름판(🟡 통 · 너무 일찍 / 못 누름 = 뜀틀 위에 걸터앉음 0점) › 뜀틀 3 · 4 · 5단을 「탁!」 짚고 › 🌀 빙글 = 누르는 동안 앞돌기 › 푹신 매트
   착지 전에 떼면 「착!」 · 늦으면 매트 위 데구루루 + 별 + 안전요원 둘(넘은 점수는 그대로) · 점수 = 단×30 + 바퀴×100 + 사뿐 30 + 구름판 30
   구경꾼: 왼쪽 = 나 응원단 · 오른쪽 = 상대 응원단 · 잘하면 그 쪽만 환호 · 넘어지면 모두 걱정 → 괜찮대면 모두 박수 · 걸터앉으면 모두 「아쉬워!」 · 상대 이름은 #opN 글 */
(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();
const TAU=Math.PI*2;

/* 뜀틀 마당: 달리는 길 › 구름판 › 뜀틀(3 · 4 · 5단) › 두꺼운 매트 */
const GND=62,START=-1150,BX=-230,BW=46,BOX0=-120,BOX1=120,MAT0=170,MAT1=770,MATH=40,GRAV=1700,RUN=560;
const DAN=[3,4,5],boxH=d=>30+d*24;
const SPIN=TAU/0.45,FIN=TAU/0.5;
const ORDER=['me','db','me','db','me','db'];

/* 소리 */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-vault-snd')==='0'}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function noise(dur,f0,f1,q,vol,type){const a=ac();if(!a||muted)return;const n=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource();s.buffer=n;const f=a.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,a.currentTime);f.frequency.exponentialRampToValueAtTime(f1,a.currentTime+dur);
  const g=a.createGain();g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(vol,a.currentTime+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
function tone(fr,dur,vol){const a=ac();if(!a||muted)return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(fr,a.currentTime);o.frequency.exponentialRampToValueAtTime(fr*1.5,a.currentTime+dur);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+dur)}
const sBoing=()=>{tone(150,0.35,0.4);tone(300,0.25,0.2);noise(0.25,600,150,1,0.3,'lowpass')};
const sTak=()=>noise(0.12,2500,1200,2,0.35);
const sWhoosh=()=>noise(0.8,300,2400,1.2,0.3);
const sMat=()=>noise(0.45,700,120,0.6,0.5,'lowpass');
const sSlide=()=>noise(0.6,900,500,0.7,0.12);
const sCheer=()=>{noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)};
const sStep=()=>noise(0.05,900,500,1,0.05,'lowpass');

let G;
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],cam:{x:-200,y:-260,z:0.55},clock:0,mood:null,cheer:null,medics:null,bd:0,mat:0,dan:DAN[0]};drawBoard();if(go)startTurn()}
function startTurn(){
  const who=ORDER[G.turn],dan=DAN[Math.floor(G.turn/2)];
  G.mood=null;G.cheer=null;G.medics=null;G.dan=dan;pop.textContent='';
  G.dogs=[{x:-560,col:'#ffffff',dir:1},{x:830,col:'#D9A441',dir:-1}];
  G.R={who,x:START,y:GND,vx:0,vy:0,ph:'wait',t:0,q:-1,pressX:null,spin:0,tuck:0,held:false,trail:[],th:0,lastK:0,tgt:null,run:0,cleared:false,
       ai:who==='db'?{q:[0.45,0.65,0.8,0.9,1,0.3][Math.floor(Math.random()*6)]*(0.85+Math.random()*0.15)}:null};
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say((who==='me'?'나의 ':OPN+'의 ')+n+' 뜀틀 · '+dan+'단',who==='me'?'🟡 왼쪽 「통」 = 구름판을 밟을 때 눌러 높이 뛰기<br>🌀 오른쪽 「빙글」 = 뜀틀을 짚고 넘으면 누르는 동안 앞돌기':OPN+' 차례예요 · 단추를 보고 배워요');
  setGo();
  setTimeout(()=>{if(G.R&&G.R.ph==='wait'){G.R.ph='run';hideSay();setGo()}},1700);
}
const msgB=document.getElementById('msgB'),pop=document.getElementById('pop'),hud=document.getElementById('hud'),go=document.getElementById('go'),sp=document.getElementById('sp');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
function drawBoard(){
  for(const w of['me','db']){const el=document.getElementById(w==='me'?'dMe':'dDb');let h='';
    for(let i=0;i<3;i++){const r=G.res[w][i];const now=ORDER[G.turn]===w&&Math.floor(G.turn/2)===i&&!r;
      h+='<i class="'+(r?(r.ok?'ok':'no'):'')+(now?' now':'')+'">'+(r?(r.ok?r.score:'·'):'')+'</i>'}
    el.innerHTML=h;document.getElementById(w==='me'?'sMe':'sDb').textContent=G.res[w].reduce((a,r)=>a+r.score,0)}
}
const nearBoard=R=>R.ph==='run'&&R.x>BX-110&&R.x<BX+30;
function setGo(){const R=G.R;
  const S=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'},J=(c,a,b)=>{go.className=c;go.innerHTML=a+'<small>'+b+'</small>'};
  if(!R){J('wait','🟡 통','');S('wait','🌀 빙글','');return}
  if(R.who==='db'){
    if(R.ph==='wait'){J('db wait','🟡 통',OPN+' 차례');S('db wait','🌀 빙글','보고 배워요');return}
    if(R.ph==='run'){if(R.pressX!=null)J('db on','🟡 통!',OPN+' · 눌렀어요');else J('db','🟡 통',OPN+' · 구름판에서');S('db wait','🌀 빙글','뜀틀 넘으면');return}
    if(R.ph==='fly'){J('db wait','🟡 통','');S(R.held?'db on':'db',R.held?'🌀 도는 중':'🌀 빙글',R.held?OPN+' · 누르는 중':R.spin>0.3?OPN+' · 뗐어요':OPN+' · 곧 눌러요');return}
    J('db wait','🟡 통','');S('db wait','🌀 빙글','');return}
  if(R.ph==='wait'){J('wait','🟡 통','곧 달려요');S('wait','🌀 빙글','뜀틀 넘으면');return}
  if(R.ph==='run'){
    if(R.pressX!=null)J('on','🟡 통!','구름판으로!');else if(nearBoard(R))J('now','🟡 지금 통!','구름판을 밟을 때');else J('','🟡 통','구름판에서 눌러요');
    S('wait','🌀 빙글','뜀틀 넘으면 열려요');return}
  if(R.ph==='jump'||R.ph==='hands'){J('wait','🟡 통','');S('wait','🌀 빙글',R.ph==='hands'?'짚었어요 · 곧!':'뜀틀 넘으면 열려요');return}
  if(R.ph==='fly'){J('wait','🟡 통','');
    if(R.held)S('on','🌀 도는 중','한 바퀴 차면 떼요');else if(R.spin<0.3)S('now','🌀 지금 빙글!','누르는 동안 앞돌기');else S('','🌀 빙글','매트 착지 준비');return}
  J('wait','잠깐','다음 차례로');S('wait','🌀 빙글','');
}

/* 누르기 */
function pressJ(v){if(v)ac();if(v&&G&&G.R&&G.R.who==='me'&&G.R.ph==='run')press(G.R)}
function pressS(v){if(v)ac();if(G&&G.R&&G.R.who==='me'){G.R.held=v&&G.R.ph==='fly';setGo()}}
window.pressJ=pressJ;window.pressS=pressS;
go.addEventListener('pointerdown',e=>{e.preventDefault();pressJ(true)});
sp.addEventListener('pointerdown',e=>{e.preventDefault();sp.setPointerCapture(e.pointerId);pressS(true)});
sp.addEventListener('pointerup',()=>pressS(false));sp.addEventListener('pointercancel',()=>pressS(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-vault-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});

/* 구름판: 가운데 BX 에 가까울수록 힘(q). 너무 일찍(BX-100 보다 앞) 누르면 그 자리에서 약하게 뜀 */
function press(R){
  if(R.pressX!=null)return;R.pressX=R.x;
  const dx=R.x-BX;
  if(dx<-180){R.q=0;takeoff(R,true);return}
  R.q=Math.max(0.25,1-Math.max(0,Math.abs(dx)-25)/150); /* 가운데 ±25 = 만점 · 앞뒤로 넉넉히 */
  if(dx>=0)takeoff(R,false); /* 가운데를 지났으면 바로 뜀 · 아직이면 가운데에 닿을 때 뜀 */
  setGo();
}
function takeoff(R,early){
  R.ph='jump';R.t=0;R.vx=RUN;{const t=Math.max(0.2,(-10-R.x)/RUN),need=(boxH(G.dan)+46+0.5*GRAV*t*t)/t;R.vy=-(early?560:need*(0.8+0.3*R.q))}if(!early){G.slow=0.18;G.shake=0.25}
  if(!early){G.bd=1;sBoing();for(let i=0;i<14;i++)G.parts.push({x:R.x,y:GND-14,vx:(Math.random()-0.5)*160,vy:-80-Math.random()*80,l:0.35,s:3,col:'#FFD23F'});
    popText(R.q>0.9?'멋진 구름판! 통!!':R.q>0.6?'통!!':'통!')}
  else{noise(0.2,400,200,1,0.15,'lowpass');popText('앗, 너무 일찍!')}
  setGo();
}
/* 뜀틀 위에 걸터앉음(못 넘음) — 다치지 않음 · 0점 */
function perch(R,why){
  R.ph='perch';R.t=0;R.y=GND-boxH(G.dan);R.vy=0;R.vx=0;R.held=false;R.th=0;R.tuck=0;R.px0=R.x;
  noise(0.3,400,150,1,0.25,'lowpass');
  G.mood={k:'aw',t0:G.clock,who:R.who};
  say(R.who==='me'?'앗, 뜀틀 위에 앉았어요':OPN+' · 뜀틀 위에 앉았어요',why);
  G.res[R.who].push({ok:false,score:0});drawBoard();setGo();
}
function step(dt){
  G.clock+=dt;const R=G.R;if(!R)return;
  G.bd=Math.max(0,G.bd-dt*4);G.mat=Math.max(0,G.mat-dt*3);
  if(G.mood&&G.mood.k==='yay'&&G.clock-(G.mood.last||G.mood.t0)>1.6&&G.clock-G.mood.t0>1.2){G.mood.last=G.clock;noise(1.2,1300+Math.random()*400,1500,0.8,0.1)}
  const top=GND-boxH(G.dan);
  if(R.ph==='run'){
    R.vx=Math.min(RUN,R.vx+620*dt);R.x+=R.vx*dt;R.run+=R.vx*dt;
    if(Math.floor(R.run/70)!==R.lastStep){R.lastStep=Math.floor(R.run/70);sStep()}
    if(R.who==='db'&&R.pressX==null){const want=BX-(1-R.ai.q)*100*(Math.random()<0.5?1:0.4);if(R.x>=want)press(R)}
    if(R.pressX!=null&&R.ph==='run'&&R.x>=BX)takeoff(R,false);
    if(R.ph==='run'&&R.x>BOX0-40){R.x=BOX0-30;perch(R,R.who==='me'?'구름판에서 🟡 통을 눌러요':'구름판을 놓쳤어요')}
    if(G.frame%3===0)setGo();
  }else if(R.ph==='jump'){
    R.t+=dt;R.vy+=GRAV*dt;R.x+=R.vx*dt;R.y+=R.vy*dt;R.tuck+=(0.6-R.tuck)*Math.min(1,dt*8);R.th=Math.min(0.5,R.th+dt*1.2);
    if(!R.cleared&&R.x>=BOX0){if(R.y>top+50){perch(R,R.who==='me'?(R.q<0.3&&R.pressX!=null?'구름판 가운데에서 누르면 더 높이 떠요':'조금 더 높이!'):'아쉬워요');return}R.cleared=true}
    if(R.cleared&&R.x>=-10){R.ph='hands';R.t=0;sTak();popText('탁!')}
    if(R.y>=GND&&R.vy>0){R.y=GND;R.x=Math.min(R.x,BOX0-30);perch(R,'조금 더 높이!');return}
  }else if(R.ph==='hands'){
    R.t+=dt;R.x+=200*dt;R.th+=(0.9-R.th)*Math.min(1,dt*10);R.y+=((top-46)-R.y)*Math.min(1,dt*25);G.bxs=1;
    if(R.t>=0.12){R.ph='fly';R.t=0;{const y0=R.y,pk=Math.min(GND-(170+50*R.q),y0-60),up=Math.sqrt(2*GRAV*(y0-pk)),T=up/GRAV+Math.sqrt(2*((GND-MATH)-pk)/GRAV),tx=(MAT0+MAT1)/2-(1-R.q)*90;R.vy=-up;R.vx=(tx-R.x)/T;R.tAll=T}G.slow=0.35;G.shake=0.2;tone(330,0.3,0.25);R.spin=0;R.tgt=null;R.lastK=0;R.th=0;R.aiSet=0;R.held=R.who==='me'?R.held:false;sWhoosh();setGo()}
  }else if(R.ph==='fly'){
    if(R.who==='db'&&!R.aiSet){R.aiSet=1;const tn=[0,1,1,1,1,2][Math.floor(Math.random()*6)],gr=Math.random()<0.12;R.aiRel=Math.max(0,tn*TAU-(0.15+Math.random()*0.25)*TAU)+(gr?0.7*TAU:0)}
    if(R.who==='db')R.held=R.spin<R.aiRel;
    if(R.held){R.spin+=SPIN*dt;R.tgt=null}
    else{if(R.tgt==null){const k=Math.floor(R.spin/TAU),f=R.spin/TAU-k;R.tgt=(f<0.22?k:k+1)*TAU}
      const dd=R.tgt-R.spin;if(Math.abs(dd)>0.001)R.spin+=Math.sign(dd)*Math.min(Math.abs(dd),FIN*dt)}
    R.tuck+=(((R.held||Math.abs((R.tgt||0)-R.spin)>0.6)?1:0)-R.tuck)*Math.min(1,dt*8);
    R.vy+=GRAV*dt;R.x+=R.vx*dt;R.y+=R.vy*dt;R.t+=dt;R.th=R.spin;
    const k=Math.floor((R.spin+0.15)/TAU);if(k>R.lastK){R.lastK=k;popText(['','한 바퀴!','두 바퀴!!','세 바퀴!!!'][Math.min(3,k)]);tone(520+k*140,0.25,0.25)}
    if(G.frame%2===0){R.trail.push({x:R.x,y:R.y,th:R.th,tuck:R.tuck});if(R.trail.length>6)R.trail.shift()}
    if(G.frame%3===0)setGo();
    if(R.y>=GND-MATH&&R.vy>0)land(R);
  }else if(R.ph==='slide'){
    R.t+=dt;R.vx*=Math.pow(0.02,dt);R.x+=R.vx*dt;R.y=GND-MATH;R.th=0;R.tuck+=(0.25-R.tuck)*Math.min(1,dt*6);
    if(R.t>2.4&&!R.nx){R.nx=1;nextTurn()}
  }else if(R.ph==='roll'||R.ph==='sit'){
    R.t+=dt;R.y=GND-MATH;
    if(R.ph==='roll'){R.x+=R.vx*dt;R.vx*=Math.pow(0.15,dt);R.th+=dt*9;if(R.t>0.75){R.ph='sit';R.th=0;R.tuck=0;R.still=0}}
    const MS=G.medics,mst=MS?MS[0].st:'';
    if(R.ph==='sit'){R.still+=dt;if((!MS||mst==='done')&&R.still>0.9&&!R.nx){R.nx=1;nextTurn()}}
    if(MS){for(const M of MS){M.t+=dt;if(M.st==='go'){M.home=R.x+M.off*75;const dx=M.home-M.x;M.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*300);M.near=Math.abs(dx)<3}}
      const L0=MS[0];
      if(L0.st==='go'&&MS.every(m=>m.near)&&R.ph==='sit'){for(const m of MS){m.st='help';m.t=0}hideSay();tone(520,0.2,0.15);setTimeout(()=>tone(660,0.25,0.15),180)}
      else if(L0.st==='help'&&L0.t>1.8){for(const m of MS){m.st='ok';m.t=0}R.dizzy=0}
      else if(L0.st==='ok'&&L0.t>1.4){for(const m of MS)m.st='done'}}
    if(R.ph==='sit'&&(!MS||mst==='go'||mst==='help'))R.dizzy=1;
  }else if(R.ph==='perch'){
    R.t+=dt;R.x=R.px0+(Math.min(BOX0+40,R.px0+60)-R.px0)*Math.min(1,R.t/0.3);R.y=top;
    if(R.t>2.4&&!R.nx){R.nx=1;nextTurn()}
  }
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
  hud.innerHTML=G.dan+'단 뜀틀'+(R.ph==='fly'?' · 높이 '+Math.max(0,(GND-MATH-R.y)/65).toFixed(1)+'m':'')+(R.ph==='fly'||R.ph==='slide'?'<br><b>'+Math.floor((R.spin+0.15)/TAU)+' 바퀴</b>':'');
  /* 카메라: 달릴 때는 사람을 따라 · 뜀틀에 가까우면 구름판 · 뜀틀 · 매트가 한눈에 */
  const zt=Math.max(0.4,Math.min(0.8,W/560,H*0.62/560));G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const tx=Math.max(-900,Math.min(560,R.x+(R.ph==='run'?120:R.ph==='wait'?150:R.ph==='fly'||R.ph==='hands'||R.ph==='jump'?170:60)));G.cam.x+=(tx-G.cam.x)*Math.min(1,dt*(R.ph==='run'?5:3));
  const hi=Math.min(R.y,GND)-260,ty=Math.min(GND-0.30*H/zt,hi+0.30*H/zt);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*3);
}
function land(R){
  R.y=GND-MATH;R.trail=[];G.mat=1;sMat();
  for(let i=0;i<8;i++)G.parts.push({x:R.x+(Math.random()-0.5)*50,y:GND-MATH,vx:(Math.random()-0.5)*160,vy:-60-Math.random()*80,l:0.4,s:3,col:'#cfe3ff'});
  const off=R.spin-Math.round(R.spin/TAU)*TAU,turns=Math.round(R.spin/TAU),ok=Math.abs(off)<0.6&&R.tuck<0.7;
  const base=G.dan*30,bq=Math.round(R.q*30);
  if(!ok){R.ph='roll';R.t=0;R.vx=180;R.held=false;sSlide();
    G.mood={k:'oh',t0:G.clock,who:R.who};
    say(R.who==='me'?'앗, 매트 위에서 데구루루!':OPN+' · 매트 위에서 데구루루!',(R.who==='me'?'매트에 닿기 전에 손을 떼요 · ':'')+'넘은 점수 '+base+'점은 그대로');
    G.medics=[{x:MAT0-420,home:R.x-75,st:'go',t:0,i:0,off:-1},{x:MAT1+380,home:R.x+75,st:'go',t:0,i:1,off:1}];
    G.res[R.who].push({ok:true,score:base});drawBoard();setGo();return}
  const clean=Math.round(30*(1-Math.abs(off)/0.6)),pt=base+turns*100+clean+bq;
  R.ph='slide';R.t=0;R.vx=Math.min(R.vx,260);R.held=false;
  G.res[R.who].push({ok:true,score:pt});drawBoard();setGo();
  say((turns?turns+' 바퀴 앞돌기 · 착! ':'착! ')+'+'+pt,G.dan+'단 '+base+' · '+(turns?'돌기 '+turns*100+' · ':'')+'사뿐 '+clean+' · 구름판 '+bq);
  sCheer();G.mood={k:'yay',t0:G.clock,who:R.who};
}
function nextTurn(){hideSay();G.turn++;
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요! 🤸':a===b?'비겼어요':'아쉽게 졌어요';
    document.getElementById('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}

/* 그리기 */
function rider(x,y,th,tuck,who,alpha,sit,runPh,arms){
  const zs=Math.max(1,0.6/((G&&G.cam&&G.cam.z)||1))*1.35;cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(zs,zs);cx.globalAlpha=alpha;
  const girl=who==='me',jk=girl?'#D9488B':'#E8692A',pt=girl?'#5B4A8A':'#2B3A55';
  const hipY=sit?-8:-22+tuck*9,shY=hipY-(sit?18:22-tuck*8),lean=sit?-6:tuck*7+(runPh!=null?6:0);
  /* 다리(옆에서 본 모습): 두 발 모두 앞(오른쪽)을 보고 · 두 무릎 모두 앞으로 굽음 */
  const LL=11.5;
  function leg(fx,fy,col){const dx=fx-0,dy=fy-hipY,d=Math.min(LL*2-0.01,Math.hypot(dx,dy)),a=Math.atan2(dy,dx),h=Math.sqrt(Math.max(0,LL*LL-d*d/4));
    const mx=Math.cos(a)*d/2,my=hipY+Math.sin(a)*d/2,px=-Math.sin(a),py=Math.cos(a);
    let kx=mx+px*h,ky=my+py*h;const kx2=mx-px*h,ky2=my-py*h;if((kx2-ky2)>(kx-ky)){kx=kx2;ky=ky2}
    cx.strokeStyle=col;cx.lineWidth=7;cx.lineCap='round';cx.lineJoin='round';cx.beginPath();cx.moveTo(0,hipY);cx.lineTo(kx,ky);cx.lineTo(0+Math.cos(a)*d,hipY+Math.sin(a)*d);cx.stroke();
    const ex=Math.cos(a)*d,ey=hipY+Math.sin(a)*d;
    cx.fillStyle='#fff';cx.strokeStyle='#2B3A55';cx.lineWidth=1.5;cx.beginPath();cx.roundRect(ex-4,ey-2,14,6,3);cx.fill();cx.stroke()}
  let A=[2,-3],B=[2,-3];
  if(sit){A=[17,-3];B=[20,-3]}
  else if(runPh!=null){const s1=Math.sin(runPh);A=[2+s1*12,-3-Math.max(0,-s1)*10];B=[2-s1*12,-3-Math.max(0,s1)*10]}
  else if(tuck>0.4){A=[5,hipY+16];B=[8,hipY+17]}
  else{A=[0,-3];B=[5,-3]}
  const pd=girl?'#4a3d75':'#1f2b42';
  leg(B[0],B[1],pd);leg(A[0],A[1],pt);
  /* 몸 */
  cx.strokeStyle=jk;cx.lineWidth=13;cx.beginPath();cx.moveTo(0,hipY);cx.lineTo(lean,shY);cx.stroke();
  /* 팔 */
  cx.lineWidth=5.5;cx.beginPath();
  if(arms==='down'){cx.moveTo(lean,shY+3);cx.lineTo(lean+12,hipY+6);cx.lineTo(lean+14,8);cx.moveTo(lean,shY+3);cx.lineTo(lean+4,hipY+6);cx.lineTo(lean+4,8)}
  else if(tuck>0.4){cx.moveTo(lean,shY+3);cx.lineTo(14,hipY+4);cx.lineTo(20,-4);cx.moveTo(lean,shY+3);cx.lineTo(-12,hipY+2);cx.lineTo(-18,-4)}
  else if(sit){cx.moveTo(lean,shY+3);cx.lineTo(-22,-6);cx.moveTo(lean,shY+3);cx.lineTo(16,-12)}
  else if(runPh!=null){const a=Math.sin(runPh)*12;cx.moveTo(lean,shY+3);cx.lineTo(lean+6+a,shY+16);cx.lineTo(lean+16+a,shY+8);cx.moveTo(lean,shY+3);cx.lineTo(lean-6-a,shY+16);cx.lineTo(lean+2-a,shY+20)}
  else{cx.moveTo(lean,shY+3);cx.lineTo(-20,shY-4);cx.lineTo(-30,shY-10);cx.moveTo(lean,shY+3);cx.lineTo(18,shY+2);cx.lineTo(28,shY-2)}
  cx.stroke();
  /* 머리 · 부드러운 헤드기어 */
  const hx=lean+(tuck*4),hy=shY-11;
  if(girl){const fl=(G&&G.R&&(G.R.ph==='fly'||G.R.ph==='run'))?6:0;
    cx.strokeStyle='#4a2c1d';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(hx-7,hy+1);cx.quadraticCurveTo(hx-16-fl,hy+6,hx-20-fl*1.5,hy+14-fl);cx.stroke();
    cx.fillStyle='#F2C14E';cx.beginPath();cx.arc(hx-8,hy+2,2.4,0,TAU);cx.fill()}
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(hx,hy,9,0,TAU);cx.fill();
  cx.fillStyle=girl?'#F4F0FA':'#f2f2f2';cx.beginPath();cx.arc(hx,hy-1,10,Math.PI,0);cx.fill();
  cx.fillStyle=girl?'#D9488B':'#ffd23f';cx.beginPath();cx.roundRect(hx-10,hy-3,20,3.5,1.7);cx.fill();
  cx.fillStyle='#222';cx.beginPath();cx.arc(hx+4,hy+1,1.4,0,TAU);cx.fill();
  cx.strokeStyle='#a0522d';cx.lineWidth=1.4;cx.beginPath();cx.arc(hx+4,hy+4,2.4,0.2,Math.PI-0.6);cx.stroke();
  cx.restore();
}
function fan(x,y,jk,hat,girl,t,mood,i){
  const bob=mood==='yay'?-Math.abs(Math.sin(t*9+i))*10:Math.sin(t*2+i)*1.2;
  cx.save();cx.translate(x,y+bob);cx.scale(1.5,1.5);
  cx.strokeStyle='#3a3a4a';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-4,0);cx.lineTo(-3,-14);cx.moveTo(4,0);cx.lineTo(3,-14);cx.stroke();
  cx.fillStyle=jk;cx.beginPath();cx.roundRect(-9,-34,18,22,7);cx.fill();
  cx.strokeStyle=jk;cx.lineWidth=5;cx.beginPath();
  if(mood==='yay'){const w=Math.sin(t*14+i)*4;cx.moveTo(-7,-30);cx.lineTo(-13+w,-46);cx.moveTo(7,-30);cx.lineTo(13-w,-46)}
  else if(mood==='oh'||mood==='aw'){cx.moveTo(-7,-30);cx.lineTo(-9,-38);cx.lineTo(-6,-42);cx.moveTo(7,-30);cx.lineTo(9,-38);cx.lineTo(6,-42)}
  else if(mood==='clap'){const c=Math.abs(Math.sin(t*10+i))*5;cx.moveTo(-7,-30);cx.lineTo(-2-c,-36);cx.moveTo(7,-30);cx.lineTo(2+c,-36)}
  else{cx.moveTo(-7,-30);cx.lineTo(-11,-18);cx.moveTo(7,-30);cx.lineTo(11,-18)}cx.stroke();
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(0,-41,7.5,0,TAU);cx.fill();
  if(girl){cx.fillStyle='#4a2c1d';cx.beginPath();cx.arc(-6,-36,4,0,TAU);cx.arc(6,-36,4,0,TAU);cx.fill()}
  cx.fillStyle=hat;cx.beginPath();cx.arc(0,-43,8,Math.PI,0);cx.fill();cx.beginPath();cx.arc(0,-52,3,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.fillRect(-3,-42,1.6,1.6);cx.fillRect(2,-42,1.6,1.6);
  if(mood==='yay'||mood==='clap'){cx.beginPath();cx.arc(0,-38,2.4,0,Math.PI);cx.fill()}else if(mood==='oh'||mood==='aw'){cx.beginPath();cx.arc(0,-37,1.8,0,TAU);cx.fill()}
  cx.restore();
}
function dog(x,y,col,t,run,dir){
  const b=run?-Math.abs(Math.sin(t*16))*7:0;
  cx.save();cx.translate(x,y+b);cx.scale(dir,1);
  cx.fillStyle=col;cx.strokeStyle='#00000022';cx.lineWidth=1;
  cx.fillRect(-11,-8,4,8);cx.fillRect(7,-8,4,8);
  cx.beginPath();cx.ellipse(0,-12,14,8,0,0,TAU);cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(14,-20,8,7,0,0,TAU);cx.fill();cx.stroke();
  cx.fillStyle=col==='#ffffff'?'#e8ddd0':'#9a6a2c';cx.beginPath();cx.ellipse(10,-25,3.5,6,-0.4,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.beginPath();cx.arc(17,-21,1.5,0,TAU);cx.arc(22,-19,2,0,TAU);cx.fill();
  cx.strokeStyle=col;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(-13,-14);cx.lineTo(-20,-22+Math.sin(t*12)*4);cx.stroke();
  cx.restore();
}
function star(x,y,r,c){cx.fillStyle=c;cx.strokeStyle='#B8860B';cx.lineWidth=1;cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill();cx.stroke()}
const gy=x=>(x>MAT0+10&&x<MAT1-10)?GND-MATH:GND;
function medic(M){
  const zs=Math.min(1.8,Math.max(1,0.7/G.cam.z))*1.25,y=gy(M.x),T2=G.clock,go=M.st==='go',bob=go?Math.sin(T2*14)*2:0;
  cx.save();cx.translate(M.x,y-4+bob);cx.scale(M.off<0?zs:-zs,zs);
  cx.strokeStyle='#2B3A55';cx.lineWidth=7;cx.lineCap='round';cx.beginPath();cx.moveTo(-6,-3);cx.lineTo(go?2:-2,-15);cx.lineTo(0,-28);cx.moveTo(6,-3);cx.lineTo(go?10:6,-15);cx.lineTo(2,-28);cx.stroke();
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
  const msg=M.i===0?(go?(M.t%1<0.5?'괜찮아요?!':'갑니다!'):M.st==='help'?'괜찮아요?':M.st==='ok'?'괜찮대요! 👍':''):(go?(M.t%1<0.5?'':'비켜 주세요!'):M.st==='help'?'어디 봐요':M.st==='ok'?'👍':'');
  if(msg){const zb=1/G.cam.z;cx.save();cx.translate(M.x,y-(M.i?118:95)*zs);cx.scale(zb,zb);cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(msg).width+16;
    cx.fillStyle='#fff';cx.strokeStyle='#D6333F';cx.lineWidth=2;cx.beginPath();cx.roundRect(-tw/2,-18,tw,26,12);cx.fill();cx.stroke();cx.fillStyle='#D6333F';cx.fillText(msg,0,1);cx.restore()}
}
function bird(x,y,t,i,s){const f=Math.sin(t*14+i)*5;cx.strokeStyle='#3a3a4a';cx.lineWidth=2.2*s;cx.lineCap='round';cx.beginPath();cx.moveTo(x-8*s,y-f*s);cx.quadraticCurveTo(x-3*s,y-2*s,x,y);cx.quadraticCurveTo(x+3*s,y-2*s,x+8*s,y-f*s);cx.stroke()}
/* 구경꾼: 왼쪽(x<0) = 나 응원단 · 오른쪽 = 다복 응원단 */
const FANS=[[-1060,'#3E7CB1','#E04B4B',1],[-1010,'#F2A541','#3E7CB1',0],[-940,'#8E5BB5','#F6E7A8',1],[-880,'#E04B4B','#E8692A',0],[-700,'#E8692A','#E04B4B',1],[-640,'#F2A541','#8E5BB5',0],[-420,'#3E7CB1','#F2A541',1],[-360,'#D9488B','#3E7CB1',0],
            [300,'#F2A541','#8E5BB5',0],[360,'#3E7CB1','#F2A541',1],[560,'#5B4A8A','#F2A541',1],[620,'#E04B4B','#F6E7A8',0],[860,'#8E5BB5','#3E7CB1',1],[920,'#E8692A','#F2A541',0],[1000,'#3E7CB1','#E04B4B',1]];
function draw(){
  const R=G.R,cam=G.cam;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#78bdf0');sky.addColorStop(0.7,'#d7ecfa');sky.addColorStop(1,'#f3f9fd');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.16,24,0,TAU);cx.fill();
  cx.save();{const sh=G.shake>0?G.shake*24:0;cx.translate(W/2+(Math.random()-0.5)*sh,H*0.42+(Math.random()-0.5)*sh)}cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const T=G.clock||0,EX=1700;
  /* 먼 학교 건물(둥근 지붕 · 시계) */
  cx.fillStyle='#bfe0b4';cx.beginPath();cx.moveTo(-EX,GND);for(let x=-EX;x<=EX;x+=40)cx.lineTo(x,GND-170-40*Math.abs(Math.sin(x*0.004)));cx.lineTo(EX,GND);cx.fill();
  cx.save();cx.globalAlpha=0.55;cx.fillStyle='#f3e6cf';cx.beginPath();cx.roundRect(-640,GND-330,1000,270,26);cx.fill();
  cx.fillStyle='#e7d3b0';cx.beginPath();cx.roundRect(-660,GND-350,1040,34,17);cx.fill();
  cx.fillStyle='#9fd0f0';for(let r=0;r<2;r++)for(let c=0;c<9;c++){cx.beginPath();cx.roundRect(-600+c*108,GND-290+r*80,70,48,10);cx.fill()}
  cx.fillStyle='#fff';cx.strokeStyle='#B5307A';cx.lineWidth=6;cx.beginPath();cx.arc(-140,GND-390,34,0,TAU);cx.fill();cx.stroke();
  cx.strokeStyle='#1E3A5F';cx.lineWidth=5;cx.beginPath();cx.moveTo(-140,GND-390);cx.lineTo(-140,GND-412);cx.moveTo(-140,GND-390);cx.lineTo(-124,GND-390);cx.stroke();cx.restore();
  /* 초록 그물 울타리(둥근 기둥) */
  cx.fillStyle='rgba(76,150,110,.25)';cx.fillRect(-EX,GND-90,EX*2,90);
  cx.strokeStyle='rgba(47,120,85,.35)';cx.lineWidth=2;for(let x=-EX;x<EX;x+=22){cx.beginPath();cx.moveTo(x,GND-90);cx.lineTo(x+22,GND);cx.moveTo(x+22,GND-90);cx.lineTo(x,GND);cx.stroke()}
  cx.fillStyle='#4f8f6c';for(let x=-EX;x<EX;x+=220){cx.beginPath();cx.roundRect(x-6,GND-100,12,100,6);cx.fill()}
  /* 운동장 흙 · 흰 줄 */
  cx.fillStyle='#e6cd9e';cx.fillRect(-EX,GND,EX*2,1200);
  cx.strokeStyle='#fff';cx.lineWidth=6;cx.beginPath();cx.moveTo(-EX,GND+46);cx.lineTo(EX,GND+46);cx.stroke();
  /* 구경꾼: 편 가르지 않음(대표 12/20) — 선수가 있는 동안 모두 내내 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
  const fall=G.mood&&G.mood.k==='oh',msOK=G.medics&&(G.medics[0].st==='ok'||G.medics[0].st==='done');
  const aw=G.mood&&G.mood.k==='aw'&&T-G.mood.t0<2.2;
  const good=(G.mood&&G.mood.k==='yay')||(G.cheer&&T-G.cheer.t0<1.3),ccol=G.R&&G.R.who==='db'?'#E8692A':'#D9488B';
  const fm=(f,i)=>{if(fall)return msOK?'clap':'oh';if(aw)return 'aw';return G.R?(i%3===0?'clap':'yay'):''};
  FANS.forEach((f,i)=>fan(f[0],GND-2,f[1],f[2],f[3],T,fm(f,i),i));
  cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
  FANS.forEach((f,i)=>{const m=fm(f,i);if(!m)return;const ph=(T*0.9+i*0.37)%2;if(ph>1)return;
    const W2=m==='oh'?['괜찮아?','어떡해…','조심!']:(fall&&m==='clap')?['괜찮대!','힘내!','다음엔 된다!']:m==='aw'?['아쉬워!','다시 해 봐!','괜찮아!']:good?['잘했어!','최고!','멋져!','짝짝짝!']:['힘내!','와아!','잘한다!','할 수 있어!'];
    const y=GND-100-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
    cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();
    cx.fillStyle=(m==='oh'||m==='aw')?'#5b6470':ccol;cx.fillText(w,f[0],y);cx.globalAlpha=1});
  /* 새: 높이 · 낮게 */
  for(let i=0;i<3;i++){const px=((T*70+i*160)%2600)-1300,py=-760-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.2)}
  for(let i=0;i<3;i++){const s2=55+i*12,px=1300-((T*s2+i*700)%2600),py=GND-230-i*55+Math.sin(T*1.7+i*2)*14;bird(px,py,T,i+5,2.1)}
  cx.lineCap='round';cx.lineJoin='round';
  /* 달리는 길(고무 깔개) */
  cx.fillStyle='#c6524a';cx.beginPath();cx.roundRect(START-60,GND-4,BX-START+40,10,5);cx.fill();
  /* 구름판: 둥근 파란 판 · 누르면 출렁 */
  {const sq=G.bd*18,al=0.3+0.25*Math.sin(T*7)+(R&&nearBoard(R)?0.4:0);
    cx.strokeStyle='rgba(255,210,63,'+Math.min(1,al)+')';cx.lineWidth=14;cx.beginPath();cx.ellipse(BX,GND-8,BW+26,20,0,0,TAU);cx.stroke();
    cx.fillStyle='#3E7CB1';cx.beginPath();cx.moveTo(BX-BW-14,GND);cx.quadraticCurveTo(BX-BW,GND-6,BX,GND-12+sq);cx.quadraticCurveTo(BX+BW,GND-20+sq,BX+BW+4,GND-18+sq);cx.quadraticCurveTo(BX+BW+12,GND-8,BX+BW+8,GND);cx.closePath();cx.fill();
    cx.fillStyle='#F2C14E';cx.beginPath();cx.roundRect(BX-10,GND-16+sq,30,5,2.5);cx.fill();
    cx.font='900 30px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#B5307A';cx.fillText('🟡 통',BX-110,GND-40)}
  /* 뜀틀: 둥근 나무 단 + 하얀 가죽 머리 · 단 수 */
  {const d=G.dan,h=boxH(d),top=GND-h,step=(h-30)/d;
    for(let i=0;i<d;i++){const y=GND-step*(i+1),inset=i*4;cx.fillStyle=i%2?'#c48b4f':'#d29a5c';cx.beginPath();cx.roundRect(BOX0+inset-6,y,BOX1-BOX0-inset*2+12,step+2,8);cx.fill();
      cx.fillStyle='#a46e38';cx.beginPath();cx.roundRect(BOX0+inset+30,y+step/2-4,40,8,4);cx.roundRect(BOX1-inset-70,y+step/2-4,40,8,4);cx.fill()}
    const ti=d*4;cx.fillStyle='#fbf6ec';cx.beginPath();cx.roundRect(BOX0+ti-10,top,BOX1-BOX0-ti*2+20,32,16);cx.fill();
    cx.strokeStyle='#e3d6bd';cx.lineWidth=2;cx.beginPath();cx.moveTo(BOX0+ti+10,top+16);cx.lineTo(BOX1-ti-10,top+16);cx.stroke();
    cx.font='900 24px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#fff';cx.fillText(d+'단',0,GND-14);
    /* 짚는 자리 */
    const al=R&&R.ph==='jump'&&R.cleared?0.8:0.25;cx.fillStyle='rgba(255,210,63,'+al+')';cx.beginPath();cx.ellipse(0,top+6,40,8,0,0,TAU);cx.fill()}
  /* 두꺼운 매트(둥근 모서리 · 닿으면 폭신) */
  {const sq=G.mat*10;cx.fillStyle='#4C8BD6';cx.beginPath();cx.roundRect(MAT0,GND-MATH+sq,MAT1-MAT0,MATH-sq+4,18);cx.fill();
    cx.fillStyle='#6FA6E8';cx.beginPath();cx.roundRect(MAT0+8,GND-MATH+sq,MAT1-MAT0-16,12,8);cx.fill();
    cx.strokeStyle='#3a74bb';cx.lineWidth=3;for(let x=MAT0+120;x<MAT1;x+=150){cx.beginPath();cx.moveTo(x,GND-MATH+sq+16);cx.lineTo(x,GND);cx.stroke()}
    cx.font='800 20px "Noto Sans KR",sans-serif';cx.fillStyle='#fff';cx.textAlign='center';cx.fillText('푹신 매트',(MAT0+MAT1)/2,GND-8)}
  /* 강아지(흰둥이 · 누렁이) */
  for(const d of G.dogs||[]){cx.save();cx.translate(d.x,GND+34);cx.scale(1.5,1.5);dog(0,0,d.col,T,false,d.dir);cx.restore()}
  /* 사람 */
  if(R){
    R.trail.forEach((p,i)=>rider(p.x,p.y,p.th,p.tuck,R.who,0.08+i*0.03,false));
    let ny=92;
    if(R.ph==='roll'){cx.save();cx.translate(R.x,R.y-30);cx.rotate(R.th);cx.translate(0,26);rider(0,0,0,1,R.who,1,false);cx.restore();ny=70}
    else if(R.ph==='sit'||R.ph==='perch'){rider(R.x,R.y-2,0,0,R.who,1,true);ny=R.dizzy?110:62}
    else if(R.ph==='run'||R.ph==='wait'){rider(R.x,R.y-Math.abs(Math.sin(R.run/35))*(R.ph==='run'?6:0),0.12,0.1,R.who,1,false,R.ph==='run'?R.run/35:null)}
    else if(R.ph==='hands'){rider(R.x,R.y,R.th,0.3,R.who,1,false,null,'down')}
    else rider(R.x,R.y,R.th,R.tuck,R.who,1,false);
    if(G.medics)for(const M of G.medics)medic(M);
    if(R.dizzy){const zs=Math.max(1,0.6/G.cam.z)*1.35,cxh=R.x,cyh=R.y-44*zs;
      for(let i=0;i<4;i++){const a=T*5+i*TAU/4,sx=cxh+Math.cos(a)*30*zs,sy=cyh-6+Math.sin(a)*8*zs,dep=Math.sin(a)>0?1:0.6;star(sx,sy,8*zs*dep,'#FFD23F')}}
    {const nm=R.who==='me'?'나':OPN,z=G.cam.z,y0=-ny*z-16;cx.save();cx.translate(R.x,R.y);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(-tw/2,y0-17,tw,24,12);cx.fill();
      cx.beginPath();cx.moveTo(-5,y0+7);cx.lineTo(5,y0+7);cx.lineTo(0,y0+13);cx.fill();cx.fillStyle='#fff';cx.fillText(nm,0,y0+1);cx.restore()}
  }
  for(const p of G.parts){cx.fillStyle=p.col||'#fff';cx.globalAlpha=Math.min(1,p.l*1.5);cx.beginPath();cx.arc(p.x,p.y,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
  /* 하늘 안내: 한 바퀴 동그라미 + 매트까지 남은 시간 */
  if(R&&R.ph==='fly'&&R.who==='me'){
    const sy=H*0.42+(R.y-cam.y)*cam.z,gx=W-74,gy2=Math.max(110,Math.min(H-200,sy-20));
    const turns=Math.floor((R.spin+0.15)/TAU),frac=Math.max(0,(R.spin/TAU)-Math.floor(R.spin/TAU));
    const dy=(GND-MATH)-R.y,tl=(-R.vy+Math.sqrt(Math.max(0,R.vy*R.vy+2*GRAV*dy)))/GRAV;R.tAll=R.tAll||tl;
    const need=R.held?((1-frac)*TAU)/FIN:0,late=R.held&&tl<need+0.12;
    cx.save();cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.roundRect(gx-62,gy2-62,124,150,18);cx.fill();
    cx.lineWidth=10;cx.strokeStyle='#e5e9ef';cx.beginPath();cx.arc(gx,gy2-8,36,0,TAU);cx.stroke();
    cx.strokeStyle=R.held?'#B5307A':'#c9ced6';cx.beginPath();cx.arc(gx,gy2-8,36,-Math.PI/2,-Math.PI/2+frac*TAU);cx.stroke();
    cx.font='900 22px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(turns+'바퀴',gx,gy2);
    cx.font='800 13px "Noto Sans KR",sans-serif';
    const msg=!R.held&&R.spin<0.3?'🌀 누르면 빙글':R.held?(late?'이제 떼요!':'돌아가는 중'):'떼었어요 · 착지 준비';
    cx.fillStyle=late?'#D9480F':R.held?'#B5307A':'#E8692A';cx.fillText(msg,gx,gy2+46);
    cx.fillStyle='#e5e9ef';cx.beginPath();cx.roundRect(gx-48,gy2+58,96,10,5);cx.fill();
    cx.fillStyle=late?'#F08C00':'#4DA3FF';cx.beginPath();cx.roundRect(gx-48,gy2+58,96*Math.max(0,Math.min(1,tl/Math.max(0.3,R.tAll))),10,5);cx.fill();
    cx.font='600 11px "Noto Sans KR",sans-serif';cx.fillStyle='#667';cx.fillText('매트까지',gx,gy2+82);cx.restore()}
}
let last=0;
function loop(t){let dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;if(G.slow>0){G.slow-=dt;dt*=0.4}if(G.shake>0)G.shake-=dt;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
