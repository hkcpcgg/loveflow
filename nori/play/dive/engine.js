/* ★ 현재 버전 ▶ nori/play/dive/index.html 의 engine.js · v1.0 · 261229 · 대표 12/29 12:16 「좋아, 올리세요. 재밌어」(시안 아티팩트 v0.4) · 「놀이공원」 다섯째 「다이빙」
   놀이: 깊은 협곡의 다섯 높이(18 · 42 · 76 · 120 · 180m)에서 상대와 나란히 뛰어내림 · 한 판 약 2분 · 다치는 모습 없음
   차례(G.ph): up 올라감 › ready 손님이 「뛸 준비 됐어요」를 누름(9초면 저절로) › bounce 발판 구르기 셋 › air 떨어짐(G.ts 로 느리게) › 물 위로 떠올라 손 흔들기 › card 이번 점수판(6초면 저절로)
   버튼: 뒤로 돌기 · 앞으로 돌기 = 누르고 있기 / 오른쪽 큰 버튼 = 때에 따라 뛸 준비 · 구르기 · 입수 · 다음 높이
   점수【대표 결정 없음】: 높이 뛰기 100점까지 · 한 바퀴 50점 · 입수 200점까지(너무 일찍 누르면 몸이 넘어가며 줄어듦)
   상대: 솜씨(G.skill)는 시작할 때 정해지고 손님 점수를 따라가지 않음 · 상대 이름은 #opN 글 */
(()=>{'use strict';
const $=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d'),D=Math.PI/180,PI2=Math.PI*2,cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
let W=1,H=1;const fit=()=>{const r=$('board').getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0)};new ResizeObserver(fit).observe($('board'));fit();
let C={p:[0,9,40],f:[0,0,-1],u:[0,1,0],r:[1,0,0],F:500};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8),ON=OPN.length>4?OPN.slice(0,3)+'…':OPN,CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V=p=>{const d=[p[0]-C.p[0],p[1]-C.p[1],p[2]-C.p[2]];return[dot(d,C.r),dot(d,C.u),dot(d,C.f)]};
const LG=(p,q,t)=>`rgb(${[0,1,2].map(i=>Math.round(mix(p[i],q[i],t)))})`;const NR=.35,S=v=>[W/2+C.F*v[0]/v[2],H*.5-C.F*v[1]/v[2]];
function poly(ps,col){const v=ps.map(V),o=[];for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length];if(a[2]>NR)o.push(a);if((a[2]>NR)!==(b[2]>NR)){const t=(NR-a[2])/(b[2]-a[2]);o.push([mix(a[0],b[0],t),mix(a[1],b[1],t),NR])}}
 if(o.length<3)return;c.beginPath();o.forEach((q,i)=>{const s=S(q);i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1])});c.closePath();c.fillStyle=col;c.fill()}
function line(a,b,w,col){let p=V(a),q=V(b);if(p[2]<NR&&q[2]<NR)return;if(p[2]<NR||q[2]<NR){const t=(NR-p[2])/(q[2]-p[2]),m=[mix(p[0],q[0],t),mix(p[1],q[1],t),NR];if(p[2]<NR)p=m;else q=m}
 const s=S(p),e=S(q),w1=cl(w*C.F/p[2],.6,60)/2,w2=cl(w*C.F/q[2],.6,60)/2,n=Math.atan2(e[1]-s[1],e[0]-s[0])+Math.PI/2,cs=Math.cos(n),sn=Math.sin(n);c.fillStyle=col;c.beginPath();c.moveTo(s[0]+cs*w1,s[1]+sn*w1);c.lineTo(e[0]+cs*w2,e[1]+sn*w2);c.lineTo(e[0]-cs*w2,e[1]-sn*w2);c.lineTo(s[0]-cs*w1,s[1]-sn*w1);c.fill();c.beginPath();c.arc(s[0],s[1],w1,0,7);c.arc(e[0],e[1],w2,0,7);c.fill()}
function ball(p,r,col){const v=V(p);if(v[2]<NR+.1)return;const s=S(v),R=r*C.F/v[2];if(R<.4||s[0]<-R||s[0]>W+R||s[1]<-R||s[1]>H+R)return;c.fillStyle=col;c.beginPath();c.arc(s[0],s[1],R,0,7);c.fill()}

const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(91);
/* ── 협곡 ── 앞 = +x · 위 = y · 나 z -2.3 · 다복 z +2.3 · 물 y 0 */
const HT=[18,42,76,120,180],ZM=2.3,TOP=234;
const XS=[-16,-8,0,7,14,22,31,42,56,74],YS=[];for(let y=0;y<=TOP;y+=9)YS.push(y);
const wz=(sd,i,j)=>{const x=XS[i],y=YS[j];let h=Math.sin(i*2.3+j*1.7+sd*3)*1.5+Math.sin(i*5.1+j*.9)*1.1;return sd*(13.5+x*.13+y*.05+h+(x>40?(x-40)*.35:0))};
const ROCK=[['#B98B62','#AD7F58','#C2966D','#A3754F'],['#A98468','#9C785D','#B48F73','#8F6D54']];
const TR=[],LED=[],FALLS=[],ROPE=[],BAL=[],BRD=[],PUF=[],PC=['#E5558A','#3E86C6','#F2B632','#8E5BB5','#E8692A','#3FA57A'];
for(const sd of[-1,1])for(let j=1;j<YS.length-1;j++)for(let i=1;i<XS.length-2;i++){if(rnd()<.62)TR.push({p:[XS[i]+rnd()*5,YS[j]+rnd()*7,0],sd,i,j,r:.9+rnd()*1.3,k:rnd()});if(rnd()<.14)LED.push({sd,i,j,n:2+(rnd()*3|0),c:(rnd()*6)|0})}
FALLS.push({sd:-1,x:17,w:2.6,y:206},{sd:1,x:27,w:3.4,y:150},{sd:1,x:10,w:1.6,y:64},{sd:-1,x:34,w:3,y:96});
for(let y=20;y<222;y+=13+rnd()*6)ROPE.push({x:11+rnd()*12,y,c:rnd()});
for(let i=0;i<8;i++)BAL.push([20+rnd()*26,22+i*28,(rnd()-.5)*16,PC[i%6]]);
for(let i=0;i<22;i++)BRD.push([6+rnd()*30,8+rnd()*200,(rnd()-.5)*18,rnd()*6]);
for(let i=0;i<30;i++)PUF.push([2+rnd()*24,112+rnd()*84,(rnd()<.5?-1:1)*(5+rnd()*7),1.4+rnd()*2.6]);
const FLO=[...Array(12)].map((_,i)=>({x:15+rnd()*34,z:(rnd()-.5)*20,k:i%3,c:PC[i%6]}));
/* ── 상태 ── */
const mk=z=>({z,x:0,y:0,vy:0,vx:0,a:0,w:0,tk:0,st:0,pw:0,on:true,in:false,inT:0,q:0,turn:0,ac:0,ent:false,hop:0}),mkS=()=>({h:0,t:0,n:0,e:0,ok:0});
const G={run:false,t:0,ph:'wait',vt:0,n:0,m:mk(-ZM),e:mk(ZM),me:mkS(),db:mkS(),hold:0,shown:0,shD:0,shk:0,by:HT[0],ts:1};window.NB_G=()=>G;
const DR=[],FL=[],SPK=[],LENS=[];
const spray=(o,n,pw,k=1)=>{for(let i=0;i<n;i++){const a=Math.random()*PI2,r=Math.random();DR.push({p:[o[0]+Math.cos(a)*r*1.1*k,.2,o[2]+Math.sin(a)*r*1.1*k],v:[Math.cos(a)*pw*.3*r,pw*(.45+Math.random()*.6),Math.sin(a)*pw*.3*r],t:0,r:(.1+Math.random()*.26)*k})}};
const RIP=[];
function world(){const fy=C.f[1],uy=C.u[1],y0=uy<=.03?-9999:H*.5+C.F*fy/uy;
 const g=c.createLinearGradient(0,y0-H,0,y0+4);g.addColorStop(0,'#3E93DE');g.addColorStop(.6,'#93D0F2');g.addColorStop(1,'#FDF3D6');c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40);
 const sun=[C.p[0]+320,C.p[1]+95,C.p[2]+70];c.globalAlpha=.4;ball(sun,36,'#FFF6CF');c.globalAlpha=1;ball(sun,22,'#FFF3BD');
 for(let i=0;i<7;i++){const q=[C.p[0]+300,C.p[1]+40+((i*37)%50),C.p[2]-190+i*62];for(let k=-1;k<2;k++)ball([q[0],q[1]+(k?0:4),q[2]+k*13],k?10:15,'#fff')}
 if(y0<H+900){const h=c.createLinearGradient(0,y0,0,y0+H);h.addColorStop(0,'#8FD3E8');h.addColorStop(.25,'#3FA9D0');h.addColorStop(1,'#1E86B8');c.fillStyle=h;c.fillRect(-20,y0,W+40,H*4)}
 [[150,-70,16],[210,46,22],[170,96,14]].forEach(([x,z,r])=>{ball([x,-r*.35,z],r,'#6FAE74');ball([x+4,-r*.4,z+r*.9],r*.7,'#82BD82')});
 /* 물 */
 poly([[-20,0,-15],[74,0,-34],[74,0,34],[-20,0,15]],'#2F9CCB');
 for(let i=0;i<46;i++){const x=-6+((i*13.7)%66),z=((i*7.3)%26)-13,w=.8+((i*3.1)%1.8),s=Math.sin(G.t*1.6+i)*.5;poly([[x,.02,z-w+s],[x+.35,.02,z+s],[x,.02,z+w+s],[x-.2,.02,z+s]],i%3?'#5CBCE2':'#8AD6F0')}
 for(const z of[-ZM,ZM])[[2.4,'#fff'],[1.8,z<0?'#E5558A':'#E8692A'],[1.2,'#fff'],[.6,z<0?'#E5558A':'#E8692A']].forEach(([r,k],n)=>{const a=[];for(let i=0;i<18;i++){const t=i/18*PI2;a.push([G.tx+Math.cos(t)*r,.03+n*.004,z+Math.sin(t)*r*.92])}poly(a,k)});
 for(let i=RIP.length;i--;){const r=RIP[i],R=.6+r.t*4.2,al=cl(1-r.t/1.8,0,1);for(let k=0;k<14;k++){const a=k/14*PI2,b=(k+1)/14*PI2;c.globalAlpha=al;line([r.x+Math.cos(a)*R,.06,r.z+Math.sin(a)*R],[r.x+Math.cos(b)*R,.06,r.z+Math.sin(b)*R],.16,'#fff')}c.globalAlpha=1}}
const it=[],ad=(p,f,b=0)=>{const v=V(p);if(v[2]>-6&&v[2]<330)it.push([v[2]+b,f])};
function wall(){for(const sd of[-1,1])for(let j=0;j<YS.length-1;j++){if(Math.abs(YS[j]-C.p[1])>130)continue;for(let i=0;i<XS.length-1;i++){const P=(a,b)=>[XS[a],YS[b],wz(sd,a,b)],A=P(i,j),B=P(i+1,j),E=P(i+1,j+1),F=P(i,j+1),m=[(A[0]+E[0])/2,(A[1]+E[1])/2,(A[2]+E[2])/2],s=(i*7+j*3+(sd>0?2:0))%4;ad([m[0],m[1],m[2]*1.02],()=>{poly([A,B,E,F],ROCK[sd>0?1:0][s]);if((i+j)%2)poly([A,B,[mix(B[0],E[0],.18),mix(B[1],E[1],.18),mix(B[2],E[2],.18)],[mix(A[0],F[0],.12),mix(A[1],F[1],.12),mix(A[2],F[2],.12)]],s%2?'#7FA85A':'#6E9A50')},2)}}}
/* 사람 */
function fig(o,k,cap,name){const Z=G.by+o.y,ca=Math.cos(o.a),sa=Math.sin(o.a),t=o.tk,s=o.st,n=(f,u,l)=>[o.x+f*ca+u*sa,Z+u*ca-f*sa,o.z+l];
 const SK='#F6D2B0',hp=[-.05,-.12],kn=[mix(.06,.55,t),mix(-.62,.12,t)],ft=[mix(.02,.3,t),mix(-1.15,-.42,t)];
 for(const l of[-.15,.15]){line(n(hp[0],hp[1],l),n(kn[0],kn[1],l),.23,SK);line(n(kn[0],kn[1],l),n(ft[0],ft[1],l),.19,SK);ball(n(ft[0]+.06,ft[1]-.04,l),.12,SK)}
 ball(n(hp[0],hp[1],0),.3,k);ball(n(mix(0,.1,t),.22,0),.31,k);ball(n(mix(0,.16,t),.45,0),.27,k);
 const el=s>.5?[0,1.05]:t>.4?[.5,.3]:o.on?[-.1,.05+o.hop*.9]:[.45,.75],hd=s>.5?[0,1.55]:t>.4?[.52,-.05]:o.on?[-.05,-.25+o.hop*1.9]:[.85,1.05];
 for(const l of[-1,1]){const w=s>.5?.13:t>.4?.24:.42;line(n(0,.52,l*.27),n(el[0],el[1],l*w),.16,SK);line(n(el[0],el[1],l*w),n(hd[0],hd[1],l*(s>.5?.06:w)),.14,SK)}
 const h=[mix(.02,.24,t),mix(.92,.72,t)];ball(n(h[0],h[1],0),.29,SK);ball(n(h[0]-.05,h[1]+.08,0),.3,cap);
 if(name){const v=V([o.x,Z+1.9,o.z]);if(v[2]>1){const p=S(v);c.font='700 15px "Noto Sans KR",sans-serif';const w=c.measureText(name).width+18;c.fillStyle=k;c.beginPath();c.roundRect(p[0]-w/2,p[1]-13,w,25,13);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(name,p[0],p[1])}}}
function board(o,z){const y=G.by,b=-(o.on?Math.max(0,o.bend||0):Math.sin(G.vt*22)*Math.exp(-G.vt*3)*.35),pt=(x,h=0)=>[x,y-.95+h+b*Math.max(0,(x+6)/6)**2,0],N=7;
 ad([-3,y-1,z],()=>{for(let i=0;i<N;i++){const a=pt(mix(-6,.5,i/N)),d=pt(mix(-6,.5,(i+1)/N));poly([[a[0],a[1],z-.62],[d[0],d[1],z-.62],[d[0],d[1],z+.62],[a[0],a[1],z+.62]],i%2?'#F4F7FB':'#DDE6F0');poly([[a[0],a[1],z-.62],[d[0],d[1],z-.62],[d[0],d[1]-.16,z-.62],[a[0],a[1]-.16,z-.62]],'#9FB2C6')}const e=pt(.5);poly([[e[0],e[1],z-.62],[e[0],e[1],z+.62],[e[0],e[1]-.18,z+.62],[e[0],e[1]-.18,z-.62]],'#E5558A')},.5)}
/* ── 소리 ── */
let AC=null,mg,win,wng,win2,wn2,ddg,ddo,muted=false;const nb={},au={b:null};
function audio(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)();mg=AC.createGain();mg.gain.value=muted?0:1;const cp=AC.createDynamicsCompressor();cp.threshold.value=-20;cp.ratio.value=10;cp.attack.value=.002;cp.release.value=.16;const og=AC.createGain();og.gain.value=.62;mg.connect(cp).connect(og).connect(AC.destination);const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;au.b=b;
 const lp=(ty,f)=>{const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;q.type=ty;q.frequency.value=f;q.Q.value=.7;g.gain.value=0;s.connect(q).connect(g).connect(mg);s.start(0,Math.random());return[q,g]};[win,wng]=lp('lowpass',500);[win2,wn2]=lp('bandpass',1500);
 ddo=AC.createOscillator();ddo.type='sawtooth';const lq=AC.createBiquadFilter();lq.type='lowpass';lq.frequency.value=150;ddg=AC.createGain();ddg.gain.value=0;ddo.connect(lq).connect(ddg).connect(mg);ddo.start()}catch(e){}}
const tone=(f,d,v,ty='sine',f2)=>{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(mg);o.start(t);o.stop(t+d)};
const nz=(d,v,f,f2,pan=0,ty='bandpass')=>{if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),p=AC.createStereoPanner();s.buffer=au.b;s.loop=true;b.type=ty;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);p.pan.value=pan;s.connect(b).connect(g).connect(p).connect(mg);s.start(t,Math.random());s.stop(t+d)};

const buk=(v=1,f=84)=>{tone(f*1.7,.34,.5*v,'sine',f*.55);nz(.07,.34*v,700,160,0,'lowpass');nz(.03,.12*v,2600,1600,.1)},crash=(v=1)=>{nz(1.5,.3*v,7200,3000,-.3);nz(1.2,.26*v,5200,2400,.3)},NT=n=>196*Math.pow(2,([0,2,4,7,9][((n%5)+5)%5]+Math.floor(n/5)*12)/12);
const boing=v=>{tone(70+v*30,.4,.4,'sine',150+v*60);nz(.08,.25,600,200,0,'lowpass')};
let bt=0,bn=0;function beat(dt){if(!AC||!G.run)return;bt-=dt;if(bt>0)return;if(G.ph==='air'&&!G.m.in){const f=cl(G.vt/(1.2+G.n*1.1),0,1);if(G.vt<.45){bt=.03;return}buk(.4+f*.55,mix(64,116,f));bt=mix(.32,.075,Math.sqrt(f))}else if(G.ph==='bounce'){bn++;buk(bn%4===1?.5:.25,bn%4===1?62:88);if(bn%2===0)nz(.03,.08,6000,4500,.2);bt=.275}else bt=.05}
try{muted=localStorage.getItem('nori-dive-snd')==='0'}catch(e){}$('snd').textContent=muted?'소리 끔':'소리 켬';
$('snd').onclick=()=>{muted=!muted;try{localStorage.setItem('nori-dive-snd',muted?'0':'1')}catch(e){}if(mg)mg.gain.value=muted?0:1;$('snd').textContent=muted?'소리 끔':'소리 켬'};
/* ── 놀이 ── */
const tot=o=>o.h+o.t+o.e,bump=id=>{const e=$(id);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')};
let popT=0;const pop=(s,z=30)=>{const e=$('pop');e.textContent=s;e.style.fontSize=z+'px';e.style.opacity=1;popT=1.4};
const add=(n,p,db,big,k)=>{FL.push({t:0,n,x:cl(p[0],44,W-44),y:Math.max(p[1],db?162:0),db,big,k,r:(Math.random()-.5)*.5});if(!db)bump('sMe')};
const spark=(x,y)=>{for(let i=0;i<9;i++)SPK.push({a:i*.7+Math.random()*.4,t:0,x,y,r:55+Math.random()*55})};
const CT=[1.5,3,4.5],TW=.55;
function stage(n){G.n=n;G.s0={me:{...G.me},db:{...G.db}};G.ph='up';G.vt=0;G.by0=G.by;G.by=HT[n];G.m=mk(-ZM);G.e=mk(ZM);G.tap=[0,0,0];G.tx=4+n*1.1;G.ek=[0,0,0].map(()=>Math.random());G.dSpin=.45+Math.random()*.5;G.dSide=Math.random()<.5?-1:1;const T=1.5+n*1.15;G.dEnt=Math.random()<.3+G.skill*.55?.7+Math.random()*.3:.24+Math.random()*.2;if(n)nz(1.2,.4,300,2200)}
function start(){audio();Object.assign(G,{run:true,me:mkS(),db:mkS(),shown:0,shD:0,shk:0,wet:0,skill:.2+Math.random()*.8,by:2,cam:null,best:0});DR.length=FL.length=SPK.length=RIP.length=LENS.length=0;bt=bn=0;$('pIntro').classList.add('hidden');$('pEnd').classList.add('hidden');$('card').classList.add('hidden');G.ts=1;stage(0);buk(1);setTimeout(()=>buk(1),220)}
function go(){G.ph='bounce';G.vt=0;G.ec=0;boing(.3)}
function next(){$('card').classList.add('hidden');if(G.n<4)stage(G.n+1);else finish()}
function board1(){const f=(o,a)=>['h','t','e'].map(k=>o[k]-a[k]),m=f(G.me,G.s0.me),d=f(G.db,G.s0.db),z=a=>a[0]+a[1]+a[2],nm=G.me.n-G.s0.me.n,nd=G.db.n-G.s0.db.n;G.ph='card';G.vt=0;$('card').innerHTML=`<h3>${G.n+1}번째 · ${HT[G.n]}m</h3>`+[['e',''],['m','나'],['d',ON],['','높이 뛰기'],['',m[0]+'점'],['',d[0]+'점'],['','돌기'],['s',`${nm}바퀴 ${m[1]}점`],['s',`${nd}바퀴 ${d[1]}점`],['','입수'],['',m[2]+'점'],['',d[2]+'점'],['','이번 점수'],['m',z(m)+'점'],['d',z(d)+'점']].map(([k,t])=>`<span class="${k}">${t}</span>`).join('');$('card').classList.remove('hidden');$('pop').style.opacity=0;popT=0;tone(NT(5),.4,.12,'triangle');if(z(m)>=z(d))setTimeout(()=>tone(NT(7),.5,.12,'triangle'),160)}
function press(){if(!G.run)return;if(G.ph==='ready'){if(G.vt>.25)go();return}if(G.ph==='card'){if(G.vt>.6)next();return}if(G.ph==='bounce'){let i=CT.findIndex((t,k)=>!G.tap[k]&&Math.abs(G.vt-t)<TW);if(i<0)return;const e=Math.abs(G.vt-CT[i]),n=e<.12?34:e<.26?22:10;G.tap[i]=n;G.me.h+=i===2&&n===34?32:n;G.m.pw+=n/100;add(i===2&&n===34?32:n,[W*(.3+i*.2),H*.5],0,0,n===34?'#E5421F':0);pop(n===34?'딱 맞았어요!':n===22?'좋아요!':'조금 빗나갔어요',26);boing(n/34);if(n===34)crash(.25);spark(W*(.3+i*.2),H*.52)}
 else if(G.ph==='air'&&!G.m.in&&!G.m.ent&&G.vt>.35){G.m.ent=true;nz(.3,.4,700,2600);tone(110,.25,.25,'triangle',60)}}
const keys={},setH=()=>{G.hold=(keys.R?1:0)-(keys.L?1:0);$('L').classList.toggle('dn',!!keys.L);$('R').classList.toggle('dn',!!keys.R);$('st').classList.toggle('dn',!!keys.S)};
const dn=k=>{if(k==='S')press();else if(G.ph==='air'&&!G.m.ent)nz(.25,.3,500,2400,k==='L'?-.5:.5);keys[k]=1;setH()};
[['L','L'],['R','R'],['st','S']].forEach(([id,k])=>{const e=$(id);e.addEventListener('pointerdown',v=>{v.preventDefault();audio();try{e.setPointerCapture(v.pointerId)}catch(x){}dn(k)});['pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>{keys[k]=0;setH()}));e.addEventListener('contextmenu',v=>v.preventDefault())});
const KM={ArrowLeft:'L',ArrowRight:'R',' ':'S'};addEventListener('keydown',e=>{if(KM[e.key]&&!e.repeat)dn(KM[e.key])});addEventListener('keyup',e=>{if(KM[e.key]){keys[KM[e.key]]=0;setH()}});
/* 물까지 남은 때 */
const ttw=o=>{let y=G.by+o.y,v=o.vy,t=0;while(y>0&&t<12){v+=-9.5*(1-(v<0?(v/37)**2:0))*.03;y+=v*.03;t+=.03}return t};
function hop(o,pwr){/* 발판에서 통통 */const t=G.vt;let y=0,b=0;const seg=[0,...CT];for(let i=0;i<3;i++){const a=seg[i],z=seg[i+1];if(t>=a&&t<z){const k=(t-a)/(z-a);y=Math.sin(k*Math.PI)*(i?1+pwr*2.2:.5);b=0}}CT.forEach(z=>{const d=t-z;if(Math.abs(d)<.2){b=Math.max(b,(1-Math.abs(d)/.2)*(.35+pwr*.6))}});o.y=y-b;o.bend=b;o.hop=cl(y,0,1)}
function fall(o,dt,side,me){if(o.in){o.inT+=dt;return}
 o.vy+=-9.5*(1-(o.vy<0?(o.vy/37)**2:0))*dt;o.y+=o.vy*dt;o.x+=o.vx*dt;
 if(o.ent){const k=Math.round((o.a-Math.PI)/PI2)*PI2+Math.PI;if(o.tg==null){o.tg=o.w>=0?Math.ceil((o.a-Math.PI-.5)/PI2)*PI2+Math.PI:Math.floor((o.a-Math.PI+.5)/PI2)*PI2+Math.PI;o.a0=o.a;o.et=0}o.et+=dt;const T=.5;o.a=mix(o.a0,o.tg,sm(cl(o.et/T,0,1)))+Math.min(1.5,Math.max(0,o.et-1.05)*.62);o.st=cl(o.et/.25,0,1);o.tk+=(0-o.tk)*Math.min(1,dt*10)}
 else{const tw=side?side*13.2:.9;o.w+=(tw-o.w)*Math.min(1,dt*(side?7:4));o.a+=o.w*dt;o.tk+=((side?1:0)-o.tk)*Math.min(1,dt*9);o.ac+=Math.abs(o.w)*dt;const n=Math.floor(o.ac/PI2);if(n>o.turn){o.turn=n;const s=me?G.me:G.db;s.n++;s.t+=50;const p=S(V([o.x,G.by+o.y+1,o.z]));add(50,me?[W*(.3+(n%3)*.13),H*.46]:p,!me,0,0);if(me){tone(NT(2+n%8)*.75,.16,.2,'triangle');nz(.12,.28,900,2600,n%2?.6:-.6);spark(W*(.3+(n%3)*.13),H*.47);if(n%5===0)pop(`🌀 ${n}바퀴!`,30)}}}
 if(G.by+o.y<=.6){o.in=true;o.q=Math.abs(((o.a-Math.PI+Math.PI)%PI2+PI2)%PI2-Math.PI);const e=o.ent?o.q:9,n=e<.22?200:e>1.4?30:Math.round((190-(e-.22)/1.18*160)/10)*10,s=me?G.me:G.db;s.e+=n;if(n===200)s.ok++;const big=n<100,soon=o.ent&&o.et>1.05;RIP.push({x:o.x,z:o.z,t:0},{x:o.x,z:o.z,t:-.25});spray([o.x,0,o.z],big?90:n===200?26:50,(big?9:n===200?11:9)+G.n*1.1,big?1.5:.8);
  if(me){add(n,[W*.36,H*.5],0,1);pop(n===200?'✨ 쏙! 완벽한 입수':soon?'💦 조금 일찍 눌렀어요':!big?'👏 멋진 입수':o.ent?'💦 조금 늦게 눌렀어요':'💦 풍덩! 입수를 놓쳤어요',28);G.shk=big?1:.55;if(big){nz(1.6,.9,2200,240);nz(1.1,.9,300,50,0,'lowpass');tone(80,.8,.5,'sine',30);for(let i=0;i<20;i++)LENS.push({x:Math.random(),y:Math.random()*.8,r:6+Math.random()*16,v:.06+Math.random()*.15,t:-Math.random()*.2,L:1+Math.random()*1.4});G.wet=.8}else{nz(.5,.6,1800,300);tone(150,.4,.35,'sine',52);nz(1.4,.25,3600,1200,.3);if(n===200)crash(.5);[0,2,4,5+G.n].forEach((k,i)=>setTimeout(()=>tone(NT(k+3),.3,.12,'triangle'),160+i*90))}if(navigator.vibrate)try{navigator.vibrate(big?120:50)}catch(e){}}
  else{const p=S(V([o.x,2,o.z]));add(n,p,1);nz(.6,.25,1600,300,.6)}}}
function step(dt){G.t+=dt;{const a=G.run&&G.ph==='air',q=!a?1:G.m.in?.75:G.tw<1.25?.4:G.vt<.7?.5:.62;G.ts+=(q-G.ts)*Math.min(1,dt*7);if(!a)G.ts=1;dt*=G.ts}G.vt+=dt;
 for(let i=DR.length;i--;){const d=DR[i];d.t+=dt;d.v[1]-=11*dt;for(let k=0;k<3;k++)d.p[k]+=d.v[k]*dt;if(d.p[1]<0||d.t>3)DR.splice(i,1)}
 for(let i=RIP.length;i--;)if((RIP[i].t+=dt)>1.8)RIP.splice(i,1);
 for(let i=LENS.length;i--;){const d=LENS[i];d.t+=dt;d.y+=d.v*dt*(1+d.t);if(d.t>d.L)LENS.splice(i,1)}
 for(let i=FL.length;i--;)if((FL[i].t+=dt)>(FL[i].big?1.8:1))FL.splice(i,1);
 for(let i=SPK.length;i--;)if((SPK[i].t+=dt*2.2)>1)SPK.splice(i,1);
 if(popT>0){popT-=dt;if(popT<.35)$('pop').style.opacity=Math.max(0,popT/.35)}
 G.shk=Math.max(0,G.shk-dt*1.6);G.wet=Math.max(0,(G.wet||0)-dt*1.6);if(!G.run)return;
 const m=G.m,e=G.e;
 if(G.ph==='up'){if(G.vt>(G.n?2.6:1.6)){G.ph='ready';G.vt=0;G.hb=0}}
 else if(G.ph==='ready'){if((G.hb-=dt)<0){G.hb=1.05;buk(.42,58);setTimeout(()=>buk(.26,50),230)}if(G.vt>9)go()}
 else if(G.ph==='card'){if(G.vt>6)next()}
 else if(G.ph==='bounce'){hop(m,m.pw);const k=CT.filter(t=>t<G.vt).length;if(k>(G.ec||0)&&k<=3||(k===0&&(G.ec=0))){if(k){const r=G.ek[k-1],n=r<G.skill*.7?34:r<.45+G.skill*.5?22:10,q=k===3&&n===34?32:n;G.db.h+=q;e.pw+=n/100;const v=V([e.x,G.by+2.2,e.z]);if(v[2]>1)add(q,S(v),1);boing(.2)}G.ec=k}hop(e,e.pw);
  if(G.vt>CT[2]+.07){G.ph='air';G.vt=0;G.ec=0;for(const o of[m,e]){o.on=false;o.y=0;o.vy=4.6+o.pw*5.2;o.vx=(G.tx-.3)/ttw(o);o.w=.9;o.hop=0}nz(.5,.5,260,2600);buk(1,66);boing(1)}}
 else if(G.ph==='air'){fall(m,dt,m.ent?0:G.hold,true);const T=ttw(e);if(!e.ent&&!e.in&&T<cl(G.dEnt,.2,1.4)){e.ent=true}const sp=!e.ent&&Math.sin(G.vt*2.1+G.n)>1-2*cl(.04+G.skill*.7+(G.dSpin-.7)*.3,.12,1)?G.dSide:0;fall(e,dt,sp,false);G.tw=m.in?0:ttw(m);
  if(m.in&&e.in&&m.inT>1.9&&e.inT>1.1)board1()}}
function finish(){G.run=false;G.ph='wait';const m=tot(G.me),d=tot(G.db);$('endTitle').textContent=m>d?'내가 이겼어요! 🤿':m<d?'아쉽게 졌어요':'비겼어요';$('endSub').textContent=`나 ${m}점 · 상대 ${d}점`;
 const r=(t,f)=>[t,f(G.me),f(G.db)];$('endCat').innerHTML=[['','나',ON],r('🦶 높이 뛰기',o=>`<b>${o.h}점</b>`),r('🌀 돌기',o=>`<b>${o.n}바퀴</b>${o.t}점`),r('🙏 입수',o=>`<b>${o.e}점</b>완벽 ${o.ok}번`)].flat().map(x=>`<span>${x}</span>`).join('');$('vMe').textContent=m;$('vDb').textContent=d;$('pEnd').classList.remove('hidden');$('tip').classList.add('hidden');if(m>=d)[3,5,7,8].forEach((f,i)=>setTimeout(()=>tone(NT(f),.5,.12,'triangle'),i*140))}
let lb='';function ui(dt){const t=$('tip'),m=G.m,air=G.ph==='air'&&!m.in;const k=G.ph==='air'?1:G.ph==='card'?2:G.ph==='ready'?3:0;if(k+''+!!m.ent!==lb){lb=k+''+!!m.ent;$('bn').textContent=k===1?'🙏 입수':k===2?(G.n<4?'다음 높이':'결과 보기'):k===3?'뛸 준비 됐어요':'🦶 구르기';$('bn').style.fontSize=k===3||k===2?'19px':'';$('bs').textContent=k===1?(m.ent||m.in?'몸을 폈어요':'닿기 전에 누르기'):k===2?'누르면 넘어가요':k===3?'누르면 시작해요':'겹칠 때 누르기'}
 $('L').classList.toggle('go',air&&!m.ent&&G.tw>1);$('R').classList.toggle('go',air&&!m.ent&&G.tw>1);$('st').style.animation=air&&!m.ent&&G.tw<1?'bl .16s infinite alternate':'';if(!G.run)return;
 [['shown',tot(G.me),'vMe'],['shD',tot(G.db),'vDb']].forEach(([q,v,id])=>{G[q]=Math.abs(v-G[q])<1.5?v:G[q]+(v-G[q])*Math.min(1,dt*11);$(id).textContent=Math.round(G[q])});
 const s=G.ph==='up'?`${G.n+1}번째 · ${HT[G.n]}m ${G.n===4?'제일 높은 곳!!':''}`:G.ph==='ready'?'숨을 고르고 천천히':G.ph==='card'?(G.n<4?'다음은 더 높아요':'다섯 번 모두 뛰었어요'):G.ph==='bounce'?'동그라미가 겹칠 때 누르기!':m.in?'물 위로 떠올라요':m.ent?(m.et>1.3?'조금 일찍 눌렀어요':'좋아요 · 쭉 뻗었어요'):G.tw<1?'지금 입수 버튼!':'돌기 버튼을 누르고 있기';
 if(t.textContent!==s)t.textContent=s;t.classList.toggle('hidden',G.ph==='card');$('hi').textContent=Math.max(0,Math.round(G.ph==='up'?mix(G.by0,G.by,sm(cl(G.vt/2.4,0,1))):G.by+m.y))+' m';$('hi').style.background=air&&m.vy<-22?'#FFE2D6':''}
function cam(dt){const m=G.m,e=G.e;let p,pi,F=Math.max(W*.86,H*.58),rl=0;
 if(G.ph==='up'){const k=sm(cl(G.vt/(G.n?2.4:1.5),0,1)),y=mix(G.by0||2,G.by,k);p=[-6.4,y+2.5,0];pi=mix(-.05,-.34,k)}
 else if(G.ph==='ready'){const k=Math.sin(cl(G.vt/3.6,0,1)*Math.PI);p=[mix(-6.4,-5.2,k),G.by+mix(2.5,2.9,k),0];pi=-.34-.24*k}
 else if(G.ph==='bounce'||G.ph==='wait'){p=[-6.4,G.by+2.5,0];pi=-.34}
 else{const k=sm(cl(G.vt/1.1,0,1)),y=G.by+m.y,f=cl(-m.vy/30,0,1);if(!m.in){G.cy=Math.max(3.6,y+mix(2.5,5.6,k));p=[mix(-6.4,m.x-4.4,k),G.cy,0];const near=cl(1-(y-1)/9,0,1);pi=mix(-.34,-.98,k)*(1-near*.42);p[0]-=near*2.4;F*=1-.2*f}else{const q=cl(m.inT/.5,0,1);p=[m.x-6.8-q*.8,3.6+q*.5,0];pi=-.42}}
 if(!G.cam)G.cam={p:p.slice(),pi};const g=G.cam,r=(G.ph==='air'||G.ph==='card')&&!m.in?1:Math.min(1,dt*7);g.p=g.p.map((a,i)=>a+(p[i]-a)*(i===1?r:Math.min(1,dt*8)));g.pi+=(pi-g.pi)*Math.min(1,dt*6);
 const k=CALM?0:G.shk*.25+(G.ph==='air'&&!m.in?cl(-m.vy/36,0,1)*.07:0),E=[g.p[0],g.p[1]+(Math.random()-.5)*k,g.p[2]+(Math.random()-.5)*k],cp=Math.cos(g.pi),sp=Math.sin(g.pi),f=[cp,sp,0],r0=[0,0,1],u0=cross(r0,f);C={p:E,f,r:r0,u:u0,F}}
const LN=[...Array(34)].map(()=>[Math.random()*PI2,Math.random(),.5+Math.random()]);
function draw(){world();it.length=0;const cy=C.p[1];wall();
 const nY=(y,u=75,d=130)=>y<cy+u&&y>cy-d;
 TR.forEach(t=>{if(!nY(t.p[1]))return;const i=t.i,j=t.j,z=wz(t.sd,i,j)*.97,b=[t.p[0],t.p[1],z-t.sd*.6];ad([b[0],b[1],b[2]*.96],()=>{const q=[b[0],b[1]+t.r*1.5,b[2]-t.sd*t.r*.5];line(b,q,.24,'#6B4A30');if(t.k<.45)for(let k=0;k<3;k++){const w=t.r*(1.25-k*.33),y=q[1]-t.r*.5+k*t.r*.75;poly([[q[0]-C.r[0]*w,y,q[2]-C.r[2]*w],[q[0]+C.r[0]*w,y,q[2]+C.r[2]*w],[q[0],y+t.r*1.15,q[2]]],k%2?'#4E9A5C':'#3C8450')}else{ball(q,t.r,t.k<.7?'#5DAA5F':t.k<.86?'#F0A7C0':'#7BBB62');ball([q[0]+t.r*.5,q[1]+t.r*.4,q[2]],t.r*.65,t.k<.7?'#74BC6E':t.k<.86?'#F7C3D3':'#93CB76')}})});
 LED.forEach(l=>{const y=YS[l.j]+3;if(!nY(y,50,90))return;const z=wz(l.sd,l.i,l.j)*.9,x=XS[l.i];ad([x+1.5,y,z*.95],()=>{poly([[x-1.4,y,z],[x+4,y,z],[x+4,y,z-l.sd*1.7],[x-1.4,y,z-l.sd*1.7]],'#8A5B33');for(let k=0;k<l.n;k++){const j=Math.abs(Math.sin(G.t*6+k*2+l.i))*.45,q=[x+k*1.3,y,z-l.sd*.9];line([q[0],y+j,q[2]],[q[0],y+1.05+j,q[2]],.5,PC[(l.c+k)%6]);ball([q[0],y+1.65+j,q[2]],.34,'#F6D2B0');ball([q[0],y+1.8+j,q[2]],.29,k%2?'#3B2C26':'#6B4630');line([q[0],y+1.1+j,q[2]],[q[0]+.4,y+2.2+j,q[2]],.13,PC[(l.c+k)%6])}})});
 FALLS.forEach(w=>{const z=w.sd*(12.4+w.x*.13);for(let y=0;y<w.y;y+=12){if(!nY(y+6))continue;const y1=Math.min(w.y,y+12),zz=a=>z+w.sd*a*.045;ad([w.x,y+6,zz(y+6)*.93],()=>{poly([[w.x-w.w/2,y,zz(y)],[w.x+w.w/2,y,zz(y)],[w.x+w.w/2,y1,zz(y1)],[w.x-w.w/2,y1,zz(y1)]],'#CDEBFA');for(let k=0;k<3;k++){const q=y+12*(1-((k/3+G.t*1.3+y*.1)%1)),x=w.x+(k-1)*w.w*.3;line([x,q,zz(q)],[x,Math.max(y,q-3),zz(q)],.3,'#fff')}if(!y)for(let k=0;k<4;k++)ball([w.x-2+k*1.4,.6+Math.sin(G.t*4+k)*.3,z*.94],1.3,'rgba(255,255,255,.7)')})}});
 ROPE.forEach(r=>{if(!nY(r.y,20,90))return;const z0=-13-r.y*.04,z1=-z0;ad([r.x,r.y-1,0],()=>{let pv=[r.x,r.y,z0];for(let k=1;k<=10;k++){const t=k/10,q=[r.x,r.y-Math.sin(t*Math.PI)*2.4,mix(z0,z1,t)];line(pv,q,.08,'#6B4A36');pv=q;if(k<10){const w=Math.sin(G.t*4+k)*.15;if(r.c<.5)poly([[q[0],q[1],q[2]-.55],[q[0],q[1],q[2]+.55],[q[0]+w,q[1]-1.1,q[2]]],PC[k%6]);else{ball([q[0],q[1]-.45,q[2]],.42,k%2?'#D8392F':'#2F62B5');ball([q[0],q[1]-.45,q[2]],.2,'#FFE9A8')}}}})});
 BAL.forEach((b,i)=>{const p=[b[0],b[1]+Math.sin(G.t*.8+i)*.8,b[2]];if(!nY(p[1]))return;ad(p,()=>{ball(p,2.5,b[3]);ball([p[0],p[1]+.3,p[2]],1.4,'rgba(255,255,255,.3)');line([p[0],p[1]-2.2,p[2]],[p[0],p[1]-3.8,p[2]],.12,'#fff');ball([p[0],p[1]-4.1,p[2]],.55,'#A9703C')})});
 BRD.forEach((b,i)=>{const p=[b[0]+Math.sin(G.t*.6+i)*4,b[1],b[2]+Math.cos(G.t*.5+i)*3],w=Math.sin(G.t*9+b[3])*.5;if(!nY(p[1],20,80))return;ad(p,()=>{for(const s of[-1,1])line(p,[p[0]-.2,p[1]+.3+w,p[2]+s*1],.15,'#fff')})});
 PUF.forEach(q=>{if(!nY(q[1],14,90))return;const v=V(q);if(v[2]<4)return;ad(q,()=>{c.globalAlpha=cl((v[2]-4)/14,0,.5);ball(q,q[3],'#fff');ball([q[0],q[1]-.3,q[2]+q[3]*.9],q[3]*.7,'#fff');c.globalAlpha=1})});
 FLO.forEach((f,i)=>{const p=[f.x,.25+Math.sin(G.t*1.5+i)*.12,f.z];ad(p,()=>{if(f.k===0){for(let k=0;k<12;k++){const a=k/12*PI2,b=(k+1)/12*PI2;line([p[0]+Math.cos(a),p[1],p[2]+Math.sin(a)],[p[0]+Math.cos(b),p[1],p[2]+Math.sin(b)],.5,k%3?f.c:'#fff')}}else if(f.k===1){poly([[p[0]-1.6,p[1],p[2]-.8],[p[0]+1.6,p[1],p[2]-.8],[p[0]+1.6,p[1],p[2]+.8],[p[0]-1.6,p[1],p[2]+.8]],f.c)}else{ball([p[0],p[1]+.3,p[2]],.62,'#FFD257');ball([p[0]-.45,p[1]+.95,p[2]],.4,'#FFD257');ball([p[0]-.85,p[1]+.9,p[2]],.16,'#E8692A')}})});
 if(G.run){if(G.ph!=='up'||G.vt>.2)[[G.m,-ZM],[G.e,ZM]].forEach(([o,z])=>{if(cy>G.by-3)board(o,z)});
  for(const[o,k,cp,nm]of[[G.m,'#E5558A','#FFD257',''],[G.e,'#E8692A','#2F62B5',ON]])if(!o.in||G.by+o.y>-.5)if(!o.in)ad([o.x,G.by+o.y,o.z],()=>fig(o,k,cp,nm),-1)}
 for(const[o,k,cp]of[[G.m,'#E5558A','#FFD257'],[G.e,'#E8692A','#2F62B5']])if(G.run&&o.in&&o.inT>.75){const u=sm(cl((o.inT-.75)/.5,0,1)),y=mix(-.9,.25,u)+Math.sin(G.t*2.4+o.z)*.07;ad([o.x,1,o.z],()=>{for(let i=0;i<14;i++){const a=i/14*PI2,b=(i+1)/14*PI2;line([o.x+Math.cos(a)*.9,.05,o.z+Math.sin(a)*.9],[o.x+Math.cos(b)*.9,.05,o.z+Math.sin(b)*.9],.12,'#fff')}if(y<-.4)return;ball([o.x,y+.05,o.z],.36,k);for(const l of[-1,1]){const w=Math.sin(G.t*7+l)*.22;line([o.x,y+.2,o.z+l*.3],[o.x,y+1.25,o.z+l*(.62+w)],.17,'#F6D2B0');ball([o.x,y+1.3,o.z+l*(.62+w)],.14,'#F6D2B0')}ball([o.x,y+.72,o.z],.34,'#F6D2B0');ball([o.x-.05,y+.82,o.z],.35,cp)},-1)}
 DR.forEach(d=>V(d.p)[2]>1.6&&ad(d.p,()=>ball(d.p,d.r*(1-d.t*.2),d.r>.26?'#fff':'#D6F1FC')));
 it.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
 const m=G.m,k=G.ph==='air'&&!m.in?cl((-m.vy-8)/26,0,1):0;if(k>.02){c.lineCap='round';LN.forEach(l=>{l[1]=(l[1]+.035*l[2]*(1+k*1.5))%1;const r0=(.4+(1-l[1])*.7)*Math.hypot(W,H)/2,x=Math.cos(l[0]),y=Math.sin(l[0]);c.strokeStyle=`rgba(255,255,255,${.6*k*(1-l[1])})`;c.lineWidth=2.6*l[2];c.beginPath();c.moveTo(W/2+x*r0,H*.46+y*r0);c.lineTo(W/2+x*(r0+100*k*l[2]),H*.46+y*(r0+100*k*l[2]));c.stroke()})}
 /* 구르기 동그라미 */
 if(G.run&&G.ph==='bounce'){const i=CT.findIndex((t,k)=>G.vt<t+.2&&!G.tap[k]);if(i>=0){const d=CT[i]-G.vt,p=S(V([G.m.x,G.by-.9,-ZM])),R=30;c.lineWidth=7;c.strokeStyle='#fff';c.beginPath();c.arc(p[0],p[1],R,0,7);c.stroke();c.lineWidth=5;c.strokeStyle=Math.abs(d)<.1?'#E5421F':'#1E4A76';c.beginPath();c.arc(p[0],p[1],R+Math.max(-8,d*70),0,7);c.stroke();if(Math.abs(d)<.12){c.fillStyle='rgba(255,210,87,.75)';c.beginPath();c.arc(p[0],p[1],R-3,0,7);c.fill()}}}
 if(G.wet>.02){c.fillStyle=`rgba(236,250,255,${G.wet*.6})`;c.fillRect(0,0,W,H)}
 LENS.forEach(d=>{if(d.t<0)return;const a=cl((d.L-d.t)*1.4,0,1),x=d.x*W,y=d.y*H,g=c.createRadialGradient(x-d.r*.3,y-d.r*.35,d.r*.1,x,y,d.r);c.globalAlpha=a*.85;g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(205,238,252,.38)');g.addColorStop(1,'rgba(120,186,220,.6)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,d.r*.86,d.r*(1+Math.min(.5,d.t*.25)),0,0,7);c.fill();c.globalAlpha=1});
 SPK.forEach(p=>{c.fillStyle=`rgba(255,190,60,${1-p.t})`;c.beginPath();c.arc(p.x+Math.cos(p.a)*p.r*p.t,p.y+Math.sin(p.a)*p.r*p.t,7*(1-p.t)+1,0,7);c.fill()});
 FL.forEach(f=>{const L=f.big?1.8:1,k=f.t/L,b=f.t<.42?1+Math.exp(-f.t*7)*Math.sin(f.t*26)*.75-Math.exp(-f.t*16):1,sz=f.big?62:f.db?22:40,y=f.y-(f.db?50:Math.max(0,Math.min(f.big?H*.12:H*.24,f.y-(f.big?140:126))))*(1-Math.pow(1-k,2.2));c.save();c.globalAlpha=cl((1-k)*4,0,1);c.translate(f.x,y);c.rotate(f.r*(1-k)*.6);c.scale(Math.max(.05,b),Math.max(.05,b));c.font=`900 ${sz}px "Noto Sans KR",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=sz*.24;c.strokeStyle=f.db?'#A8430F':'#fff';c.strokeText('+'+f.n,0,0);c.fillStyle=f.db?'#fff':f.k||(f.big?'#1E7FC2':'#E5421F');c.fillText('+'+f.n,0,0);c.restore()})}
let last=0;function tick(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;let r=dt;while(r>0){const h=Math.min(r,1/60);step(h);r-=h+1e-9}beat(dt);
 if(wng){const t=AC.currentTime,A=G.run&&G.ph==='air'&&!G.m.in,f=A?cl((3-G.m.vy)/36,0,1):0,fl=1+Math.sin(G.t*78)*.22*f;wng.gain.setTargetAtTime(G.run?(A?(.16+.9*f)*fl:.05):0,t,.05);win.frequency.setTargetAtTime(A?320+1500*f:380,t,.1);wn2.gain.setTargetAtTime(A?.04+.5*f*f:0,t,.07);win2.frequency.setTargetAtTime(700+2300*f,t,.1);ddg.gain.setTargetAtTime(A?.1+.35*f:0,t,.1);ddo.frequency.setTargetAtTime(38+36*f,t,.1)}
 cam(dt);ui(dt);draw();requestAnimationFrame(tick)}
G.tx=4;$('btnStart').onclick=$('btnAgain').onclick=start;requestAnimationFrame(tick);
})();
