/* ★ 현재 버전 ▶ nori/play/kite/engine.js · v1.0 · 261219 · 연날리기 · 연싸움(대표 09:58 「박진감 있다 · 재밌네 · 올리고」 · 시안 아티팩트 v0.5 그대로)
   (이전) 시안 v0.5 · 261219 09:30
   대표 09:20 「시간이 있는 거야? 하다가 말고 끝나 · 더 늘려 · 있으면 어디에 표시가 돼야지」 → 한 판 2분(120초) · 위에 큰 시계 「⏱ 1분 52초」 + 줄어드는 막대 · 30초 · 10초 남으면 알림 · 끝나면 「시간 끝」
   대표 09:20 「휙 잡아당기면 원하는 방향으로 가는 맛이 있어야 · 너무 안 가」 → 감기를 누르는 순간 0.45초 휙(1.8배) · 고개 돌리기 빠르게(손가락 40px면 다 돎) · 옆으로 가는 힘 1.7 → 2.8 · 관성
   (이전) v0.4 · 261219 09:00 · 그때 그 놀이 · 시안(대표 OK 전)
   대표 12/19 08:38 「어떻게 해야 끊기는지 · 얼마나 계속해야 하는지 · 상대가 지금 뭘 하는지 보여 줘야 피하든 말든 · 애들이 추워 보여 바람막이 볏짚 · 둘 사이가 너무 멀어」
   → 줄이 걸리면 위에 「줄 싸움」 판: 나 · 상대가 지금 푸는지 감는지 멈췄는지 · 누구 줄이 닳는지 · 끊길 때까지 몇 초 · 빠져나오는 법
   → 연 옆에 늘 「푸는 중 · 감는 중 · 멈춤」 말풍선 · 아이들 솜옷 · 털모자 · 목도리 · 벙어리장갑 · 양옆 볏짚 더미 · 둘 사이 좁힘(0.36 · 0.64)
   (이전) v0.3 · 261218 21:55 · 그때 그 놀이 · 시안(대표 OK 전)
   대표 21:39 「좌우로 움직일 때 빨리 풀고 감고 해야 하는 거 아니야 · 나만 끊어져 · 끝났는데 다복 숫자가 움직여 · 더 리얼하게」
   → 하늘을 누르고 있으면 연이 그쪽으로 고개를 돌림(실제로 옮겨 가지는 않음) · 감기 꾹 = 고개 쪽으로 쌩 달려감 · 풀기 꾹 = 고개가 흔들리며 바람 따라 높이
   → 줄이 걸리면 「움직이는 줄이 가만히 있는 줄을 끊음」(풀든 감든 빠른 쪽이 이김 · 높은 연 1.3배) · 다복은 걸렸을 때 가끔 멈칫함
   → 판이 끝나면 숫자 멈춤 · 남은 연은 천천히 떠 있음
   (이전) v0.2 · 261218 20:50
   대표 20:31 「움직임이 제한적 · 어디에 힘을 줘야 할지 모름 · 감기 단추가 있어야」 → 아래 단추 둘(풀기 · 감기) + 하늘을 끌면 연이 손가락을 따라감.
   풀기 꾹 = 줄이 풀려 연이 높이 · 멀리 / 감기 꾹 = 줄을 당김(연이 바람을 받아 섬) · 둘 다 안 누르면 줄 길이 그대로.
   두 줄이 엇갈리면 「걸렸다! 감기 꾹!」 · 감기를 누르는 쪽이 상대 줄을 닳게 함(풀기는 조금) · 더 높은 연 1.5배 · 끊기면 「툭!」.
   처음 8초 띄우는 때 · 60초 안에 못 끊으면 그때 높은 쪽 · 감기를 안 해 연이 처져 땅에 닿으면 짐.
   (이전) v0.1 · 화면을 꾹 = 감기 · 떼면 풀림 · 옆으로 밀기 */
(function(){
var $=function(i){return document.getElementById(i);};
var cv=$('cv'),cx=cv.getContext('2d'),bd=$('board'),W=0,H=0,GY=0,PPM=1,DPR=Math.min(2,window.devicePixelRatio||1);
var RD=Math.PI/180,LMIN=12,LMAX=125,TLIM=120,TUP=8;
function size(){var r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(DPR,0,0,DPR,0,0);GY=H*.9;PPM=(GY-74)/LMAX;}
/* 소리 */
var AC=null,SND=true,WN=null;try{SND=localStorage.getItem('nori-kite-snd')!=='0';}catch(e){}
function ac(){if(!SND)return null;if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function knock(f,v,d,ty){var a=ac();if(!a)return;var t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type=ty||'triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02);}
function noise(fq,q,v,d){var a=ac();if(!a)return;var t=a.currentTime,n=Math.floor(a.sampleRate*d),b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(var i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=fq;f.Q.value=q;g.gain.value=v;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);}
function windOn(){var a=ac();if(!a||WN)return;var n=a.sampleRate*2,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0),l=0;for(var i=0;i<n;i++){l=(l+.02*(Math.random()*2-1))/1.02;c[i]=l*3.5;}var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;s.loop=true;f.type='lowpass';f.frequency.value=500;g.gain.value=0;s.connect(f);f.connect(g);g.connect(a.destination);s.start();WN={g:g,f:f};}
function windSet(w){if(!WN||!AC)return;var t=AC.currentTime;WN.g.gain.setTargetAtTime(SND&&run?.05+w*.09:0,t,.3);WN.f.frequency.setTargetAtTime(300+w*500,t,.3);}
function snap(){knock(1500,.3,.25,'sawtooth');noise(2500,2,.3,.15);setTimeout(function(){knock(300,.15,.3);},120);}
function tada(win){if(!ac())return;(win?[523,659,784,1047]:[392,349,330,262]).forEach(function(f,k){setTimeout(function(){knock(f,.18,.35);},k*150);});}
function buzz(ms){try{if(navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
function paintSnd(){$('snd').textContent=SND?'소리 켬':'소리 끔';}
$('snd').onclick=function(){SND=!SND;try{localStorage.setItem('nori-kite-snd',SND?'1':'0');}catch(e){}paintSnd();if(SND){knock(620,.15,.1);windOn();}windSet(wind);};paintSnd();
/* 상태 · act: 1 감기 · -1 풀기 · 0 그대로 */
var mode='cpu',run=false,over=false,T=0,wind=.9,wdir=1,wph=[0,0,0],lull=0,P=[],last=0,demo=true,streaks=[],clouds=[],dog={x:.5,j:0,run:0},endTimer=0,warnT=[0,0],cross=null,wasCross=false,rubT=0,result=null;
function mk(k){return {k:k,L:30,e:40,s:0,tilt:0,vs:0,kick:0,act:0,btn:0,str:100,h:0,dL:0,kx:0,ky:0,a:0,cut:false,fell:false,fx:0,fy:0,vx:0,vy:0,rot:0,reel:0,click:0,ptr:null,tx:null,best:0,ct:0};}
function ax(p){return p.k===0?W*.36:W*.64;}
var cpu={t:0,act:0,aim:0};
function reset(){frozen=false;said30=false;said10=false;P=[mk(0),mk(1)];T=0;over=false;result=null;wdir=Math.random()<.5?1:-1;wph=[Math.random()*6,Math.random()*6,Math.random()*6];lull=0;dog={x:.5,j:0,run:0};endTimer=0;cpu.t=0;cpu.act=0;cross=null;wasCross=false;place();ui();}
function windAt(t){var w=.92+.32*Math.sin(t*.55+wph[0])+.18*Math.sin(t*1.7+wph[1]);if(lull>0)w*=.4;return Math.max(.22,Math.min(1.5,w));}
function base(p){return wdir*(90-p.e)*.8*RD;}
function place(){P.forEach(function(p){var a=base(p)+p.s;a=Math.max(-1.3,Math.min(1.3,a));var A=ax(p),x=A+Math.sin(a)*p.L*PPM;
  if(x<20){x=20;a=Math.asin(Math.max(-1,Math.min(1,(x-A)/(p.L*PPM))));p.s=a-base(p);}if(x>W-20){x=W-20;a=Math.asin(Math.max(-1,Math.min(1,(x-A)/(p.L*PPM))));p.s=a-base(p);}
  var y=GY-34-Math.cos(a)*p.L*PPM;if(!p.cut&&!p.fell){p.kx=x;p.ky=y;}p.a=a;p.h=Math.max(0,(GY-34-y)/PPM);});}
function crossPt(){var a=P[0],b=P[1];if(a.cut||b.cut||a.fell||b.fell)return null;var x1=ax(a),y1=GY-34,x2=a.kx,y2=a.ky,x3=ax(b),y3=GY-34,x4=b.kx,y4=b.ky;
  var d=(x1-x2)*(y3-y4)-(y1-y2)*(x3-x4);if(Math.abs(d)<1e-6)return null;var t=((x1-x3)*(y3-y4)-(y1-y3)*(x3-x4))/d,u=-((x1-x2)*(y1-y3)-(y1-y2)*(x1-x3))/d;
  if(t>.06&&t<.98&&u>.06&&u<.98)return {x:x1+t*(x2-x1),y:y1+t*(y2-y1)};return null;}
function steer(p,dt,act){var want=p.tx==null?0:Math.max(-1,Math.min(1,(p.tx-p.kx)/40));p.tilt+=(want-p.tilt)*Math.min(1,dt*(p.tx==null?1.5:9));
  if(p.kick>0)p.kick-=dt;var k=70/Math.max(30,p.L),tg=p.tilt*k*(act===1?2.8*(p.kick>0?1.8:1):act===-1?.35:.12);
  p.vs=(p.vs||0)+(tg-(p.vs||0))*Math.min(1,dt*(act===1?7:3));p.s+=p.vs*dt;
  if(act===-1)p.s*=1-dt*.45;else if(act===0)p.s*=1-dt*.06;}
function step(dt){T+=dt;wind=windAt(T);if(lull>0)lull-=dt;else if(run&&T>TUP&&Math.random()<dt*.04)lull=2.5+Math.random()*2;
  if(mode==='cpu'&&run&&!over)think(dt);
  P.forEach(function(p){if(p.cut||p.fell){p.vy+=(p.cut?-6:40)*dt*.3;p.fx+=p.vx*dt;p.fy+=p.vy*dt;p.rot+=dt*(p.cut?3:6);return;}
    var Lo=p.L,live=run&&!over,act=live?p.act:0;
    var lift=wind*(act===1?1.4:act===-1?.8:.95),eT=8+62*Math.min(1,lift)-(lift<.5?(.5-lift)*70:0);eT=Math.max(3,Math.min(72,eT));if(!live)eT=Math.max(eT,40);
    p.e+=(eT-p.e)*Math.min(1,dt*1.1);
    if(act===1)p.L=Math.max(LMIN,p.L-12*dt);else if(act===-1)p.L=Math.min(LMAX,p.L+(8+wind*8)*dt);
    p.dL=Math.abs(p.L-Lo)/Math.max(dt,1e-4);
    steer(p,dt,act);
    p.reel+=(p.L-Lo)*.6;if(act!==0&&p.dL>.5){p.click+=dt;if(p.click>.08){p.click=0;knock(act===1?1200:800,.04,.025,'square');}}
    if(live&&p.e<15){warnT[p.k]+=dt;if(warnT[p.k]>.2&&(mode==='two'||p.k===0)){warnT[p.k]=-3;toast((mode==='two'?nm(p.k)+' · ':'')+'연이 처져요 · 감기 버튼 누르기');}}
    if(live&&p.e<7){p.fell=true;p.fx=p.kx;p.fy=p.ky;p.vx=wdir*20;p.vy=30;knock(200,.2,.4);finish(1-p.k,'fell');}
  });
  place();P.forEach(function(p){if(!p.cut&&!p.fell)p.best=Math.max(p.best,p.h);});
  cross=crossPt();var hot=!!cross&&run&&!over&&T>TUP;
  if(hot&&!wasCross){P.forEach(function(p){p.inRate=0;});boom('줄이 걸렸다!');knock(500,.2,.12);buzz(60);}wasCross=hot;
  if(hot){var a=P[0],b=P[1];[[a,b],[b,a]].forEach(function(q){var me=q[0],op=q[1],up=me.h>op.h+3?1.3:1,f=(mode==='cpu'&&me.k===1)?.8:1,rel=Math.max(0,me.dL-op.dL*.7),rate=rel*up*f*2.4;op.str-=rate*dt;op.inRate=rate;});
    rubT+=dt;var r=a.dL+b.dL;if(rubT>.09&&r>2){rubT=0;noise(1800+Math.random()*900,4,.06+.004*r,.07);if(a.act===1)buzz(15);}
    for(var k=0;k<2;k++)if(P[k].str<=0){P[k].str=0;cutKite(P[k]);break;}}
  if(run&&!over&&T>=TLIM){var d=P[0].h-P[1].h;finish(Math.abs(d)<2?-1:(d>0?0:1),'time');}
  dog.j=Math.max(0,dog.j-dt*3);if(dog.run>0){dog.run-=dt;dog.x+=dt*.35*wdir;if(dog.x>.95||dog.x<.05)dog.x=.5;}
  streaks.forEach(function(s){s.x+=wdir*(60+wind*160)*dt*s.z;if(s.x>W+40)s.x=-40;if(s.x<-40)s.x=W+40;});
  clouds.forEach(function(s){s.x+=wdir*wind*6*dt*s.z;if(s.x>W+90)s.x=-90;if(s.x<-90)s.x=W+90;});
  if(endTimer>0){endTimer-=dt;if(endTimer<=0)showEnd();}
  if(run)windSet(wind);}
function cutKite(p){p.cut=true;p.ct=performance.now();p.fx=p.kx;p.fy=p.ky;p.vx=wdir*(50+wind*40);p.vy=-25;snap();buzz([80,40,120]);boom('툭! 끊겼다!');toast((p.k===0?'내':nm(1))+' 연줄이 끊겼어요');dog.j=1;dog.run=1.6;finish(1-p.k,'cut');}
/* 가게 이름: 놀이판이 넣어 준 상호를 씀 · 받침에 맞춰 이/가 (총괄-1230-13 ⑥) */
function SN(){var e=document.querySelector('.shopN');return (e&&e.textContent.trim())||'다복';}
function SNi(){var n=SN(),c=n.charCodeAt(n.length-1)-44032;return n+(c>=0&&c<=11171&&c%28===0?'가':'이');}
function nm(k){return k===0?'나':(mode==='cpu'?SN():'친구');}
function finish(win,why){if(over)return;over=true;result={win:win,why:why};endTimer=why==='time'?.6:1.8;P.forEach(function(p){p.act=0;p.tx=null;});paintBtns();
  if(why==='time')boom('시간 끝! 높은 연이 이겨요');tada(win===0||(mode==='two'&&win>=0));}
function showEnd(){var r=result,tm=r.why==='time',me=Math.round(tm?P[0].h:P[0].best),op=Math.round(tm?P[1].h:P[1].best),t,s,o=mode==='cpu'?SN():'친구';
  if(r.win===-1){t='비겼어요';s='두 연이 똑같이 높았어요';}
  else if(r.win===0){t='내가 이겼어요!';s=r.why==='cut'?o+' 연줄을 끊었어요 🪁':r.why==='fell'?o+' 연이 땅에 떨어졌어요':'내 연이 더 높았어요';}
  else{t=(mode==='cpu'?SNi():'친구가')+' 이겼어요';s=r.why==='cut'?'내 연줄이 끊겼어요':r.why==='fell'?'내 연이 땅에 떨어졌어요':o+' 연이 더 높았어요';}
  $('endTitle').textContent=t;$('endSub').innerHTML=s+'<br>'+(tm?'끝날 때 높이':'가장 높이')+' · 나 '+me+'m · 상대 '+op+'m';$('pEnd').classList.remove('hidden');run=false;windSet(0);paintBtns();}
function think(dt){cpu.t-=dt;var me=P[1],you=P[0];if(me.cut||me.fell)return;
  if(cpu.t<=0){cpu.t=.5+Math.random()*.5;var hi=me.h>you.h+3,lo=you.h>me.h+3,hot=cross&&T>TUP;
    if(me.e<24)cpu.act=1;
    else if(hot){var r=Math.random();cpu.act=r<.35?0:(me.L>LMAX-6?1:(r<.7?-1:1));}
    else if(me.L<LMAX-8&&(me.h<you.h+8||T<TUP))cpu.act=Math.random()<.6?-1:(Math.random()<.5?1:0);
    else cpu.act=Math.random()<.3?1:0;
    var seek=you.cut||you.fell?W*.5:(ax(you)+you.kx)/2+(Math.random()-.5)*40,home=ax(me);
    cpu.aim=(hot&&lo)?home:(hi||Math.random()<.45?seek:home);}
  if(cpu.act===1&&me.act!==1)me.kick=.45;me.act=cpu.act;me.tx=cpu.aim;}
/* 그리기 */
function sky(){var g=cx.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#9FD4FF');g.addColorStop(1,'#EAF6FF');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.fillStyle='#FFE27A';cx.beginPath();cx.arc(W*.86,46,20,0,7);cx.fill();
  clouds.forEach(function(c){cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.ellipse(c.x,c.y,34*c.z,12*c.z,0,0,7);cx.ellipse(c.x+18*c.z,c.y-8*c.z,20*c.z,12*c.z,0,0,7);cx.fill();});
  cx.strokeStyle='rgba(255,255,255,'+(.25+wind*.35)+')';cx.lineWidth=2;cx.lineCap='round';var n=Math.round(4+wind*8);
  for(var i=0;i<n&&i<streaks.length;i++){var s=streaks[i];cx.beginPath();cx.moveTo(s.x,s.y);cx.lineTo(s.x-wdir*(14+wind*20)*s.z,s.y);cx.stroke();}
  cx.fillStyle='#A9CF8E';cx.beginPath();cx.moveTo(0,GY-18);cx.quadraticCurveTo(W*.25,GY-60,W*.5,GY-22);cx.quadraticCurveTo(W*.75,GY-52,W,GY-16);cx.lineTo(W,GY);cx.lineTo(0,GY);cx.fill();
  cx.fillStyle='#8BC34A';cx.fillRect(0,GY-4,W,H-GY+4);}
function flags(){var y0=GY-92,t=performance.now()/1000,cols=['#D6333F','#2F64E0','#F2B705','#2E9E5B','#FFFFFF'],x0=W*.05,x1=W*.95;cx.strokeStyle='#6b5b4a';cx.lineWidth=2;
  cx.beginPath();cx.moveTo(x0,GY-4);cx.lineTo(x0,y0);cx.moveTo(x1,GY-4);cx.lineTo(x1,y0);cx.stroke();
  cx.lineWidth=1;cx.beginPath();cx.moveTo(x0,y0);cx.quadraticCurveTo(W*.5,y0+30,x1,y0);cx.stroke();
  for(var i=1;i<16;i++){var u=i/16,x=x0+u*(x1-x0),y=y0+30*u*(1-u)*2,fl=Math.sin(t*(3+wind*5)+i)*3*wind;cx.fillStyle=cols[i%5];
    var tl=(wdir*(4+wind*4)+fl)*.5;cx.beginPath();cx.moveTo(x-4.5,y);cx.bezierCurveTo(x-4.5+tl,y+11,x+4.5+tl,y+11,x+4.5,y);cx.closePath();cx.fill();}}
function straw(x,big){var y=GY-2,w=big?34:26,h=big?40:30;cx.fillStyle='#D9B35B';cx.beginPath();cx.moveTo(x-w,y);cx.quadraticCurveTo(x-w,y-h*.9,x,y-h);cx.quadraticCurveTo(x+w,y-h*.9,x+w,y);cx.closePath();cx.fill();
  cx.strokeStyle='#B8902F';cx.lineWidth=1;for(var i=-w+4;i<w;i+=5){cx.beginPath();cx.moveTo(x+i,y);cx.lineTo(x+i*.7,y-h*.75+Math.abs(i)*.3);cx.stroke();}
  cx.strokeStyle='#8A6A20';cx.lineWidth=2;cx.beginPath();cx.moveTo(x-w*.85,y-h*.35);cx.quadraticCurveTo(x,y-h*.45,x+w*.85,y-h*.35);cx.stroke();
  cx.fillStyle='#E8C977';cx.beginPath();cx.ellipse(x,y-h,6,5,0,0,7);cx.fill();}
function kid(p){var x=ax(p),y=GY-4,c=p.k===0?'#2F64E0':'#D6333F',t=performance.now()/1000;
  cx.fillStyle='#3b3b3b';cx.fillRect(x-7,y-9,6,9);cx.fillRect(x+1,y-9,6,9);cx.fillStyle='#5a3a22';cx.fillRect(x-8,y-2,7,3);cx.fillRect(x+1,y-2,7,3);
  cx.fillStyle=c;cx.beginPath();cx.moveTo(x-11,y-8);cx.quadraticCurveTo(x-13,y-28,x,y-29);cx.quadraticCurveTo(x+13,y-28,x+11,y-8);cx.closePath();cx.fill();
  cx.strokeStyle='rgba(255,255,255,.35)';cx.lineWidth=1;cx.beginPath();cx.moveTo(x-10,y-15);cx.lineTo(x+10,y-15);cx.moveTo(x-11,y-21);cx.lineTo(x+11,y-21);cx.stroke();
  cx.fillStyle='#F6D2B0';cx.beginPath();cx.arc(x,y-36,8,0,7);cx.fill();cx.fillStyle='#F29C9C';cx.beginPath();cx.arc(x-4,y-34,2,0,7);cx.arc(x+4,y-34,2,0,7);cx.fill();
  var hat=p.k===0?'#F2B705':'#2E9E5B';cx.fillStyle=hat;cx.beginPath();cx.arc(x,y-40,8.6,Math.PI,0);cx.fill();cx.fillRect(x-9,y-42,18,3);cx.fillStyle='#fff';cx.beginPath();cx.arc(x,y-50,3.2,0,7);cx.fill();cx.fillStyle='#2b2b2b';cx.beginPath();cx.arc(x-3,y-36,1.1,0,7);cx.arc(x+3,y-36,1.1,0,7);cx.fill();
  cx.fillStyle='#fff';cx.fillRect(x-9,y-36,3,6);cx.fillRect(x+6,y-36,3,6);
  var sc=p.k===0?'#D6333F':'#2F64E0';cx.fillStyle=sc;cx.fillRect(x-8,y-30,16,4);cx.beginPath();cx.moveTo(x+wdir*6,y-29);cx.lineTo(x+wdir*(18+Math.sin(t*8+p.k)*2),y-26+Math.sin(t*9+p.k)*2);cx.lineTo(x+wdir*(17+Math.sin(t*8+p.k)*2),y-22+Math.sin(t*9+p.k)*2);cx.lineTo(x+wdir*5,y-26);cx.fill();
  var rx=x,ry=y-30;cx.save();cx.translate(rx,ry);cx.rotate(p.reel);cx.strokeStyle='#8A5A2B';cx.lineWidth=3;cx.beginPath();cx.moveTo(-10,0);cx.lineTo(10,0);cx.moveTo(0,-10);cx.lineTo(0,10);cx.stroke();
  cx.fillStyle='#E9D2A6';cx.beginPath();cx.arc(0,0,6,0,7);cx.fill();cx.restore();
  cx.fillStyle=hat;cx.beginPath();cx.arc(x-8,y-28,3.5,0,7);cx.arc(x+8,y-28,3.5,0,7);cx.fill();
  if(run&&Math.sin(t*1.3+p.k*2)>.6){cx.fillStyle='rgba(255,255,255,.75)';cx.beginPath();cx.arc(x+(p.k===0?10:-10),y-38-(Math.sin(t*1.3+p.k*2)-.6)*12,2.5,0,7);cx.fill();}}
function bubble(p){if(!run||over||p.cut||p.fell)return;var x=p.kx,y=p.ky-34,tx=p.act===1?'감는 중':p.act===-1?'푸는 중':'멈춤',col=p.act===0?'#6b7280':(p.k===0?'#1E4A76':'#B3261E');
  cx.font='800 12px "Noto Sans KR",sans-serif';cx.textAlign='center';var w=cx.measureText(tx).width+14;y=Math.max(12,y);
  cx.fillStyle=col;cx.beginPath();if(cx.roundRect)cx.roundRect(x-w/2,y-10,w,19,9);else cx.rect(x-w/2,y-10,w,19);cx.fill();cx.fillStyle='#fff';cx.fillText(tx,x,y+4);}
function doggy(){var x=W*dog.x,y=GY-2-Math.sin(dog.j*Math.PI)*16,t=performance.now()/1000;cx.fillStyle='#FFFFFF';cx.strokeStyle='#c9c2b5';cx.lineWidth=1;
  cx.beginPath();cx.ellipse(x,y-9,12,7,0,0,7);cx.fill();cx.stroke();cx.beginPath();cx.arc(x+10,y-16,6,0,7);cx.fill();cx.stroke();cx.fillStyle='#e6d9c3';cx.beginPath();cx.ellipse(x+13,y-20,2.5,4,.5,0,7);cx.fill();
  cx.fillStyle='#222';cx.beginPath();cx.arc(x+12,y-17,1.2,0,7);cx.fill();cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(x-11,y-11);cx.lineTo(x-16,y-16+Math.sin(t*12)*3);cx.stroke();
  cx.strokeStyle='#ddd';cx.lineWidth=3;[-7,-3,5,9].forEach(function(o,i){cx.beginPath();cx.moveTo(x+o,y-4);cx.lineTo(x+o+(dog.run>0?Math.sin(t*20+i)*3:0),y+2);cx.stroke();});}
function line(p){var A={x:ax(p),y:GY-34},K;if(p.fell)K={x:p.fx,y:Math.min(GY-6,p.fy)};else if(p.cut){var t=Math.max(0,1-(performance.now()-p.ct)/900);
    K={x:A.x+(p.kx-A.x)*.45,y:A.y-(A.y-p.ky)*.45*t};}else K={x:p.kx,y:p.ky};
  var tight=p.act===1,hot=cross&&run&&!over&&T>TUP,sag=(tight?2:14)*(p.L/80)+(tight?0:4),mx=(A.x+K.x)/2,my=(A.y+K.y)/2+sag;
  if(hot&&tight){mx+=Math.sin(performance.now()/25)*2;}
  cx.strokeStyle=p.k===0?'rgba(30,74,118,.9)':'rgba(160,30,40,.9)';cx.lineWidth=hot?2.4:1.5;cx.beginPath();cx.moveTo(A.x,A.y);cx.quadraticCurveTo(mx,my,K.x,K.y);cx.stroke();}
function bangpae(){cx.fillStyle='#FFFDF5';cx.strokeStyle='#5a4630';cx.lineWidth=1.2;cx.fillRect(-14,-18,28,36);cx.strokeRect(-14,-18,28,36);
  cx.fillStyle='#D6333F';cx.beginPath();cx.arc(0,-18,7,0,Math.PI);cx.fill();cx.fillStyle='#2F64E0';cx.fillRect(-14,13,28,5);cx.fillStyle='#F2B705';cx.fillRect(-14,-18,5,5);cx.fillRect(9,-18,5,5);
  cx.fillStyle='rgba(159,212,255,.9)';cx.beginPath();cx.arc(0,2,6,0,7);cx.fill();cx.stroke();cx.beginPath();cx.moveTo(-14,-18);cx.lineTo(14,18);cx.moveTo(14,-18);cx.lineTo(-14,18);cx.stroke();}
function gaori(t){cx.fillStyle='#FFB020';cx.strokeStyle='#7a3b10';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(0,-20);cx.lineTo(16,0);cx.lineTo(0,10);cx.lineTo(-16,0);cx.closePath();cx.fill();cx.stroke();
  cx.fillStyle='#D6333F';cx.beginPath();cx.moveTo(0,-20);cx.lineTo(6,-7);cx.lineTo(0,-2);cx.lineTo(-6,-7);cx.closePath();cx.fill();
  cx.strokeStyle='#D6333F';cx.lineWidth=2.5;cx.beginPath();cx.moveTo(0,10);for(var i=1;i<9;i++)cx.lineTo(Math.sin(t*6+i*.9)*(3+i*.6),10+i*7);cx.stroke();}
function kite(p){var x=p.cut||p.fell?p.fx:p.kx,y=p.cut||p.fell?p.fy:p.ky,t=performance.now()/1000;if(y>GY+30||x<-60||x>W+60||y<-80)return;
  cx.save();cx.translate(x,y);var wob=Math.sin(t*(2+wind*3)+p.k*2)*(p.act===-1&&run?.22:.07)*wind;cx.rotate((p.cut||p.fell)?p.rot:(p.a*.25+p.tilt*.7+wob));if(p.k===0)bangpae();else gaori(t);
  if(p.k===0){cx.strokeStyle='#2F64E0';cx.lineWidth=2;cx.beginPath();cx.moveTo(-10,18);cx.quadraticCurveTo(-14+Math.sin(t*5)*3,30,-12,38);cx.moveTo(10,18);cx.quadraticCurveTo(14+Math.sin(t*5+1)*3,30,12,38);cx.stroke();}
  cx.restore();
  if(p.ptr!=null&&run&&!over){cx.strokeStyle=p.k===0?'rgba(47,100,224,.55)':'rgba(214,51,63,.55)';cx.lineWidth=2;cx.setLineDash([4,4]);cx.beginPath();cx.arc(x,y,26,0,7);cx.stroke();cx.setLineDash([]);}}
function hint(){if(!run||over||mode!=='two'||T>3.5)return;cx.fillStyle='rgba(30,74,118,.10)';cx.fillRect(0,0,W/2,GY);cx.fillStyle='rgba(214,51,63,.08)';cx.fillRect(W/2,0,W/2,GY);
  cx.font='800 15px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E4A76';cx.fillText('나는 이쪽 하늘을 눌러요',W*.25,H*.42);cx.fillStyle='#1D2433';cx.fillText('친구는 이쪽 하늘을 눌러요',W*.75,H*.42);}
function draw(){cx.clearRect(0,0,W,H);sky();flags();straw(W*.13,true);straw(W*.87,true);straw(W*.22,false);straw(W*.78,false);doggy();P.forEach(line);P.forEach(kid);P.forEach(kite);P.forEach(bubble);
  if(cross&&run&&!over){var t=performance.now()/1000,hot=T>TUP;if(hot){var rub=P[0].act===1||P[1].act===1;cx.fillStyle='#FFB020';for(var i=0;i<(rub?6:2);i++){var an=Math.random()*7,d=4+Math.random()*(rub?14:6);cx.beginPath();cx.arc(cross.x+Math.cos(an)*d,cross.y+Math.sin(an)*d,1.6,0,7);cx.fill();}
      cx.strokeStyle='#D6333F';cx.lineWidth=3;cx.beginPath();cx.arc(cross.x,cross.y,9+Math.sin(t*14)*3,0,7);cx.stroke();}
    else{cx.fillStyle='rgba(255,255,255,.9)';cx.beginPath();cx.arc(cross.x,cross.y,3,0,7);cx.fill();}}
  hint();}
/* 화면 글 */
var frozen=false,said30=false,said10=false;function ui(){if(frozen)return;if(over)frozen=true;var a=P[0],b=P[1],bv=over&&result&&result.why!=='time';$('hMe').textContent=Math.round(bv?a.best:a.h);$('hOp').textContent=Math.round(bv?b.best:b.h);$('sMe').style.width=Math.max(0,a.str)+'%';$('sOp').style.width=Math.max(0,b.str)+'%';
  $('opN').textContent=mode==='cpu'?SN():'친구';
  var hot=!!cross&&run&&!over&&T>TUP;$('scMe').classList.toggle('hot',hot&&a.h>b.h+3);$('scOp').classList.toggle('hot',hot&&b.h>a.h+3);
  var w=$('chW');w.textContent='바람 '+(wdir>0?'→ ':'← ')+(wind<.5?'약함':wind<1?'살랑':'세게');w.className=wind<.5?'warn':'';
  var c=$('clk'),left=Math.max(0,Math.ceil(TLIM-(run?T:0))),mm=Math.floor(left/60),ss=left%60;c.textContent='⏱ '+(mm?mm+'분 ':'')+(ss||!mm?ss+'초':'');
  $('tbar').style.width=(left/TLIM*100)+'%';$('tbox').className=run&&left<=10?'bad':run&&left<=30?'warn':'';
  var ch=$('chT');if(run&&T<TUP){ch.textContent='띄우는 중 '+Math.ceil(TUP-T);ch.classList.remove('hidden');}else ch.classList.add('hidden');
  if(run&&!over){if(left===30&&!said30){said30=true;toast('30초 남았어요');}if(left===10&&!said10){said10=true;toast('10초 남았어요 · 시간이 끝나면 높은 연이 이겨요');}}
  var say=$('say');if(!run)say.textContent='풀기로 띄우고 · 줄을 걸어 감기로 끊어요';else if(over)say.textContent='';
  else if(T<TUP)say.textContent='풀기 버튼을 누르고 있기 · 연이 높이 떠요';
  else if(hot)say.textContent=a.dL>b.dL+1?'내 줄이 비비는 중! 계속 누르기':b.dL>a.dL+1?'내 줄이 멈췄어요 · 풀기 또는 감기 누르기!':'줄이 걸렸어요 · 풀기 또는 감기 누르기!';
  else say.textContent='가고 싶은 쪽 하늘을 누른 채 감기 버튼 누르기';
  var fp=$('fight');fp.classList.toggle('hidden',!hot);if(hot){var on=mode==='cpu'?SN():'친구',lab=function(p){return p.act===1?'감는 중':p.act===-1?'푸는 중':'멈춤';};
    $('fMe').innerHTML='나 · <b>'+lab(a)+'</b>';$('fOp').innerHTML=on+' · <b>'+lab(b)+'</b>';$('fMe').className=a.act?'mv':'st';$('fOp').className=b.act?'mv':'st';fp.style.bottom=(H-GY+60)+'px';
    var ra=a.inRate||0,rb=b.inRate||0,m=$('fMsg');
    if(rb>ra+1){var s1=Math.max(1,Math.ceil(b.str/rb));m.className='win';m.textContent='내가 비비는 중! '+on+' 줄 '+s1+'초면 끊겨요 · 계속!';}
    else if(ra>rb+1){var s2=Math.max(1,Math.ceil(a.str/ra));m.className='lose';m.textContent='내 줄이 닳아요! '+s2+'초면 끊겨요 · '+(a.act?'계속 누르거나':'풀기 또는 감기를 누르거나')+' 다른 쪽 하늘을 눌러 빠져요';}
    else {m.className='';m.textContent=a.act||b.act?'둘 다 비비는 중 · 더 높은 쪽이 유리해요':'둘 다 멈춤 · 먼저 움직이는 쪽이 끊어요';}}
  ['bIn0','bIn1','bOut0','bOut1'].forEach(function(id){var k=+id.slice(-1);$(id).classList.toggle('call',hot&&P[k].act===0);});}
var tt=null;function toast(m){var e=$('toast');e.textContent=m;e.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){e.classList.remove('on');},1500);}
var bt=null;function boom(m){var e=$('boom');e.textContent=m;e.classList.add('on');clearTimeout(bt);bt=setTimeout(function(){e.classList.remove('on');},900);}
/* 단추 · 꾹 누르는 동안만 */
function paintBtns(){P.forEach(function(p){if(!$('bIn'+p.k))return;$('bIn'+p.k).classList.toggle('on',run&&!over&&p.act===1);$('bOut'+p.k).classList.toggle('on',run&&!over&&p.act===-1);});}
function bindBtn(id,k,v){var b=$(id),held=null;
  b.addEventListener('pointerdown',function(e){e.preventDefault();if(!run||over)return;if(mode==='cpu'&&k===1)return;held=e.pointerId;try{b.setPointerCapture(e.pointerId);}catch(_){}P[k].act=v;P[k].btn=v;if(v===1)P[k].kick=.45;paintBtns();ac();windOn();$('finger').classList.add('hidden');knock(v===1?900:600,.08,.05);});
  function rel(e){if(held!==e.pointerId)return;held=null;if(P[k].btn===v){P[k].act=0;P[k].btn=0;}paintBtns();}
  b.addEventListener('pointerup',rel);b.addEventListener('pointercancel',rel);b.addEventListener('contextmenu',function(e){e.preventDefault();});}
bindBtn('bIn0',0,1);bindBtn('bOut0',0,-1);bindBtn('bIn1',1,1);bindBtn('bOut1',1,-1);
/* 하늘 끌기 · 연이 손가락을 따라감 */
function whoAt(x){if(mode==='cpu')return P[0];return x<W/2?P[0]:P[1];}
function bx(e){return e.clientX-bd.getBoundingClientRect().left;}
cv.addEventListener('pointerdown',function(e){if(!run||over)return;var x=bx(e),p=whoAt(x);if(p.ptr!=null)return;p.ptr=e.pointerId;p.tx=x;try{cv.setPointerCapture(e.pointerId);}catch(_){}ac();windOn();$('finger').classList.add('hidden');});
cv.addEventListener('pointermove',function(e){P.forEach(function(p){if(p.ptr===e.pointerId)p.tx=bx(e);});});
function up(e){P.forEach(function(p){if(p.ptr===e.pointerId){p.ptr=null;p.tx=null;}});}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
/* 판 */
function start(m){mode=m;demo=false;reset();run=true;$('pIntro').classList.add('hidden');$('pEnd').classList.add('hidden');ac();windOn();windSet(wind);
  var two=m==='two';$('ctl').classList.toggle('two',two);document.querySelector('#ctl .op').classList.toggle('hidden',!two);
  $('bOut0').innerHTML=two?'내 풀기<small>누르고 있기</small>':'풀기<small>누르면 높이 올라가요</small>';$('bIn0').innerHTML=two?'내 감기<small>누르고 있기</small>':'감기<small>누르면 연이 달려가요</small>';
  $('bIn1').innerHTML='친구 감기<small>누르고 있기</small>';$('bOut1').innerHTML='친구 풀기<small>누르고 있기</small>';
  size();var f=$('finger');if(!two){var r=$('bOut0').getBoundingClientRect(),q=bd.getBoundingClientRect();f.style.left=(r.left-q.left+r.width/2-17)+'px';f.style.top=(q.height-44)+'px';f.classList.remove('hidden');}else f.classList.add('hidden');
  toast(two?'아래 버튼 왼쪽 둘은 나 · 오른쪽 둘은 친구':'먼저 풀기 버튼을 눌러 연을 띄워요');paintBtns();ui();}
$('btnStart').onclick=function(){start('cpu');};$('btnTwo').onclick=function(){start('two');};$('btnAgain').onclick=function(){start(mode);};
function loop(now){var dt=Math.min(.05,(now-(last||now))/1000);last=now;if(demo){T+=dt;wind=windAt(T);P.forEach(function(p){p.e+=(45+p.k*8-p.e)*dt;p.s=Math.sin(T*.4+p.k*2)*.25;});place();}else step(dt);
  draw();if(!demo)ui();requestAnimationFrame(loop);}
for(var i=0;i<14;i++)streaks.push({x:Math.random()*480,y:40+Math.random()*300,z:.6+Math.random()*.8});for(i=0;i<3;i++)clouds.push({x:Math.random()*480,y:40+i*38+Math.random()*20,z:.7+Math.random()*.6});
window.addEventListener('resize',function(){size();place();});size();reset();P[0].L=60;P[1].L=55;requestAnimationFrame(loop);
window.__kite={P:function(){return P;},st:function(){return {T:T,run:run,over:over,wind:wind,cross:!!cross,result:result};},cpu:cpu};
})();
