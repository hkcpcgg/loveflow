/* 12/20 대표 「응원은 편 가르지 않고 내내」: 선수가 있는 동안 친구들 모두 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
/* ★ 현재 버전 ▶ nori/play/swing/index.html 의 engine.js · v1.0 · 261219 · 스포츠 여섯째 「그네 방울 차기」(대표 17:28 「올리세요」 · 시안 아티팩트 v0.4 그대로)
   대표 말씀 차례(16:30 ~ 16:44): 차기가 안 먹힘 → 발을 뻗는 0.42초 동안 계속 판정 · 헛발질이면 곧 다시 차기 · 까닭 알림 / 한 번 찼는데 두 번 울림 → 쇠종 「띵~」 한 번 / 다복이 한 번 오를 때 두 번 침 → 앞으로 한 번 오를 때 방울은 한 번
   놀이: 나무 그네 틀 · 서서 타기 · 🟡 통 = 맨 아래 빛나는 곳에서(밖에서 누르면 힘이 빠짐) · 🔔 차기 = 앞으로 올라 방울에 닿을 때 · 방울 셋 100 · 200 · 300점(딱 맞으면 +50) · 한 차례 20초 · 넘어짐 없음
   구경꾼: 왼쪽 = 나 응원단 · 오른쪽 = 상대 응원단 · 방울을 울리면 그 쪽만 환호 · 상대 차례엔 단추가 상대 색 · 상대 이름은 #opN 글 */
(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();
let AC=null,muted=false;try{muted=localStorage.getItem('nori-swing-snd')==='0'}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function noise(dur,f0,f1,q,vol,type){const a=ac();if(!a||muted)return;const n=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource();s.buffer=n;const f=a.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,a.currentTime);f.frequency.exponentialRampToValueAtTime(f1,a.currentTime+dur);
  const g=a.createGain();g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(vol,a.currentTime+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
function tone(fr,dur,vol){const a=ac();if(!a||muted)return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(fr,a.currentTime);o.frequency.exponentialRampToValueAtTime(fr*1.5,a.currentTime+dur);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+dur)}
const sWhoosh=()=>noise(0.9,300,2400,1.2,0.35);
const sCheer=()=>{noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)};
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
function bird(x,y,t,i,s){const f=Math.sin(t*14+i)*5;cx.strokeStyle='#3a3a4a';cx.lineWidth=2.2*s;cx.lineCap='round';cx.beginPath();cx.moveTo(x-8*s,y-f*s);cx.quadraticCurveTo(x-3*s,y-2*s,x,y);cx.quadraticCurveTo(x+3*s,y-2*s,x+8*s,y-f*s);cx.stroke()}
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
function drawBoard(){
  for(const w of['me','db']){const el=document.getElementById(w==='me'?'dMe':'dDb');let h='';
    for(let i=0;i<3;i++){const r=G.res[w][i];const now=ORDER[G.turn]===w&&Math.floor(G.turn/2)===i&&!r;
      h+='<i class="'+(r?(r.ok?'ok':'no'):'')+(now?' now':'')+'">'+(r?(r.ok?r.score:'·'):'')+'</i>'}
    el.innerHTML=h;document.getElementById(w==='me'?'sMe':'sDb').textContent=G.res[w].reduce((a,r)=>a+r.score,0)}
}
const msgB=document.getElementById('msgB'),pop=document.getElementById('pop'),hud=document.getElementById('hud'),go=document.getElementById('go');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
const TAU=Math.PI*2;
/* 그네: 큰 나무 틀(가로대 높이 PY) · 줄 길이 L · 서서 타기 · 앞쪽 방울 셋 */
const GND=62,PY=-430,L=440,GA=1500/L; /* GA = g/L */
const BELLS=[{a:0.62,pt:100,nm:'낮은 방울'},{a:0.88,pt:200,nm:'가운데 방울'},{a:1.12,pt:300,nm:'높은 방울'}];
const TURN=20; /* 한 차례 20초 */
const FOOT=58; /* 발끝이 앞으로 닿는 길이 */
const seat=(th)=>({x:Math.sin(th)*L,y:PY+Math.cos(th)*L});
const footTip=(th)=>{const p=seat(th);return {x:p.x+Math.cos(th)*FOOT,y:p.y-Math.sin(th)*FOOT-30}};
BELLS.forEach(b=>{const f=footTip(b.a);b.x=f.x;b.y=f.y;b.sh=0});
const BAR=Math.min(...BELLS.map(b=>b.y))-150; /* 방울 줄을 거는 장대 높이 */
const sBell=(k)=>{ /* 띵~ 종소리: 쇠종처럼 어긋난 배음 넷 · 치는 순간 짧은 쇳소리 · 길게 울림 */
  const a=ac();if(!a||muted)return;const f=[784,988,1175][k]||880,t0=a.currentTime;
  const out=a.createGain();out.gain.value=0.9;out.connect(a.destination);
  for(const [m,v,d] of [[1,0.28,1.8],[2.76,0.12,1.1],[5.40,0.06,0.6],[8.93,0.035,0.3],[0.5,0.05,1.4]]){
    const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.setValueAtTime(f*m,t0);
    g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+0.004);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);
    o.connect(g);g.connect(out);o.start(t0);o.stop(t0+d+0.05)}
  const n=a.createBuffer(1,a.sampleRate*0.03,a.sampleRate),dd=n.getChannelData(0);for(let i=0;i<dd.length;i++)dd[i]=(Math.random()*2-1)*(1-i/dd.length);
  const src=a.createBufferSource(),hp=a.createBiquadFilter(),g2=a.createGain();src.buffer=n;hp.type='highpass';hp.frequency.value=3000;g2.gain.value=0.12;
  src.connect(hp);hp.connect(g2);g2.connect(out);src.start(t0)};
const ORDER=['me','db','me','db','me','db'];
const TW=330;
const FANS=[[-TW-25,'#3E7CB1','#E04B4B',1],[-TW-62,'#F2A541','#3E7CB1',0],[-TW-100,'#8E5BB5','#F6E7A8',1],[-TW+20,'#E04B4B','#E8692A',0],
            [TW+150,'#F2A541','#8E5BB5',0],[TW+188,'#3E7CB1','#F2A541',1],[TW+226,'#D9488B','#3E7CB1',0],[TW+264,'#5B4A8A','#F2A541',1]];
let G;
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],cam:{x:60,y:-300,z:0.4},clock:0,mood:null,cheer:null};drawBoard();if(go)startTurn()}
function startTurn(){
  const who=ORDER[G.turn];
  G.mood=null;G.cheer=null;pop.textContent='';
  G.dogs=[{x:-230,col:'#ffffff',dir:1},{x:300,col:'#D9A441',dir:-1}];
  G.R={who,th:0,w:0,ph:'wait',t:0,left:TURN,pts:0,rings:0,jh:false,kick:0,kicked:false,best:0,ai:who==='db'?{pump:0.72+Math.random()*0.2,skill:0.55+Math.random()*0.3}:null,lastSide:0};
  BELLS.forEach(b=>b.sh=0);drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say(who==='me'?'나의 '+n+' 그네':OPN+'의 '+n+' 그네',who==='me'?'🟡 왼쪽 「통」 = 그네가 맨 아래를 지날 때 눌러 더 높이<br>🔔 오른쪽 「차기」 = 앞으로 높이 올라 방울에 닿을 때 눌러 띵!':OPN+' 차례예요');
  setGo();
  setTimeout(()=>{if(G.R&&G.R.ph==='wait'){G.R.ph='go';G.R.w=0.9;hideSay();setGo()}},1700);
}
const sp=document.getElementById('sp');
function nearBell(R,tol){ /* 지금 각도에서 닿을 수 있는 방울 */
  tol=tol||0.13;let best=null;for(let k=0;k<BELLS.length;k++){const d=Math.abs(R.th-BELLS[k].a);if(d<tol&&(!best||d<best.d))best={k,d}}return best}
function setGo(){const R=G.R;
  const S=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'},J=(c,a,b)=>{go.className=c;go.innerHTML=a+'<small>'+b+'</small>'};
  if(!R){J('wait','🟡 통','');S('wait','🔔 차기','');return}
  const db=R.who==='db'?'db ':'';
  if(R.ph==='wait'){J(db+'wait','🟡 통',R.who==='db'?OPN+' 차례':'곧 타요');S(db+'wait','🔔 차기',R.who==='db'?'보고 배워요':'방울에 닿을 때');return}
  if(R.ph!=='go'){J(db+'wait','잠깐','다음 차례로');S(db+'wait','🔔 차기','');return}
  const low=Math.abs(R.th)<0.24;
  if(R.who==='db'){
    if(R.jh&&low)J('db on','🟡 통!',OPN+' · 눌렀어요');else J('db','🟡 통',OPN+' · 맨 아래에서');
    if(R.kick>0)S('db on','🔔 차기!',OPN+' · 찼어요');else S('db','🔔 차기',OPN+' · 방울 가까이에서');return}
  if(R.jh&&low)J('on','🟡 통!','힘 모으는 중');else if(R.jh)J('on','🟡 통','맨 아래에서만 힘이 붙어요');else if(Math.abs(R.th)<0.45&&Math.sign(R.w)===-Math.sign(R.th||1)||low)J('now','🟡 지금 통!','맨 아래를 지날 때');else J('','🟡 통','맨 아래를 지날 때');
  const nb=nearBell(R);
  if(R.kick>0)S('on','🔔 차기!','');else if(nb&&R.th>0)S('now','🔔 지금 차기!',BELLS[nb.k].nm+' 가까이');else S('','🔔 차기',R.th>0&&R.w>0?'방울에 닿을 때':'앞으로 오를 때');
}
function pressJ(v){if(v)ac();if(G&&G.R&&G.R.who==='me'){G.R.jh=v;setGo()}}
function pressS(v){if(v){ac();if(G&&G.R&&G.R.who==='me'&&G.R.ph==='go')doKick(G.R)}}
window.pressJ=pressJ;window.pressS=pressS;
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);pressJ(true)});
sp.addEventListener('pointerdown',e=>{e.preventDefault();pressS(true)});
go.addEventListener('pointerup',()=>pressJ(false));go.addEventListener('pointercancel',()=>pressJ(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-swing-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});
function doKick(R){
  /* 차기는 누를 때마다 · 0.42초 동안 발을 뻗고, 그 사이 발이 방울을 지나가면 띵 */
  if(R.kick>0.1)return;
  R.kick=0.42;R.kHit=false;R.kTh=R.th;setGo();
}
function ringCheck(R){
  if(R.kHit||R.rung||R.th<=0)return;
  const nb=nearBell(R,0.13);if(!nb)return;
  const b=BELLS[nb.k],fine=nb.d<0.05,pt=b.pt+(fine?50:0);R.kHit=true;R.rung=true;R.pts+=pt;R.rings++;b.sh=1;sBell(nb.k);
  popText((fine?'띵~ 딱 맞았어요 ':'띵~ ')+'+'+pt);G.cheer={who:R.who,t0:G.clock};
  for(let i=0;i<10;i++)G.parts.push({x:b.x,y:b.y,vx:(Math.random()-0.5)*220,vy:-80-Math.random()*160,l:0.7,s:3,col:['#FFD23F','#F6E7A8','#fff'][i%3]});
  drawBoard();
}
function kickMiss(R){
  const lo=BELLS[0].a;let t='헛발질!';
  if(R.kTh<=0)t='앞으로 오를 때 차요';else if(R.best<lo-0.1)t='조금 더 높이! 🟡 통으로';else if(R.kTh<lo-0.13)t='조금 빨랐어요';
  popText(t);noise(0.25,600,300,1,0.12);
}

function step(dt){
  G.clock+=dt;const R=G.R;if(!R)return;
  for(const b of BELLS)b.sh=Math.max(0,b.sh-dt*0.9);
  if(R.ph==='go'){
    R.left-=dt;
    /* 다복 흉내: 맨 아래에서 통 · 방울 가까이에서 차기 */
    if(R.who==='db'){const low=Math.abs(R.th)<0.24;
      if(low&&!R.aiDec){R.aiDec=1;R.jh=Math.random()<R.ai.pump}if(!low){R.aiDec=0;R.jh=false}
      if(R.th>0&&!R.kicked&&R.w>-0.4){const nb=nearBell(R,0.13);if(nb){if(!R.aiK)R.aiK=Math.random()<R.ai.skill?'hit':'late';if(R.aiK==='hit'&&nb.d<0.08){R.kicked=true;doKick(R)}}
        if(R.aiK==='late'&&R.w<0&&R.th<BELLS[0].a-0.2){R.kicked=true;doKick(R)}}}
    const low=Math.abs(R.th)<0.24;
    if(R.jh){if(low)R.w+=Math.sign(R.w||1)*1.25*dt;else R.w-=Math.sign(R.w||1)*0.35*dt}
    R.w+=-GA*Math.sin(R.th)*dt;R.w*=(1-0.06*dt);R.th+=R.w*dt;
    if(R.th>1.32){R.th=1.32;R.w=Math.min(0,R.w)}if(R.th<-1.32){R.th=-1.32;R.w=Math.max(0,R.w)}
    R.best=Math.max(R.best,R.th);
    const side=Math.sign(R.w);if(side!==R.lastSide){R.lastSide=side;if(side>0){R.kicked=false;R.aiK=null;R.rung=false}} /* 앞으로 다시 오를 때마다 새로 · 한 번 오를 때 방울은 한 번만 */
    if(R.kick>0){ringCheck(R);R.kick=Math.max(0,R.kick-dt);if(R.kick===0&&!R.kHit&&R.who==='me')kickMiss(R)}
    if(low&&!R.wasLow&&Math.abs(R.w)>1.2)noise(0.5,400,900,0.8,0.06);R.wasLow=low;
    if(G.frame%3===0)setGo();
    const hM=Math.max(0,(GND-seat(R.th).y)/40-1.1);
    hud.innerHTML='높이 '+hM.toFixed(1)+' m · 남은 '+Math.ceil(R.left)+'초<br><small style="font-size:13px">방울 '+R.rings+'번 · '+R.pts+'점</small>';
    if(R.left<=0){R.ph='done';R.t=0;R.jh=false;G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();
      say((R.who==='me'?'끝! ':OPN+' 끝! ')+R.pts+'점','방울 '+R.rings+'번 울렸어요');if(R.pts>0){sCheer();G.mood={k:'yay',t0:G.clock,who:R.who}}}
  }else if(R.ph==='done'){
    R.t+=dt;R.w+=-GA*Math.sin(R.th)*dt;R.w*=(1-1.2*dt);R.th+=R.w*dt;
    if(R.t>2.6&&!R.nx){R.nx=1;nextTurn()}
  }
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
  /* 카메라: 그네 틀 · 방울 · 친구들이 한눈에 · 땅은 화면 아래쪽 */
  const top=Math.min(BAR-60,PY-60),zt=Math.max(0.26,Math.min(0.62,W*0.96/980,H*0.66/(GND+40-top)));
  G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const ty=Math.min(GND-0.34*H/zt,top+0.30*H/zt);G.cam.x+=(70-G.cam.x)*Math.min(1,dt*3);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*3);
}
function endGame(){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
  $('endTitle').textContent=a>b?'내가 이겼어요! 🔔':a===b?'비겼어요':'아쉽게 졌어요';
  $('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
  $('pEnd').classList.remove('hidden');G.R=null}
function nextTurn(){hideSay();G.turn++;if(G.turn>=ORDER.length){endGame();return}startTurn()}
function bell(b,k,T,glow){
  const sw=Math.sin(T*20)*b.sh*0.5;cx.save();cx.translate(b.x,BAR);
  cx.strokeStyle='#8a6a3a';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.sin(sw)*(b.y-BAR),b.y-BAR);cx.stroke();
  cx.translate(Math.sin(sw)*(b.y-BAR),b.y-BAR);cx.rotate(sw);
  if(glow){cx.fillStyle='rgba(255,210,63,'+(0.35+0.25*Math.sin(T*8))+')';cx.beginPath();cx.arc(0,14,40,0,TAU);cx.fill()}
  cx.fillStyle='#E0A82E';cx.beginPath();cx.moveTo(-17,22);cx.quadraticCurveTo(-19,-2,0,-4);cx.quadraticCurveTo(19,-2,17,22);cx.closePath();cx.fill();
  cx.fillStyle='#F6D36B';cx.beginPath();cx.ellipse(-6,6,4,9,0.3,0,TAU);cx.fill();
  cx.fillStyle='#B5307A';cx.beginPath();cx.roundRect(-19,20,38,6,3);cx.fill();
  cx.fillStyle='#7a5a1a';cx.beginPath();cx.arc(0,30,4,0,TAU);cx.fill();
  cx.restore();
  cx.font='800 22px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(b.pt+'점',b.x+52,b.y+18);
}
function draw(){
  const R=G.R,cam=G.cam;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#78bdf0');sky.addColorStop(0.7,'#d7ecfa');sky.addColorStop(1,'#f3f9fd');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.16,24,0,TAU);cx.fill();
  cx.save();cx.translate(W/2,H*0.42);cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const T=G.clock||0,EX=1800;
  cx.fillStyle='#bfe0b4';cx.beginPath();cx.moveTo(-EX,GND);for(let x=-EX;x<=EX;x+=40)cx.lineTo(x,GND-150-50*Math.abs(Math.sin(x*0.004)));cx.lineTo(EX,GND);cx.fill();
  cx.fillStyle='#d9b77e';for(let x=-EX;x<EX;x+=34){cx.beginPath();cx.roundRect(x,GND-70,22,70,8);cx.fill()}cx.fillRect(-EX,GND-50,EX*2,10);
  cx.fillStyle='#8fc77c';cx.fillRect(-EX,GND,EX*2,1200);
  /* 구경꾼: 편 가르지 않음(대표 12/20) — 선수가 있는 동안 모두 내내 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
  const fall=false,msOK=false;
  const aw=false;
  const good=(G.mood&&G.mood.k==='yay')||(G.cheer&&T-G.cheer.t0<1.3),ccol=G.R&&G.R.who==='db'?'#E8692A':'#D9488B';
  const fm=(f,i)=>{if(fall)return msOK?'clap':'oh';if(aw)return 'aw';return G.R?(i%3===0?'clap':'yay'):''};
  FANS.forEach((f,i)=>fan(f[0],GND-2,f[1],f[2],f[3],T,fm(f,i),i));
  cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
  FANS.forEach((f,i)=>{const m=fm(f,i);if(!m)return;const ph=(T*0.9+i*0.37)%2;if(ph>1)return;
    const W2=m==='oh'?['괜찮아?','어떡해…','조심!']:(fall&&m==='clap')?['괜찮대!','힘내!','다음엔 된다!']:m==='aw'?['아쉬워!','다시 해 봐!','괜찮아!']:good?['띵~!','잘했어!','최고!','멋져!','짝짝짝!']:['힘내!','와아!','잘한다!','할 수 있어!'];
    const y=GND-78-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
    cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();
    cx.fillStyle=(m==='oh'||m==='aw')?'#5b6470':ccol;cx.fillText(w,f[0],y);cx.globalAlpha=1});
  /* 새: 높이 · 낮게 */
  for(let i=0;i<3;i++){const px=((T*70+i*160)%2600)-1300,py=-820-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.3)}
  for(let i=0;i<3;i++){const sp2=55+i*12,px=1400-((T*sp2+i*700)%2800),py=GND-210-i*60+Math.sin(T*1.7+i*2)*14;bird(px,py,T,i+5,2.2)}
  /* 그네 틀: 굵은 나무 기둥 둘 · 둥근 가로대 · 아래 짚 깔개 */
  cx.lineCap='round';cx.lineJoin='round';
  cx.fillStyle='#c99a5b';cx.beginPath();cx.roundRect(-L*0.75,GND-10,L*1.5,16,8);cx.fill();
  cx.strokeStyle='#7a5230';cx.lineWidth=26;for(const sx of[-1,1]){cx.beginPath();cx.moveTo(sx*170,GND);cx.lineTo(sx*120,PY-4);cx.stroke()}
  cx.strokeStyle='#8f6239';cx.lineWidth=24;cx.beginPath();cx.moveTo(-150,PY);cx.lineTo(150,PY);cx.stroke();
  cx.strokeStyle='#B5307A';cx.lineWidth=8;for(const sx of[-1,1]){cx.beginPath();cx.moveTo(sx*120,PY+40);cx.lineTo(sx*126,PY+70);cx.stroke()}
  /* 방울 장대: 앞쪽에 둥근 장대 · 줄에 방울 셋 */
  const bx0=BELLS[0].x-60,bx1=BELLS[2].x+70;
  cx.strokeStyle='#7a5230';cx.lineWidth=16;cx.beginPath();cx.moveTo(bx1+40,GND);cx.lineTo(bx1+40,BAR-10);cx.stroke();
  cx.strokeStyle='#8f6239';cx.lineWidth=10;cx.beginPath();cx.moveTo(bx0,BAR);cx.lineTo(bx1+46,BAR);cx.stroke();
  const nb=R&&R.ph==='go'&&R.th>0?nearBell(R):null;
  BELLS.forEach((b,k)=>bell(b,k,T,nb&&nb.k===k));
  /* 맨 아래 빛나는 곳(통) */
  {const al=0.3+0.25*Math.sin(T*7)+(R&&Math.abs(R.th)<0.3?0.35:0);cx.strokeStyle='rgba(255,210,63,'+Math.min(1,al)+')';cx.lineWidth=20;
    cx.beginPath();cx.arc(0,PY,L+8,Math.PI/2-0.24,Math.PI/2+0.24);cx.stroke();
    cx.font='900 28px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#B5307A';cx.fillText('🟡 통',-150,PY+L+20)}
  /* 강아지 */
  for(const d of G.dogs||[]){cx.save();cx.translate(d.x,GND+30);cx.scale(1.5,1.5);dog(0,0,d.col,T,false,d.dir);cx.restore()}
  /* 그네 · 사람 */
  if(R){const th=R.th,p=seat(th);
    cx.strokeStyle='#9a7b4f';cx.lineWidth=5;for(const sx of[-1,1]){cx.beginPath();cx.moveTo(sx*24,PY);cx.lineTo(p.x+Math.cos(th)*sx*26,p.y-Math.sin(th)*sx*26);cx.stroke()}
    cx.save();cx.translate(p.x,p.y);cx.rotate(-th);
    cx.fillStyle='#8f6239';cx.beginPath();cx.roundRect(-34,-4,68,12,6);cx.fill();
    const tuck=R.jh&&Math.abs(th)<0.3?0.5:0;
    rider(0,-4,0,tuck,R.who,1,false,1);
    if(R.kick>0){const zs=Math.max(1,0.6/cam.z)*1.35,k=Math.sin((1-R.kick/0.38)*Math.PI);
      cx.strokeStyle=R.who==='me'?'#5B4A8A':'#2B3A55';cx.lineWidth=7*zs;cx.beginPath();cx.moveTo(4*zs,-22*zs);cx.lineTo((10+22*k)*zs,(-16-12*k)*zs);cx.stroke();
      cx.fillStyle='#2B3A55';cx.beginPath();cx.arc((12+24*k)*zs,(-17-13*k)*zs,5*zs,0,TAU);cx.fill()}
    cx.restore();
    {const nm=R.who==='me'?'나':OPN,z=cam.z,ny=-100*z-16;cx.save();cx.translate(p.x,p.y-40);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(-tw/2,ny-17,tw,24,12);cx.fill();
      cx.beginPath();cx.moveTo(-5,ny+7);cx.lineTo(5,ny+7);cx.lineTo(0,ny+13);cx.fill();cx.fillStyle='#fff';cx.fillText(nm,0,ny+1);cx.restore()}
  }
  for(const p of G.parts){cx.fillStyle=p.col||'#fff';cx.globalAlpha=Math.min(1,p.l*1.5);cx.beginPath();cx.arc(p.x,p.y,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
}
let last=0;
function loop(t){const dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
