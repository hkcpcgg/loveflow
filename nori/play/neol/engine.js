/* 12/20 대표 「응원은 편 가르지 않고 내내」: 선수가 있는 동안 친구들 모두 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
/* ★ 현재 버전 ▶ nori/play/neol/index.html 의 engine.js · v1.0 · 261219 · 스포츠 다섯째 「널뛰기」(대표 16:13 「올리세요」 · 시안 아티팩트 v0.3 그대로)
   대표 말씀 차례(15:44 ~ 16:13): 마당 · 볏짚단 받침 · 두툼한 널(둥근 끝) · 양쪽 멍석 · 「나」 왼쪽 · 「짝꿍」(노란 옷) 오른쪽
   → 떨어지면 양쪽 구경꾼 모두 걱정(웃지 않음 · 환호 소리 없음) · 괜찮대면 양쪽 박수 · 잘하면 뛴 사람 쪽만 환호(왼쪽 = 나 응원단 · 오른쪽 = 상대 응원단)
   → 화면 가까이 · 앞 잔디 좁게 · 낮게 나는 새 · 강아지 둘은 널 앞 잔디에
   단추 둘(트램펄린과 같음): 🟡 통(널에 내려앉을 때 = 짝꿍을 높이 · 짝꿍이 내려오면 내가 더 높이) · 🌀 빙글(3m 넘으면 열림) · 처음은 몸 풀기(세지 않음) · 상대 차례엔 상대 색
   한 차례 여섯 번 · 점수 = 바퀴 × 100 + 깔끔함 30 + 높이 · 늦게 떼면 멍석으로 굴러 앉음 · 별 · 안전요원 둘 · 모은 점수는 그대로 · 상대 이름은 #opN 글 */
(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();

/* 널뛰기: 바닥(y=0)은 판 · 판에 닿으면 출렁 */
const TW=262,GND=62; /* 판 반폭 · 땅 높이(판 아래) */
const GRAV=900;
const PL=250,D=225,AM=Math.asin(GND/PL),SA=Math.sin(AM),LOW=2*D*SA,FLOOR=GND+D*SA,RX=-D; /* 널 반길이 · 사람 자리 · 기울기 */
const wy=y=>y-D*SA; /* 사람 y(0 = 올라간 끝) → 그림 y */

/* 소리 */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-neol-snd')==='0'}catch(e){}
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
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,a:AM,at:AM,pa:{y:0,vy:0,ph:'board'},parts:[],cam:{x:0,y:-260,z:0.5},clock:0,mood:null,medics:null,snow:Array.from({length:40},()=>({x:Math.random(),y:Math.random(),s:0.4+Math.random()}))};drawBoard();if(go)startTurn()}
const AIRS=6;
function startTurn(){
  const who=ORDER[G.turn];
  G.mood=null;G.cheer=null;pop.textContent='';G.medics=null;
  G.dogs=[{x:-120,home:-120,col:'#ffffff',run:false,dir:1},{x:120,home:120,col:'#D9A441',run:false,dir:-1}];
  G.a=AM;G.at=AM;G.pa={y:0,vy:0,ph:'board'};
  G.R={who,face:1,x:RX,y:LOW,vy:0,ph:'wait',t:0,spin:0,tuck:0,held:false,trail:[],th:0,airs:0,pts:0,lastK:0,ai:null,score:0,ok:true,dip:0,pw:0.55};
  if(who==='db')G.R.ai={pump:0.45+Math.random()*0.35};
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say(who==='me'?'나의 '+n+' 널뛰기':OPN+'의 '+n+' 널뛰기',who==='me'?'🟡 왼쪽 「통」 = 널에 내려앉을 때 눌러 짝꿍을 높이 · 짝꿍이 내려오면 내가 더 높이<br>🌀 오른쪽 「빙글」 = 3m 넘게 뜨면 하늘에서 눌러 돌기':OPN+' 차례예요');
  setGo();
  setTimeout(()=>{G.R.ph='air';G.R.vy=-Math.sqrt(430*430+2*GRAV*G.R.y);G.at=-AM;noise(0.25,300,120,1,0.25,'lowpass');G.R.cnt=false;G.R.base=0;sWhoosh();G.R.side=1;G.R.tAir=1;hideSay();setGo()},1500);
}
const msgB=document.getElementById('msgB'),pop=document.getElementById('pop'),hud=document.getElementById('hud'),go=document.getElementById('go');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
function setGo(){const R=G.R,sp=document.getElementById('sp');
  const S=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'},J=(c,a,b)=>{go.className=c;go.innerHTML=a+'<small>'+b+'</small>'};
  if(!R){J('wait','🟡 통','');S('wait','🌀 빙글','');return}
  if(R.who==='db'){
    if(R.ph==='wait'){J('db wait','🟡 통',OPN+' 차례');S('db wait','🌀 빙글','보고 배워요');return}
    if(R.ph==='hold'){J('db','🟡 통','짝꿍이 날아요');S('db wait','🌀 빙글','');return}
    if(R.ph!=='air'&&R.ph!=='bed'){J('db wait','잠깐','다음 차례로');S('db wait','🌀 빙글','');return}
    if(R.ph==='bed'&&R.jh)J('db on','🟡 통!',OPN+' · 눌렀어요');else J('db','🟡 통',OPN+' · 널에 내려앉을 때');
    if(!R.cnt)S('db wait','🌀 빙글',OPN+' 몸 풀기');else if(R.held)S('db on','🌀 도는 중',OPN+' · 누르는 중');else S('db','🌀 빙글',R.spin>0.3?OPN+' · 뗐어요':'하늘에서 누를 거예요');
    return}
  if(R.ph==='wait'){J('wait','🟡 통','곧 뛰어요');S('wait','🌀 빙글','3m 넘으면');return}
  if(R.ph==='hold'){J('','🟡 통','짝꿍이 날아요');S(R.cnt?'':'wait','🌀 빙글',R.cnt?'곧 내가 날아요':'3m 넘으면 열려요');return}
  if(R.ph!=='air'&&R.ph!=='bed'){J('wait','잠깐','다음 차례로');S('wait','🌀 빙글','');return}
  const nearBed=R.ph==='bed'||(R.ph==='air'&&R.vy>0&&R.y>-110);
  if(R.jh&&R.ph==='bed')J('on','🟡 통!','힘 모으는 중');else if(nearBed)J('now','🟡 지금 통!','널에 내려앉을 때');else J('','🟡 통','널에 내려앉을 때');
  if(!R.cnt)S('wait','🌀 빙글','3m 넘으면 열려요');
  else if(R.held)S('on','🌀 도는 중','한 바퀴 차면 떼요');
  else if(R.ph==='air'&&R.vy<0&&R.spin<0.3)S('now','🌀 지금 빙글!','누르는 동안 돌아요');
  else S('','🌀 빙글',R.spin>0.3?'착지 준비':'하늘에서 누르기');}
function drawBoard(){
  for(const w of['me','db']){const el=document.getElementById(w==='me'?'dMe':'dDb');let h='';
    for(let i=0;i<3;i++){const r=G.res[w][i];const now=ORDER[G.turn]===w&&Math.floor(G.turn/2)===i&&!r;
      h+='<i class="'+(r?(r.ok?'ok':'no'):'')+(now?' now':'')+'">'+(r?(r.ok?r.score:'·'):'')+'</i>'}
    el.innerHTML=h;document.getElementById(w==='me'?'sMe':'sDb').textContent=G.res[w].reduce((a,r)=>a+r.score,0)}
}

/* 누르기 */
let down=false;
function pressJ(v){if(v)ac();if(G&&G.R&&G.R.who==='me'){G.R.jh=v;setGo()}}
function pressS(v){if(v)ac();if(G&&G.R&&G.R.who==='me'){G.R.held=v&&G.R.ph==='air'&&!!G.R.cnt;setGo()}}
window.pressJ=pressJ;window.pressS=pressS;
const spB=document.getElementById('sp');
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);pressJ(true)});
spB.addEventListener('pointerdown',e=>{e.preventDefault();spB.setPointerCapture(e.pointerId);pressS(true)});
go.addEventListener('pointerup',()=>pressJ(false));go.addEventListener('pointercancel',()=>pressJ(false));
spB.addEventListener('pointerup',()=>pressS(false));spB.addEventListener('pointercancel',()=>pressS(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-neol-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});

const TAU=Math.PI*2,SPIN=TAU/0.8,FIN=TAU/0.85;
function step(dt){
  G.clock=(G.clock||0)+dt;
  const R=G.R;if(!R)return;
  if(G.mood&&G.mood.k==='yay'&&G.clock-(G.mood.last||G.mood.t0)>1.6&&G.clock-G.mood.t0>1.2){G.mood.last=G.clock;noise(1.2,1300+Math.random()*400,1500,0.8,0.1)}
  if(R.ph==='air'){
    const d=dt*(0.6+0.4*Math.min(1,Math.abs(R.vy)/300));
    if(R.who==='db'){if(R.cnt&&R.vy<0&&!R.aiSet){R.aiSet=1;const tn=[0,1,1,1,2][Math.floor(Math.random()*5)],gr=Math.random()<0.12;R.aiRel=Math.max(0,tn*TAU-(0.2+Math.random()*0.3)*TAU)+(gr?0.75*TAU:0)}R.held=R.cnt&&R.aiSet&&R.spin<R.aiRel}
    if(R.held){R.spin+=SPIN*d;R.tgt=null}
    else{if(R.tgt==null){const k=Math.floor(R.spin/TAU),f=R.spin/TAU-k;R.tgt=(f<0.22?k:k+1)*TAU}
      const dd=R.tgt-R.spin;if(Math.abs(dd)>0.001)R.spin+=Math.sign(dd)*Math.min(Math.abs(dd),FIN*d)}
    R.tuck+=(((R.held||Math.abs((R.tgt||0)-R.spin)>0.6)?1:0)-R.tuck)*Math.min(1,d*8);
    R.vy+=GRAV*d;R.y+=R.vy*d;R.t+=d;
    const h=Math.max(0,-R.y)/40;R.maxH=Math.max(R.maxH||0,h);
    const k=Math.floor((R.spin+0.15)/TAU);if(k>R.lastK){R.lastK=k;popText(['','한 바퀴!','두 바퀴!!','세 바퀴!!!','네 바퀴!!!!'][Math.min(4,k)]);tone(520+k*140,0.25,0.25)}
    R.th=-R.spin;
    hud.innerHTML='높이 '+h.toFixed(1)+' m'+(R.who==='me'?'<br><small style="font-size:13px">'+(R.cnt?Math.min(AIRS,R.airs+1)+' / '+AIRS+' 번째':'몸 풀기 · 3m 넘게 뛰어요')+'</small>':'<br><b>'+k+' 바퀴</b>');
    if(G.frame%3===0)setGo();
    if(G.frame%2===0){R.trail.push({x:R.x,y:R.y,th:R.th,tuck:R.tuck});if(R.trail.length>6)R.trail.shift()}
    if(R.y>=0&&R.vy>0)touchBed(R);
  }else if(R.ph==='bed'){
    if(G.frame%2===0)setGo();
    /* 판에 닿아 출렁: 0.22초 동안 눌림 · 그 사이 꾹이면 힘이 붙음 */
    R.t+=dt;R.y=D*(Math.sin(G.a)+SA);R.th=0;R.tuck+=(1-R.tuck)*Math.min(1,dt*10);
    if(R.who==='db'&&R.aiP)R.jh=true;
    if(R.jh)R.pumped=true;
    if(R.t>=0.22){R.ph='hold';R.held=false;R.tuck=0;R.spin=0;R.tgt=null;R.lastK=0;R.maxH=0;R.aiSet=0;
      const vout=R.pumped?Math.min(1500,R.vin*0.98+210):R.vin*0.82;R.vy=-Math.max(380,vout);R.vout=-R.vy;
      G.pa.ph='air';G.pa.y=0;G.pa.vy=-Math.min(640,430+0.12*R.vin+(R.pumped?60:0));R.tAir=2*Math.abs(R.vy)/GRAV;R.cnt=R.vy*R.vy/(2*GRAV)/40>=3;if(R.who==='db')R.jh=false;sWhoosh();
      if(R.pumped&&R.who==='me')popText('통!');setGo();}
  }else if(R.ph==='hold'){
    R.t+=dt;R.y=D*(Math.sin(G.a)+SA);R.th=0;R.tuck+=(0.3-R.tuck)*Math.min(1,dt*8);if(G.frame%3===0)setGo();
  }else if(R.ph==='wait'){R.y=D*(Math.sin(G.a)+SA);
  }else if(R.ph==='sit'||R.ph==='roll'){
    R.t+=dt;R.vy+=GRAV*dt;R.y=Math.min(FLOOR,R.y+R.vy*dt);if(R.y>=FLOOR){R.y=FLOOR;R.vy=0}
    if(R.ph==='roll')R.x=R.rx0-Math.min(1,R.t/0.7)*150;
    if(R.ph==='roll'&&R.t>0.7){R.ph='sit';R.tuck=0;R.th=0}
    if(R.ph==='roll'){R.th+=dt*9}
    const MS=G.medics,mst=MS?MS[0].st:'';
    if(R.ph==='sit'){R.still=(R.still||0)+dt;if((!MS||mst==='done')&&R.still>0.9&&R.ph2!==1){R.ph2=1;nextTurn()}}
    if(MS){for(const M of MS){M.t+=dt;if(M.st==='go'){const tx=M.home,dx=tx-M.x;M.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*300);M.near=Math.abs(dx)<3}}
      const L0=MS[0];
      if(L0.st==='go'&&MS.every(m=>m.near)&&R.ph==='sit'){for(const m of MS){m.st='help';m.t=0}hideSay();tone(520,0.2,0.15);setTimeout(()=>tone(660,0.25,0.15),180)}
      else if(L0.st==='help'&&L0.t>1.8){for(const m of MS){m.st='ok';m.t=0}R.dizzy=0}
      else if(L0.st==='ok'&&L0.t>1.4){for(const m of MS)m.st='done'}}
    if(R.ph==='sit'&&(!MS||mst==='go'||mst==='help'))R.dizzy=1;
  }else if(R.ph==='done'){R.t+=dt;G.at=AM;R.y=D*(Math.sin(G.a)+SA);R.th=0;R.tuck=0;if(R.t>2.2&&R.ph2!==1){R.ph2=1;nextTurn()}}
  /* 짝꿍 · 널 */
  const P=G.pa;
  if(P.ph==='air'){P.vy+=GRAV*dt;P.y+=P.vy*dt;if(P.y>=0&&P.vy>0){P.ph='board';P.vy=0;G.at=-AM;noise(0.25,300,120,1,0.25,'lowpass');
      for(let i=0;i<5;i++)G.parts.push({x:D,y:wy(0)+4,vx:(Math.random()-0.5)*120,vy:-60-Math.random()*80,l:0.35,s:2,col:'#f3e3b5'});
      if(R.ph==='hold'){R.ph='air';R.vy=-Math.sqrt(R.vout*R.vout+2*GRAV*R.y);R.tAir=2*R.vout/GRAV;R.cnt=R.vout*R.vout/(2*GRAV)/40>=3;if(R.who==='db')R.jh=false;sWhoosh();
        if(R.who==='me'&&R.cnt&&!R.wasCnt)popText('3m! 빙글 열림');R.wasCnt=R.cnt;setGo()}}}
  else P.y=D*(SA-Math.sin(G.a));
  G.a+=(G.at-G.a)*Math.min(1,dt*20);
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}
  G.parts=G.parts.filter(p=>p.l>0);
  /* 카메라: 판과 사람이 함께 보이게 */
  const top=Math.min(wy(R.y),wy(G.pa.y),-60)-150,zt=Math.max(0.26,Math.min(0.6,W*0.92/(2*PL+180),H*0.62/(GND+40-top)));G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const ty=Math.min(GND-0.34*H/zt,top+0.30*H/zt),tx=(R.ph==='roll'||R.ph==='sit')?R.x+280:0;G.cam.x+=(tx-G.cam.x)*Math.min(1,dt*3);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*3);
}
function touchBed(R){
  const first=!R.cnt;R.started=1;
  if(!first){
    const off=R.spin-Math.round(R.spin/TAU)*TAU,turns=Math.round(R.spin/TAU);
    const ok=Math.abs(off)<0.6&&R.tuck<0.7;
    R.airs++;R.trail=[];
    if(!ok){R.ph='roll';R.t=0;R.vy=-260;R.rx0=R.x;R.held=false;sSlide();hud.textContent='';
      G.mood={k:'oh',t0:G.clock,who:R.who};
      say(R.who==='me'?'앗, 착지 자세가 늦었어요!':OPN+', 착지가 늦었어요!',R.who==='me'?'내려오기 전에 손을 떼요 · 모은 점수는 그대로':'모은 점수는 그대로');
      G.medics=[{x:-TW-420,home:RX-150-70,st:'go',t:0,i:0,off:-1},{x:TW+420,home:RX-150+75,st:'go',t:0,i:1,off:1}];G.at=-AM;
      G.res[R.who].push({ok:false,score:R.pts});drawBoard();setGo();return}
    if(turns)G.cheer={who:R.who,t0:G.clock};
    const clean=Math.round(30*(1-Math.abs(off)/0.6)),pt=turns*100+clean+Math.round((R.maxH||0)*3);R.pts+=pt;
    say(turns?turns+' 바퀴 · 성공! +'+pt:'통통! +'+pt,'지금까지 '+R.pts+'점 · '+R.airs+' / '+AIRS);setTimeout(()=>{if(G.R===R&&R.ph!=='done'&&R.ph!=='sit')hideSay()},1000);
    if(R.airs>=AIRS){R.ph='done';R.t=0;R.vy=-R.vy*0.3;endRun(R,'다 뛰었어요!');return}
  }
  G.at=AM;R.ph='bed';R.t=0;R.vin=Math.abs(R.vy);R.pumped=false;R.held=false;R.aiP=R.who==='db'&&Math.random()<R.ai.pump;
  for(let i=0;i<6;i++)G.parts.push({x:R.x+(Math.random()-0.5)*40,y:wy(0)+4,vx:(Math.random()-0.5)*120,vy:-60-Math.random()*80,l:0.35,s:2,col:'#ffffff'});
  noise(0.25,300,120,1,0.25,'lowpass');
}
function endRun(R,why){
  R.held=false;
  G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();
  say(why+' '+R.pts+'점',R.airs+'번 뛰었어요');sCheer();G.mood={k:'yay',t0:G.clock,who:R.who};
}
function nextTurn(){
  hideSay();G.turn++;
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요! 🎉':a===b?'비겼어요':'아쉽게 졌어요';
    $('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}

/* 그리기 */
function rider(x,y,th,tuck,who,alpha,sit,face){face=face||1;
  const zs=Math.max(1,0.6/((G&&G.cam&&G.cam.z)||1))*1.35;cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(zs*face,zs);cx.globalAlpha=alpha;
  const girl=who==='me',jk=girl?'#D9488B':who==='pa'?'#F2A541':'#E8692A',pt=girl?'#5B4A8A':who==='pa'?'#3E7CB1':'#2B3A55';
  /* 보드 */
  cx.fillStyle='#2B3A55';cx.beginPath();cx.roundRect(-16,-5,13,6,3);cx.roundRect(3,-5,13,6,3);cx.fill();
  /* 무릎 보호대 */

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
  cx.fillStyle=girl?'#D9488B':who==='pa'?'#E04B4B':'#ffd23f';cx.fillRect(hx-1,hy-11,2,4);
  cx.fillStyle='#24303f';cx.beginPath();cx.roundRect(hx+1,hy-3,10,6,3);cx.fill();
  cx.fillStyle='#8fd3ff';cx.beginPath();cx.roundRect(hx+3,hy-2,7,4,2);cx.fill();
  cx.restore();
}
function fan(x,y,jk,hat,girl,t,mood,i){
  const bob=mood==='yay'?-Math.abs(Math.sin(t*9+i))*10:Math.sin(t*2+i)*1.2;
  cx.save();cx.translate(x,y+bob);cx.scale(1.15,1.15);
  cx.strokeStyle='#3a3a4a';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-4,0);cx.lineTo(-3,-14);cx.moveTo(4,0);cx.lineTo(3,-14);cx.stroke();
  cx.fillStyle=jk;cx.beginPath();cx.roundRect(-9,-34,18,22,7);cx.fill();
  cx.strokeStyle=jk;cx.lineWidth=5;cx.beginPath();
  if(mood==='yay'){const w=Math.sin(t*14+i)*4;cx.moveTo(-7,-30);cx.lineTo(-13+w,-46);cx.moveTo(7,-30);cx.lineTo(13-w,-46)}
  else if(mood==='oh'){cx.moveTo(-7,-30);cx.lineTo(-9,-38);cx.lineTo(-6,-42);cx.moveTo(7,-30);cx.lineTo(9,-38);cx.lineTo(6,-42)}
  else if(mood==='clap'){const c=Math.abs(Math.sin(t*10+i))*5;cx.moveTo(-7,-30);cx.lineTo(-2-c,-36);cx.moveTo(7,-30);cx.lineTo(2+c,-36)}
  else{cx.moveTo(-7,-30);cx.lineTo(-11,-18);cx.moveTo(7,-30);cx.lineTo(11,-18)}cx.stroke();
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(0,-41,7.5,0,TAU);cx.fill();
  if(girl){cx.fillStyle='#4a2c1d';cx.beginPath();cx.arc(-6,-36,4,0,TAU);cx.arc(6,-36,4,0,TAU);cx.fill()}
  cx.fillStyle=hat;cx.beginPath();cx.arc(0,-43,8,Math.PI,0);cx.fill();cx.beginPath();cx.arc(0,-52,3,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.fillRect(-3,-42,1.6,1.6);cx.fillRect(2,-42,1.6,1.6);
  if(mood==='yay'||mood==='clap'){cx.beginPath();cx.arc(0,-38,2.4,0,Math.PI);cx.fill()}else if(mood==='oh'){cx.beginPath();cx.arc(0,-37,1.8,0,TAU);cx.fill()}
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
  cx.save();cx.translate(M.x,y-4+bob);cx.rotate(go?a:0);cx.scale(M.off<0?zs:-zs,zs);
  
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
function gy(x){return GND}
function gang(x){return 0}
const FANS=[[-TW-25,'#3E7CB1','#E04B4B',1],[-TW-62,'#F2A541','#3E7CB1',0],[-TW-100,'#8E5BB5','#F6E7A8',1],[-TW-138,'#E04B4B','#E8692A',0],[-TW-176,'#E8692A','#E04B4B',1],
            [TW+25,'#F2A541','#8E5BB5',0],[TW+62,'#3E7CB1','#F2A541',1],[TW+100,'#D9488B','#3E7CB1',0],[TW+138,'#5B4A8A','#F2A541',1],[TW+176,'#E04B4B','#F6E7A8',0]];
function draw(){
  const R=G.R,cam=G.cam;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#78bdf0');sky.addColorStop(0.7,'#d7ecfa');sky.addColorStop(1,'#f3f9fd');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.16,24,0,TAU);cx.fill();
  cx.save();cx.translate(W/2,H*0.42);cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const T=G.clock||0,EX=1600;
  /* 먼 언덕 · 나무 울타리 */
  cx.fillStyle='#bfe0b4';cx.beginPath();cx.moveTo(-EX,GND);for(let x=-EX;x<=EX;x+=40)cx.lineTo(x,GND-150-50*Math.abs(Math.sin(x*0.004)));cx.lineTo(EX,GND);cx.fill();
  cx.fillStyle='#d9b77e';for(let x=-EX;x<EX;x+=34){cx.beginPath();cx.roundRect(x,GND-70,22,70,8);cx.fill()}cx.fillRect(-EX,GND-50,EX*2,10);
  /* 잔디 */
  cx.fillStyle='#8fc77c';cx.fillRect(-EX,GND,EX*2,1200);
  /* 구경꾼 */
  /* 구경꾼: 편 가르지 않음(대표 12/20) — 선수가 있는 동안 모두 내내 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
  const fall=G.mood&&G.mood.k==='oh',msOK=G.medics&&(G.medics[0].st==='ok'||G.medics[0].st==='done');
  const aw=false;
  const good=(G.mood&&G.mood.k==='yay')||(G.cheer&&T-G.cheer.t0<1.3),ccol=G.R&&G.R.who==='db'?'#E8692A':'#D9488B';
  const fm=(f,i)=>{if(fall)return msOK?'clap':'oh';if(aw)return 'aw';return G.R?(i%3===0?'clap':'yay'):''};
  FANS.forEach((f,i)=>fan(f[0],GND-2,f[1],f[2],f[3],T,fm(f,i),i));
  cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
  FANS.forEach((f,i)=>{const m=fm(f,i);if(!m)return;const ph=(T*0.9+i*0.37)%2;if(ph>1)return;
    const W2=m==='oh'?['괜찮아?','어떡해…','조심!']:(fall&&m==='clap')?['괜찮대!','힘내!','다음엔 된다!']:m==='aw'?['아쉬워!','다시 해 봐!','괜찮아!']:good?['잘했어!','최고!','멋져!','짝짝짝!']:['힘내!','와아!','잘한다!','할 수 있어!'];
    const y=GND-78-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
    cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();
    cx.fillStyle=(m==='oh'||m==='aw')?'#5b6470':ccol;cx.fillText(w,f[0],y);cx.globalAlpha=1});
  /* 강아지 · 새 */
  for(let i=0;i<4;i++){const px=((T*70+i*160)%2400)-1200,py=-640-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.1)}
  /* 낮게 나는 새: 울타리 위로 천천히 가로질러 */
  for(let i=0;i<3;i++){const sp=55+i*12,px=1300-((T*sp+i*700)%2600),py=GND-190-i*55+Math.sin(T*1.7+i*2)*14;bird(px,py,T,i+5,2.1)}
  /* 널뛰기: 푹신한 멍석 둘 · 볏짚단 받침 · 두툼한 널(둥근 끝) */
  cx.lineCap='round';cx.lineJoin='round';
  cx.fillStyle='#c99a5b';for(const mx of [RX-150,-RX+150]){cx.beginPath();cx.roundRect(mx-120,GND-10,240,16,8);cx.fill()}
  cx.strokeStyle='#a97c43';cx.lineWidth=2;for(const mx of [RX-150,-RX+150])for(let k=-100;k<=100;k+=20){cx.beginPath();cx.moveTo(mx+k,GND-8);cx.lineTo(mx+k,GND+4);cx.stroke()}
  cx.fillStyle='#E3BE6A';cx.beginPath();cx.moveTo(-52,GND);cx.quadraticCurveTo(-46,2,0,-2);cx.quadraticCurveTo(46,2,52,GND);cx.closePath();cx.fill();
  cx.strokeStyle='#C99A3E';cx.lineWidth=3;for(let k=-36;k<=36;k+=12){cx.beginPath();cx.moveTo(k*0.4,6);cx.lineTo(k,GND-2);cx.stroke()}
  cx.strokeStyle='#B5307A';cx.lineWidth=5;cx.beginPath();cx.moveTo(-44,GND*0.55);cx.quadraticCurveTo(0,GND*0.45,44,GND*0.55);cx.stroke();
  cx.save();cx.rotate(-G.a);
  cx.fillStyle='#9a6a3a';cx.beginPath();cx.roundRect(-PL,-14,PL*2,16,8);cx.fill();
  cx.fillStyle='#b98352';cx.beginPath();cx.roundRect(-PL+4,-14,PL*2-8,6,3);cx.fill();
  cx.restore();
  /* 빛나는 고리: 내 발자리 */
  {const ey=-D*Math.sin(-G.a)*1,near=R&&((R.ph==='air'&&R.vy>0&&wy(R.y)>-260)||R.ph==='bed'),al=0.35+0.25*Math.sin(T*7)+(near?0.4:0);
    const lx=-D,ly=D*Math.sin(G.a)-14;
    cx.strokeStyle='rgba(255,210,63,'+Math.min(1,al)+')';cx.lineWidth=14;cx.beginPath();cx.ellipse(lx,ly,58,14,0,0,TAU);cx.stroke();
    cx.font='900 30px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#B5307A';cx.fillText('🟡 통',lx+10,ly-70)}
  /* 강아지 둘: 널 앞 잔디에 앉아 구경 (흰둥이 왼쪽 · 누렁이 오른쪽) */
  for(const d of G.dogs||[]){cx.save();cx.translate(d.x,GND+30);cx.scale(1.5,1.5);dog(0,0,d.col,T,d.run,d.dir);cx.restore()}
  /* 짝꿍 */
  {const P=G.pa;rider(D,wy(P.y)-12,0,P.ph==='air'?0.25:0,'pa',1,false,-1);
    const z=G.cam.z,ny=-92*z-16;cx.save();cx.translate(D,wy(P.y)-12);cx.scale(1/z,1/z);cx.font='800 13px "Noto Sans KR",sans-serif';cx.textAlign='center';
    const tw=cx.measureText('짝꿍').width+14;cx.fillStyle='#E08A1E';cx.beginPath();cx.roundRect(-tw/2,ny-15,tw,21,10);cx.fill();cx.fillStyle='#fff';cx.fillText('짝꿍',0,ny);cx.restore()}
  if(R){
    R.trail.forEach((p,i)=>rider(p.x,wy(p.y)-12,p.th,p.tuck,R.who,0.08+i*0.03,false,1));
    if(R.ph==='roll'){cx.save();cx.translate(R.x,wy(R.y)-30);cx.rotate(R.th);cx.translate(0,26);rider(0,0,0,1,R.who,1,false,1);cx.restore()}
    else rider(R.x,wy(R.y)-(R.ph==='sit'?2:12),R.th,R.tuck,R.who,1,R.ph==='sit',1);
    if(G.medics)for(const M of G.medics)medic(M,R);
    if(R.dizzy){const zs=Math.max(1,0.6/G.cam.z)*1.35,cxh=R.x,cyh=wy(R.y)-44*zs;
      for(let i=0;i<4;i++){const a=T*5+i*TAU/4,sx=cxh+Math.cos(a)*30*zs,sy=cyh-6+Math.sin(a)*8*zs,dep=Math.sin(a)>0?1:0.6;star(sx,sy,8*zs*dep,'#FFD23F')}}
    { const nm=R.who==='me'?'나':OPN,z=G.cam.z,ny=-(R.dizzy?110:R.ph==='sit'?62:R.ph==='roll'?70:92)*z-16;
      cx.save();cx.translate(R.x,wy(R.y)-12);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(-tw/2,ny-17,tw,24,12);cx.fill();
      cx.beginPath();cx.moveTo(-5,ny+7);cx.lineTo(5,ny+7);cx.lineTo(0,ny+13);cx.fill();
      cx.fillStyle='#fff';cx.fillText(nm,0,ny+1);cx.restore() }
  }
  for(const p of G.parts){cx.fillStyle=p.col||'#fff';cx.globalAlpha=Math.min(1,p.l*1.5);cx.beginPath();cx.arc(p.x,p.y,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
  /* ② 하늘 안내: 사람 옆 동그라미(한 바퀴 채우기) + 내려올 때까지 남은 시간 막대 */
  if(R&&R.ph==='air'&&R.who==='me'&&R.cnt){
    const sx=W/2+(R.x-cam.x)*cam.z,sy=H*0.42+(wy(R.y)-cam.y)*cam.z,gx=W-74,gy2=Math.max(110,Math.min(H-200,sy-20));
    const turns=Math.floor((R.spin+0.15)/TAU),frac=Math.max(0,(R.spin/TAU)-Math.floor(R.spin/TAU));
    const tl=(-R.vy+Math.sqrt(Math.max(0,R.vy*R.vy+2*GRAV*(0-R.y))))/GRAV,tt=R.tTot||(R.tTot=(-R.vy+Math.sqrt(R.vy*R.vy))/GRAV*1+2*Math.abs(R.vy)/GRAV);
    const need=R.held?((1-frac)*TAU)/FIN:0,late=R.held&&tl<need+0.12;
    cx.save();
    cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.roundRect(gx-62,gy2-62,124,150,18);cx.fill();
    cx.lineWidth=10;cx.strokeStyle='#e5e9ef';cx.beginPath();cx.arc(gx,gy2-8,36,0,TAU);cx.stroke();
    cx.strokeStyle=R.held?'#B5307A':'#c9ced6';cx.beginPath();cx.arc(gx,gy2-8,36,-Math.PI/2,-Math.PI/2+frac*TAU);cx.stroke();
    cx.font='900 22px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(turns+'바퀴',gx,gy2);
    cx.font='800 13px "Noto Sans KR",sans-serif';
    const msg=!R.held&&R.spin<0.3?'🌀 누르면 빙글':R.held?(late?'이제 떼요!':'돌아가는 중'):'떼었어요 · 착지 준비';
    cx.fillStyle=late?'#D9480F':R.held?'#B5307A':'#E8692A';cx.fillText(msg,gx,gy2+46);
    cx.fillStyle='#e5e9ef';cx.beginPath();cx.roundRect(gx-48,gy2+58,96,10,5);cx.fill();
    cx.fillStyle=late?'#F08C00':'#4DA3FF';cx.beginPath();cx.roundRect(gx-48,gy2+58,96*Math.max(0,Math.min(1,tl/Math.max(0.3,R.tAir||tl))),10,5);cx.fill();
    cx.font='600 11px "Noto Sans KR",sans-serif';cx.fillStyle='#667';cx.fillText('내려올 때까지',gx,gy2+82);
    cx.restore()}
}
let last=0;
function loop(t){const dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
