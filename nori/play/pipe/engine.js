/* 12/20 대표 「응원은 편 가르지 않고 내내」: 선수가 있는 동안 친구들 모두 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
/* ★ 현재 버전 ▶ nori/play/pipe/index.html 의 engine.js · v1.0 · 261219 · 스포츠 셋째 「하프파이프」(대표 14:49 「오케이 · 갑시다」 · 시안 아티팩트 v0.4 그대로)
   대표 말씀 차례(12/19 14:28 ~ 14:34): 되돌아올 때도 머리는 위(파이프 안쪽) · 가는 쪽으로 얼굴만 → 힘 주는 곳을 알게(① 빛나는 노란 띠 · 힘 막대 · 몇 번째 날기)
   → 공중 돌기 안내(② 하늘에서 사람 옆 동그라미가 한 바퀴 차면 떼기 · 「내려올 때까지」 막대 · 「이제 떼요!」)
   놀이: U자 길(바닥 460 · 둥근 벽 반지름 330 · 곧은 벽 70) · 띠에서 꾹 = 힘(펌핑) · 하늘에 뜨면 누름이 풀리고 새로 꾹 = 빙글 · 떼면 남은 바퀴 마저(0.22바퀴 안이면 멈춤)
   한 차례 네 번 날기 · 점수 = 바퀴 × 100 + 깔끔함 30 + 높이 · 늦게 떼면 굴러 바닥으로 · 별 · 안전요원 둘(양쪽에서) · 모은 점수는 그대로 · 상대 이름은 #opN 글 */
(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();

/* 하프파이프: 가운데 평평한 바닥 · 양쪽 둥근 벽(반지름 R) · 맨 위 곧은 벽(V) · 끝 쇠막대(코핑) · 바깥 데크 */
const PR=330,PF=230,PV=70,LIPY=-PR-PV,LXR=PF+PR,LXL=-PF-PR;
const SEG=[PV,Math.PI*PR/2,2*PF,Math.PI*PR/2,PV],LTOT=SEG.reduce((a,b)=>a+b,0);
/* s = 왼쪽 끝(0)에서 오른쪽 끝(LTOT)까지 길 위 거리 → 자리 · 기울기(진행 방향 단위 벡터) */
function pp(s){
  if(s<SEG[0]){return {x:LXL,y:LIPY+s,tx:0,ty:1}}
  s-=SEG[0];if(s<SEG[1]){const a=s/PR;return {x:-PF-PR*Math.cos(a),y:-PR+PR*Math.sin(a),tx:Math.sin(a),ty:Math.cos(a)}}
  s-=SEG[1];if(s<SEG[2]){return {x:-PF+s,y:0,tx:1,ty:0}}
  s-=SEG[2];if(s<SEG[3]){const a=s/PR;return {x:PF+PR*Math.sin(a),y:-PR*(1-Math.cos(a)),tx:Math.cos(a),ty:-Math.sin(a)}}
  s-=SEG[3];return {x:LXR,y:-PR-Math.min(s,PV),tx:0,ty:-1};
}
function inTrans(s){return s>SEG[0]&&s<LTOT-SEG[4]&&!(s>SEG[0]+SEG[1]&&s<SEG[0]+SEG[1]+SEG[2])}
/* 힘 모으는 곳: 둥근 벽의 아래쪽 절반(빛나는 띠) */
function inZone(s){return inTrans(s)&&pp(s).y>-PR*0.6}
const GRAV=760;

/* 소리 */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-pipe-snd')==='0'}catch(e){}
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
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],cam:{x:0,y:-260,z:0.5},clock:0,mood:null,medics:null,snow:Array.from({length:40},()=>({x:Math.random(),y:Math.random(),s:0.4+Math.random()}))};drawBoard();if(go)startTurn()}
const AIRS=4;
function startTurn(){
  const who=ORDER[G.turn];
  G.mood=null;pop.textContent='';G.medics=null;
  G.dogs=[{x:LXL-140,home:LXL-140,col:'#ffffff',run:false,dir:1},{x:LXR+150,home:LXR+150,col:'#D9A441',run:false,dir:-1}];
  G.R={who,face:1,s:2,v:0,ph:'wait',t:0,spin:0,tuck:0,held:false,trail:[],x:LXL,y:LIPY,vy:0,th:Math.PI/2,airs:0,pts:0,lastK:0,ai:null,score:0,ok:true,side:0};
  if(who==='db')G.R.ai={pump:0.45+Math.random()*0.35,turns:[1,1,2,2,0][Math.floor(Math.random()*5)],greedy:Math.random()<0.18};
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say(who==='me'?'나의 '+n+' 타기':OPN+'의 '+n+' 타기',who==='me'?'① 빛나는 둥근 곳을 지날 때 꾹 = 힘 모으기 (점점 높이!)<br>② 하늘로 솟으면 다시 꾹 = 빙글 · 동그라미가 한 바퀴 차면 떼요':OPN+' 차례예요');
  setGo();
  setTimeout(()=>{G.R.ph='ride';G.R.v=560;hideSay();setGo()},1500);
}
const msgB=document.getElementById('msgB'),pop=document.getElementById('pop'),hud=document.getElementById('hud'),go=document.getElementById('go');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
function setGo(){const R=G.R;
  if(!R||R.who==='db'){go.className='wait';go.innerHTML=OPN+' 차례<small>보고 있어요</small>';return}
  if(R.ph==='air'&&R.held){go.className='on';go.innerHTML='빙글빙글 도는 중<small>내려오기 전에 떼요</small>'}
  else if(R.ph==='air'&&R.spin>0.3){go.className='';go.innerHTML='착지 준비<small>다시 누르면 또 빙글</small>'}
  else if(R.ph==='air'){go.className='now';go.innerHTML='② 하늘! 꾹 누르면 빙글<small>동그라미가 한 바퀴 차면 떼요</small>'}
  else if(R.ph==='ride'&&R.pumping){go.className='on';go.innerHTML='① 힘 모으는 중!<small>빛나는 곳을 지나면 떼요</small>'}
  else if(R.ph==='ride'&&inZone(R.s)){go.className='now';go.innerHTML='① 지금 꾹! 힘 모으기<small>빛나는 곳에서 누르고 있어요</small>'}
  else if(R.ph==='ride'){go.className='';go.innerHTML='떼고 기다려요<small>빛나는 곳에 오면 ① 꾹 · 하늘에서 ② 꾹</small>'}
  else if(R.ph==='wait'){go.className='wait';go.innerHTML='준비<small>곧 들어가요</small>'}
  else{go.className='wait';go.innerHTML='잠깐 기다려요<small>다음 차례로 넘어가요</small>'}}
function drawBoard(){
  for(const w of['me','db']){const el=document.getElementById(w==='me'?'dMe':'dDb');let h='';
    for(let i=0;i<3;i++){const r=G.res[w][i];const now=ORDER[G.turn]===w&&Math.floor(G.turn/2)===i&&!r;
      h+='<i class="'+(r?(r.ok?'ok':'no'):'')+(now?' now':'')+'">'+(r?(r.ok?r.score:'·'):'')+'</i>'}
    el.innerHTML=h;document.getElementById(w==='me'?'sMe':'sDb').textContent=G.res[w].reduce((a,r)=>a+r.score,0)}
}

/* 누르기 */
let down=false;
function press(v){if(v)ac();down=v;if(G&&G.R&&G.R.who==='me'){G.R.held=v&&(G.R.ph==='air'||G.R.ph==='ride');setGo()}}
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);press(true)});
cv.addEventListener('pointerdown',e=>{e.preventDefault();press(true)});
for(const ev of['pointerup','pointercancel'])addEventListener(ev,()=>press(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-pipe-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});

const TAU=Math.PI*2,SPIN=TAU/0.8,FIN=TAU/0.85;
function step(dt){
  G.clock=(G.clock||0)+dt;
  const R=G.R;if(!R)return;
  if(G.mood&&G.clock-(G.mood.last||G.mood.t0)>1.6&&G.clock-G.mood.t0>1.2){G.mood.last=G.clock;noise(1.2,1300+Math.random()*400,1500,0.8,0.1)}
  if(R.ph==='ride'){
    const P=pp(R.s);
    const zn=inZone(R.s);if(zn&&!R.wasZone){R.zoneN=(R.zoneN||0)+1;R.aiP=R.who==='db'&&Math.random()<R.ai.pump}R.wasZone=zn;
    if(R.who==='db'){R.held=zn&&R.aiP}
    R.pumping=R.held&&zn;if(R.who==='me'&&G.frame%5===0)setGo();
    let acc=GRAV*P.ty;                                     /* 내리막이면 빨라지고 오르막이면 느려짐 */
    if(R.pumping)acc+=Math.sign(R.v||1)*520;    /* 벽에서 웅크리면 힘이 붙음 */
    R.v+=acc*dt;R.v-=R.v*0.16*dt;
    R.s+=R.v*dt;R.tuck+=((R.held?1:0)-R.tuck)*Math.min(1,dt*8);
    if(Math.random()<dt*14)G.parts.push({x:P.x,y:P.y,vx:-R.v*0.1*P.tx,vy:-20,l:0.4,s:1.5,col:'#c8b89a'});
    if(R.s>=LTOT||R.s<=0){R.noAir=0;const right=R.s>=LTOT;R.s=right?LTOT:0;R.ph='air';R.held=false;R.tAir=2*Math.abs(R.v)/GRAV;R.side=right?1:-1;R.x=right?LXR-14:LXL+14;R.y=LIPY;R.vy=-Math.abs(R.v);R.t=0;R.spin=0;R.lastK=0;R.base=right?-Math.PI/2:Math.PI/2;R.maxH=0;sWhoosh();if(R.who==='me'&&R.airs===0)popText('② 꾹! 빙글');
      if(R.who==='db'){const tn=[0,1,1,2,2][Math.floor(Math.random()*5)],gr=Math.random()<0.14;R.aiRel=Math.max(0,tn*TAU-(0.2+Math.random()*0.3)*TAU)+(gr?0.75*TAU:0)}}
    else{const Q=pp(R.s);R.x=Q.x;R.y=Q.y;R.th=Math.atan2(Q.ty,Q.tx);if(Math.abs(R.v)>20)R.face=R.v>0?1:-1}
    if(R.who==='me'){const pw=Math.min(1,Math.abs(R.v)/1300);hud.innerHTML='힘 <span style="display:inline-block;width:110px;height:12px;border-radius:6px;background:#e5e9ef;vertical-align:middle;overflow:hidden"><span style="display:block;height:100%;width:'+Math.round(pw*100)+'%;background:'+(R.pumping?'#B5307A':'#F2A541')+'"></span></span><br><small style="font-size:13px">'+(R.airs+1)+' / '+AIRS+' 번째 날기</small>'}
    R.noAir=(R.noAir||0)+dt;if(R.noAir>5.5&&!R.slow){R.slow=1;endRun(R,R.airs?'힘이 다 했어요':'힘을 못 모았어요')}
  }else if(R.ph==='air'){
    const d=dt*(0.6+0.4*Math.min(1,Math.abs(R.vy)/300));
    if(R.who==='db'){R.held=R.spin<R.aiRel}
    if(R.held){R.spin+=SPIN*d;R.tgt=null}
    else{if(R.tgt==null){const k=Math.floor(R.spin/TAU),f=R.spin/TAU-k;R.tgt=(f<0.22?k:k+1)*TAU}
      const dd=R.tgt-R.spin;if(Math.abs(dd)>0.001)R.spin+=Math.sign(dd)*Math.min(Math.abs(dd),FIN*d)}
    R.tuck+=(((R.held||Math.abs((R.tgt||0)-R.spin)>0.6)?1:0)-R.tuck)*Math.min(1,d*8);
    R.vy+=GRAV*d;R.y+=R.vy*d;R.t+=d;
    const h=Math.max(0,LIPY-R.y)/40;R.maxH=Math.max(R.maxH,h);
    const k=Math.floor((R.spin+0.15)/TAU);if(k>R.lastK){R.lastK=k;popText(['','한 바퀴!','두 바퀴!!','세 바퀴!!!','네 바퀴!!!!'][Math.min(4,k)]);tone(520+k*140,0.25,0.25)}
    R.th=R.base-R.spin*R.side;
    hud.innerHTML='높이 '+h.toFixed(1)+' m'+(R.who==='me'?'':'<br><b>'+k+' 바퀴</b>');if(R.who==='me'&&G.frame%5===0)setGo();
    if(G.frame%2===0){R.trail.push({x:R.x,y:R.y,th:R.th,tuck:R.tuck});if(R.trail.length>6)R.trail.shift()}
    if(R.y>=LIPY&&R.vy>0)landPipe(R);
  }else if(R.ph==='roll'||R.ph==='sit'){
    /* 넘어지면 벽을 따라 미끄러져 바닥 가운데로 */
    const P=pp(R.s);R.v+=GRAV*P.ty*dt;R.v-=R.v*1.6*dt;R.s=Math.max(SEG[0]+2,Math.min(LTOT-SEG[4]-2,R.s+R.v*dt));const Q=pp(R.s);R.x=Q.x;R.y=Q.y;R.t+=dt;
    if(R.ph==='roll'){R.rot+=Math.abs(R.v)*dt/22;R.th=Math.atan2(Q.ty,Q.tx)+R.rot;R.tuck=1;if(R.t>1.0&&Math.abs(R.v)<120){R.ph='sit';R.tuck=0;R.th=0}}
    else R.th=Math.atan2(Q.ty,Q.tx)*0.3;
    const MS=G.medics,mst=MS?MS[0].st:'';
    if(R.ph==='sit'&&Math.abs(R.v)<12){R.still=(R.still||0)+dt;if((!MS||mst==='done')&&R.still>0.9&&R.ph2!==1){R.ph2=1;nextTurn()}}
    if(MS){for(const M of MS){M.t+=dt;if(M.st==='go'){const tx=R.x+M.off,dx=tx-M.x;M.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*300);M.near=Math.abs(dx)<3}}
      const L0=MS[0];
      if(L0.st==='go'&&MS.every(m=>m.near)&&R.ph==='sit'&&Math.abs(R.v)<12){for(const m of MS){m.st='help';m.t=0}hideSay();tone(520,0.2,0.15);setTimeout(()=>tone(660,0.25,0.15),180)}
      else if(L0.st==='help'&&L0.t>1.8){for(const m of MS){m.st='ok';m.t=0}R.dizzy=0}
      else if(L0.st==='ok'&&L0.t>1.4){for(const m of MS)m.st='done'}}
    if(R.ph==='sit'&&(!MS||mst==='go'||mst==='help'))R.dizzy=1;
  }else if(R.ph==='done'){R.t+=dt;if(R.t>2.2&&R.ph2!==1){R.ph2=1;nextTurn()}
    const P=pp(R.s);R.v+=GRAV*P.ty*dt;R.v-=R.v*1.2*dt;R.s=Math.max(SEG[0]+2,Math.min(LTOT-SEG[4]-2,R.s+R.v*dt));const Q=pp(R.s);R.x=Q.x;R.y=Q.y;R.th=Math.atan2(Q.ty,Q.tx);if(Math.abs(R.v)>20)R.face=R.v>0?1:-1;R.tuck=0}
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}
  G.parts=G.parts.filter(p=>p.l>0);
  /* 카메라: 파이프 전체가 보이게 · 날 때는 위로 */
  const zt=Math.min(0.6,Math.max(0.42,W/900));G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*2);
  const tx=R.dizzy?R.x:Math.max(-330,Math.min(330,R.x*0.8)),ty=R.ph==='air'?Math.min(-300,R.y+60):-300;
  G.cam.x+=(tx-G.cam.x)*Math.min(1,dt*3);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*3);
}
function landPipe(R){
  const off=R.spin-Math.round(R.spin/TAU)*TAU,turns=Math.round(R.spin/TAU);
  R.y=LIPY;R.trail=[];hud.textContent='';R.held=false;
  const ok=Math.abs(off)<0.6&&R.tuck<0.7;
  for(let i=0;i<14;i++)G.parts.push({x:R.x,y:R.y,vx:(Math.random()-0.5)*160,vy:-40-Math.random()*120,l:0.6,s:2+Math.random()*2,col:'#c8b89a'});
  sLand();R.airs++;
  if(ok){const clean=Math.round(30*(1-Math.abs(off)/0.6)),pt=turns*100+clean+Math.round(R.maxH*3);R.pts+=pt;
    R.ph='ride';R.held=false;R.v=-R.side*Math.abs(R.vy)*0.97;R.s=R.side>0?LTOT-1:1;
    say(turns?turns+' 바퀴 · 성공! +'+pt:'멋진 날기! +'+pt,'지금까지 '+R.pts+'점 · '+R.airs+' / '+AIRS);setTimeout(()=>{if(G.R===R&&R.ph==='ride')hideSay()},1100);
    tone(600,0.2,0.15);
    if(R.airs>=AIRS)endRun(R,'다 탔어요!')}
  else{R.ph='roll';R.rot=0;R.t=0;R.s=R.side>0?LTOT-SEG[4]-4:SEG[0]+4;R.v=-R.side*200;sSlide();
    G.mood={k:'oh',t0:G.clock,who:R.who};
    say(R.who==='me'?'앗, 착지 자세가 늦었어요!':OPN+', 착지가 늦었어요!',R.who==='me'?'내려오기 전에 손을 떼요 · 모은 점수는 그대로':'모은 점수는 그대로');
    G.medics=[{x:LXL-60,off:-100,st:'go',t:0,i:0},{x:LXR+60,off:100,st:'go',t:0,i:1}];
    G.res[R.who].push({ok:false,score:R.pts});drawBoard();setGo()}
}
function endRun(R,why){
  if(R.ph==='done')return;R.ph='done';R.t=0;R.held=false;
  G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();
  say(why+' '+R.pts+'점',R.airs+'번 날았어요');sCheer();G.mood={k:'yay',t0:G.clock,who:R.who};
}
function nextTurn(){
  hideSay();G.turn++;
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요! 🛹':a===b?'비겼어요':'아쉽게 졌어요';
    $('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}

/* 그리기 */
function rider(x,y,th,tuck,who,alpha,sit,face){face=face||1;
  const zs=Math.max(1,0.6/((G&&G.cam&&G.cam.z)||1))*1.35;cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(zs*face,zs);cx.globalAlpha=alpha;
  const girl=who==='me',jk=girl?'#D9488B':'#2F8F5B',pt=girl?'#5B4A8A':'#2B3A55';
  /* 보드 */
  cx.fillStyle=girl?'#7FC8E8':'#1E3A5F';cx.beginPath();cx.roundRect(-26,-6,52,6,3);cx.fill();
  cx.fillStyle='#F2C14E';for(const wx of [-16,16]){cx.beginPath();cx.arc(wx,2,3.6,0,TAU);cx.fill()}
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
  cx.fillStyle=girl?'#D9488B':'#ffd23f';cx.fillRect(hx-1,hy-11,2,4);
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
/* 파이프 겉면 높이(강아지 · 안전요원 · 친구 자리) */
function gy(x){const ax=Math.abs(x);if(ax<=PF)return 0;if(ax<=PF+PR){const u=ax-PF;return -PR+Math.sqrt(PR*PR-u*u)}return LIPY}
function gang(x){const d=1;return Math.atan2(gy(x+d)-gy(x-d),2*d)}
const FANS=[[LXL-90,'#3E7CB1','#E04B4B',1],[LXL-160,'#F2A541','#3E7CB1',0],[LXL-230,'#8E5BB5','#F6E7A8',1],[LXL-300,'#E04B4B','#2F8F5B',0],[LXL-380,'#2F8F5B','#E04B4B',1],
            [LXR+90,'#F2A541','#8E5BB5',0],[LXR+165,'#3E7CB1','#F2A541',1],[LXR+240,'#D9488B','#3E7CB1',0],[LXR+310,'#5B4A8A','#F2A541',1],[LXR+390,'#E04B4B','#F6E7A8',0]];
function draw(){
  const R=G.R,cam=G.cam;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#78bdf0');sky.addColorStop(0.7,'#d7ecfa');sky.addColorStop(1,'#f3f9fd');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.18,24,0,TAU);cx.fill();
  /* 먼 나무 언덕 */
  cx.fillStyle='#b7dcb0';cx.beginPath();cx.moveTo(0,H);for(let i=0;i<=W+40;i+=40){const wx=i+cam.x*0.2;cx.lineTo(i,H*0.5-30*Math.abs(Math.sin(wx*0.006))-cam.y*0.05)}cx.lineTo(W,H);cx.fill();
  cx.save();cx.translate(W/2,H*0.42);cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const T=G.clock||0,mood=!G.mood?(G.R?'yay':''):(G.mood.k==='oh'&&T-G.mood.t0<1.4)?'oh':'yay';
  const EX=LXR+700;
  /* 데크 아래 받침 · 잔디 */
  cx.fillStyle='#8fc77c';cx.fillRect(-EX,60,EX*2,900);
  /* 구경꾼(데크 위 · 난간 뒤) */
  FANS.forEach((f,i)=>fan(f[0],LIPY-4,f[1],f[2],f[3],T,mood,i));
  if(mood==='yay'){const ok=!G.mood||G.mood.k==='yay',W2=!G.mood?['힘내!','와아!','잘한다!','할 수 있어!']:ok?['잘했어!','와아!','최고!','멋져!','한 번 더!']:['괜찮아!','힘내!','다음엔 된다!','잘했어!'];
    cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
    FANS.forEach((f,i)=>{const ph=(T*0.9+i*0.37)%2;if(ph>1)return;const y=LIPY-78-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
      cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();cx.fillStyle=G.mood&&G.mood.who==='db'?'#2F8F5B':'#D9488B';cx.fillText(w,f[0],y);cx.globalAlpha=1})}
  /* 파이프 몸통(나무판) */
  cx.fillStyle='#C9A26B';cx.beginPath();cx.moveTo(-EX,LIPY);cx.lineTo(LXL,LIPY);
  for(let s2=0;s2<=LTOT;s2+=8){const P=pp(s2);cx.lineTo(P.x,P.y)}
  cx.lineTo(LXR,LIPY);cx.lineTo(EX,LIPY);cx.lineTo(EX,90);cx.lineTo(-EX,90);cx.closePath();cx.fill();
  /* 판자 줄 · 옆면 받침 */
  cx.strokeStyle='#B08A55';cx.lineWidth=3;for(let x=-EX+60;x<EX;x+=120){cx.beginPath();cx.moveTo(x,Math.max(gy(x),LIPY)+6);cx.lineTo(x,88);cx.stroke()}
  cx.fillStyle='#A7814D';cx.fillRect(-EX,70,EX*2,22);
  /* 타는 면(밝은 판) */
  cx.strokeStyle='#E6CFA2';cx.lineWidth=16;cx.lineJoin='round';cx.lineCap='round';cx.beginPath();for(let s2=0;s2<=LTOT;s2+=8){const P=pp(s2);s2?cx.lineTo(P.x+(P.ty?0:0),P.y):cx.moveTo(P.x,P.y)}cx.stroke();
  /* 힘 모으는 곳: 빛나는 띠 + 「① 꾹」 */
  {const on=R&&R.ph==='ride'&&inZone(R.s),al=0.35+0.25*Math.sin(T*6)+(on?0.35:0);
    cx.strokeStyle='rgba(255,210,63,'+Math.min(1,al)+')';cx.lineWidth=22;cx.lineCap='round';
    for(const side of [0,1]){cx.beginPath();let st=0;for(let s2=0;s2<=LTOT;s2+=6){const inz=inZone(s2)&&((side===0)===(s2<LTOT/2));if(inz){const P=pp(s2);st?cx.lineTo(P.x,P.y):cx.moveTo(P.x,P.y);st=1}}cx.stroke()}
    cx.font='900 30px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#B5307A';
    for(const sx of [-1,1]){const x=sx*(PF+PR*0.42),y=-PR+Math.sqrt(PR*PR-(PR*0.42)**2);cx.fillText('① 꾹',x-sx*40,y-30)}}
  /* 데크 · 둥근 난간 */
  cx.fillStyle='#B9935F';cx.beginPath();cx.roundRect(-EX,LIPY-8,EX-(-LXL)+8,16,8);cx.roundRect(LXR-8,LIPY-8,EX-LXR+8,16,8);cx.fill();
  cx.strokeStyle='#7d8da0';cx.lineWidth=6;for(const sx of [-1,1]){const x0=sx<0?LXL-60:LXR+60,x1=sx<0?-EX+40:EX-40;cx.beginPath();cx.moveTo(x0,LIPY-52);cx.lineTo(x1,LIPY-52);cx.stroke();for(let x=x0;sx<0?x>x1:x<x1;x+=sx*90){cx.beginPath();cx.moveTo(x,LIPY-52);cx.lineTo(x,LIPY-8);cx.stroke()}}
  /* 코핑(끝 쇠막대 · 둥글게) */
  cx.fillStyle='#d0d6de';cx.strokeStyle='#8a99ab';cx.lineWidth=3;for(const x of [LXL,LXR]){cx.beginPath();cx.arc(x,LIPY,10,0,TAU);cx.fill();cx.stroke()}
  /* 강아지 · 새 */
  for(const d of G.dogs||[])dog(d.x,LIPY+2,d.col,T,d.run,d.dir);
  for(let i=0;i<4;i++){const px=((T*70+i*160)%2400)-1200,py=LIPY-480-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.1)}
  if(R){
    R.trail.forEach((p,i)=>rider(p.x,p.y-4,p.th,p.tuck,R.who,0.08+i*0.03,false,R.face));
    if(R.ph==='roll'){cx.save();cx.translate(R.x,R.y-30);cx.rotate(R.th);cx.translate(0,26);rider(0,0,0,1,R.who,1,false);cx.restore()}
    else rider(R.x,R.y-4,R.th,R.tuck,R.who,1,R.ph==='sit',R.face);
    if(G.medics)for(const M of G.medics)medic(M,R);
    if(R.dizzy){const zs=Math.max(1,0.6/G.cam.z)*1.35,cxh=R.x,cyh=R.y-44*zs;
      for(let i=0;i<4;i++){const a=T*5+i*TAU/4,sx=cxh+Math.cos(a)*30*zs,sy=cyh-6+Math.sin(a)*8*zs,dep=Math.sin(a)>0?1:0.6;star(sx,sy,8*zs*dep,'#FFD23F')}}
    { const nm=R.who==='me'?'나':OPN,z=G.cam.z,ny=-(R.dizzy?110:R.ph==='sit'?62:R.ph==='roll'?70:92)*z-16;
      cx.save();cx.translate(R.x,R.y);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#2F8F5B';cx.beginPath();cx.roundRect(-tw/2,ny-17,tw,24,12);cx.fill();
      cx.beginPath();cx.moveTo(-5,ny+7);cx.lineTo(5,ny+7);cx.lineTo(0,ny+13);cx.fill();
      cx.fillStyle='#fff';cx.fillText(nm,0,ny+1);cx.restore() }
  }
  for(const p of G.parts){cx.fillStyle=p.col||'rgba(255,255,255,'+Math.min(1,p.l*1.5)+')';cx.globalAlpha=Math.min(1,p.l*1.5);cx.beginPath();cx.arc(p.x,p.y,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
  /* ② 하늘 안내: 사람 옆 동그라미(한 바퀴 채우기) + 내려올 때까지 남은 시간 막대 */
  if(R&&R.ph==='air'&&R.who==='me'){
    const sx=W/2+(R.x-cam.x)*cam.z,sy=H*0.42+(R.y-cam.y)*cam.z,gx=Math.max(70,Math.min(W-70,sx+(R.side>0?-92:92))),gy2=Math.max(110,Math.min(H-200,sy-20));
    const turns=Math.floor((R.spin+0.15)/TAU),frac=Math.max(0,(R.spin/TAU)-Math.floor(R.spin/TAU));
    const tl=(-R.vy+Math.sqrt(Math.max(0,R.vy*R.vy+2*GRAV*(LIPY-R.y))))/GRAV,tt=R.tTot||(R.tTot=(-R.vy+Math.sqrt(R.vy*R.vy))/GRAV*1+2*Math.abs(R.vy)/GRAV);
    const need=R.held?((1-frac)*TAU)/FIN:0,late=R.held&&tl<need+0.12;
    cx.save();
    cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.roundRect(gx-62,gy2-62,124,150,18);cx.fill();
    cx.lineWidth=10;cx.strokeStyle='#e5e9ef';cx.beginPath();cx.arc(gx,gy2-8,36,0,TAU);cx.stroke();
    cx.strokeStyle=R.held?'#B5307A':'#c9ced6';cx.beginPath();cx.arc(gx,gy2-8,36,-Math.PI/2,-Math.PI/2+frac*TAU);cx.stroke();
    cx.font='900 22px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(turns+'바퀴',gx,gy2);
    cx.font='800 13px "Noto Sans KR",sans-serif';
    const msg=!R.held&&R.spin<0.3?'꾹 누르면 빙글':R.held?(late?'이제 떼요!':'돌아가는 중'):'떼었어요 · 착지 준비';
    cx.fillStyle=late?'#D9480F':R.held?'#B5307A':'#2F8F5B';cx.fillText(msg,gx,gy2+46);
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
