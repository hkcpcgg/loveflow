/* ★ 현재 버전 ▶ nori/play/bob/index.html 의 engine.js · v1.1 · 261221 · 끝 글을 놀이판 결과 카드 꼴(「내가 이겼어요」 · 「나 ○점」)로 맞춤 · v1.0 261220 · 스포츠 열째 「봅슬레이」(대표 15:32 「아주 훌륭해 · 박진감」 · 15:57 「다 한꺼번에 붙이고」 · 시안 아티팩트 v0.5 그대로)
   대표 말씀 차례: 14:45 옆 그림 아님 · 좌우로 휘는 얼음 길 · 터널 · 밀 때 헬멧 없음 / 14:59 · 15:00 상체 · 좌우로 힘씀 · 썰매 ≠ 헬멧 색 · 한 단추 = 왼 · 오 · 한 단추 = 스피드 / 15:31 다복 주황 / 15:32 실제 소리
   놀이: 썰매 뒤 · 위에서 보는 얼음 길(굽은 곳 일곱 · 터널 둘) · 왼쪽 단추 하나 = ◀ | ▶ 꺾기 · 오른쪽 🟡 = 출발 때 박자 맞춰 밀기 · 타면 꾹 = 몸 낮춰 빨리 · 벽에 쿵 = 느려짐(넘어지지 않음)
   소리: 러너 덜덜 · 굽은 곳 우르릉(왼/오) · 바람 · 터널 울림 · 착착 · 쿵 · 소 방울 · 벽 쿵 · 결승 브레이크 · 🎧 소리 들어 보기 판 · 상대 이름은 #opN 글 */

(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();
const TAU=Math.PI*2;
const ORDER=['me','db','me','db','me','db'];
let AC=null,muted=false;try{muted=localStorage.getItem('nori-bob-snd')==='0'}catch(e){}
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
/* 봅슬레이 v0.2: 썰매 뒤에서 보는 얼음 길 · 좌우로 휘며 내려감 · 터널 · ◀ ▶ 로 꺾기 */
const SEG=200,ROADW=1150,WALLH=900,CAMH=950,DEPTH=0.84,DRAW=170,BEAT=0.5;
const COL={ice:'#dff1fc',ice2:'#cfe8f9',line:'#9fcdee',wall:'#8fc3ea',wall2:'#b9dcf5',lip:'#ffffff',snow:'#fbfdff',snow2:'#eef6fc',tun:'#5b6b84',tun2:'#4c5a71'};
const S=[];let TRACKLEN=0,FIN=0;
function lastY(){return S.length?S[S.length-1].p2.y:0}
function addSeg(curve,y,o){const n=S.length;S.push({i:n,curve,tunnel:!!(o&&o.t),p1:{x:0,y:lastY(),z:n*SEG,sx:0,sy:0,sw:0,sc:0},p2:{x:0,y,z:(n+1)*SEG,sx:0,sy:0,sw:0,sc:0},spr:[],ci:o&&o.ci!=null?o.ci:-1})}
const ease=(a,b,p)=>a+(b-a)*((-Math.cos(p*Math.PI)/2)+0.5);
function road(enter,hold,leave,curve,dy,o){const y0=lastY(),y1=y0+dy,tot=enter+hold+leave;
  for(let n=0;n<enter;n++)addSeg(ease(0,curve,n/enter),ease(y0,y1,n/tot),o);
  for(let n=0;n<hold;n++)addSeg(curve,ease(y0,y1,(enter+n)/tot),o);
  for(let n=0;n<leave;n++)addSeg(ease(curve,0,n/leave),ease(y0,y1,(enter+hold+n)/tot),o)}
let CI=0;const CURV=[];
function bend(dir,len,amt,dy,tun){const ci=CI++,s0=S.length;road(25,len,25,dir*amt,dy,{ci,t:tun});CURV.push({ci,dir,s0,s1:S.length})}
/* 길: 출발 평지 › 내리막 · 굽은 곳 여덟(왼 · 오른 번갈아 · 둘은 터널) › 도착 마당 */
road(10,40,10,0,0);
road(20,40,20,0,-1800);
bend(1,60,4,-1600,false);
road(10,30,10,0,-1200);
bend(-1,70,5,-1600,false);
bend(1,50,4,-1200,true);
road(10,40,10,0,-1600);
bend(-1,80,6,-2000,false);
road(10,20,10,0,-800);
bend(1,60,5,-1500,true);
bend(-1,60,5,-1500,false);
road(10,30,10,0,-1400);
bend(1,90,6,-2000,false);
road(10,30,10,0,-900);
FIN=S.length*SEG;
road(20,140,20,0,0);
TRACKLEN=S.length*SEG;
const curveOf=z=>{const s=S[Math.max(0,Math.min(S.length-1,Math.floor(z/SEG)))];return s};
/* 곁 장식: 둥근 눈 나무 · 응원 친구 · 표지 · 강아지 */
const FCOL=[['#3E7CB1','#E04B4B'],['#F2A541','#3E7CB1'],['#8E5BB5','#F6E7A8'],['#E04B4B','#E8692A'],['#E8692A','#E04B4B'],['#5B4A8A','#F2A541'],['#D9488B','#3E7CB1']];
(function(){let k=0;
  for(let n=0;n<S.length;n++){const s=S[n];
    if(n%7===0&&!s.tunnel)s.spr.push({k:'tree',x:(n%14?-1:1)*(2.2+((n*37)%10)/10)});
    const fz=(n<60)||(n*SEG>FIN-6000)||(n%29===0);
    if(fz&&!s.tunnel&&n%3===0){const c=FCOL[k%FCOL.length];s.spr.push({k:'fan',x:(k%2?1:-1)*(1.28+((k*13)%5)/20),c,i:k,g:k%2});k++}}
  CURV.forEach(c=>{const n=Math.max(0,c.s0-30);S[n].spr.push({k:'sign',x:c.dir>0?1.35:-1.35,dir:c.dir,ci:c.ci})});
  const fs=Math.floor(FIN/SEG);S[fs].spr.push({k:'arch',x:0});for(let n=fs+4;n<fs+150;n+=2){const c=FCOL[n%FCOL.length];S[n].spr.push({k:'fan',x:(n%4?1:-1)*(1.3+((n*7)%6)/20),c,i:n,g:n%2})}S[fs+30].spr.push({k:'dog',x:-1.5,col:'#D9A441'});S[fs+44].spr.push({k:'dog',x:1.5,col:'#ffffff'});S[8].spr.push({k:'dog',x:-1.4,col:'#ffffff'});
})();
const TEAM={me:['#D9488B','#F2A541','#3E7CB1','#8E5BB5'],db:['#E8692A','#F2C14E','#E04B4B','#F39A5E']};
const sPush=()=>noise(0.12,300,150,1,0.2,'lowpass');
const sBump=()=>{noise(0.3,500,150,1,0.35,'lowpass');tone(160,0.15,0.2)};
const sSwish=()=>noise(0.5,1200,2600,1,0.12);
const sCheer=()=>{noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)};

/* ── 소리: 실제 봅슬레이를 본떠 지음 ──
   ① 얼음 위 날(러너) 미끄러지는 소리: 빠를수록 높고 크게 · 썰매가 덜덜 떨림(빠른 떨림)
   ② 굽은 곳 「천둥 같은 우르릉」: 낮은 울림 · 바깥 벽 쪽(왼/오)에서 크게
   ③ 바람: 아주 빠를 때 쉭
   ④ 터널: 울림(메아리)
   ⑤ 출발: 얼음 박는 신발 「착착」 · 올라탈 때 「쿵」 · 응원 소 방울 「딸랑딸랑」
   ⑥ 벽에 쿵 · 결승 브레이크 긁는 소리 */
const AE={on:false};
function aeInit(){const a=ac();if(!a||AE.on)return;AE.on=true;AE.a=a;
  const len=a.sampleRate*2,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b=0.97*b+0.03*w;d[i]=w*0.6+b*3}
  const src=a.createBufferSource();src.buffer=buf;src.loop=true;
  AE.master=a.createGain();AE.master.gain.value=muted?0:1;
  AE.dry=a.createGain();AE.dry.gain.value=1;AE.wet=a.createGain();AE.wet.gain.value=0;
  /* 메아리(터널) */
  const ir=a.createBuffer(2,a.sampleRate*1.4,a.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*Math.pow(1-i/x.length,2.6)}
  AE.conv=a.createConvolver();AE.conv.buffer=ir;
  AE.comp=a.createDynamicsCompressor();AE.comp.threshold.value=-14;AE.comp.ratio.value=4;AE.comp.connect(a.destination);
  AE.master.connect(AE.dry);AE.dry.connect(AE.comp);AE.master.connect(AE.conv);AE.conv.connect(AE.wet);AE.wet.connect(AE.comp);
  /* ① 러너 */
  AE.rf=a.createBiquadFilter();AE.rf.type='lowpass';AE.rf.frequency.value=300;AE.rf.Q.value=0.8;
  AE.rg=a.createGain();AE.rg.gain.value=0;AE.am=a.createGain();AE.am.gain.value=0.75;
  const lfo=a.createOscillator();lfo.frequency.value=22;const lg=a.createGain();lg.gain.value=0.25;lfo.connect(lg);lg.connect(AE.am.gain);lfo.start();AE.lfo=lfo;
  AE.hiss=a.createBiquadFilter();AE.hiss.type='bandpass';AE.hiss.frequency.value=3200;AE.hiss.Q.value=0.9;AE.hg=a.createGain();AE.hg.gain.value=0;
  /* ② 우르릉 */
  AE.uf=a.createBiquadFilter();AE.uf.type='lowpass';AE.uf.frequency.value=140;AE.ug=a.createGain();AE.ug.gain.value=0;
  /* ③ 바람 */
  AE.wf=a.createBiquadFilter();AE.wf.type='bandpass';AE.wf.frequency.value=900;AE.wf.Q.value=0.6;AE.wg=a.createGain();AE.wg.gain.value=0;
  AE.pan=a.createStereoPanner?a.createStereoPanner():a.createGain();
  src.connect(AE.rf);AE.rf.connect(AE.rg);AE.rg.connect(AE.am);AE.am.connect(AE.pan);
  src.connect(AE.hiss);AE.hiss.connect(AE.hg);AE.hg.connect(AE.am);
  src.connect(AE.uf);AE.uf.connect(AE.ug);AE.ug.connect(AE.pan);
  src.connect(AE.wf);AE.wf.connect(AE.wg);AE.wg.connect(AE.master);
  AE.pan.connect(AE.master);src.start();}
function aeSet(p,v,t){if(p)p.setTargetAtTime(v,AE.a.currentTime,t||0.08)}
function aeUpdate(R,dt){if(!AE.on)return;aeSet(AE.master.gain,muted?0:1,0.05);
  const ride=R&&(R.ph==='ride')&&R.v>50,sp=ride?Math.min(1,R.v/VMAX):0,seg=R?curveOf(R.z):null,cv=seg?Math.abs(seg.curve):0,tun=!!(seg&&seg.tunnel&&ride);
  aeSet(AE.rf.frequency,250+sp*1700);aeSet(AE.rg.gain,ride?0.10+sp*0.42:0);aeSet(AE.hg.gain,ride?sp*0.10:0);
  AE.lfo.frequency.setTargetAtTime(14+sp*26+Math.random()*4,AE.a.currentTime,0.05);
  aeSet(AE.ug.gain,ride?Math.min(1,cv/5)*(0.25+sp*0.9):0,0.15);aeSet(AE.uf.frequency,110+cv*25);
  aeSet(AE.wg.gain,ride?Math.max(0,sp-0.45)*0.35:0,0.2);
  if(AE.pan.pan)aeSet(AE.pan.pan,seg&&ride?Math.max(-0.8,Math.min(0.8,-(seg.curve/6)*0.8+R.x*0.3)):0,0.1);
  aeSet(AE.wet.gain,tun?0.55:0.06,0.2);aeSet(AE.dry.gain,tun?0.75:1,0.2);
  /* 응원 소 방울: 곁에 친구가 많을수록 자주 */
  if(R){let near=0;for(let n=0;n<45;n++){const q=S[Math.floor(R.z/SEG)+n];if(q)for(const sp2 of q.spr)if(sp2.k==='fan')near++}
    const rate=(R.ph==='push'?3.5:R.ph==='done'||R.fin?5:0)+near*0.35;if(Math.random()<rate*dt)cowbell(0.10+Math.random()*0.12,(Math.random()*2-1)*0.8)}}
function cowbell(vol,pan){const a=ac();if(!a||muted)return;const t0=a.currentTime,f0=480+Math.random()*160,out=a.createGain();out.gain.value=vol;
  let node=out;if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan||0;out.connect(p);node=p}node.connect(a.destination);
  const n=1+Math.floor(Math.random()*3);for(let k=0;k<n;k++){const ts=t0+k*0.11;
    for(const [m,v,d] of [[1,0.5,0.35],[1.483,0.35,0.25],[2.03,0.2,0.18],[2.74,0.12,0.1]]){const o=a.createOscillator(),g=a.createGain();o.type='square';o.frequency.value=f0*m;
      g.gain.setValueAtTime(0.0001,ts);g.gain.exponentialRampToValueAtTime(v*0.25,ts+0.004);g.gain.exponentialRampToValueAtTime(0.0001,ts+d);o.connect(g);g.connect(out);o.start(ts);o.stop(ts+d+0.05)}}}
function spikes(){noise(0.05,5000,2500,1.2,0.25,'highpass');setTimeout(()=>noise(0.05,5200,2600,1.2,0.22,'highpass'),110)}
function loadThump(){tone(90,0.25,0.4);noise(0.2,400,90,1,0.35,'lowpass');setTimeout(()=>{tone(80,0.2,0.3);noise(0.15,380,90,1,0.25,'lowpass')},140)}
function wallHit(){const a=ac();if(!a||muted)return;tone(70,0.3,0.5);noise(0.35,600,120,1,0.5,'lowpass');noise(0.18,2600,900,2,0.2,'bandpass')}
function brakeScrape(){noise(1.8,4200,1600,0.7,0.22,'bandpass');setTimeout(()=>noise(1.2,3000,900,0.7,0.15,'bandpass'),300)}
function finHorn(){const a=ac();if(!a||muted)return;for(const f of[392,494,587]){const o=a.createOscillator(),g=a.createGain();o.type='sawtooth';o.frequency.value=f;g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(0.06,a.currentTime+0.05);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+0.9);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+1)}}
/* 소리 들어 보기 판 */
document.head.insertAdjacentHTML('beforeend','<style>#board{min-width:0}#top{gap:6px}#sndT{pointer-events:auto;background:#fff;border:0;border-radius:20px;height:34px;width:36px;flex:none;padding:0;font:700 13px inherit;box-shadow:0 1px 4px #0002}#sndP{position:fixed;left:12px;right:12px;top:170px;background:#fffffff5;border-radius:16px;padding:12px;box-shadow:0 4px 18px #0003;display:none;z-index:9}#sndP b{display:block;font-size:15px;margin-bottom:8px;color:#1E3A5F}#sndP button{margin:3px;border:0;border-radius:14px;padding:9px 11px;background:#eef2f7;font:700 13px inherit;color:#1E3A5F}#sndP .x{background:#1E3A5F;color:#fff}</style>');
{const t=document.createElement('button');t.id='sndT';t.type='button';t.textContent='🎧';t.setAttribute('aria-label','소리 들어 보기');/* 시작 판과 끝 판의 글을 덮지 않게 그동안은 감춤(전수-12) */{const c=document.createElement('style');c.textContent='#pIntro:not(.hidden)~#sndT,#pEnd:not(.hidden)~#sndT{display:none!important}';document.head.appendChild(c)}bd.appendChild(t);t.style.cssText+=';position:absolute;right:10px;top:10px;z-index:5';if(getComputedStyle(bd).position==='static')bd.style.position='relative';
 const P=document.createElement('div');P.id='sndP';P.innerHTML='<b>🎧 봅슬레이 소리 들어 보기</b>'+[['slow','얼음 미끄럼 · 느리게'],['fast','얼음 미끄럼 · 빠르게(덜덜)'],['curve','굽은 곳 우르릉(왼→오)'],['tunnel','터널 울림'],['wind','바람 쉭'],['push','출발 착착 · 영차'],['load','올라타기 쿵'],['bell','응원 소 방울'],['wall','벽에 쿵'],['fin','결승 · 브레이크']].map(x=>'<button data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'<button class="x" data-k="close">닫기</button>';document.body.appendChild(P);
 t.onclick=()=>{ac();aeInit();P.style.display=P.style.display==='block'?'none':'block'};
 P.onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;ac();aeInit();if(k==='close'){P.style.display='none';return}demo(k)}}
let DEMO=null;
function demo(k){const fake={ph:'ride',v:0,z:0,x:0,fin:0};
  const run=(v,z,dur,tun,cv)=>{DEMO={R:{...fake,v,z},until:performance.now()+dur,cv,tun}};
  if(k==='slow')run(3500,SEG*80,2200);if(k==='fast')run(12500,SEG*80,2200);if(k==='wind')run(13000,SEG*80,2200);
  if(k==='curve'){const c=CURV.find(c=>!S[c.s0+30].tunnel);run(10000,(c.s0+30)*SEG,2600)}
  if(k==='tunnel'){const c=CURV.find(c=>S[c.s0+30].tunnel);run(10000,(c.s0+30)*SEG,2600)}
  if(k==='push'){for(let i=0;i<4;i++)setTimeout(()=>{spikes();sPush()},i*500);for(let i=0;i<6;i++)setTimeout(()=>cowbell(0.15,(Math.random()*2-1)*0.7),i*300)}
  if(k==='load')loadThump();if(k==='bell')for(let i=0;i<8;i++)setTimeout(()=>cowbell(0.18,(Math.random()*2-1)*0.8),i*220);
  if(k==='wall')wallHit();if(k==='fin'){finHorn();brakeScrape();for(let i=0;i<10;i++)setTimeout(()=>cowbell(0.16,(Math.random()*2-1)*0.8),i*180)}}

function newGame(go){G={turn:0,res:{me:[],db:[]},R:null,parts:[],cam:{z:1},clock:0,mood:null,cheer:null,sky:0};drawBoard();if(go)startTurn()}
function startTurn(){
  const who=ORDER[G.turn];G.mood=null;G.cheer=null;pop.textContent='';
  G.R={who,ph:'wait',t:0,z:0,x:0,v:0,steer:0,lean:0,tuck:false,time:0,good:0,bumps:0,clean:0,ciNow:-1,ciOk:true,shake:0,inSled:false,
       ai:who==='db'?{sk:0.55+Math.random()*0.35,lag:0}:null};
  drawBoard();
  const n=['첫째','둘째','셋째'][Math.floor(G.turn/2)];
  say((who==='me'?'우리 팀 ':OPN+' 팀 ')+n+' 봅슬레이',who==='me'?'동그라미가 닿을 때마다 「밀기」 버튼<br>타면 굽는 쪽으로 「왼쪽」 또는 「오른쪽」 버튼 · 「속도」 버튼':OPN+' 팀 차례예요 · 버튼을 보고 배워요');
  setGo();
  setTimeout(()=>{if(G.R&&G.R.ph==='wait'){G.R.ph='push';G.R.t=0;hideSay();setGo()}},1800);
}
const beatPh=R=>(R.t%BEAT)/BEAT;
function nextBend(R){return CURV.find(c=>c.s1*SEG>R.z)}
document.head.insertAdjacentHTML('beforeend','<style>#go{display:flex;padding:0;overflow:hidden}#go .h{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:0;font:800 19px inherit}#go .h+.h{border-left:2px solid #ffffff55}#go .h small{font-size:12px;font-weight:500;opacity:.85}#go .h.on{background:#0003}#go .h.now{animation:nw .4s infinite alternate}</style>');
function setGo(){const R=G.R;
  const half=(a,b,ca,cb,sa,sb)=>'<span class="h '+ca+'">'+a+'<small>'+sa+'</small></span><span class="h '+cb+'">'+b+'<small>'+sb+'</small></span>';
  const L=(c,inner)=>{go.className=c;go.innerHTML=inner},Rt=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'};
  if(!R){L('wait',half('◀ 왼쪽','오른쪽 ▶','','','',''));Rt('wait','속도','');return}
  const d=R.who==='db'?'db ':'';
  if(R.ph==='wait'){L(d+'wait',half('◀ 왼쪽','오른쪽 ▶','','','타면 누르기','타면 누르기'));Rt(d+'wait','밀기',R.who==='db'?OPN+' 팀 차례':'곧 출발');return}
  if(R.ph==='push'){const p=beatPh(R),near=p<0.12||p>0.88;L(d+'wait',half('◀ 왼쪽','오른쪽 ▶','','','타면 누르기','타면 누르기'));Rt(d+(R.pr>0?'on':near?'now':''),near?'지금 밀기!':'밀기','동그라미가 닿을 때');return}
  if(R.ph==='ride'){const nb=nextBend(R),seg=curveOf(R.z),soon=nb&&(nb.s0*SEG-R.z<4200||seg.ci===nb.ci);const want=soon?nb.dir:0;
    L(d,half('◀ 왼쪽','오른쪽 ▶',R.steer<0?'on':want<0?'now':'',R.steer>0?'on':want>0?'now':'',want<0?'지금 누르기':'누르고 있기',want>0?'지금 누르기':'누르고 있기'));
    Rt(d+(R.tuck?'on':''),R.tuck?'속도':'속도',R.tuck?'몸을 낮췄어요':'누르고 있기');return}
  L(d+'wait',half('◀ 왼쪽','오른쪽 ▶','','','',''));Rt(d+'wait','잠깐','다음 차례로');
}
function tapPush(R){const p=beatPh(R),off=Math.min(p,1-p);if(R.lastBeat===Math.round(R.t/BEAT))return;R.lastBeat=Math.round(R.t/BEAT);
  const good=off<0.14;R.v+=good?520:180;if(good)R.good++;R.pr=0.15;sPush();aeInit();if(R.who==='me'||Math.random()<0.6)spikes();popText(good?'영차!':'영…')}
let hold={l:false,r:false};
function applySteer(R){R.steer=(hold.r?1:0)-(hold.l?1:0)}
function pressL(v){if(v)ac();const R=G&&G.R;if(!R||R.who!=='me')return;hold.l=v;if(v)hold.r=false;applySteer(R);setGo()}
function pressR(v){if(v)ac();const R=G&&G.R;if(!R||R.who!=='me')return;hold.r=v;if(v)hold.l=false;applySteer(R);setGo()}
function pressJ(v){pressL(v)}
function pressS(v){if(v)ac();const R=G&&G.R;if(!R||R.who!=='me')return;if(R.ph==='push'){if(v)tapPush(R);return}R.tuck=v&&R.ph==='ride';setGo()}
window.pressJ=pressJ;window.pressS=pressS;window.pressL=pressL;window.pressR=pressR;
/* 왼쪽 단추 하나: 누른 자리(왼쪽 반 / 오른쪽 반)로 꺾음 · 누른 채 옆으로 밀어도 바뀜 */
function padSide(e){const r=go.getBoundingClientRect();return e.clientX<r.left+r.width/2?'l':'r'}
function padSet(e){const sd=padSide(e);if(sd==='l'){pressL(true)}else{pressR(true)}}
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);padSet(e)});
go.addEventListener('pointermove',e=>{if(e.buttons||e.pressure>0)padSet(e)});
const padOff=()=>{pressL(false);pressR(false)};go.addEventListener('pointerup',padOff);go.addEventListener('pointercancel',padOff);
sp.addEventListener('pointerdown',e=>{e.preventDefault();sp.setPointerCapture(e.pointerId);pressS(true)});
sp.addEventListener('pointerup',()=>pressS(false));sp.addEventListener('pointercancel',()=>pressS(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-bob-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{$('pEnd').classList.add('hidden');newGame(true)});
const VMAX=13000;
function step(dt){
  G.clock+=dt;const R=G.R;
  if(DEMO&&performance.now()<DEMO.until)aeUpdate(DEMO.R,dt);else{DEMO=null;aeUpdate(R,dt)}
  if(!R)return;
  if(R.pr>0)R.pr-=dt;if(R.shake>0)R.shake-=dt;
  if(R.ph==='push'){R.t+=dt;
    if(R.who==='db'){const p=beatPh(R),off=Math.min(p,1-p);if(off<0.03+(1-R.ai.sk)*0.15&&R.lastBeat!==Math.round(R.t/BEAT)&&Math.random()<0.95)tapPush(R)}
    R.v=Math.max(0,R.v-300*dt);R.z+=R.v*dt;
    if(G.frame%3===0)setGo();
    if(R.t>3.6){R.ph='ride';R.t=0;R.inSled=true;R.v=Math.max(R.v*2.2,2500);popText(R.good>=6?'완벽한 출발! · 쏙!':R.good>=4?'좋은 출발! · 쏙!':'출발! · 쏙!');aeInit();loadThump();setGo()}
  }else if(R.ph==='ride'){
    R.t+=dt;if(!R.fin)R.time+=dt;
    const seg=curveOf(R.z),dy=seg.p2.y-seg.p1.y,sp=R.v/VMAX;
    /* 다복 흉내 */
    if(R.who==='db'){const ahead=curveOf(R.z+SEG*(3+Math.round((1-R.ai.sk)*10)));let want=ahead.curve>0.5?1:ahead.curve<-0.5?-1:0;
      if(Math.abs(R.x)>0.35&&!want)want=R.x>0?-1:1;if(Math.random()<(1-R.ai.sk)*0.02)want=0;R.steer=want;R.tuck=Math.abs(seg.curve)<1.5&&!(Math.abs(ahead.curve)>3&&Math.random()<0.5)}
    /* 내리막은 빨라지고 · 굽은 곳은 바깥으로 밀림 · 꺾어서 버팀 */
    const tk=R.tuck&&!R.fin;R.v+=(-dy/SEG*12000-0.09*R.v*(R.fin?4:1)+(R.fin?0:tk?1500:500))*dt;R.v=Math.max(R.fin?0:1500,Math.min(tk?VMAX:Math.max(10000,R.v-1500*dt),R.v));
    R.x+=(-seg.curve*0.15*sp*(R.tuck?1.25:1)+R.steer*(1.0*sp+0.15))*dt; /* 굽은 곳은 바깥으로 · 꺾으면 버팀(꽉 꺾으면 가장 급한 곳도 버팀) */
    R.lean+=(R.steer-R.lean)*Math.min(1,dt*6);
    if(Math.abs(R.x)>0.75){R.v*=1-0.25*dt;if(G.frame%4===0)G.parts.push({sx:W/2+(R.x>0?60:-60),sy:H*0.78,vx:(R.x>0?1:-1)*80,vy:-60,l:0.35,s:3})}
    if(Math.abs(R.x)>1.05){R.x=Math.sign(R.x)*0.82;R.v*=0.6;R.bumps++;R.shake=0.4;G.shake=0.3;wallHit();popText('통! 벽에 쿵');if(seg.ci>=0)R.ciOk=false}
    if(seg.ci!==R.ciNow){if(R.ciNow>=0&&R.ciOk){R.clean++;popText('매끈!');G.cheer={who:R.who,t0:G.clock}}R.ciNow=seg.ci;R.ciOk=true}
    R.z+=R.v*dt;G.sky+=seg.curve*sp*dt*0.06;
    if(G.frame%3===0)setGo();
    if(R.z>FIN&&!R.fin){R.fin=1;const pts=Math.max(0,Math.round((40-R.time)*15))+R.clean*35+R.good*5;R.pts=pts;
      G.res[R.who].push({ok:true,score:pts});drawBoard();sCheer();finHorn();brakeScrape();G.mood={k:'yay',t0:G.clock,who:R.who};
      say((R.who==='me'?'도착! ':OPN+' 팀 도착! ')+R.time.toFixed(1)+'초 · '+pts+'점','매끈한 굽은 곳 '+R.clean+' / '+CURV.length+(R.bumps?' · 벽에 쿵 '+R.bumps+'번':''))}
    if(R.fin&&R.v<60){R.ph='done';R.t=0;setGo()}
    if(R.z>TRACKLEN-SEG*25){R.z=TRACKLEN-SEG*25;R.v=0}
  }else if(R.ph==='done'){R.t+=dt;if(G.frame%50===0)noise(1.0,1300+Math.random()*400,1500,0.8,0.08);if(R.t>3.5&&!R.nx){R.nx=1;nextTurn()}}
  for(const p of G.parts){p.sx+=p.vx*dt;p.sy+=p.vy*dt;p.vy+=200*dt;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
  hud.innerHTML=(R.ph==='push'?'출발 · 영차 '+R.good+'번':(R.ph==='ride'||R.ph==='done')?'⏱ '+R.time.toFixed(1)+'초<br><small style="font-size:13px">굽은 곳 '+Math.min(CURV.length,CURV.filter(c=>c.s1*SEG<R.z).length)+' / '+CURV.length+'</small>':'');
}
function nextTurn(){hideSay();G.turn++;hold={l:false,r:false};
  if(G.turn>=ORDER.length){const a=G.res.me.reduce((s,r)=>s+r.score,0),b=G.res.db.reduce((s,r)=>s+r.score,0);
    $('endTitle').textContent=a>b?'내가 이겼어요! 🛷':a===b?'비겼어요':'아쉽게 졌어요';
    document.getElementById('endSub').textContent='나 '+a+'점 · 상대 '+b+'점';
    $('pEnd').classList.remove('hidden');G.R=null;return}
  setTimeout(startTurn,300);
}
/* 투영 */
function proj(p,camX,camY,camZ){const x=p.x-camX,y=p.y-camY,z=p.z-camZ;p.cz=z;p.sc=DEPTH/z;p.sx=W/2+p.sc*x*W/2;p.sy=H*0.46-p.sc*y*W/2;p.sw=p.sc*ROADW*W/2}
function quad(c,x1,y1,x2,y2,x3,y3,x4,y4){cx.fillStyle=c;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.lineTo(x3,y3);cx.lineTo(x4,y4);cx.closePath();cx.fill()}
function breath(x,y,s,T,i){const ph=(T*0.8+i*0.29)%1.6;if(ph>1)return;cx.fillStyle='rgba(255,255,255,'+(0.75*(1-ph))+')';cx.beginPath();cx.arc(x+ph*14*s,y-ph*10*s,(4+ph*7)*s,0,TAU);cx.fill()}
const SLED={me:{body:'#22406a',dark:'#152a47',stripe:'#D9488B'},db:{body:'#8E3F12',dark:'#5E2A0C',stripe:'#F39A5E'}};
const SUIT={me:'#f4f0fa',db:'#FFF4EA'};
/* 썰매를 뒤 · 위에서 봄: 멀리 좁고(앞코) 가까이 넓음 · 넷이 한 줄로 앉아 양손으로 옆을 잡고 기울임 */
function sledBack(x,y,s,tilt,who,inS,T,lean,eff){cx.save();cx.translate(x,y);cx.rotate(tilt);cx.scale(s,s);
  const C=SLED[who],cols=TEAM[who],TOP=-150,NW=72,FW=34,lerp=(a,b,t)=>a+(b-a)*t;
  const ex=t=>lerp(FW,NW,t),ey=t=>lerp(TOP,0,t);
  /* 몸통(바깥) */
  cx.fillStyle=C.body;cx.beginPath();cx.moveTo(-ex(0),ey(0)+10);cx.quadraticCurveTo(0,TOP-34,ex(0),ey(0)+10);cx.lineTo(ex(1)+6,-6);cx.quadraticCurveTo(ex(1)+8,14,ex(1)-10,16);cx.lineTo(-ex(1)+10,16);cx.quadraticCurveTo(-ex(1)-8,14,-ex(1)-6,-6);cx.closePath();cx.fill();
  /* 안쪽(타는 자리) */
  cx.fillStyle=C.dark;cx.beginPath();cx.moveTo(-ex(0.08)+8,ey(0.08));cx.lineTo(ex(0.08)-8,ey(0.08));cx.lineTo(ex(0.95)-10,ey(0.95));cx.lineTo(-ex(0.95)+10,ey(0.95));cx.closePath();cx.fill();
  /* 옆 줄무늬 */
  cx.strokeStyle=C.stripe;cx.lineWidth=6;cx.lineCap='round';for(const sd of[-1,1]){cx.beginPath();cx.moveTo(sd*ex(0.05),ey(0.05));cx.lineTo(sd*(ex(1)+2),ey(1)-4);cx.stroke()}
  if(inS){for(let i=0;i<4;i++){const t=0.2+i*0.22,w=lerp(FW,NW,t)*0.95,yy=ey(t),rx=lean*(1-t)*10;riderTop(rx,yy,w,cols[i],SUIT[who],lean,eff,T,i,ex(t))}}
  /* 뒤판 */
  cx.fillStyle=C.body;cx.beginPath();cx.roundRect(-ex(1)+4,-14,2*ex(1)-8,30,12);cx.fill();
  cx.fillStyle='#fff';cx.font='900 16px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillText(who==='me'?'우리':OPN,0,8);
  cx.strokeStyle='#8a95a5';cx.lineWidth=5;cx.beginPath();cx.moveTo(-ex(1)+10,18);cx.lineTo(-ex(1)+10,24);cx.moveTo(ex(1)-10,18);cx.lineTo(ex(1)-10,24);cx.stroke();
  cx.restore()}
function riderTop(x,y,w,helm,suit,lean,eff,T,i,rail){ /* 위 · 뒤에서 본 앉은 사람: 어깨 · 두 팔(옆 잡기) · 헬멧 */
  cx.save();cx.translate(x,y);const lx=lean*w*0.18+Math.sin(T*16+i)*eff*1.5;
  cx.strokeStyle=suit;cx.lineWidth=w*0.2;cx.lineCap='round';
  for(const sd of[-1,1]){const pull=sd*lean>0?0.15:-0.1;cx.beginPath();cx.moveTo(lx+sd*w*0.5,-w*0.1);cx.lineTo(sd*(rail-6),w*(0.15+pull));cx.stroke()}
  cx.fillStyle=suit;cx.beginPath();cx.ellipse(lx,-w*0.05,w*0.62,w*0.3,lean*0.15,0,TAU);cx.fill();
  cx.fillStyle=helm;cx.fillRect(lx-w*0.07,-w*0.3,w*0.14,w*0.5);
  cx.fillStyle=helm;cx.beginPath();cx.arc(lx*1.2,-w*0.42,w*0.36,0,TAU);cx.fill();
  cx.fillStyle='#ffffff77';cx.beginPath();cx.ellipse(lx*1.2-w*0.12,-w*0.56,w*0.12,w*0.07,-0.5,0,TAU);cx.fill();
  cx.restore()}
function pusher(x,y,s,col,ph,i){cx.save();cx.translate(x,y);cx.scale(s,s);const b=Math.abs(Math.sin(ph))*6,lg=Math.sin(ph)*10;
  cx.strokeStyle='#2B3A55';cx.lineWidth=9;cx.lineCap='round';cx.beginPath();cx.moveTo(-7,-30);cx.lineTo(-7+lg*0.3,-4-b);cx.moveTo(7,-30);cx.lineTo(7-lg*0.3,-4-(6-b));cx.stroke();
  cx.fillStyle=col;cx.beginPath();cx.roundRect(-15,-70-b*0.5,30,42,12);cx.fill();
  cx.strokeStyle=col;cx.lineWidth=8;cx.beginPath();cx.moveTo(-12,-60);cx.lineTo(-18,-80);cx.moveTo(12,-60);cx.lineTo(18,-80);cx.stroke();
  cx.fillStyle=col;cx.beginPath();cx.arc(0,-84-b*0.5,13,0,TAU);cx.fill();cx.fillStyle='#ffffff55';cx.fillRect(-2,-95-b*0.5,4,12);cx.restore()}
function draw(){
  const R=G.R;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8fc7f0');sky.addColorStop(0.5,'#dfeefa');sky.addColorStop(1,'#f5fbff');cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.14,22,0,TAU);cx.fill();
  /* 먼 눈 산(굽으면 옆으로 흐름) */
  const so=G.sky*W*4;cx.fillStyle='#e3effa';cx.beginPath();cx.moveTo(0,H*0.5);for(let i=0;i<=W;i+=6){const wx=i+so;cx.lineTo(i,H*0.34+28*Math.sin(wx*0.012)+16*Math.sin(wx*0.031))}cx.lineTo(W,H*0.5);cx.fill();
  cx.fillStyle='#d2e6f6';cx.beginPath();cx.moveTo(0,H*0.5);for(let i=0;i<=W;i+=6){const wx=i+so*1.6;cx.lineTo(i,H*0.40+20*Math.sin(wx*0.02+1))}cx.lineTo(W,H*0.5);cx.fill();
  cx.fillStyle=COL.snow;cx.fillRect(0,H*0.46,W,H);
  if(!R)return;
  const sh=G.shake>0?(Math.random()-0.5)*G.shake*30:0;cx.save();cx.translate(sh,0);
  const T=G.clock;
  /* 길 그리기(먼 곳부터 가까운 곳으로 · 가까운 것이 덮음 → 뒤에서부터 칠하려고 먼저 투영) */
  const base=curveOf(R.z),bp=(R.z%SEG)/SEG,camY=base.p1.y+(base.p2.y-base.p1.y)*bp+CAMH;
  let x=0,dx=-(base.curve*bp);const list=[];let maxy=H;
  for(let n=0;n<DRAW;n++){const s=S[base.i+n];if(!s)break;
    proj(s.p1,R.x*ROADW-x,camY,R.z-SEG*0.9);proj(s.p2,R.x*ROADW-x-dx,camY,R.z-SEG*0.9);x+=dx;dx+=s.curve;
    s.clip=maxy;if(s.p1.cz<=DEPTH||s.p2.sy>=s.p1.sy||s.p2.sy>=maxy){s.vis=false;continue}s.vis=true;list.push(s);maxy=s.p2.sy}
  for(let k=list.length-1;k>=0;k--){const s=list[k],a=s.p1,b=s.p2,alt=Math.floor(s.i/3)%2;
    const wa=a.sc*WALLH*W/2,wb=b.sc*WALLH*W/2,bank=s.curve*0.06;
    /* 바깥 눈 */
    quad(alt?COL.snow:COL.snow2,0,a.sy,W,a.sy,W,b.sy,0,b.sy);
    /* 둥근 얼음 벽(아래 둥근 둑 + 위 벽) · 굽은 곳 바깥 벽은 더 높게 */
    for(const sd of[-1,1]){const hiA=wa*(1+Math.max(0,sd*s.curve)*0.07),hiB=wb*(1+Math.max(0,sd*s.curve)*0.07);
      const ax=a.sx+sd*a.sw,bx=b.sx+sd*b.sw;
      quad(alt?COL.wall2:COL.wall,ax,a.sy,ax+sd*a.sw*0.12,a.sy-hiA*0.45,bx+sd*b.sw*0.12,b.sy-hiB*0.45,bx,b.sy);
      quad(alt?COL.wall:COL.wall2,ax+sd*a.sw*0.12,a.sy-hiA*0.45,ax+sd*a.sw*0.16,a.sy-hiA,bx+sd*b.sw*0.16,b.sy-hiB,bx+sd*b.sw*0.12,b.sy-hiB*0.45);
      quad(COL.lip,ax+sd*a.sw*0.16,a.sy-hiA,ax+sd*a.sw*0.22,a.sy-hiA*1.03,bx+sd*b.sw*0.22,b.sy-hiB*1.03,bx+sd*b.sw*0.16,b.sy-hiB)}
    /* 얼음 바닥 · 가운데 줄 */
    quad(alt?COL.ice:COL.ice2,a.sx-a.sw,a.sy,a.sx+a.sw,a.sy,b.sx+b.sw,b.sy,b.sx-b.sw,b.sy);
    if(Math.abs(s.i-Math.floor(FIN/SEG))<=1){const n=10;for(let q=0;q<n;q++){const u0=-1+2*q/n,u1=-1+2*(q+1)/n;quad((q+s.i)%2?'#1E3A5F':'#ffffff',a.sx+a.sw*u0,a.sy,a.sx+a.sw*u1,a.sy,b.sx+b.sw*u1,b.sy,b.sx+b.sw*u0,b.sy)}}
    if(alt)quad(COL.line,a.sx-a.sw*0.02,a.sy,a.sx+a.sw*0.02,a.sy,b.sx+b.sw*0.02,b.sy,b.sx-b.sw*0.02,b.sy);
    /* 터널: 둥근 지붕 */
    if(s.tunnel){const ta=a.sw*1.25,tb=b.sw*1.25;cx.fillStyle=alt?COL.tun:COL.tun2;cx.beginPath();
      cx.moveTo(a.sx-a.sw*1.16,a.sy-wa);cx.ellipse(a.sx,a.sy-wa,ta,ta*0.55,0,Math.PI,0);cx.lineTo(b.sx+b.sw*1.16,b.sy-wb);cx.ellipse(b.sx,b.sy-wb,tb,tb*0.55,0,0,Math.PI,true);cx.closePath();cx.fill();
      if(s.i%6===0){cx.fillStyle='#ffe38a';cx.beginPath();cx.arc(a.sx,a.sy-wa-ta*0.5,Math.max(1.5,a.sc*90*W/2/60),0,TAU);cx.fill()}}
  }
  /* 곁 장식(먼 것부터) */
  for(let k=list.length-1;k>=0;k--){const s=list[k],a=s.p1;for(const sp of s.spr){const sx=a.sx+a.sw*sp.x,sy=a.sy-(Math.abs(sp.x)>1?a.sc*WALLH*W/2*1.03:0),sc=a.sc*W/2;
      if(sp.k==='tree'){const r=sc*260;if(r<2)continue;cx.fillStyle='#7a5230';cx.fillRect(sx-r*0.12,sy-r*1.2,r*0.24,r*1.2);cx.fillStyle='#5e9e78';cx.beginPath();cx.arc(sx,sy-r*1.55,r*0.8,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(sx,sy-r*2.1,r*0.5,r*0.22,0,0,TAU);cx.fill()}
      else if(sp.k==='fan'){const f=sc*5.2;if(f<0.15)continue;const m=(G.mood&&G.mood.k==='yay')||true?(sp.i%3===0?'clap':'yay'):'';
        cx.save();cx.translate(sx,sy);cx.scale(f,f);fan(0,0,sp.c[0],sp.c[1],sp.g,T,m,sp.i);cx.restore();if(f>0.5)breath(sx+8*f,sy-58*f,f,T,sp.i);
        if(f>0.45){const ph=(T*0.9+sp.i*0.37)%2;if(ph<1){const ws=R.fin?['잘했어!','최고!','짝짝짝!']:R.ph==='push'?['영차!','밀어라!','힘내!']:R.shake>0?['괜찮아!','힘내!']:['달려!','빨리!','와아!','힘내!'],w=ws[(sp.i+Math.floor(T*0.9+sp.i*0.37))%ws.length];
          cx.font='800 '+Math.round(Math.min(18,13*f))+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.globalAlpha=Math.min(1,(1-ph)*2.5);const tw=cx.measureText(w).width+12,yy=sy-100*f-ph*12;
          cx.fillStyle='#fff';cx.beginPath();cx.roundRect(sx-tw/2,yy-16,tw,22,10);cx.fill();cx.fillStyle=R.who==='db'?'#E8692A':'#D9488B';cx.fillText(w,sx,yy);cx.globalAlpha=1}}}
      else if(sp.k==='sign'){const w2=sc*900,h2=w2*0.42;if(w2<6)continue;const now=R.ph==='ride'&&nextBend(R)&&nextBend(R).ci===sp.ci;
        cx.fillStyle=now?'rgba(255,210,63,'+(0.75+0.25*Math.sin(T*8))+')':'#ffffff';cx.beginPath();cx.roundRect(sx-w2/2,sy-h2*2.2,w2,h2,h2/2);cx.fill();
        cx.fillStyle='#B5307A';cx.font='900 '+Math.round(h2*0.62)+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillText(sp.dir<0?'◀ 왼쪽':'오른쪽 ▶',sx,sy-h2*2.2+h2*0.72)}
      else if(sp.k==='dog'){const f=sc*7;if(f<0.12)continue;cx.save();cx.translate(sx,sy);cx.scale(f*(sp.x>0?-1:1),f);dog(0,0,sp.col,T,true,1);cx.restore()}
      else if(sp.k==='arch'){const w2=a.sw*2.6,h2=a.sc*WALLH*W/2*2.2;cx.strokeStyle='#B5307A';cx.lineWidth=Math.max(3,w2*0.04);cx.beginPath();cx.moveTo(sx-w2/2,a.sy);cx.lineTo(sx-w2/2,a.sy-h2);cx.quadraticCurveTo(sx,a.sy-h2*1.35,sx+w2/2,a.sy-h2);cx.lineTo(sx+w2/2,a.sy);cx.stroke();
        cx.fillStyle='#B5307A';cx.font='900 '+Math.round(Math.max(10,w2*0.07))+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillText('🏁 도착',sx,a.sy-h2*1.1)}}}
  /* 새(화면 위를 가로질러) */
  for(let i=0;i<4;i++){const px=((T*(40+i*12)+i*170)%(W+120))-60,py=H*0.12+i*16+Math.sin(T*1.4+i)*8;bird(px,py,T,i,1.1+i*0.15)}
  /* 출발 때 옆에서 따라 뛰는 강아지 */
  if(R.ph==='push'||(R.ph==='ride'&&R.t<2.5)){const dx=W*0.18+Math.sin(T*3)*6;cx.save();cx.translate(dx,H-150);cx.scale(1.5,1.5);dog(0,0,'#ffffff',T,true,1);cx.restore()}
  /* 썰매 · 미는 넷 */
  {const tilt=R.lean*0.12+(Math.abs(R.x)>0.72?Math.sign(R.x)*0.25:0)+(R.shake>0?(Math.random()-0.5)*0.1:0),s=Math.min(1.15,W/380),sy=H-118;
    if(R.ph==="wait"||R.ph==="push"){sledBack(W/2,sy-62*s,s*0.95,0,R.who,false,T,0,0);
      const cols=TEAM[R.who];for(let i=0;i<4;i++){const px=W/2+(i-1.5)*40*s,ph=R.ph==="push"?R.t*14+i*1.4:0;pusher(px,sy+30*s,s*0.62,cols[i],ph,i)}}
    else{sledBack(W/2,sy,s,tilt,R.who,true,T,R.lean,Math.abs(R.steer)+(R.tuck?0.6:0));
      if(R.v>3000&&G.frame%2===0)G.parts.push({sx:W/2+(Math.random()-0.5)*80*s,sy:sy+6,vx:(Math.random()-0.5)*120,vy:40,l:0.3,s:2.5})}
    const nm=R.who==='me'?'우리 팀':OPN+' 팀';cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(nm).width+18,ny=sy-(R.inSled?200:250)*s;
    cx.fillStyle=R.who==='me'?'#D9488B':'#E8692A';cx.beginPath();cx.roundRect(W/2-tw/2,ny-17,tw,24,12);cx.fill();cx.beginPath();cx.moveTo(W/2-6,ny+7);cx.bezierCurveTo(W/2-3,ny+16,W/2+3,ny+16,W/2+6,ny+7);cx.fill();cx.fillStyle='#fff';cx.fillText(nm,W/2,ny+1)}
  for(const p of G.parts){cx.fillStyle='#ffffff';cx.globalAlpha=Math.min(1,p.l*2);cx.beginPath();cx.arc(p.sx,p.sy,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
  /* 출발 박자 동그라미 */
  if(R.ph==='push'){const p=beatPh(R),cxp=W/2,cyp=H*0.5,r=60*(1-p)+18;cx.strokeStyle='rgba(181,48,122,.9)';cx.lineWidth=6;cx.beginPath();cx.arc(cxp,cyp,r,0,TAU);cx.stroke();
    cx.fillStyle=(p<0.12||p>0.88)?'#FFD23F':'#ffffffcc';cx.beginPath();cx.arc(cxp,cyp,18,0,TAU);cx.fill();cx.font='900 14px "Noto Sans KR",sans-serif';cx.fillStyle='#1E3A5F';cx.textAlign='center';cx.fillText('지금',cxp,cyp+5)}
  /* 속도 막대 */
  {const f=Math.max(0,Math.min(1,R.v/VMAX)),bx=14,by=H*0.30,bh=H*0.28;cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.roundRect(bx-4,by-26,40,bh+52,14);cx.fill();
    cx.fillStyle='#e5e9ef';cx.beginPath();cx.roundRect(bx+6,by,20,bh,10);cx.fill();const g=cx.createLinearGradient(0,by+bh,0,by);g.addColorStop(0,'#4DA3FF');g.addColorStop(0.6,'#F2A541');g.addColorStop(1,'#D9488B');
    cx.fillStyle=g;cx.beginPath();cx.roundRect(bx+6,by+bh*(1-f),20,bh*f,10);cx.fill();cx.font='900 15px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(Math.round(R.v/75),bx+16,by-8);
    cx.font='600 10px "Noto Sans KR",sans-serif';cx.fillText('km/h',bx+16,by+bh+16)}
  /* 벽에 가까우면 가장자리 빨갛게 */
  if(R.ph==='ride'&&Math.abs(R.x)>0.6){const a=Math.min(0.45,(Math.abs(R.x)-0.6)*1.5);const g=cx.createLinearGradient(R.x>0?W:0,0,R.x>0?W-90:90,0);g.addColorStop(0,'rgba(224,75,75,'+a+')');g.addColorStop(1,'rgba(224,75,75,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
}


let last=0;
function loop(t){let dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G){G.frame=(G.frame||0)+1;if(G.slow>0){G.slow-=dt;dt*=0.4}if(G.shake>0)G.shake-=dt;step(dt);draw()}requestAnimationFrame(loop)}
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
