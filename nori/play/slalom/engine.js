/* ★ 현재 버전 ▶ nori/play/slalom/index.html 의 engine.js · v1.0 · 261220 · 스포츠 열두째 「스키 활강」(대표 22:04 「묶어서 한 번에 올릴게요」 · 시안 아티팩트 v0.1 그대로)
   놀이: 다복과 나란히 동시 경주 · 스키 타는 사람 뒤에서 보는 비탈(판마다 새로 지음) · 깃발 문(분홍 · 남색 번갈아 · 좌우 번갈아) 사이로 쏙 · 놓치면 +0.5초 · 세 판 두 판 먼저 이김
   단추: 왼쪽 하나 = ◀ | ▶ 깃발 문 쪽으로 꺾기(다음 문 노란 화살표) · 오른쪽 🟡 = 「출발!」 때 톡 · 타면 꾹 = 몸 낮춰 빨리 · 깊은 눈 푹(느려짐) · 서로 살짝 튕김(다치지 않음)
   소리: 눈 미끄럼 · 꺾을 때 쉬익 · 깃발 문 띵 · 응원 방울 · 🎧 소리 들어 보기 판 · 상대 이름은 #opN 글 · 시험 봇은 window.__GATES */

(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board');
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8);
let W=0,H=0,DPR=1;
function fit(){DPR=Math.min(2,window.devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'}
addEventListener('resize',fit);fit();
const TAU=Math.PI*2,ROUNDS=3;

/* ── 소리 ── */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-slalom-snd')==='0'}catch(e){}
function ac(){if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)()}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC}
function noise(dur,f0,f1,q,vol,type){const a=ac();if(!a||muted)return;const n=a.createBuffer(1,a.sampleRate*dur,a.sampleRate),d=n.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const s=a.createBufferSource();s.buffer=n;const f=a.createBiquadFilter();f.type=type||'bandpass';f.Q.value=q;f.frequency.setValueAtTime(f0,a.currentTime);f.frequency.exponentialRampToValueAtTime(f1,a.currentTime+dur);
  const g=a.createGain();g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(vol,a.currentTime+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);s.connect(f);f.connect(g);g.connect(a.destination);s.start()}
function tone(fr,dur,vol,type,up){const a=ac();if(!a||muted)return;const o=a.createOscillator(),g=a.createGain();o.type=type||'triangle';o.frequency.setValueAtTime(fr,a.currentTime);if(up)o.frequency.exponentialRampToValueAtTime(fr*up,a.currentTime+dur);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+dur);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+dur)}
/* 눈 밟는 「뽀드득」: 짧은 알갱이 여럿 */
function crunch(vol,n){for(let i=0;i<(n||5);i++)setTimeout(()=>noise(0.035,1800+Math.random()*1600,900,2.5,vol*(0.6+Math.random()*0.6),'bandpass'),i*28+Math.random()*12)}
function bell(vol,pan){const a=ac();if(!a||muted)return;const t0=a.currentTime,f0=880+Math.random()*120,out=a.createGain();out.gain.value=vol;let node=out;
  if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan||0;out.connect(p);node=p}node.connect(a.destination);
  for(const [m,v,d] of [[1,0.5,0.9],[2.76,0.25,0.5],[5.4,0.12,0.3]]){const o=a.createOscillator(),g=a.createGain();o.type='sine';o.frequency.value=f0*m;g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(v*0.4,t0+0.005);g.gain.exponentialRampToValueAtTime(0.0001,t0+d);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+d+0.05)}}
function beep(hi){tone(hi?880:587,hi?0.5:0.22,0.25,'sine')}
function cheer(){noise(1.4,1400,1800,0.8,0.18);setTimeout(()=>noise(1,1600,1300,0.8,0.12),250)}
function whoosh(){noise(0.5,700,2400,0.8,0.18)}
function land(){tone(110,0.18,0.3);noise(0.25,600,200,1,0.3,'lowpass');crunch(0.25,6)}
function puff(){noise(0.5,900,300,0.7,0.3,'lowpass');crunch(0.2,8)}
function carve(v){noise(0.22,2200,3400,1.2,v||0.08,'bandpass')}
function ding(){tone(1046,0.35,0.16,'sine');setTimeout(()=>tone(1318,0.4,0.14,'sine'),90)}
function missS(){tone(196,0.25,0.18,'sine',0.8);noise(0.2,500,200,1,0.12,'lowpass')}
function bonk(){tone(220,0.12,0.25,'sine',0.7);noise(0.15,900,400,1,0.2,'lowpass')}
function finFan(){const a=ac();if(!a||muted)return;for(const f of[523,659,784]){const o=a.createOscillator(),g=a.createGain();o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(0.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(0.09,a.currentTime+0.05);g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+1);o.connect(g);g.connect(a.destination);o.start();o.stop(a.currentTime+1.1)}}
/* 계속 나는 소리: 스키가 눈 위를 미끄러지는 「사르르」 + 낮은 울림 + 바람 · 멀리 따라오는 다복 */
const AE={on:false};
function aeInit(){const a=ac();if(!a||AE.on)return;AE.on=true;AE.a=a;
  const len=a.sampleRate*2,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b=0.96*b+0.04*w;d[i]=w*0.5+b*3}
  const src=a.createBufferSource();src.buffer=buf;src.loop=true;
  AE.master=a.createGain();AE.master.gain.value=muted?0:1;AE.master.connect(a.destination);
  AE.sf=a.createBiquadFilter();AE.sf.type='bandpass';AE.sf.frequency.value=1400;AE.sf.Q.value=0.7;AE.sg=a.createGain();AE.sg.gain.value=0;
  AE.lf=a.createBiquadFilter();AE.lf.type='lowpass';AE.lf.frequency.value=160;AE.lg=a.createGain();AE.lg.gain.value=0;
  AE.wf=a.createBiquadFilter();AE.wf.type='bandpass';AE.wf.frequency.value=700;AE.wf.Q.value=0.5;AE.wg=a.createGain();AE.wg.gain.value=0;
  AE.of=a.createBiquadFilter();AE.of.type='bandpass';AE.of.frequency.value=1100;AE.of.Q.value=1;AE.og=a.createGain();AE.og.gain.value=0;
  AE.pan=a.createStereoPanner?a.createStereoPanner():a.createGain();AE.opan=a.createStereoPanner?a.createStereoPanner():a.createGain();
  src.connect(AE.sf);AE.sf.connect(AE.sg);AE.sg.connect(AE.pan);
  src.connect(AE.lf);AE.lf.connect(AE.lg);AE.lg.connect(AE.pan);
  src.connect(AE.wf);AE.wf.connect(AE.wg);AE.wg.connect(AE.master);
  src.connect(AE.of);AE.of.connect(AE.og);AE.og.connect(AE.opan);AE.opan.connect(AE.master);
  AE.pan.connect(AE.master);src.start()}
function aeSet(p,v,t){if(p)p.setTargetAtTime(v,AE.a.currentTime,t||0.08)}
function aeUpdate(me,op,dt){if(!AE.on)return;aeSet(AE.master.gain,muted?0:1,0.05);
  const ride=me&&me.ph==='ride'&&me.h<=0&&me.v>200,sp=me?Math.min(1,me.v/VMAX):0,deep=me&&Math.abs(me.x)>0.9;
  aeSet(AE.sf.frequency,900+sp*1800+(deep?-400:0));aeSet(AE.sg.gain,ride?0.05+sp*0.22+(deep?0.15:0):0);
  aeSet(AE.lg.gain,ride?0.08+sp*0.25:0);aeSet(AE.wg.gain,me&&me.ph==='ride'?Math.max(0,sp-0.4)*0.3+(me.h>0?0.12:0):0,0.15);
  if(op&&me&&op.ph==='ride'){const dz=op.z-me.z,near=Math.max(0,1-Math.abs(dz)/4000);aeSet(AE.og.gain,op.h<=0?near*0.18:0);if(AE.opan.pan)aeSet(AE.opan.pan,Math.max(-0.9,Math.min(0.9,(op.x-me.x)*0.9)),0.1)}else aeSet(AE.og.gain,0);
  if(AE.pan.pan)aeSet(AE.pan.pan,me?Math.max(-0.6,Math.min(0.6,me.x*0.4)):0,0.1);
  if(me){let near=0;const i0=Math.floor(me.z/SEG);for(let n=0;n<45;n++){const q=S[i0+n];if(q)for(const s2 of q.spr)if(s2.k==='fan')near++}
    const rate=(G.ph==='count'?2:G.ph==='after'?4:0)+near*0.25;if(Math.random()<rate*dt)bell(0.05+Math.random()*0.06,(Math.random()*2-1)*0.8)}}

/* ── 그림 부품(다른 스포츠 놀이와 같은 모양) ── */
function fan(x,y,jk,hat,girl,t,mood,i){
  const bob=mood==='yay'?-Math.abs(Math.sin(t*9+i))*10:Math.sin(t*2+i)*1.2;
  cx.save();cx.translate(x,y+bob);cx.scale(1.5,1.5);
  cx.strokeStyle='#3a3a4a';cx.lineWidth=5;cx.lineCap='round';cx.beginPath();cx.moveTo(-4,0);cx.lineTo(-3,-14);cx.moveTo(4,0);cx.lineTo(3,-14);cx.stroke();
  cx.fillStyle=jk;cx.beginPath();cx.roundRect(-9,-34,18,22,7);cx.fill();
  cx.strokeStyle=jk;cx.lineWidth=5;cx.beginPath();
  if(mood==='yay'){const w=Math.sin(t*14+i)*4;cx.moveTo(-7,-30);cx.lineTo(-13+w,-46);cx.moveTo(7,-30);cx.lineTo(13-w,-46)}
  else if(mood==='clap'){const c=Math.abs(Math.sin(t*10+i))*5;cx.moveTo(-7,-30);cx.lineTo(-2-c,-36);cx.moveTo(7,-30);cx.lineTo(2+c,-36)}
  else{cx.moveTo(-7,-30);cx.lineTo(-11,-18);cx.moveTo(7,-30);cx.lineTo(11,-18)}cx.stroke();
  cx.fillStyle='#f3cfa9';cx.beginPath();cx.arc(0,-41,7.5,0,TAU);cx.fill();
  if(girl){cx.fillStyle='#4a2c1d';cx.beginPath();cx.arc(-6,-36,4,0,TAU);cx.arc(6,-36,4,0,TAU);cx.fill()}
  cx.fillStyle=hat;cx.beginPath();cx.arc(0,-43,8,Math.PI,0);cx.fill();cx.beginPath();cx.arc(0,-52,3,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.fillRect(-3,-42,1.6,1.6);cx.fillRect(2,-42,1.6,1.6);
  cx.beginPath();cx.arc(0,-38,2.4,0,Math.PI);cx.fill();
  cx.restore();
}
function dog(x,y,col,t,run,dir){
  const b=run?-Math.abs(Math.sin(t*16))*7:0;
  cx.save();cx.translate(x,y+b);cx.scale(dir,1);
  cx.fillStyle=col;cx.strokeStyle='#00000022';cx.lineWidth=1;
  {const lg=run?Math.sin(t*18)*5:0;cx.beginPath();cx.roundRect(-11+lg,-8,4,8,2);cx.roundRect(7-lg,-8,4,8,2);cx.fill()}
  cx.beginPath();cx.ellipse(0,-12,14,8,0,0,TAU);cx.fill();cx.stroke();
  cx.beginPath();cx.ellipse(14,-20,8,7,0,0,TAU);cx.fill();cx.stroke();
  cx.fillStyle=col==='#ffffff'?'#e8ddd0':'#9a6a2c';cx.beginPath();cx.ellipse(10,-25,3.5,6,-0.4,0,TAU);cx.fill();
  cx.fillStyle='#222';cx.beginPath();cx.arc(17,-21,1.5,0,TAU);cx.arc(22,-19,2,0,TAU);cx.fill();
  cx.strokeStyle=col;cx.lineWidth=4;cx.lineCap='round';cx.beginPath();cx.moveTo(-13,-14);cx.lineTo(-20,-22+Math.sin(t*12)*4);cx.stroke();
  cx.restore();
}
function bird(x,y,t,i,s){const f=Math.sin(t*14+i)*5;cx.strokeStyle='#3a3a4a';cx.lineWidth=2.2*s;cx.lineCap='round';cx.beginPath();cx.moveTo(x-8*s,y-f*s);cx.quadraticCurveTo(x-3*s,y-2*s,x,y);cx.quadraticCurveTo(x+3*s,y-2*s,x+8*s,y-f*s);cx.stroke()}
function breath(x,y,s,T,i){const ph=(T*0.8+i*0.29)%1.6;if(ph>1)return;cx.fillStyle='rgba(255,255,255,'+(0.75*(1-ph))+')';cx.beginPath();cx.arc(x+ph*14*s,y-ph*10*s,(4+ph*7)*s,0,TAU);cx.fill()}

/* ── 눈길 ── */
const SEG=200,ROADW=900,BANKH=260,CAMD=450,DEPTH=0.84,DRAW=160;
const S=[],CURV=[];let FIN=0,TRACKLEN=0,CI=0,rnd=Math.random;
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function lastY(){return S.length?S[S.length-1].p2.y:0}
function addSeg(curve,y,o){const n=S.length;S.push({i:n,curve,crest:!!(o&&o.crest),bump:!!(o&&o.bump),p1:{x:0,y:lastY(),z:n*SEG},p2:{x:0,y,z:(n+1)*SEG},spr:[],ci:o&&o.ci!=null?o.ci:-1})}
const ease=(a,b,p)=>a+(b-a)*((-Math.cos(p*Math.PI)/2)+0.5);
function road(enter,hold,leave,curve,dy,o){const y0=lastY(),y1=y0+dy,tot=enter+hold+leave;
  for(let n=0;n<enter;n++)addSeg(ease(0,curve,n/enter),ease(y0,y1,n/tot),o);
  for(let n=0;n<hold;n++)addSeg(curve,ease(y0,y1,(enter+n)/tot),o);
  for(let n=0;n<leave;n++)addSeg(ease(curve,0,n/leave),ease(y0,y1,(enter+hold+n)/tot),o)}
function bend(dir,len,amt,dy){const ci=CI++,s0=S.length;road(20,len,20,dir*amt,dy,{ci});CURV.push({ci,dir,s0,s1:S.length})}
/* 둔덕: 내려가다 살짝 솟았다가 다시 내려감 · 꼭대기에서 붕 뜸 */
function bump(h){const y0=lastY(),N=26,s0=S.length;for(let n=0;n<N;n++){const y=y0-700*n/N+h*Math.sin(Math.PI*n/N);addSeg(0,y,{bump:true,crest:n===Math.round(N*0.5)})}S[Math.max(0,s0-28)].spr.push({k:'bsign',x:1.32})}
const FCOL=[['#3E7CB1','#E04B4B'],['#F2A541','#3E7CB1'],['#8E5BB5','#F6E7A8'],['#E04B4B','#F2C14E'],['#5B4A8A','#F2A541'],['#D9488B','#3E7CB1'],['#2E9CA6','#F2C14E']];
function buildTrack(seed){S.length=0;CURV.length=0;CI=0;rnd=mul(seed);
  road(10,40,10,0,0);road(20,30,20,0,-1400);
  let dir=rnd()<0.5?1:-1;
  for(let k=0;k<9;k++){const r=rnd();
    if(k%3===1){bump(240+rnd()*120);road(6,14+Math.floor(rnd()*14),6,0,-700)}
    else{bend(dir,40+Math.floor(rnd()*45),2.2+rnd()*2.4,-1300-rnd()*700);dir=rnd()<0.75?-dir:dir;if(r<0.5)road(8,16+Math.floor(rnd()*20),8,0,-900)}}
  road(10,30,10,0,-900);
  FIN=S.length*SEG;road(20,150,20,0,0);TRACKLEN=S.length*SEG;
  GATES.length=0;{let side=rnd()<0.5?1:-1;for(let n=70;n<FIN/SEG-30;n+=82+Math.floor(rnd()*16)){let m=n;while(S[m].bump&&m<FIN/SEG-30)m++;const gx=side*(0.28+rnd()*0.22);side=-side;
    const g={i:GATES.length,z:m*SEG,x:gx,c:GATES.length%2?'#1E3A5F':'#B5307A'};GATES.push(g);S[m].spr.push({k:'gate',gi:g.i});n=m}}
  let k=0;
  for(let n=0;n<S.length;n++){const s=S[n];
    if(n%4===0){s.spr.push({k:'post',x:-1.1});s.spr.push({k:'post',x:1.1})}
    if(n%9===4)s.spr.push({k:'tree',x:(n%18?-1:1)*(1.9+rnd()*1.6)});
    const fz=n<55||n*SEG>FIN-5500||(n%31===0);
    if(fz&&n%3===0){const c=FCOL[k%FCOL.length];s.spr.push({k:'fan',x:(k%2?1:-1)*(1.3+((k*13)%5)/20),c,i:k,g:k%2});k++}}
  CURV.forEach(c=>{S[Math.max(0,c.s0-30)].spr.push({k:'sign',x:c.dir>0?1.32:-1.32,dir:c.dir,ci:c.ci})});
  const fs=Math.floor(FIN/SEG);S[fs].spr.push({k:'arch',x:0});
  for(let n=fs+4;n<fs+150;n+=2){const c=FCOL[n%FCOL.length];S[n].spr.push({k:'fan',x:(n%4?1:-1)*(1.3+((n*7)%6)/20),c,i:n,g:n%2})}
  S[fs+26].spr.push({k:'dog',x:-1.45,col:'#D9A441'});S[fs+40].spr.push({k:'dog',x:1.45,col:'#ffffff'});
}
const GW=0.32,GATES=[];
const seg=z=>S[Math.max(0,Math.min(S.length-1,Math.floor(z/SEG)))];
const roadY=z=>{const s=seg(z),f=(z%SEG)/SEG;return s.p1.y+(s.p2.y-s.p1.y)*f};

/* ── 놀이 상태 ── */
const VMAX=11000,VTUCK=12600;
let G;
const msgB=$('msgB'),pop=$('pop'),hud=$('hud'),go=$('go'),sp=$('sp');
function say(a,b){msgB.innerHTML=a+(b?'<small>'+b+'</small>':'');msgB.style.opacity=1}
function hideSay(){msgB.style.opacity=0}
function popText(t){pop.textContent=t;pop.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.15)',opacity:1,offset:.3},{transform:'scale(1)',opacity:1,offset:.7},{opacity:0}],{duration:900,fill:'forwards'})}
const jo=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return w+((c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b)};
function drawBoard(){
  for(const w of['me','db']){const el=$(w==='me'?'dMe':'dDb');let h='';
    for(let i=0;i<ROUNDS;i++){const r=G.res[i],now=i===G.round&&!r&&G.ph!=='idle';
      h+='<i class="'+(r&&r.win===w?'ok':'')+(now?' now':'')+'">'+(r?r[w].toFixed(1):'')+'</i>'}
    el.innerHTML=h;$(w==='me'?'sMe':'sDb').textContent=G.res.filter(r=>r&&r.win===w).length+'승'}
}
function racer(who,x){return{who,x,z:SEG*2,v:0,steer:0,lean:0,tuck:false,h:0,hv:0,time:0,fin:0,ph:'wait',deep:0,lastCrest:-1,good:false,gi:0,pass:0,miss:0,
  ai:who==='db'?{sk:0.6+Math.random()*0.3,lane:0.3,react:0.12+Math.random()*0.3,miss:0}:null}}
function newGame(go){G={round:0,res:[],clock:0,parts:[],sky:0,shake:0,frame:0,ph:'idle'};startRound(go)}
function startRound(go){
  buildTrack(1000+G.round*37+Math.floor(Math.random()*9));
  G.me=racer('me',-0.33);G.db=racer('db',0.33);G.ph=go?'intro':'idle';G.t=0;G.cn=0;G.lead=null;G.bonkCD=0;G.after=0;hold={l:false,r:false};
  drawBoard();
  if(go)say(['첫째','둘째','셋째'][G.round]+' 판 · '+jo(OPN,'과','와')+' 스키 활강','「출발!」 소리에 맞춰 「출발」 버튼<br>깃발 문 쪽으로 「왼쪽」 또는 「오른쪽」 버튼 · 「속도」 버튼');
  setGo();
}
const nextBend=R=>CURV.find(c=>c.s1*SEG>R.z);
document.head.insertAdjacentHTML('beforeend','<style>#go{display:flex;padding:0;overflow:hidden}#go .h{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:0;font:800 19px inherit}#go .h+.h{border-left:2px solid #ffffff55}#go .h small{font-size:12px;font-weight:500;opacity:.85}#go .h.on{background:#0003}#go .h.now{animation:nw .4s infinite alternate}</style>');
function setGo(){const R=G&&G.me;
  const half=(a,b,ca,cb,sa,sb)=>'<span class="h '+ca+'">'+a+'<small>'+sa+'</small></span><span class="h '+cb+'">'+b+'<small>'+sb+'</small></span>';
  const Rt=(c,a,b)=>{sp.className=c;sp.innerHTML=a+'<small>'+b+'</small>'};
  if(!R||G.ph==='intro'||G.ph==='idle'){go.className='wait';go.innerHTML=half('◀ 왼쪽','오른쪽 ▶','','','타면 누르기','타면 누르기');Rt('wait','속도','곧 출발');return}
  if(G.ph==='count'){go.className='wait';go.innerHTML=half('◀ 왼쪽','오른쪽 ▶','','','타면 누르기','타면 누르기');const now=G.t>=3;Rt(now?'now':'',now?'지금 출발!':'출발','소리에 맞춰 누르기');return}
  if(R.ph==='ride'&&!R.fin){const g=GATES[R.gi],d=g&&g.z-R.z<9000?g.x-R.x:0,want=Math.abs(d)>0.07?Math.sign(d):0;
    go.className='';go.innerHTML=half('◀ 왼쪽','오른쪽 ▶',R.steer<0?'on':want<0?'now':'',R.steer>0?'on':want>0?'now':'',want<0?'지금 누르기':'누르고 있기',want>0?'지금 누르기':'누르고 있기');
    const bmp=S.slice(Math.floor(R.z/SEG),Math.floor(R.z/SEG)+18).some(q=>q.crest);
    Rt(R.tuck?'on':bmp?'now':'',R.tuck?'속도':bmp?'속도':'속도',R.tuck?'몸을 낮췄어요':bmp?'둔덕! 누르고 있기':'누르고 있기');return}
  go.className='wait';go.innerHTML=half('◀ 왼쪽','오른쪽 ▶','','','','');Rt('wait','잠깐','다음 판으로');
}
let hold={l:false,r:false};
function applySteer(){if(G&&G.me)G.me.steer=(hold.r?1:0)-(hold.l?1:0)}
function pressL(v){if(v)ac();hold.l=v;if(v)hold.r=false;applySteer();setGo()}
function pressR(v){if(v)ac();hold.r=v;if(v)hold.l=false;applySteer();setGo()}
function pressJ(v){pressL(v)}
function pressS(v){if(v){ac();aeInit()}const R=G&&G.me;if(!R)return;
  if(v&&G.ph==='count'){if(G.t>=3&&G.t<3.45&&!R.good){R.good=true;R.v+=1800;popText('좋은 출발!');whoosh();crunch(0.3,6)}else if(G.t<3){popText('아직이에요');}return}
  R.tuck=v&&R.ph==='ride'&&!R.fin;setGo()}
window.pressJ=pressJ;window.pressS=pressS;window.pressL=pressL;window.pressR=pressR;
/* 왼쪽 단추 하나: 누른 자리(왼쪽 반 / 오른쪽 반)로 꺾음 · 누른 채 옆으로 밀어도 바뀜 */
function padSet(e){const r=go.getBoundingClientRect();if(e.clientX<r.left+r.width/2)pressL(true);else pressR(true)}
go.addEventListener('pointerdown',e=>{e.preventDefault();go.setPointerCapture(e.pointerId);padSet(e)});
go.addEventListener('pointermove',e=>{if(e.buttons||e.pressure>0)padSet(e)});
const padOff=()=>{pressL(false);pressR(false)};go.addEventListener('pointerup',padOff);go.addEventListener('pointercancel',padOff);
sp.addEventListener('pointerdown',e=>{e.preventDefault();sp.setPointerCapture(e.pointerId);pressS(true)});
sp.addEventListener('pointerup',()=>pressS(false));sp.addEventListener('pointercancel',()=>pressS(false));
const snd=$('snd');function sndTxt(){snd.textContent=muted?'소리 끔':'소리 켬'}sndTxt();
snd.onclick=()=>{muted=!muted;try{localStorage.setItem('nori-slalom-snd',muted?'0':'1')}catch(e){}sndTxt();if(!muted)ac()};
$('btnStart').addEventListener('click',()=>{ac();aeInit();$('pIntro').classList.add('hidden');newGame(true)});
$('btnAgain').addEventListener('click',()=>{ac();$('pEnd').classList.add('hidden');newGame(true)});

/* 한 사람 움직이기 */
function ride(R,dt){
  if(R.ph!=='ride')return;
  if(!R.fin)R.time+=dt;
  const s=seg(R.z),dy=s.p2.y-s.p1.y,spd=R.v/VMAX;
  if(R.ai){const A=R.ai,ah=seg(R.z+SEG*(4+Math.round((1-A.sk)*8)));
    /* 다음 깃발 문을 노림 · 솜씨에 따라 가끔 빗나감 */
    const g=GATES[R.gi];if(A.gi!==R.gi){A.gi=R.gi;A.err=Math.random()<(1-A.sk)*0.45?(Math.random()<0.5?-1:1)*(0.32+Math.random()*0.15):(Math.random()-0.5)*0.12}
    A.lane=g&&g.z-R.z<SEG*80?g.x+A.err:0;
    let st=(A.lane-R.x)*4+ah.curve*0.1*spd/(1.15*spd+0.3);
    if(A.miss>0){A.miss-=dt;st*=0.2}else if(Math.random()<(1-A.sk)*0.006)A.miss=0.5+Math.random()*0.6;
    R.steer=Math.max(-1,Math.min(1,st));
    const near=S.slice(Math.floor(R.z/SEG),Math.floor(R.z/SEG)+14).some(q=>q.crest);
    R.tuck=!R.fin&&(near||(Math.abs(ah.curve)<2.2&&Math.abs(A.lane-R.x)<0.15))&&Math.random()<0.985}
  /* 빠르기: 내리막은 빨라지고 · 몸 낮추면 더 · 깊은 눈은 느려짐 */
  const tk=R.tuck&&!R.fin,cap=tk?VTUCK:VMAX;
  let acc=-dy/SEG*9000-0.08*R.v*(R.fin?5:1)+(R.fin?0:tk?1300:450);
  if(R.ai){const gap=G.me.z-R.z;acc+=Math.max(-700,Math.min(700,gap*0.25))*(R.fin?0:1);acc*=0.97}
  R.v+=acc*dt;R.v=Math.max(R.fin?0:900,Math.min(Math.max(cap,R.v-1200*dt),R.v));
  /* 굽은 곳은 바깥으로 밀림 · 꺾어서 버팀 */
  if(R.h<=0)R.x+=(-s.curve*0.1*spd+R.steer*(1.15*spd+0.3))*dt;
  R.lean+=(R.steer-R.lean)*Math.min(1,dt*6);
  const deep=Math.abs(R.x)>0.9;
  if(deep&&R.h<=0){R.v*=1-0.9*dt;if(G.frame%3===0&&R===G.me)G.parts.push({sx:W/2+(R.x>0?50:-50),sy:H-120,vx:(R.x>0?1:-1)*90,vy:-90,l:0.45,s:4});
    if(!R.deep){R.deep=1;if(R===G.me){popText('푹! 깊은 눈');puff()}}}else R.deep=0;
  R.x=Math.max(-1.12,Math.min(1.12,R.x));
  /* 둔덕 꼭대기에서 붕 */
  if(s.crest&&R.lastCrest!==s.i&&R.h<=0){R.lastCrest=s.i;R.hv=200+spd*300*(R.tuck?1.25:1);R.h=0.01;if(R===G.me){whoosh();popText(R.tuck?'붕~!!':'붕~')}}
  if(R.h>0){R.h+=R.hv*dt;R.hv-=1500*dt;if(R.h<=0){R.h=0;R.v+=380;if(R===G.me){land();G.shake=0.12;if(!R.fin)popText('사뿐!')}else if(Math.abs(R.z-G.me.z)<4000)crunch(0.12,4)}}
  if(R===G.me&&!R.fin&&Math.abs(R.steer)>0&&spd>0.3&&G.frame%12===0){carve(0.05+spd*0.07);G.parts.push({sx:W/2-R.steer*40,sy:H-112,vx:-R.steer*160,vy:-70,l:0.4,s:3})}
  R.z+=R.v*dt;
  const g=GATES[R.gi];
  if(g&&R.z>=g.z){R.gi++;const ok=Math.abs(R.x-g.x)<=GW;
    if(ok){R.pass++;R.v+=260;if(R===G.me){ding();popText('쏙! 통과');if(R.pass%3===0)cheer()}}
    else{R.miss++;R.v*=0.88;if(R===G.me){missS();popText('아까워! +0.5초')}}}
  if(R.z>FIN&&!R.fin){R.fin=1;R.finT=R.time+R.miss*0.5}
  if(R.z>TRACKLEN-SEG*25){R.z=TRACKLEN-SEG*25;R.v=0}
}
function step(dt){
  G.clock+=dt;G.t+=dt;if(G.shake>0)G.shake-=dt;if(G.bonkCD>0)G.bonkCD-=dt;
  const me=G.me,db=G.db;
  aeUpdate(me,db,dt);
  if(G.ph==='idle')return;
  if(G.ph==='intro'){if(G.t>2.2){G.ph='count';G.t=0;hideSay();setGo()}}
  else if(G.ph==='count'){
    const c=['3','2','1'];G.cn=G.cn||0;if(G.cn<3&&G.t>=G.cn){popText(c[G.cn]);beep(false);G.cn++}
    if(G.t>=3&&G.cn===3){G.cn=4;popText('출발!');beep(true);me.ph='ride';db.ph='ride';me.v=1500;db.v=1500;setTimeout(()=>{if(db.ai&&Math.random()<db.ai.sk)db.v+=1500},db.ai.react*1000)}
    ride(me,dt);ride(db,dt);
    if(G.frame%3===0)setGo();
    if(G.t>3.5){G.ph='race';setGo()}
  }else if(G.ph==='race'||G.ph==='after'){
    ride(me,dt);ride(db,dt);
    /* 부딪힘: 서로 살짝 튕겨 남(다치지 않음) */
    if(Math.abs(me.z-db.z)<SEG*0.7&&Math.abs(me.x-db.x)<0.32&&me.h<=0&&db.h<=0&&G.bonkCD<=0){G.bonkCD=1;const d=me.x<db.x?-1:1;me.x+=d*0.16;db.x-=d*0.16;me.v*=0.93;db.v*=0.93;bonk();popText('앗, 조심!')}
    /* 앞지르기 */
    if(G.ph==='race'){const lead=me.z>=db.z?'me':'db';if(G.lead&&lead!==G.lead&&Math.abs(me.z-db.z)<SEG*3){if(lead==='me'){popText('앞질렀다!');cheer()}else popText(jo(OPN,'이','가')+' 앞으로!')}G.lead=lead}
    if(G.frame%3===0)setGo();
    if(me.fin&&!db.fin&&me.time-me.finT>5){db.fin=1;db.finT=db.time+(FIN-db.z)/Math.max(db.v,3000)+(db.miss+GATES.length-db.gi)*0.5*0.3}
    if(me.fin&&db.fin&&G.ph==='race'){G.ph='after';G.after=0;
      const win=me.finT<=db.finT?'me':'db',gap=Math.abs(me.finT-db.finT);G.res[G.round]={me:me.finT,db:db.finT,win};drawBoard();finFan();cheer();
      say(win==='me'?'내가 먼저 도착! 🏁':jo(OPN,'이','가')+' 먼저 도착 🏁','깃발 문 나 '+me.pass+' / '+GATES.length+' · '+OPN+' '+db.pass+' / '+GATES.length+' · '+(gap<0.3?'아슬아슬 '+gap.toFixed(2)+'초 차이!':gap.toFixed(1)+'초 차이'));setGo()}
    if(G.ph==='after'){G.after+=dt;if(G.after>4&&!G.nx){G.nx=1;nextRound()}}
  }
  for(const p of G.parts){p.sx+=p.vx*dt;p.sy+=p.vy*dt;p.vy+=220*dt;p.l-=dt}G.parts=G.parts.filter(p=>p.l>0);
  if(me.ph==='ride'){const m=Math.max(1,Math.round(Math.abs(me.z-db.z)/100)),pl=me.fin&&db.fin?'':me.z>=db.z?'<b style="color:var(--me);font-size:20px">1등</b> · '+OPN+' '+m+'m 뒤':'<b style="color:var(--db);font-size:20px">2등</b> · '+OPN+' '+m+'m 앞';
    hud.innerHTML='⏱ '+me.time.toFixed(1)+'초'+(me.miss?' <small style="color:#a55">+'+(me.miss*0.5).toFixed(1)+'</small>':'')+(pl?'<br>'+pl:'')+'<br><small style="font-size:13px">🚩 깃발 문 '+me.pass+' / '+GATES.length+'</small>'}else hud.innerHTML='';
}
function nextRound(){G.nx=0;hideSay();G.round++;
  const a=G.res.filter(r=>r.win==='me').length,b=G.res.filter(r=>r.win==='db').length;
  if(G.round>=ROUNDS||a>=2||b>=2){
    $('endTitle').textContent=a>b?'내가 이겼어요! ⛷️':'아쉽게 졌어요';
    $('endSub').innerHTML=G.res.map((r,i)=>(i+1)+'판 '+r.me.toFixed(1)+'초 : '+r.db.toFixed(1)+'초').join('<br>')+'<br>이긴 판 · 나 '+a+'번 · 상대 '+b+'번';
    $('pEnd').classList.remove('hidden');G.ph='end';setGo();return}
  startRound(true);
}

/* ── 투영 · 그리기 ── */
function proj(p,camX,camY,camZ){const x=p.x-camX,y=p.y-camY,z=p.z-camZ;p.cz=z;p.sc=DEPTH/z;p.sx=W/2+p.sc*x*W/2;p.sy=H*0.46-p.sc*y*W/2;p.sw=p.sc*ROADW*W/2}
function quad(c,x1,y1,x2,y2,x3,y3,x4,y4){cx.fillStyle=c;cx.beginPath();cx.moveTo(x1,y1);cx.lineTo(x2,y2);cx.lineTo(x3,y3);cx.lineTo(x4,y4);cx.closePath();cx.fill()}
const SLED={me:{body:'#22406a',dark:'#152a47',rim:'#7fa3d1'},db:{body:'#6b4a2e',dark:'#4a321f',rim:'#c49a6c'}};
const COAT={me:'#D9488B',db:'#E8692A'},HAT={me:'#F4F0FA',db:'#FFF4EA'},POM={me:'#5B4A8A',db:'#2B3A55'};
function sledRider(x,y,s,tilt,who,lean,T,tuck,h){
  /* 뒤에서 본 스키 타는 사람: 스키 둘 · 다리 · 등 · 헬멧 · 폴 둘 */
  cx.save();cx.translate(x,y);
  cx.fillStyle='rgba(60,90,130,'+(0.2/(1+h*0.02))+')';cx.beginPath();cx.ellipse(0,20*s,44*s,12*s,0,0,TAU);cx.fill();
  cx.translate(0,-h*s);cx.scale(s,s);
  const C=SLED[who],coat=COAT[who],pants=who==='me'?'#5B4A8A':'#2B3A55',tk=tuck?1:0;
  /* 스키 둘(멀리 갈수록 좁아짐 · 끝 둥글게 들림) · 꺾는 쪽으로 살짝 비스듬 */
  const sk=lean*10;
  for(const sd of[-1,1]){const bx=sd*16,tx=sd*24+sk;cx.fillStyle=C.body;cx.beginPath();
    cx.moveTo(bx-7,38);cx.lineTo(tx-4,-58);cx.quadraticCurveTo(tx,-68,tx+4,-58);cx.lineTo(bx+7,38);cx.quadraticCurveTo(bx,44,bx-7,38);cx.fill();
    cx.fillStyle=C.rim;cx.beginPath();cx.moveTo(bx-1.5,32);cx.lineTo(tx-1,-50);cx.lineTo(tx+1,-50);cx.lineTo(bx+1.5,32);cx.fill()}
  cx.rotate(tilt);
  /* 폴(뒤로 · 몸 낮추면 겨드랑이에 끼움) */
  cx.strokeStyle='#8a95a5';cx.lineWidth=3.5;cx.lineCap='round';
  for(const sd of[-1,1]){cx.beginPath();if(tk){cx.moveTo(sd*22,-44);cx.lineTo(sd*46,-20)}else{cx.moveTo(sd*30,-50);cx.lineTo(sd*42,8)}cx.stroke();
    if(!tk){cx.fillStyle='#8a95a5';cx.beginPath();cx.arc(sd*41,2,4,0,TAU);cx.fill()}}
  /* 다리(무릎 굽힘) · 신발 */
  cx.strokeStyle=pants;cx.lineWidth=13;cx.lineJoin='round';
  const hipY=-46+tk*14,kneeY=-22+tk*4;
  for(const sd of[-1,1]){cx.beginPath();cx.moveTo(sd*9+lean*3,hipY);cx.lineTo(sd*16+lean*6,kneeY);cx.lineTo(sd*15,4);cx.stroke()}
  cx.fillStyle='#f4f4f6';for(const sd of[-1,1]){cx.beginPath();cx.roundRect(sd*15-8,0,16,12,5);cx.fill()}
  /* 몸 · 팔 */
  const lx=lean*8,by=-66+tk*20;
  cx.strokeStyle=coat;cx.lineWidth=11;
  for(const sd of[-1,1]){cx.beginPath();cx.moveTo(lx+sd*20,by-6);cx.quadraticCurveTo(lx+sd*32,by+6,tk?sd*22:sd*30,tk?-44:-50);cx.stroke()}
  cx.fillStyle='#fff';for(const sd of[-1,1]){cx.beginPath();cx.arc(tk?sd*22:sd*30,tk?-44:-50,5.5,0,TAU);cx.fill()}
  cx.fillStyle=coat;cx.beginPath();cx.ellipse(lx,by,26,tk?22:28,lean*0.1,0,TAU);cx.fill();
  cx.fillStyle='#ffffff38';cx.beginPath();cx.ellipse(lx-9,by-12,7,5,-0.5,0,TAU);cx.fill();
  /* 머리 · 헬멧 · 고글 끈 */
  const hx=lx*1.2,hy=by-(tk?28:36);
  if(who==='me'){const sw=Math.sin(T*8)*3;cx.strokeStyle='#4a2c1d';cx.lineWidth=6;cx.beginPath();cx.moveTo(hx-3,hy+8);cx.quadraticCurveTo(hx-9,hy+20,hx-5+sw,hy+30);cx.stroke();cx.fillStyle='#F2C14E';cx.beginPath();cx.arc(hx-5+sw,hy+30,3.4,0,TAU);cx.fill()}
  cx.fillStyle='#4a2c1d';cx.beginPath();cx.arc(hx,hy+3,13,0,TAU);cx.fill();
  cx.fillStyle=HAT[who];cx.beginPath();cx.arc(hx,hy,15,Math.PI*0.95,Math.PI*2.05);cx.fill();
  cx.fillStyle=POM[who];cx.beginPath();cx.roundRect(hx-15,hy+1,30,5,2.5);cx.fill();
  cx.restore();
}
function label(x,y,t,c){cx.font='800 14px "Noto Sans KR",sans-serif';cx.textAlign='center';const tw=cx.measureText(t).width+16;cx.fillStyle=c;cx.beginPath();cx.roundRect(x-tw/2,y-16,tw,22,11);cx.fill();cx.beginPath();cx.moveTo(x-6,y+6);cx.bezierCurveTo(x-3,y+15,x+3,y+15,x+6,y+6);cx.fill();cx.fillStyle='#fff';cx.fillText(t,x,y)}
function draw(){
  const me=G.me,db=G.db,T=G.clock;
  cx.setTransform(DPR,0,0,DPR,0,0);
  const sky=cx.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#8fc7f0');sky.addColorStop(0.5,'#dfeefa');sky.addColorStop(1,'#f5fbff');cx.fillStyle=sky;cx.fillRect(0,0,W,H);
  cx.fillStyle='#fff8d8';cx.beginPath();cx.arc(W*0.82,H*0.14,22,0,TAU);cx.fill();
  const so=G.sky*W*4;cx.fillStyle='#e3effa';cx.beginPath();cx.moveTo(0,H*0.5);for(let i=0;i<=W;i+=6){const wx=i+so;cx.lineTo(i,H*0.33+28*Math.sin(wx*0.012)+16*Math.sin(wx*0.031))}cx.lineTo(W,H*0.5);cx.fill();
  cx.fillStyle='#cfe3f3';cx.beginPath();cx.moveTo(0,H*0.5);for(let i=0;i<=W;i+=6){const wx=i+so*1.6;cx.lineTo(i,H*0.40+20*Math.sin(wx*0.02+1))}cx.lineTo(W,H*0.5);cx.fill();
  cx.fillStyle='#fbfdff';cx.fillRect(0,H*0.46,W,H);
  const sh=G.shake>0?(Math.random()-0.5)*G.shake*24:0;cx.save();cx.translate(sh,0);
  const base=seg(me.z),bp=(me.z%SEG)/SEG,camY=base.p1.y+(base.p2.y-base.p1.y)*bp+camH()+me.h*1.2,camZ=me.z-CAMD;
  let x=0,dx=-(base.curve*bp);const list=[];let maxy=H;
  for(let n=0;n<DRAW;n++){const s=S[base.i+n];if(!s)break;
    proj(s.p1,me.x*ROADW-x,camY,camZ);proj(s.p2,me.x*ROADW-x-dx,camY,camZ);x+=dx;dx+=s.curve;s.n=n;
    if(s.p1.cz<=DEPTH||s.p2.sy>=s.p1.sy||s.p2.sy>=maxy){s.vis=false;continue}s.vis=true;list.push(s);maxy=s.p2.sy}
  G.sky+=(base.curve*Math.min(1,me.v/VMAX))*0.0009;
  for(let k=list.length-1;k>=0;k--){const s=list[k],a=s.p1,b=s.p2,alt=Math.floor(s.i/3)%2;
    const ba=a.sc*BANKH*W/2,bb=b.sc*BANKH*W/2;
    quad(alt?'#fbfdff':'#f1f7fc',0,a.sy,W,a.sy,W,b.sy,0,b.sy);
    for(const sd of[-1,1]){const ax=a.sx+sd*a.sw,bx=b.sx+sd*b.sw;
      quad(alt?'#e6f0f8':'#dbe9f4',ax,a.sy,ax+sd*a.sw*0.14,a.sy-ba,bx+sd*b.sw*0.14,b.sy-bb,bx,b.sy);
      quad('#ffffff',ax+sd*a.sw*0.14,a.sy-ba,ax+sd*a.sw*0.24,a.sy-ba*0.9,bx+sd*b.sw*0.24,b.sy-bb*0.9,bx+sd*b.sw*0.14,b.sy-bb)}
    quad(s.bump?(alt?'#eaf3fb':'#dceaf6'):(alt?'#f3f8fc':'#e7f0f8'),a.sx-a.sw,a.sy,a.sx+a.sw,a.sy,b.sx+b.sw,b.sy,b.sx-b.sw,b.sy);
    for(const u of[-0.55,-0.42,0.42,0.55])quad('#d3e3f0',a.sx+a.sw*u-a.sw*0.012,a.sy,a.sx+a.sw*u+a.sw*0.012,a.sy,b.sx+b.sw*u+b.sw*0.012,b.sy,b.sx+b.sw*u-b.sw*0.012,b.sy);
    if(Math.abs(s.i-Math.floor(FIN/SEG))<=1||(s.i>=8&&s.i<=9)){const n=10;for(let q=0;q<n;q++){const u0=-1+2*q/n,u1=-1+2*(q+1)/n;quad((q+s.i)%2?'#1E3A5F':'#ffffff',a.sx+a.sw*u0,a.sy,a.sx+a.sw*u1,a.sy,b.sx+b.sw*u1,b.sy,b.sx+b.sw*u0,b.sy)}}
  }
  /* 곁 장식과 다복을 먼 것부터 */
  const oi=Math.floor(db.z/SEG),ocz=db.z-camZ,close=ocz<SEG*4;
  const drawOpp=()=>{let sx,sy,sc;
    if(close){if(ocz<SEG*0.3)return;sc=DEPTH/ocz;sx=W/2+sc*((db.x-me.x)*ROADW)*W/2;sy=H*0.46-sc*(roadY(db.z)-camY)*W/2;sc*=W/2}
    else{const s=S[oi];if(!s||s.n==null||base.i+s.n!==oi||s.p1.cz<=DEPTH)return;const f=(db.z%SEG)/SEG,a=s.p1,b=s.p2;
      sx=a.sx+(b.sx-a.sx)*f+(a.sw+(b.sw-a.sw)*f)*db.x;sy=a.sy+(b.sy-a.sy)*f;sc=(a.sc+(b.sc-a.sc)*f)*W/2}
    const k=sc/((DEPTH/CAMD)*W/2)*sMe()*(1+Math.min(1,Math.max(0,ocz-CAMD)/3000)*0.6);if(k<0.05||sy<0||sy>H+200)return;const tilt=db.lean*0.12+(db.deep?Math.sign(db.x)*0.15:0);
    sledRider(sx,sy-4*k,k,tilt,'db',db.lean,T,db.tuck,db.h*0.6);
    if(k>0.12&&k<1.25)label(sx,sy-(db.tuck?112:132)*k-db.h*0.6*k-6,OPN,'#E8692A')};
  for(let k=list.length-1;k>=0;k--){const s=list[k],a=s.p1;
    for(const sp2 of s.spr){const sx=a.sx+a.sw*sp2.x,sy=a.sy-(Math.abs(sp2.x)>1.05?a.sc*BANKH*W/2*0.9:0),sc=a.sc*W/2;
      if(sp2.k==='gate'){const g=GATES[sp2.gi],gx=a.sx+a.sw*g.x,hw=a.sw*GW,h2=sc*900;if(h2<3||h2>H*0.9)continue;const nxt=g.i===me.gi&&me.ph==='ride';
        if(nxt){cx.fillStyle='rgba(255,210,63,'+(0.25+0.15*Math.sin(T*8))+')';cx.beginPath();cx.ellipse(gx,a.sy,hw*1.05,Math.max(3,hw*0.18),0,0,TAU);cx.fill()}
        cx.strokeStyle=g.c;cx.lineWidth=Math.max(1.5,h2*0.045);cx.lineCap='round';cx.beginPath();cx.moveTo(gx-hw,a.sy);cx.lineTo(gx-hw,a.sy-h2);cx.moveTo(gx+hw,a.sy);cx.lineTo(gx+hw,a.sy-h2);cx.stroke();
        const wv=Math.sin(T*5+g.i)*h2*0.02;cx.fillStyle=g.c;cx.beginPath();cx.roundRect(gx-hw,a.sy-h2+wv,hw*2,h2*0.3,h2*0.06);cx.fill();
        if(h2>18){cx.fillStyle='#fff';cx.font='900 '+Math.round(h2*0.17)+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillText(String(g.i+1),gx,a.sy-h2*0.78+wv)}
        if(nxt&&h2>10){cx.fillStyle='#FFD23F';cx.beginPath();const ay=a.sy-h2*1.18+Math.sin(T*6)*h2*0.04;cx.moveTo(gx-h2*0.09,ay-h2*0.1);cx.lineTo(gx+h2*0.09,ay-h2*0.1);cx.lineTo(gx,ay);cx.closePath();cx.fill()}}
      else if(sp2.k==='post'){const h2=sc*240;if(h2<2||h2>H*0.5)continue;cx.fillStyle='#9fc6e6';cx.beginPath();cx.roundRect(sx-h2*0.06,sy-h2,h2*0.12,h2,h2*0.06);cx.fill()}
      else if(sp2.k==='tree'){const r=sc*240;if(r<2||r>H*0.2)continue;cx.fillStyle='#7a5230';cx.beginPath();cx.roundRect(sx-r*0.12,sy-r*1.2,r*0.24,r*1.2,r*0.08);cx.fill();cx.fillStyle='#5e9e78';cx.beginPath();cx.arc(sx,sy-r*1.55,r*0.8,0,TAU);cx.fill();cx.fillStyle='#fff';cx.beginPath();cx.ellipse(sx,sy-r*2.1,r*0.5,r*0.22,0,0,TAU);cx.fill()}
      else if(sp2.k==='flag'){const h2=sc*520;if(h2<3)continue;cx.strokeStyle='#8a95a5';cx.lineWidth=Math.max(1,h2*0.04);cx.lineCap='round';cx.beginPath();cx.moveTo(sx,sy);cx.lineTo(sx,sy-h2);cx.stroke();
        const wv=Math.sin(T*6+s.i)*h2*0.05;cx.fillStyle=sp2.c;{const d=(sp2.x>0?-1:1)*h2,y1=sy-h2*.98,y2=sy-h2*.72;cx.beginPath();cx.moveTo(sx,y1);cx.bezierCurveTo(sx+d*.14,y1-h2*.05+wv,sx+d*.24,y1+h2*.05+wv,sx+d*.34,y1+wv);cx.quadraticCurveTo(sx+d*.42,y1+wv,sx+d*.42,y1+h2*.08+wv);cx.lineTo(sx+d*.42,y2-h2*.08+wv);cx.quadraticCurveTo(sx+d*.42,y2+wv,sx+d*.34,y2+wv);cx.bezierCurveTo(sx+d*.24,y2+h2*.05+wv,sx+d*.14,y2-h2*.05+wv,sx,y2);cx.closePath();cx.fill()}}
      else if(sp2.k==='fan'){const f=sc*5;if(f<0.15)continue;const done=G.ph==='after';
        cx.save();cx.translate(sx,sy);cx.scale(f,f);fan(0,0,sp2.c[0],sp2.c[1],sp2.g,T,sp2.i%3===0?'clap':'yay',sp2.i);cx.restore();if(f>0.5)breath(sx+8*f,sy-58*f,f,T,sp2.i);
        if(f>0.45){const ph=(T*0.9+sp2.i*0.37)%2;if(ph<1){const ws=done?['잘했어!','최고!','짝짝짝!']:G.ph==='count'||G.ph==='intro'||G.ph==='idle'?['힘내!','준비!','와아!']:['달려!','힘내!','와아!','멋져!'],w=ws[(sp2.i+Math.floor(T*0.9+sp2.i*0.37))%ws.length];
          cx.font='800 '+Math.round(Math.min(18,13*f))+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.globalAlpha=Math.min(1,(1-ph)*2.5);const tw=cx.measureText(w).width+12,yy=sy-100*f-ph*12;
          cx.fillStyle='#fff';cx.beginPath();cx.roundRect(sx-tw/2,yy-16,tw,22,10);cx.fill();cx.fillStyle='#1E3A5F';cx.fillText(w,sx,yy);cx.globalAlpha=1}}}
      else if(sp2.k==='sign'||sp2.k==='bsign'){const w2=sc*900,h2=w2*0.42;if(w2<6||w2>W*0.45)continue;const now=sp2.k==='sign'&&me.ph==='ride'&&nextBend(me)&&nextBend(me).ci===sp2.ci;
        cx.fillStyle=now?'rgba(255,210,63,'+(0.75+0.25*Math.sin(T*8))+')':'#ffffff';cx.beginPath();cx.roundRect(sx-w2/2,sy-h2*2.2,w2,h2,h2/2);cx.fill();
        cx.fillStyle='#B5307A';cx.font='900 '+Math.round(h2*0.6)+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillText(sp2.k==='bsign'?'둔덕 붕~':sp2.dir<0?'◀ 왼쪽':'오른쪽 ▶',sx,sy-h2*2.2+h2*0.72)}
      else if(sp2.k==='dog'){const f=sc*7;if(f<0.12)continue;cx.save();cx.translate(sx+Math.sin(T*2+s.i)*f*20,sy);cx.scale(f*(sp2.x>0?-1:1),f);dog(0,0,sp2.col,T,true,1);cx.restore()}
      else if(sp2.k==='arch'){const w2=a.sw*2.5,h2=a.sc*BANKH*W/2*4.2;cx.strokeStyle='#B5307A';cx.lineWidth=Math.max(3,w2*0.04);cx.lineCap='round';cx.beginPath();cx.moveTo(sx-w2/2,a.sy);cx.lineTo(sx-w2/2,a.sy-h2);cx.quadraticCurveTo(sx,a.sy-h2*1.35,sx+w2/2,a.sy-h2);cx.lineTo(sx+w2/2,a.sy);cx.stroke();
        cx.fillStyle='#B5307A';cx.font='900 '+Math.round(Math.max(10,w2*0.07))+'px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillText('🏁 도착',sx,a.sy-h2*1.1)}}
    if(!close&&s.i===oi)drawOpp()}
  for(let i=0;i<4;i++){const px=((T*(40+i*12)+i*170)%(W+120))-60,py=H*0.12+i*16+Math.sin(T*1.4+i)*8;bird(px,py,T,i,1.1+i*0.15)}
  /* 출발 · 도착 때 곁에서 함께 달리는 강아지 */
  if(G.ph!=='race'||me.time<2.5){cx.save();cx.translate(W*0.14+Math.sin(T*3)*6,H-150);cx.scale(1.4,1.4);dog(0,0,'#ffffff',T,me.v>100||G.ph==='intro',1);cx.restore()}
  if(close&&db.z>=me.z)drawOpp();
  /* 나 */
  const s=sMe(),sy=H-124,tilt=me.lean*0.12+(me.deep?Math.sign(me.x)*0.15:0);
  sledRider(W/2,sy,s,tilt,'me',me.lean,T,me.tuck,me.h*0.6);
  label(W/2,sy-(me.tuck?112:132)*s-me.h*0.6*s,'나','#D9488B');
  if(close&&db.z<me.z)drawOpp();
  if(me.v>3500&&me.h<=0&&G.frame%2===0)G.parts.push({sx:W/2+(Math.random()-0.5)*90*s,sy:sy+8,vx:(Math.random()-0.5)*140,vy:30,l:0.3,s:2.6});
  for(const p of G.parts){cx.fillStyle='#ffffff';cx.globalAlpha=Math.min(1,p.l*2);cx.beginPath();cx.arc(p.sx,p.sy,p.s,0,TAU);cx.fill();cx.globalAlpha=1}
  cx.restore();
  /* 속도 막대 */
  {const f=Math.max(0,Math.min(1,me.v/VTUCK)),bx=14,by=H*0.30,bh=H*0.28;cx.fillStyle='rgba(255,255,255,.85)';cx.beginPath();cx.roundRect(bx-4,by-26,40,bh+52,14);cx.fill();
    cx.fillStyle='#e5e9ef';cx.beginPath();cx.roundRect(bx+6,by,20,bh,10);cx.fill();const g=cx.createLinearGradient(0,by+bh,0,by);g.addColorStop(0,'#4DA3FF');g.addColorStop(0.6,'#F2A541');g.addColorStop(1,'#D9488B');
    cx.fillStyle=g;cx.beginPath();cx.roundRect(bx+6,by+bh*(1-f),20,bh*f,10);cx.fill();cx.font='900 15px "Noto Sans KR",sans-serif';cx.textAlign='center';cx.fillStyle='#1E3A5F';cx.fillText(Math.round(me.v/300),bx+16,by-8);
    cx.font='600 10px "Noto Sans KR",sans-serif';cx.fillText('km/h',bx+16,by+bh+16)}
  /* 깊은 눈 가까이 가면 가장자리 하얗게 */
  if(me.ph==='ride'&&Math.abs(me.x)>0.72){const al=Math.min(0.55,(Math.abs(me.x)-0.72)*1.6);const g=cx.createLinearGradient(me.x>0?W:0,0,me.x>0?W-100:100,0);g.addColorStop(0,'rgba(120,170,220,'+al+')');g.addColorStop(1,'rgba(120,170,220,0)');cx.fillStyle=g;cx.fillRect(0,0,W,H)}
}
const sMe=()=>Math.min(1.15,W/380);
const camH=()=>(H*0.54-124)/((DEPTH/CAMD)*W/2);

/* ── 소리 들어 보기 판 ── */
document.head.insertAdjacentHTML('beforeend','<style>#sndP{position:fixed;left:12px;right:12px;top:170px;background:#fffffff5;border-radius:16px;padding:12px;box-shadow:0 4px 18px #0003;display:none;z-index:9}#sndP b{display:block;font-size:15px;margin-bottom:8px;color:#1E3A5F}#sndP button{margin:3px;border:0;border-radius:14px;padding:9px 11px;background:#eef2f7;font:700 13px inherit;font-family:inherit;color:#1E3A5F}#sndP .x{background:#1E3A5F;color:#fff}</style>');
{const t=document.createElement('button');t.id='sndT';t.type='button';t.textContent='🎧';t.setAttribute('aria-label','소리 들어 보기');/* 시작 판과 끝 판의 글을 덮지 않게 그동안은 감춤(전수-12) */{const c=document.createElement('style');c.textContent='#pIntro:not(.hidden)~#sndT,#pEnd:not(.hidden)~#sndT{display:none!important}';document.head.appendChild(c)}t.style.cssText='position:absolute;right:10px;top:10px;z-index:5;background:#fff;border:0;border-radius:20px;height:34px;width:36px;padding:0;font-size:16px;box-shadow:0 1px 4px #0002';bd.appendChild(t);
 const P=document.createElement('div');P.id='sndP';P.innerHTML='<b>🎧 스키 소리 들어 보기</b>'+[['slow','눈 미끄럼 · 느리게'],['fast','눈 미끄럼 · 빠르게'],['carve','꺾을 때 쉬익'],['gate','깃발 문 통과'],['miss','깃발 문 놓침'],['deep','깊은 눈 푹'],['jump','둔덕 붕~ · 사뿐'],['bonk','서로 살짝 톡'],['count','출발 신호'],['bell','응원 방울'],['fin','도착']].map(x=>'<button data-k="'+x[0]+'">'+x[1]+'</button>').join('')+'<button class="x" data-k="close">닫기</button>';document.body.appendChild(P);
 t.onclick=()=>{ac();aeInit();P.style.display=P.style.display==='block'?'none':'block'};
 P.onclick=e=>{const k=e.target.dataset&&e.target.dataset.k;if(!k)return;ac();aeInit();if(k==='close'){P.style.display='none';return}demo(k)}}
let DEMO=null;
function demo(k){const fake=v=>({ph:'ride',v,z:G.me.z,x:0,h:0});
  if(k==='slow')DEMO={R:fake(3000),until:performance.now()+2200};if(k==='fast')DEMO={R:fake(12000),until:performance.now()+2200};
  if(k==='carve')for(let i=0;i<4;i++)setTimeout(()=>carve(0.14),i*260);if(k==='gate')ding();if(k==='miss')missS();if(k==='deep')puff();if(k==='jump'){whoosh();setTimeout(land,700)}if(k==='bonk')bonk();
  if(k==='count'){[0,1,2].forEach(i=>setTimeout(()=>beep(false),i*700));setTimeout(()=>beep(true),2100)}
  if(k==='bell')for(let i=0;i<8;i++)setTimeout(()=>bell(0.12,(Math.random()*2-1)*0.8),i*200);
  if(k==='fin'){finFan();cheer();for(let i=0;i<8;i++)setTimeout(()=>bell(0.1,(Math.random()*2-1)*0.8),i*180)}}

let last=0;
function loop(t){let dt=Math.min(0.033,(t-last)/1000||0);last=t;if(G&&G.ph!=='end'){G.frame++;step(dt);if(DEMO){if(performance.now()<DEMO.until)aeUpdate(DEMO.R,null,0);else DEMO=null}draw()}requestAnimationFrame(loop)}
window.__GATES=GATES;window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
