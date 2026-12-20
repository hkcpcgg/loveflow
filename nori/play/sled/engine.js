/* ★ 현재 버전 ▶ nori/play/sled/index.html 의 engine.js · v1.0 · 261220 · 스포츠 여덟째 「눈썰매 언덕」(대표 12/20 13:41 「ok」 · 시안 아티팩트 v0.6 그대로)
   대표 말씀 차례: 11:55 지어 봄 / 12:22 굴곡 심하게 · 도착 마당 길게 · 응원 친구 많이 / 12:43 간격 50% · 속도 30% · 편 가르지 말 것 · 새 · 개 움직이게
     / 12:54 왼쪽 = 꾹 누르면 쭉~ 빨라짐 · 꼭대기에서 다시 누르면 붕 · 오른쪽 = 빙글 · 둘째 · 셋째 언덕 길게 / 13:06 출발부터 도착 뒤까지 내내 응원 · 추운데 가만히 서 있지 말 것
     / 13:08 순간을 놓치거나 느리면 높이 뜨면 안 됨 → 붕 높이 = 꼭대기 맞춤(q) × 빠르기
   놀이: 둥근 눈 언덕(길이 4900 · 낙차 1450) · 둥근 둔덕 셋(1425 · 2850 · 4100) · 왼쪽에 속도 막대 · 하늘에서 썰매는 저절로 아래 비탈과 나란히 · 빙글을 늦게 떼면 눈 위 데구루루 + 별 + 안전요원 둘(모은 점수 그대로)
   도착 마당(1600) · 결승 아치 · 응원 친구 두 줄 · 강아지 넷이 따라 달림 · 상대 이름은 #opN 글 */

(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();
const TAU=Math.PI*2;
const ORDER=['me','db','me','db','me','db'];
let AC=null,muted=false;try{muted=localStorage.getItem('nori-sled-snd')==='0'}catch(e){}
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
  const girl=who==='me',jk=o.jk||(girl?'#D9488B':'#E8692A'),pt=o.pt||(girl?'#5B4A8A':'#2B3A55');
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
/* 눈썰매 언덕: 둥근 눈 언덕을 내려오며 둔덕 셋에서 붕 · 하늘에서 빙글 · 끝은 푹신한 짚단 벽 */
const LEN=4900,DROP=1450,RUN=1600,ENDX=LEN+RUN-50,BUMPS=[1425,2850,4100],BH=170,BW=180;
function hill(x){if(x<0)return 0;let y=x>LEN?DROP:DROP*(1-Math.cos(Math.PI*x/LEN))/2;for(const c of BUMPS)y-=BH*Math.exp(-(((x-c)/BW)**2));return y}
const slope=x=>Math.atan2(hill(x+2)-hill(x-2),4);
const CREST=BUMPS.map(c=>{let bx=c,by=1e9;for(let x=c-300;x<=c+80;x+=2){const y=hill(x);if(y<by){by=y;bx=x}}return bx});
const GA=1650,SPIN=TAU/0.6,FIN=TAU/0.7;
const gy=x=>hill(x);
const sWhoosh=()=>noise(0.8,300,2400,1.2,0.3);
const sLand=()=>noise(0.45,1800,300,0.6,0.4,'lowpass');
const sSnow=()=>noise(0.5,3000,1500,0.6,0.06);
const sSlide=()=>noise(0.6,900,500,0.7,0.12);
const sCheer=()=>{noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)};
function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],cam:{x:0,y:-60,z:0.8},clock:0,mood:null,cheer:null,medics:null,
  snow:Array.from({length:40},()=>({x:Math.random(),y:Math.random(),s:0.4+Math.random()})),dogs:[]};drawBoard();if(go)startTurn()}
function startTurn(){
  const who=ORDER[G.turn];G.mood=null;G.cheer=null;G.medics=null;pop.textContent='';
  G.dogs=[{x:-70,home:-70,col:'#ffffff',dir:1},{x:BUMPS[1]-500,home:BUMPS[1]-500,col:'#D9A441',dir:1},{x:LEN+RUN*0.82,home:LEN+RUN*0.82,col:'#D9A441',dir:-1},{x:LEN+260,home:LEN+260,col:'#ffffff',dir:1}];
  G.R={who,x:-120,y:0,v:0,vx:0,vy:0,ph:'wait',t:0,spin:0,tuck:0,held:false,ang:0,pts:0,bi:0,jumps:0,lastK:0,trail:[],maxH:0,
       ai:who==='db'?{sk:0.5+Math.random()*0.4}:null};
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say((who==='me'?'나의 ':OPN+'의 ')+n+' 눈썰매',who==='me'?'🟡 왼쪽 = 꾹 누르는 동안 쭉~ 빨라지고 · 빛나는 둔덕 꼭대기에서 다시 누르면 붕!<br>🌀 오른쪽 「빙글」 = 하늘에서 누르는 동안 돌기 · 눈에 닿기 전에 떼요':OPN+' 차례예요 · 단추를 보고 배워요');
  setGo();
  setTimeout(()=>{if(G.R&&G.R.ph==='wait'){G.R.ph='ride';G.R.v=300;hideSay();setGo();sSnow()}},1700);
}
function bumpNear(R){const c=CREST[R.bi];if(c==null)return null;const d=R.x-(c-25);return {c,d}}
function inWin(R){const b=bumpNear(R);return b&&b.d>-100&&b.d<35}
function setGo(){const R=G.R;
  const S=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'},J=(c,a,b)=>{go.className=c;go.innerHTML=a+'<small>'+b+'</small>'};
  if(!R){J('wait','🟡 쭉~ · 붕','');S('wait','🌀 빙글','');return}
  if(R.who==='db'){
    if(R.ph==='wait'){J('db wait','🟡 쭉~ · 붕',OPN+' 차례');S('db wait','🌀 빙글','보고 배워요');return}
    if(R.ph==='ride'){J(R.jh?'db on':'db',R.jh?'🟡 쭉~':'🟡 쭉~ · 붕',R.jh?OPN+' · 빨리 가요':OPN+' · 꼭대기에서 붕');S('db wait','🌀 빙글','하늘에서');return}
    if(R.ph==='air'){J('db wait','🟡 쭉~ · 붕','');S(R.held?'db on':'db',R.held?'🌀 도는 중':'🌀 빙글',R.held?OPN+' · 누르는 중':R.spin>0.3?OPN+' · 뗐어요':OPN+' · 곧 눌러요');return}
    J('db wait','🟡 쭉~ · 붕','');S('db wait','🌀 빙글','');return}
  if(R.ph==='wait'){J('wait','🟡 쭉~ · 붕','곧 출발');S('wait','🌀 빙글','하늘에서');return}
  if(R.ph==='ride'){const b=bumpNear(R);if(inWin(R))J('now','🟡 지금 붕!','다시 꾹 눌러요');else if(R.jh)J('on','🟡 쭉~','빨라지는 중'+(b&&b.d>-260?' · 곧 떼었다 다시':''));else if(b&&b.d>-260)J('','🟡 쭉~ · 붕','꼭대기에서 다시 꾹');else J('','🟡 쭉~','꾹 누르면 빨라져요');S('wait','🌀 빙글','하늘에 뜨면 열려요');return}
  if(R.ph==='air'){J('wait','🟡 쭉~ · 붕','땅에 닿으면 다시');if(R.held)S('on','🌀 도는 중','한 바퀴 차면 떼요');else if(R.spin<0.3)S('now','🌀 지금 빙글!','누르는 동안 돌아요');else S('','🌀 빙글','착지 준비');return}
  J('wait','잠깐','다음 차례로');S('wait','🌀 빙글','');
}
function launch(R,q){
  const a=slope(R.x);R.ph='air';R.vx=R.v*Math.cos(a);R.vy=R.v*Math.sin(a)-(140+300*q)*Math.min(1.3,Math.max(0.3,R.v/620));R.jh=false; /* 붕 높이 = 꼭대기를 얼마나 맞췄나 × 지금 빠르기 · 느리면 콩 */R.q=q;R.spin=0;R.tgt=null;R.lastK=0;R.held=R.who==='me'?false:false;R.aiSet=0;
  R.ang=a;R.y0=R.y;R.maxH=0;R.bi++;R.trail=[];sWhoosh();popText(q>0.85&&R.v>500?'붕~ 멋진 도약!':q<0.5?'콩 · 조금 늦었어요':R.v<380?'콩 · 더 빨리 달려요':'붕~');G.slow=0.15;
  for(let i=0;i<10;i++)G.parts.push({x:R.x,y:R.y,vx:(Math.random()-0.5)*200,vy:-80-Math.random()*120,l:0.5,s:3,col:'#ffffff'});setGo();
}
function pressJ(v){const R=G&&G.R;if(v)ac();if(!R||R.who!=='me')return;
  if(!v){R.jh=false;setGo();return}
  if(R.ph!=='ride'){R.jh=false;return}
  const b=bumpNear(R);
  if(b&&b.d>-100&&b.d<35){const q=Math.max(0.1,1-Math.max(0,Math.abs(b.d)-20)/80);launch(R,q);return}
  R.jh=true;setGo()}
function pressS(v){if(v)ac();const R=G&&G.R;if(R&&R.who==='me'){R.held=v&&R.ph==='air';setGo()}}
window.pressJ=pressJ;window.pressS=pressS;
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);pressJ(true)});
go.addEventListener('pointerup',()=>pressJ(false));go.addEventListener('pointercancel',()=>pressJ(false));
sp.addEventListener('pointerdown',e=>{e.preventDefault();sp.setPointerCapture(e.pointerId);pressS(true)});
sp.addEventListener('pointerup',()=>pressS(false));sp.addEventListener('pointercancel',()=>pressS(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-sled-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});
const wrap=a=>{a=(a+Math.PI)%TAU;if(a<0)a+=TAU;return a-Math.PI};
function land(R){
  const ag=slope(R.x),body=R.ang+R.spin,off=wrap(body-ag),turns=Math.round(R.spin/TAU),ok=Math.abs(off)<0.6&&R.tuck<0.7;
  R.y=hill(R.x);R.trail=[];sLand();
  for(let i=0;i<10;i++)G.parts.push({x:R.x,y:R.y,vx:(Math.random()-0.5)*220,vy:-60-Math.random()*100,l:0.45,s:3,col:'#ffffff'});
  if(!ok){R.ph='roll';R.t=0;R.v=Math.max(150,R.vx*Math.cos(ag)+R.vy*Math.sin(ag))*0.6;R.held=false;sSlide();
    G.mood={k:'oh',t0:G.clock,who:R.who};
    say(R.who==='me'?'앗, 눈 위에서 데구루루!':OPN+' · 눈 위에서 데구루루!',(R.who==='me'?'눈에 닿기 전에 손을 떼요 · ':'')+'모은 점수 '+R.pts+'점은 그대로');
    G.medics=[{x:R.x-520,home:R.x,st:'go',t:0,i:0,off:-1},{x:R.x+560,home:R.x,st:'go',t:0,i:1,off:1}];
    G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();return}
  const clean=Math.round(30*(1-Math.abs(off)/0.6)),hb=Math.round(R.maxH/12),pt=turns*100+clean+hb;R.pts+=pt;R.jumps++;
  R.ph='ride';R.v=Math.min(820,Math.max(285,R.vx*Math.cos(ag)+R.vy*Math.sin(ag)));R.spin=0;R.ang=ag;R.held=false;
  popText((turns?turns+' 바퀴 · ':'')+'착! +'+pt);if(turns)G.cheer={who:R.who,t0:G.clock};setGo();
}
function step(dt){
  G.clock+=dt;const R=G.R;if(!R)return;
  if(G.mood&&G.mood.k==='yay'&&G.clock-(G.mood.last||G.mood.t0)>1.6&&G.clock-G.mood.t0>1.2){G.mood.last=G.clock;noise(1.2,1300+Math.random()*400,1500,0.8,0.1)}
  if(R.ph==='ride'){
    const a=slope(R.x);const bo=R.jh&&R.x<LEN;R.v+=(910*Math.sin(a)-0.55*R.v+(bo?640:0))*dt;R.v=Math.min(bo?820:Math.max(520,R.v-260*dt),Math.max(R.x>LEN?0:195,R.v));
    if(bo&&G.frame%2===0)G.parts.push({x:R.x-30,y:R.y-6-Math.random()*20,vx:-R.v*0.6,vy:-20,l:0.25,s:2,col:'#cfe3ff'});R.x+=R.v*Math.cos(a)*dt;R.y=hill(R.x);R.ang+=(a-R.ang)*Math.min(1,dt*12);R.tuck+=(0-R.tuck)*Math.min(1,dt*8);
    const b=bumpNear(R);
    if(R.who==='db'){R.jh=!(b&&b.d>-230&&b.d<35)&&R.x<LEN&&Math.random()>0.002}
    if(R.who==='db'&&b){if(R.aiD==null){R.aiD=-20+(Math.random()*2-1)*(1-R.ai.sk)*120;R.aiPress=false}if(b.d>=R.aiD&&b.d<35&&!R.aiPress){R.aiPress=true;launch(R,Math.max(0.1,1-Math.max(0,Math.abs(b.d)-20)/80));R.aiD=null}}
    if(b&&b.d>=35){R.bi++;R.aiD=null;popText('둔덕 지나감');} /* 안 눌렀으면 그냥 넘어감 */
    if(G.frame%6===0&&R.v>200)G.parts.push({x:R.x-20,y:R.y-2,vx:-R.v*0.3,vy:-40-Math.random()*40,l:0.35,s:2.5,col:'#ffffff'});
    if(R.x>LEN+150&&(R.v<60||R.x>=ENDX-60)){R.x=Math.min(R.x,ENDX-60);R.ph='done';R.t=0;G.res[R.who].push({ok:true,score:R.pts});drawBoard();setGo();
      say((R.who==='me'?'도착! ':OPN+' 도착! ')+R.pts+'점','둔덕에서 '+R.jumps+'번 날았어요');sCheer();G.mood={k:'yay',t0:G.clock,who:R.who}}
    if(G.frame%90===0)noise(0.9,1300+Math.random()*300,1500,0.8,0.05);
    if(G.frame%3===0)setGo();
  }else if(R.ph==='air'){
    if(R.who==='db'&&!R.aiSet){R.aiSet=1;const tn=[0,1,1,1,1,2][Math.floor(Math.random()*6)],gr=Math.random()<0.12;R.aiRel=Math.max(0,tn*TAU-(0.2+Math.random()*0.25)*TAU)+(gr?0.7*TAU:0)}
    if(R.who==='db')R.held=R.spin<R.aiRel;
    if(R.held){R.spin+=SPIN*dt;R.tgt=null}
    else{if(R.tgt==null){const k=Math.floor(R.spin/TAU),f=R.spin/TAU-k;R.tgt=(f<0.22?k:k+1)*TAU}
      const dd=R.tgt-R.spin;if(Math.abs(dd)>0.001)R.spin+=Math.sign(dd)*Math.min(Math.abs(dd),FIN*dt)}
    R.tuck+=(((R.held||Math.abs((R.tgt||0)-R.spin)>0.6)?1:0)-R.tuck)*Math.min(1,dt*8);
    R.vy+=GA*dt;R.x+=R.vx*dt;R.y+=R.vy*dt;R.ang+=(slope(R.x+R.vx*0.12)-R.ang)*Math.min(1,dt*4); /* 썰매는 저절로 아래 비탈과 나란히 */
    R.maxH=Math.max(R.maxH,hill(R.x)-R.y);
    const k=Math.floor((R.spin+0.15)/TAU);if(k>R.lastK){R.lastK=k;popText(['','한 바퀴!','두 바퀴!!','세 바퀴!!!'][Math.min(3,k)]);tone(520+k*140,0.25,0.25)}
    if(G.frame%2===0){R.trail.push({x:R.x,y:R.y,th:R.ang+R.spin,tuck:R.tuck});if(R.trail.length>6)R.trail.shift()}
    if(G.frame%3===0)setGo();
    if(R.y>=hill(R.x)&&R.vy>0)land(R);
  }else if(R.ph==='roll'||R.ph==='sit'){
    R.t+=dt;const a=slope(R.x);
    if(R.ph==='roll'){R.v*=Math.pow(0.1,dt);R.x+=R.v*Math.cos(a)*dt;R.y=hill(R.x);R.spin+=dt*9;if(R.t>1.0){R.ph='sit';R.spin=0;R.still=0;R.ang=a}}
    else{R.y=hill(R.x)}
    const MS=G.medics,mst=MS?MS[0].st:'';
    if(R.ph==='sit'){R.still+=dt;if((!MS||mst==='done')&&R.still>0.9&&!R.nx){R.nx=1;nextTurn()}}
    if(MS){for(const M of MS){M.t+=dt;if(M.st==='go'){M.home=R.x+M.off*80;const dx=M.home-M.x;M.x+=Math.sign(dx)*Math.min(Math.abs(dx),dt*320);M.near=Math.abs(dx)<3}}
      const L0=MS[0];
      if(L0.st==='go'&&MS.every(m=>m.near)&&R.ph==='sit'){for(const m of MS){m.st='help';m.t=0}hideSay();tone(520,0.2,0.15);setTimeout(()=>tone(660,0.25,0.15),180)}
      else if(L0.st==='help'&&L0.t>1.8){for(const m of MS){m.st='ok';m.t=0}R.dizzy=0}
      else if(L0.st==='ok'&&L0.t>1.4){for(const m of MS)m.st='done'}}
    if(R.ph==='sit'&&(!MS||mst==='go'||mst==='help'))R.dizzy=1;
  }else if(R.ph==='done'){R.t+=dt;if(G.frame%50===0)noise(1.0,1300+Math.random()*400,1500,0.8,0.08);if(R.t>4&&!R.nx){R.nx=1;nextTurn()}}
  else if(R.ph==='wait'){R.y=0}
  for(const d of G.dogs||[]){const dx=R.x-d.x,chase=(R.ph==='ride'||R.ph==='air')&&dx>-450&&dx<260;
    const tx=chase?R.x-60:d.home,gap=tx-d.x,sp2=chase?Math.min(Math.abs(R.v||0)*0.9+60,700):160;
    if(Math.abs(gap)>8){d.x+=Math.sign(gap)*Math.min(Math.abs(gap),sp2*dt);d.dir=Math.sign(gap);d.run=true}else{d.run=false;d.dir=chase?1:d.dir}
    if(chase&&!d.bark&&Math.abs(dx)<200){d.bark=1;tone(700,0.08,0.08);setTimeout(()=>tone(650,0.08,0.08),120)}if(!chase)d.bark=0}
  for(const p of G.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=300*dt;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
  hud.innerHTML=(R.ph==='air'?'높이 '+(R.maxH/65).toFixed(1)+'m<br><b>'+Math.floor((R.spin+0.15)/TAU)+' 바퀴</b>':'둔덕 '+Math.min(3,R.bi+(R.ph==='ride'?1:0))+' / 3'+'<br><small style="font-size:13px">'+R.pts+'점</small>');
  const zt=Math.max(0.45,Math.min(0.95,W/470,H*0.6/440));G.cam.z+=(zt-G.cam.z)*Math.min(1,dt*3);
  const tx=R.x+140*Math.min(1,R.v/400+0.3),ty=Math.min(R.y,hill(R.x)+40)-0.06*H/zt+(R.x>LEN?60:0);G.cam.x+=(tx-G.cam.x)*Math.min(1,dt*6);G.cam.y+=(ty-G.cam.y)*Math.min(1,dt*4);
}
function nextTurn(){hideSay();G.turn++;
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요! 🛷':a===b?'비겼어요':'아쉽게 졌어요';
    document.getElementById('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}
const FANS=[];{const cols=[['#3E7CB1','#E04B4B'],['#F2A541','#3E7CB1'],['#8E5BB5','#F6E7A8'],['#E04B4B','#E8692A'],['#E8692A','#E04B4B'],['#5B4A8A','#F2A541']];
  let i=0;for(let x=-260;x<=LEN;x+=x<0?120:210){if(CREST.some(c=>Math.abs(x-c+40)<170)){continue}const c=cols[i%cols.length];FANS.push([x,c[0],c[1],i%2]);i++}}
function breath(x,y,T,i){const ph=(T*0.8+i*0.29)%1.6;if(ph>1)return;cx.fillStyle='rgba(255,255,255,'+(0.75*(1-ph))+')';cx.beginPath();cx.arc(x+ph*14,y-ph*10,4+ph*7,0,TAU);cx.fill()}
const MID=1500,FMID=LEN+RUN/2;const sideOf=x=>x<=LEN?(x<MID?'me':'db'):(x<FMID?'me':'db');
{const cols=[['#3E7CB1','#E04B4B'],['#F2A541','#3E7CB1'],['#8E5BB5','#F6E7A8'],['#E04B4B','#E8692A'],['#E8692A','#E04B4B'],['#5B4A8A','#F2A541'],['#D9488B','#3E7CB1']];let i=0;
  for(let x=LEN+120;x<=ENDX-40;x+=62){const c=cols[i%cols.length];FANS.push([x,c[0],c[1],i%2]);i++}
  for(let x=LEN+150;x<=ENDX-60;x+=78){const c=cols[(i+3)%cols.length];FANS.push([x,c[0],c[1],i%2,1]);i++}}
function sled(x,y,th,who){const zs=Math.max(1,0.6/G.cam.z)*1.35;cx.save();cx.translate(x,y);cx.rotate(th);cx.scale(zs,zs);
  cx.fillStyle=who==='me'?'#E05A9A':'#EE7F3E';cx.beginPath();cx.roundRect(-26,-8,48,9,5);cx.fill();
  cx.lineWidth=5;cx.strokeStyle=cx.fillStyle;cx.lineCap='round';cx.beginPath();cx.arc(20,-12,8,Math.PI*0.5,-Math.PI*0.35,true);cx.stroke();
  cx.fillStyle='#ffffff66';cx.beginPath();cx.roundRect(-22,-7,36,3,1.5);cx.fill();cx.restore()}
function draw(){
  const R=G.R,cam=G.cam;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8fc7f0');sky.addColorStop(0.7,'#dfeefa');sky.addColorStop(1,'#f5fbff');
  cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.16,24,0,TAU);cx.fill();
  /* 먼 눈 산(천천히 따라옴) */
  cx.fillStyle='#e9f3fb';cx.beginPath();cx.moveTo(0,H);for(let i=0;i<=W;i+=8){const wx=i+cam.x*0.08;cx.lineTo(i,H*0.36+40*Math.sin(wx*0.008)+24*Math.sin(wx*0.021))}cx.lineTo(W,H);cx.fill();
  for(const s of G.snow){const x=(s.x*W+G.clock*10*s.s)%W,y=(s.y*H+G.clock*30*s.s)%H;cx.fillStyle='rgba(255,255,255,.8)';cx.beginPath();cx.arc(x,y,1.5*s.s,0,TAU);cx.fill()}
  cx.save();{const sh=G.shake>0?G.shake*24:0;cx.translate(W/2+(Math.random()-0.5)*sh,H*0.45+(Math.random()-0.5)*sh)}cx.scale(cam.z,cam.z);cx.translate(-cam.x,-cam.y);
  const T=G.clock||0,x0=cam.x-W/cam.z,x1=cam.x+W/cam.z;
  /* 둥근 눈 나무 */
  for(let tx=-400;tx<LEN+RUN+300;tx+=330){if(tx<x0-200||tx>x1+200)continue;const ty=hill(tx)-40;cx.fillStyle='#7a5230';cx.beginPath();cx.roundRect(tx-7,ty-90,14,90,7);cx.fill();
    cx.fillStyle='#5e9e78';cx.beginPath();cx.arc(tx,ty-120,48,0,TAU);cx.arc(tx-30,ty-96,32,0,TAU);cx.arc(tx+32,ty-98,32,0,TAU);cx.fill();
    cx.fillStyle='#fff';cx.beginPath();cx.ellipse(tx,ty-160,30,12,0,0,TAU);cx.ellipse(tx-34,ty-118,18,8,0,0,TAU);cx.ellipse(tx+36,ty-120,18,8,0,0,TAU);cx.fill()}
  /* 울타리(둥근 기둥) · 구경꾼 */
  cx.strokeStyle='#c99a5b';cx.lineWidth=6;cx.beginPath();for(let x=Math.max(-400,x0);x<=Math.min(LEN+RUN+300,x1);x+=20)cx.lineTo(x,hill(x)-46);cx.stroke();
  cx.fillStyle='#b98352';for(let x=Math.ceil(Math.max(-400,x0)/80)*80;x<=Math.min(LEN+RUN+300,x1);x+=80){cx.beginPath();cx.roundRect(x-5,hill(x)-62,10,62,5);cx.fill()}
  const fall=G.mood&&G.mood.k==='oh',msOK=G.medics&&(G.medics[0].st==='ok'||G.medics[0].st==='done');
  const hot=fall?null:(G.mood&&G.mood.k==='yay')?G.mood.who:(G.cheer&&T-G.cheer.t0<1.3)?G.cheer.who:null;
  const fm=(f,i)=>{if(fall)return msOK?'clap':'oh';if(!R)return '';return (i%3===0)?'clap':'yay'};
  const say3=R?(R.ph==='wait'?['출발!','가자!','힘내!']:R.ph==='done'?['잘했어!','최고!','짝짝짝!','멋져!']:['달려!','빨리!','와아!','최고!','힘내!']):['와아!'];
  const ccol=R&&R.who==='db'?'#E8692A':'#D9488B';
  FANS.forEach((f,i)=>{if(f[4]||f[0]<x0-100||f[0]>x1+100)return;fan(f[0],hill(f[0])-4,f[1],f[2],f[3],T,fm(f,i),i);breath(f[0]+8,hill(f[0])-58,T,i)});
  cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';
  FANS.forEach((f,i)=>{if(f[4]||f[0]<x0-100||f[0]>x1+100)return;const m=fm(f,i);if(!m)return;const ph=(T*0.9+i*0.37)%2;if(ph>1)return;
    const W2=m==='oh'?['괜찮아?','어떡해…','조심!']:(fall&&m==='clap')?['괜찮대!','힘내!','다음엔 된다!']:say3;
    const y=hill(f[0])-100-ph*12,w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
    cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,y-17,tw,24,10);cx.fill();
    cx.fillStyle=m==='oh'?'#5b6470':ccol;cx.fillText(w,f[0],y);cx.globalAlpha=1});
  /* 눈 언덕 */
  cx.fillStyle='#fbfdff';cx.beginPath();cx.moveTo(Math.max(-600,x0),hill(Math.max(-600,x0))+3000);for(let x=Math.max(-600,x0);x<=Math.min(LEN+RUN+400,x1);x+=10)cx.lineTo(x,hill(x));cx.lineTo(Math.min(LEN+RUN+400,x1),3000);cx.fill();
  cx.strokeStyle='#cfe3f3';cx.lineWidth=8;cx.beginPath();for(let x=Math.max(-600,x0);x<=Math.min(LEN+RUN+400,x1);x+=10)cx.lineTo(x,hill(x)+10);cx.stroke();
  /* 결승 아치(둥근) · 앞줄 응원단 */
  {const ax=LEN+120,ay=DROP;cx.strokeStyle='#B5307A';cx.lineWidth=16;cx.lineCap='round';cx.beginPath();cx.moveTo(ax-10,ay);cx.lineTo(ax-10,ay-190);cx.quadraticCurveTo(ax+90,ay-260,ax+190,ay-190);cx.lineTo(ax+190,ay);cx.stroke();
    cx.font='900 26px "Noto Sans KR",sans-serif';cx.fillStyle='#B5307A';cx.textAlign='center';cx.fillText('🏁 도착 마당',ax+90,ay-232)}
  FANS.forEach((f,i)=>{if(!f[4]||f[0]<x0-100||f[0]>x1+100)return;cx.save();cx.translate(f[0],DROP+150);cx.scale(0.85,0.85);fan(0,0,f[1],f[2],f[3],T,fm(f,i),i);cx.restore();breath(f[0]+7,DROP+102,T,i);
    const m=fm(f,i);if(!m)return;const ph=(T*0.9+i*0.37)%2;if(ph>1)return;const W2=m==='oh'?['괜찮아?','어떡해…']:(fall&&m==='clap')?['괜찮대!','힘내!']:say3;const w=W2[(i+Math.floor(T*0.9+i*0.37))%W2.length];
    cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.globalAlpha=Math.min(1,(1-ph)*2.5);cx.fillStyle='#fff';const tw=cx.measureText(w).width+14;cx.beginPath();cx.roundRect(f[0]-tw/2,DROP+66-ph*12-17,tw,24,10);cx.fill();
    cx.fillStyle=m==='oh'?'#5b6470':ccol;cx.fillText(w,f[0],DROP+66-ph*12);cx.globalAlpha=1});
  /* 출발 단 · 짚단 벽 */
  cx.fillStyle='#c99a5b';cx.beginPath();cx.roundRect(-260,0,250,26,12);cx.fill();
  for(let i=0;i<3;i++){cx.fillStyle=i%2?'#e3be6a':'#d8af57';cx.beginPath();cx.roundRect(ENDX-10,hill(ENDX)-60-i*58,90,62,22);cx.fill()}
  cx.font='900 22px "Noto Sans KR",sans-serif';cx.fillStyle='#B5307A';cx.textAlign='center';cx.fillText('끝',ENDX+35,hill(ENDX)-196);
  /* 둔덕 빛 · 「통」 */
  CREST.forEach((c,k)=>{if(c<x0-200||c>x1+200)return;const now=R&&R.ph==='ride'&&R.bi===k;const al=now?(0.45+0.3*Math.sin(T*8)+(inWin(R)?0.3:0)):0.15;
    cx.strokeStyle='rgba(255,210,63,'+Math.min(1,al)+')';cx.lineWidth=14;cx.beginPath();for(let x=c-110;x<=c+30;x+=6)cx.lineTo(x,hill(x)-4);cx.stroke();
    if(now){cx.font='900 30px "Noto Sans KR",sans-serif';cx.fillStyle='#B5307A';cx.textAlign='center';cx.fillText('🟡 붕',c-30,hill(c)-80)}});
  /* 강아지 */
  for(const d of G.dogs||[]){if(d.x<x0-100||d.x>x1+100)continue;cx.save();cx.translate(d.x,hill(d.x)+30);cx.rotate(slope(d.x));cx.scale(1.5,1.5);dog(0,0,d.col,T,!!d.run,d.dir||1);cx.restore()}
  /* 새 */
  {const vw=W/cam.z,vh=H/cam.z;for(let i=0;i<3;i++){const px=cam.x+vw*0.7-((T*(50+i*14)+i*260)%(vw*1.5)),py=cam.y-vh*0.30-i*26+Math.sin(T*1.3+i)*14;bird(px,py,T,i,1.5)}
   for(let i=0;i<2;i++){const px=cam.x-vw*0.7+((T*(90+i*20)+i*400)%(vw*1.5)),py=hill(px)-150-i*40+Math.sin(T*2+i)*12;bird(px,py,T,i+5,2.1)}}
  if(R){
    R.trail.forEach((p,i)=>{cx.globalAlpha=0.08+i*0.03;sled(p.x,p.y,p.th,R.who);cx.globalAlpha=1});
    let ny=76;
    if(R.ph==='roll'){cx.save();cx.translate(R.x,R.y-28);cx.rotate(R.spin);cx.translate(0,24);rider(0,0,0,1,R.who,1,false,null,null,{gg:1});cx.restore();sled(R.x+50,hill(R.x+50),slope(R.x+50),R.who)}
    else if(R.ph==='sit'){sled(R.x+50,hill(R.x+50),slope(R.x+50),R.who);rider(R.x,R.y-2,slope(R.x),0,R.who,1,true,null,null,{gg:1});ny=R.dizzy?100:60}
    else{const th=R.ph==='air'?R.ang+R.spin:R.ang;sled(R.x,R.y,th,R.who);cx.save();cx.translate(R.x,R.y);cx.rotate(th);const zs=Math.max(1,0.6/G.cam.z)*1.35;rider(-4*zs,-8*zs,0,R.ph==='air'?R.tuck:0,R.who,1,true,null,null,{gg:1});cx.restore()}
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
  /* 속도 막대 */
  if(R&&(R.ph==='ride'||R.ph==='air')){const sv=R.ph==='air'?Math.hypot(R.vx,R.vy):R.v,bx=14,by=H*0.30,bh=H*0.30,f=Math.max(0,Math.min(1,sv/900));
    cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.roundRect(bx-4,by-26,40,bh+52,14);cx.fill();
    cx.fillStyle='#e5e9ef';cx.beginPath();cx.roundRect(bx+6,by,20,bh,10);cx.fill();
    const g=cx.createLinearGradient(0,by+bh,0,by);g.addColorStop(0,'#4DA3FF');g.addColorStop(0.6,'#F2A541');g.addColorStop(1,'#D9488B');
    cx.fillStyle=g;cx.beginPath();cx.roundRect(bx+6,by+bh*(1-f),20,bh*f,10);cx.fill();
    cx.font='900 15px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(Math.round(sv/10),bx+16,by-8);
    cx.font='600 10px "Noto Sans KR",sans-serif';cx.fillText('km/h',bx+16,by+bh+16);
    if(R.jh){cx.font='800 12px "Noto Sans KR",sans-serif';cx.fillStyle='#D9488B';cx.fillText('쭉~',bx+16,by+bh+30)}}
  /* 하늘 안내 */
  if(R&&R.ph==='air'&&R.who==='me'){
    const gx=W-74,gy2=150;let tl=0;{let x=R.x,y=R.y,vy=R.vy;while(tl<3){vy+=GA*0.01;x+=R.vx*0.01;y+=vy*0.01;tl+=0.01;if(y>=hill(x)&&vy>0)break}}R.tAll=Math.max(R.tAll&&R.bi===R.tbi?R.tAll:0,tl);R.tbi=R.bi;
    const turns=Math.floor((R.spin+0.15)/TAU),frac=Math.max(0,(R.spin/TAU)-Math.floor(R.spin/TAU)),need=R.held?((1-frac)*TAU)/FIN:0,late=R.held&&tl<need+0.12;
    cx.save();cx.fillStyle='rgba(255,255,255,.92)';cx.beginPath();cx.roundRect(gx-62,gy2-62,124,150,18);cx.fill();
    cx.lineWidth=10;cx.strokeStyle='#e5e9ef';cx.beginPath();cx.arc(gx,gy2-8,36,0,TAU);cx.stroke();
    cx.strokeStyle=R.held?'#B5307A':'#c9ced6';cx.beginPath();cx.arc(gx,gy2-8,36,-Math.PI/2,-Math.PI/2+frac*TAU);cx.stroke();
    cx.font='900 22px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(turns+'바퀴',gx,gy2);
    cx.font='800 13px "Noto Sans KR",sans-serif';const msg=!R.held&&R.spin<0.3?'🌀 누르면 빙글':R.held?(late?'이제 떼요!':'돌아가는 중'):'떼었어요 · 착지 준비';
    cx.fillStyle=late?'#D9480F':R.held?'#B5307A':'#E8692A';cx.fillText(msg,gx,gy2+46);
    cx.fillStyle='#e5e9ef';cx.beginPath();cx.roundRect(gx-48,gy2+58,96,10,5);cx.fill();
    cx.fillStyle=late?'#F08C00':'#4DA3FF';cx.beginPath();cx.roundRect(gx-48,gy2+58,96*Math.max(0,Math.min(1,tl/Math.max(0.3,R.tAll))),10,5);cx.fill();
    cx.font='600 11px "Noto Sans KR",sans-serif';cx.fillStyle='#667';cx.fillText('눈에 닿을 때까지',gx,gy2+82);cx.restore()}
}

let last=0;
function loop(t){let dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;if(G.slow>0){G.slow-=dt;dt*=0.4}if(G.shake>0)G.shake-=dt;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
