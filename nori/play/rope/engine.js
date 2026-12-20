/* ★ 현재 버전 ▶ nori/play/rope/index.html 의 engine.js · v1.0 · 261220 · 스포츠 아홉째 「긴 줄넘기」(대표 12/20 15:57 「다 한꺼번에 붙이고」 · 시안 아티팩트 v0.3 그대로)
   놀이: 마당 · 돌리미 둘(노랑 · 파랑) · 🟡 통 = 줄이 발밑에 올 때 콩 · 🌀 빙글 = 5번 넘은 뒤 높이 뛰며 제자리 한 바퀴(+30) · 한 번 +10 · 점점 빨라짐 · 30번 다 넘으면 +50
   걸리면 다치지 않고 멈춤(점수 그대로) · 응원은 편 가르지 않고 내내 · 다복 = 주황 · 상대 이름은 #opN 글 */

(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();
const TAU=Math.PI*2;
const ORDER=['me','db','me','db','me','db'];
let AC=null,muted=false;try{muted=localStorage.getItem('nori-rope-snd')==='0'}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function noise(dur,f0,f1,q,vol,type){const a=ac();if(!a||muted)return;const n=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource();s.buffer=n;const f=a.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,a.currentTime);f.frequency.exponentialRampToValueAtTime(f1,a.currentTime+dur);
  const g=a.createGain();g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(vol,a.currentTime+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
function tone(fr,dur,vol){const a=ac();if(!a||muted)return;const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.setValueAtTime(fr,a.currentTime);o.frequency.exponentialRampToValueAtTime(fr*1.5,a.currentTime+dur);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+dur)}

let G;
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
function rider(x,y,th,tuck,who,alpha,sit,runPh,arms,o){o=o||{};
  const zs=Math.max(1,0.6/((G&&G.cam&&G.cam.z)||1))*1.35;cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(zs*(o.face||1)*(o.sx==null?1:o.sx),zs);cx.globalAlpha=alpha;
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
  if(o.hand){cx.moveTo(lean,shY+3);cx.lineTo((lean+o.hand[0])/2+3,(shY+o.hand[1])/2+4);cx.lineTo(o.hand[0],o.hand[1]);cx.moveTo(lean,shY+3);cx.lineTo(lean+6,shY+14);cx.lineTo(lean+2,shY+22)}
  else if(arms==='down'){cx.moveTo(lean,shY+3);cx.lineTo(lean+12,hipY+6);cx.lineTo(lean+14,8);cx.moveTo(lean,shY+3);cx.lineTo(lean+4,hipY+6);cx.lineTo(lean+4,8)}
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
  if(o.gg){cx.fillStyle='#24303f';cx.beginPath();cx.roundRect(hx+1,hy-3,10,6,3);cx.fill();cx.fillStyle='#8fd3ff';cx.beginPath();cx.roundRect(hx+3,hy-2,7,4,2);cx.fill()}else{cx.fillStyle='#222';cx.beginPath();cx.arc(hx+4,hy+1,1.4,0,TAU);cx.fill()}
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
  {const lg=run?Math.sin(t*18)*5:0;cx.fillRect(-11+lg,-8,4,8);cx.fillRect(7-lg,-8,4,8)}
  cx.beginPath();cx.ellipse(0,-12,14,8,0,0,TAU);cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(14,-20,8,7,0,0,TAU);cx.fill();cx.stroke();
  cx.fillStyle=col==='#ffffff'?'#e8ddd0':'#9a6a2c';cx.beginPath();cx.ellipse(10,-25,3.5,6,-0.4,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.beginPath();cx.arc(17,-21,1.5,0,TAU);cx.arc(22,-19,2,0,TAU);cx.fill();
  cx.strokeStyle=col;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(-13,-14);cx.lineTo(-20,-22+Math.sin(t*12)*4);cx.stroke();
  cx.restore();
}
function star(x,y,r,c){cx.fillStyle=c;cx.strokeStyle='#B8860B';cx.lineWidth=1;cx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*0.45:r;cx.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr)}cx.closePath();cx.fill();cx.stroke()}
function bird(x,y,t,i,s){const f=Math.sin(t*14+i)*5;cx.strokeStyle='#3a3a4a';cx.lineWidth=2.2*s;cx.lineCap='round';cx.beginPath();cx.moveTo(x-8*s,y-f*s);cx.quadraticCurveTo(x-3*s,y-2*s,x,y);cx.quadraticCurveTo(x+3*s,y-2*s,x+8*s,y-f*s);cx.stroke()}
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
/* 긴 줄넘기: 친구 둘이 긴 줄을 돌리고 · 나는 가운데에서 뜀 */
const GND=62,TX=230,HAND=GND-88,RC=GND-150,RR=150; /* 돌리는 손 · 줄 가운데가 도는 원(아래 끝 = 땅) */
const GJ=2400,TJ=0.48,TJ2=0.64,MAXN=30;
const sRope=()=>noise(0.12,700,300,1.5,0.12);
const sHop=()=>tone(420,0.12,0.15);
const sCaught=()=>noise(0.35,300,120,1,0.25,'lowpass');
const sCheer=()=>{noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)};
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],cam:{x:0,y:-200,z:0.5},clock:0,mood:null,cheer:null,medics:null};drawBoard();if(go)startTurn()}
function period(n){return Math.max(0.72,1.3-0.022*n)}
function startTurn(){
  const who=ORDER[G.turn];G.mood=null;G.cheer=null;pop.textContent='';
  G.dogs=[{x:-150,col:'#ffffff',dir:1},{x:150,col:'#D9A441',dir:-1}];
  G.R={who,ph:'wait',t:0,phi:Math.PI,n:0,pts:0,h:0,jt:-1,big:false,spin:0,lastPhi:Math.PI,ai:who==='db'?{sk:0.55+Math.random()*0.35}:null,aiT:null};
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say((who==='me'?'나의 ':OPN+'의 ')+n+' 줄넘기',who==='me'?'🟡 왼쪽 「통」 = 줄이 발밑으로 올 때 콩 뛰기<br>🌀 오른쪽 「빙글」 = 5번 넘으면 · 높이 뛰며 한 바퀴 돌기(+30)':OPN+' 차례예요 · 단추를 보고 배워요');
  setGo();
  setTimeout(()=>{if(G.R&&G.R.ph==='wait'){G.R.ph='go';hideSay();setGo()}},1700);
}
/* 줄이 발밑을 지날 때까지 남은 시간 */
function tCross(R){const om=TAU/period(R.n),a=((R.phi%TAU)+TAU)%TAU;return (TAU-a)/om}
function nowJ(R,big){const tc=tCross(R),tj=big?TJ2:TJ;return R.ph==='go'&&R.jt<0&&tc>tj*0.5-0.13&&tc<tj*0.5+0.12}
function setGo(){const R=G.R;
  const S=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'},J=(c,a,b)=>{go.className=c;go.innerHTML=a+'<small>'+b+'</small>'};
  if(!R){J('wait','🟡 통','');S('wait','🌀 빙글','');return}
  const open=R.n>=5;
  if(R.who==='db'){
    if(R.ph==='wait'){J('db wait','🟡 통',OPN+' 차례');S('db wait','🌀 빙글','보고 배워요');return}
    if(R.ph!=='go'){J('db wait','🟡 통','');S('db wait','🌀 빙글','');return}
    if(R.jt>=0&&!R.big)J('db on','🟡 통!',OPN+' · 뛰었어요');else J('db','🟡 통',OPN+' · 줄이 올 때');
    if(R.jt>=0&&R.big)S('db on','🌀 빙글!',OPN+' · 돌아요');else S(open?'db':'db wait','🌀 빙글',open?OPN+' · 가끔 빙글':'5번 넘으면');return}
  if(R.ph==='wait'){J('wait','🟡 통','곧 줄이 돌아요');S('wait','🌀 빙글','5번 넘으면 열려요');return}
  if(R.ph!=='go'){J('wait','잠깐','다음 차례로');S('wait','🌀 빙글','');return}
  if(R.jt>=0)J('on',R.big?'🟡 통':'🟡 통!','뛰는 중');else if(nowJ(R,false))J('now','🟡 지금 통!','줄이 발밑으로');else J('','🟡 통','줄이 발밑에 올 때');
  if(!open)S('wait','🌀 빙글',(5-R.n)+'번 더 넘으면 열려요');else if(R.jt>=0)S(R.big?'on':'wait','🌀 빙글',R.big?'도는 중':'');else if(nowJ(R,true))S('now','🌀 지금 빙글!','조금 일찍 · 높이');else S('','🌀 빙글','조금 일찍 눌러요');
}
function jump(R,big){if(R.ph!=='go'||R.jt>=0)return;if(big&&R.n<5)return;R.jt=0;R.big=big;R.spin=0;sHop();setGo()}
function pressJ(v){if(v){ac();if(G&&G.R&&G.R.who==='me')jump(G.R,false)}}
function pressS(v){if(v){ac();if(G&&G.R&&G.R.who==='me')jump(G.R,true)}}
window.pressJ=pressJ;window.pressS=pressS;
go.addEventListener('pointerdown',e=>{e.preventDefault();pressJ(true)});
sp.addEventListener('pointerdown',e=>{e.preventDefault();pressS(true)});
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-rope-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});
function caught(R){
  R.ph='caught';R.t=0;R.jt=-1;R.h=0;sCaught();
  G.mood={k:'aw',t0:G.clock,who:R.who};
  say(R.who==='me'?'앗, 줄에 걸렸어요':OPN+' · 줄에 걸렸어요',R.n+'번 넘었어요 · '+R.pts+'점은 그대로');
  G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();
}
function finish(R){
  R.ph='done';R.t=0;R.pts+=50;G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();
  say((R.who==='me'?'다 넘었어요! ':OPN+' 다 넘었어요! ')+R.pts+'점',MAXN+'번 · 끝까지 넘으면 +50');sCheer();G.mood={k:'yay',t0:G.clock,who:R.who};
}
function step(dt){
  G.clock+=dt;const R=G.R;if(!R)return;
  if(G.mood&&G.mood.k==='yay'&&G.clock-(G.mood.last||G.mood.t0)>1.6&&G.clock-G.mood.t0>1.2){G.mood.last=G.clock;noise(1.2,1300+Math.random()*400,1500,0.8,0.1)}
  if(R.ph==='go'){
    /* 다복 흉내 */
    if(R.who==='db'&&R.jt<0){
      if(R.aiT==null){const big=R.n>=5&&Math.random()<0.3,tj=big?TJ2:TJ,err=(1-R.ai.sk)*0.32+R.n*0.004;R.aiBig=big;R.aiT=tj*0.5+(Math.random()*2-1)*err}
      if(tCross(R)<=R.aiT&&tCross(R)<period(R.n)*0.8){jump(R,R.aiBig);R.aiT=null}}
    const om=TAU/period(R.n),prev=R.phi;R.phi+=om*dt;
    if(Math.floor(prev/TAU)!==Math.floor(R.phi/TAU)){ /* 줄이 발밑을 지남 */
      sRope();
      if(R.h<14){caught(R);return}
      R.n++;const pt=R.big?30:10;R.pts+=pt;R.aiT=null;
      if(R.big){popText(R.n+'! 빙글 +30');G.cheer={who:R.who,t0:G.clock}}else popText(R.n+'!');
      if(R.n%10===0){G.cheer={who:R.who,t0:G.clock};sCheer()}
      if(R.n>=MAXN){finish(R);return}
      drawBoard();
    }
    if(R.jt>=0){const tj=R.big?TJ2:TJ,v=GJ*tj/2;R.jt+=dt;R.h=Math.max(0,v*R.jt-GJ*R.jt*R.jt/2);if(R.big)R.spin=Math.min(1,R.jt/tj);if(R.jt>=tj){R.jt=-1;R.h=0;R.big=false;R.spin=0;setGo()}}
    if(G.frame%3===0)setGo();
  }else if(R.ph==='caught'||R.ph==='done'){R.t+=dt;if(R.ph==='done')R.phi+=TAU/period(R.n)*dt*Math.max(0,1-R.t);if(R.t>2.4&&!R.nx){R.nx=1;nextTurn()}}
  else if(R.ph==='wait'){}
  hud.innerHTML='넘은 수 <b>'+R.n+'</b> / '+MAXN+'<br><small style="font-size:13px">'+R.pts+'점 · 빠르기 '+(1+Math.floor(R.n/8))+'단계</small>';
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
  const zt=Math.max(0.36,Math.min(0.8,W*0.96/600,H*0.6/460));G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const ty=GND-0.30*H/zt;G.cam.x+=(0-G.cam.x)*Math.min(1,dt*3);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*3);
}
function nextTurn(){hideSay();G.turn++;
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요!':a===b?'비겼어요':'아쉽게 졌어요';
    document.getElementById('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}
const FANS=[[-560,'#3E7CB1','#E04B4B',1],[-510,'#F2A541','#3E7CB1',0],[-160,'#8E5BB5','#F6E7A8',1],[-110,'#E04B4B','#E8692A',0],[-360,'#E8692A','#E04B4B',1],
            [110,'#F2A541','#8E5BB5',0],[160,'#3E7CB1','#F2A541',1],[360,'#5B4A8A','#F2A541',1],[510,'#E04B4B','#F6E7A8',0],[560,'#8E5BB5','#3E7CB1',1]];
function ropeMid(phi){return {y:RC+RR*Math.cos(phi),z:Math.sin(phi)}} /* phi=0 → 발밑 */
function drawRope(phi,front){
  const m=ropeMid(phi);if((m.z>=0)!==front)return;
  const hy=HAND+Math.cos(phi)*14,hx=TX-8+Math.sin(phi)*0;
  const cy=2*m.y-hy;
  cx.strokeStyle=front?'#E04B4B':'#b84545';cx.lineWidth=front?7:5;cx.lineCap='round';
  cx.beginPath();cx.moveTo(-hx,hy);cx.quadraticCurveTo(0,cy,hx,hy);cx.stroke();
}
function turner(x,face,phi,jk,pt){
  const zs=Math.max(1,0.6/G.cam.z)*1.35,hy=HAND+Math.cos(phi)*14,hx=face*(-(TX-8))+x*0;
  /* 손 자리(세계) → 몸 안 자리 */
  const lx=((face>0?-(TX-8):TX-8)-x)/(zs*face),ly=(hy-GND)/zs;
  rider(x,GND,0,0,'tn',1,false,null,null,{face,jk,pt,hand:[lx,ly]});
}
function draw(){
  const R=G.R,cam=G.cam;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#78bdf0');sky.addColorStop(0.7,'#d7ecfa');sky.addColorStop(1,'#f3f9fd');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.16,24,0,TAU);cx.fill();
  cx.save();cx.translate(W/2,H*0.42);cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const T=G.clock||0,EX=1400;
  cx.fillStyle='#bfe0b4';cx.beginPath();cx.moveTo(-EX,GND);for(let x=-EX;x<=EX;x+=40)cx.lineTo(x,GND-170-40*Math.abs(Math.sin(x*0.004)));cx.lineTo(EX,GND);cx.fill();
  /* 둥근 나무 */
  for(const tx of[-560,-200,260,600]){cx.fillStyle='#7a5230';cx.beginPath();cx.roundRect(tx-8,GND-150,16,150,8);cx.fill();cx.fillStyle='#6fb27a';cx.beginPath();cx.arc(tx,GND-190,62,0,TAU);cx.arc(tx-40,GND-160,40,0,TAU);cx.arc(tx+42,GND-162,42,0,TAU);cx.fill()}
  cx.fillStyle='#d9b77e';for(let x=-EX;x<EX;x+=34){cx.beginPath();cx.roundRect(x,GND-70,22,70,8);cx.fill()}cx.fillRect(-EX,GND-50,EX*2,10);
  cx.fillStyle='#e6cd9e';cx.fillRect(-EX,GND,EX*2,1200);
  /* 구경꾼: 편 가르지 않음(대표 12/20) — 선수가 있는 동안 모두 내내 응원 · 잘하면 「잘했어!」 · 넘어지면 모두 걱정 → 괜찮대면 박수 */
  const fall=false,msOK=false;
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
  for(let i=0;i<3;i++){const px=((T*70+i*160)%2400)-1200,py=-620-i*18+Math.sin(T*1.3+i)*12;bird(px,py,T,i,1.2)}
  for(let i=0;i<3;i++){const s2=55+i*12,px=1200-((T*s2+i*700)%2400),py=GND-250-i*50+Math.sin(T*1.7+i*2)*14;bird(px,py,T,i+5,2.1)}
  /* 강아지 */
  for(const d of G.dogs||[]){cx.save();cx.translate(d.x,GND+34);cx.scale(1.5,1.5);dog(0,0,d.col,T,false,d.dir);cx.restore()}
  const phi=R?R.phi:Math.PI;
  /* 발밑 빛나는 곳 */
  {const near=R&&R.ph==='go'&&R.jt<0&&tCross(R)<0.45,al=0.25+0.2*Math.sin(T*7)+(near?0.5:0);
    cx.strokeStyle='rgba(255,210,63,'+Math.min(1,al)+')';cx.lineWidth=12;cx.beginPath();cx.ellipse(0,GND-4,70,14,0,0,TAU);cx.stroke()}
  drawRope(phi,false);
  /* 돌리는 친구 둘(노랑 · 파랑) */
  turner(-TX-34,1,phi,'#F2A541','#3E7CB1');turner(TX+34,-1,phi,'#3E7CB1','#2B3A55');
  {const z=G.cam.z;for(const [x,nm] of [[-TX-34,'돌리미'],[TX+34,'돌리미']]){cx.save();cx.translate(x,GND);cx.scale(1/z,1/z);cx.font='700 12px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#5b6470';cx.fillText(nm,0,22);cx.restore()}}
  if(R){
    const y=GND-R.h,sx=R.big?Math.cos(R.spin*TAU):1;
    if(R.ph==='caught'){rider(0,GND,0,0,R.who,1,false);
      cx.strokeStyle='#E04B4B';cx.lineWidth=7;cx.beginPath();cx.moveTo(-TX+8,HAND+14);cx.quadraticCurveTo(-60,GND+20,0,GND-4);cx.quadraticCurveTo(60,GND+20,TX-8,HAND+14);cx.stroke()}
    else rider(0,y,0,R.jt>=0?0.35:0,R.who,1,false,null,null,{sx:Math.abs(sx)<0.15?0.15*Math.sign(sx||1):sx});
    {const nm=R.who==='me'?'나':OPN,z=G.cam.z,y0=-100*z-16;cx.save();cx.translate(0,y);cx.scale(1/z,1/z);
      cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18;
      cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(-tw/2,y0-17,tw,24,12);cx.fill();
      cx.beginPath();cx.moveTo(-5,y0+7);cx.lineTo(5,y0+7);cx.lineTo(0,y0+13);cx.fill();cx.fillStyle='#fff';cx.fillText(nm,0,y0+1);cx.restore()}
  }
  if(!R||R.ph!=='caught')drawRope(phi,true);
  for(const p of G.parts){cx.fillStyle=p.col||'#fff';cx.globalAlpha=Math.min(1,p.l*1.5);cx.beginPath();cx.arc(p.x,p.y,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
}

let last=0;
function loop(t){let dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;if(G.slow>0){G.slow-=dt;dt*=0.4}if(G.shake>0)G.shake-=dt;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
