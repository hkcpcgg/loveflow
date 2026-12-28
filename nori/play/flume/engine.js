/* ★ 현재 버전 ▶ nori/play/flume/index.html 의 engine.js · v1.1 · 261227 · 대표 22:39 「끝까지 속도를 누르고 갔는데도 1000점 차이」 = 속도를 누르면 별이 배로 끌려옴(시안 v0.4) · 「놀이공원」 셋째 「통나무배」(대표 22:10 「좀 더 박진감 있게 해서 올리시면 될 것 같아요. 좋습니다」)
   놀이: 두 물길을 상대와 나란히 · 큰 폭포 다섯(DR) · 폭포 뒤에는 길게 미끄러짐(k 6) · 작은 내리막(k 5) · 굴(3) · 여울(4) · 다치는 모습 없음
   단추: ◀ ▶ 좌우 · 🚀 속도(꾹) · 둘을 함께 눌러도 됨
   점수: 별 10점 · 속도를 누르는 동안에는 별이 끌려오고 20점 · 폭포 하나 300점까지(떨어지는 동안 속도를 누른 만큼) · 먼저 도착 100점
   상대: 솜씨(G.skill)는 시작할 때 정해지고 손님 점수를 따라가지 않음 · 자리는 앞서거니 뒤서거니(G.off) 하도록 당기고 끝 180m 는 당기지 않음 · 상대 이름은 #opN 글 */
(function(){'use strict';
const $=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d'),D=Math.PI/180,cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
let W=1,H=1;const fit=()=>{const r=$('board').getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0)};new ResizeObserver(fit).observe($('board'));fit();
let C={p:[0,9,40],f:[0,0,-1],u:[0,1,0],r:[1,0,0],F:500};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const V=p=>{const d=[p[0]-C.p[0],p[1]-C.p[1],p[2]-C.p[2]];return[dot(d,C.r),dot(d,C.u),dot(d,C.f)]};
const LG=(p,q,t)=>`rgb(${[0,1,2].map(i=>Math.round(mix(p[i],q[i],t)))})`;const NR=.35,S=v=>[W/2+C.F*v[0]/v[2],H*.5-C.F*v[1]/v[2]];
function poly(ps,col){const v=ps.map(V),o=[];for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length];if(a[2]>NR)o.push(a);if((a[2]>NR)!==(b[2]>NR)){const t=(NR-a[2])/(b[2]-a[2]);o.push([mix(a[0],b[0],t),mix(a[1],b[1],t),NR])}}
 if(o.length<3)return;c.beginPath();o.forEach((q,i)=>{const s=S(q);i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1])});c.closePath();c.fillStyle=col;c.fill()}
function line(a,b,w,col){let p=V(a),q=V(b);if(p[2]<NR&&q[2]<NR)return;if(p[2]<NR||q[2]<NR){const t=(NR-p[2])/(q[2]-p[2]),m=[mix(p[0],q[0],t),mix(p[1],q[1],t),NR];if(p[2]<NR)p=m;else q=m}
 const s=S(p),e=S(q),w1=cl(w*C.F/p[2],.6,60)/2,w2=cl(w*C.F/q[2],.6,60)/2,n=Math.atan2(e[1]-s[1],e[0]-s[0])+Math.PI/2,cs=Math.cos(n),sn=Math.sin(n);c.fillStyle=col;c.beginPath();c.moveTo(s[0]+cs*w1,s[1]+sn*w1);c.lineTo(e[0]+cs*w2,e[1]+sn*w2);c.lineTo(e[0]-cs*w2,e[1]-sn*w2);c.lineTo(s[0]-cs*w1,s[1]-sn*w1);c.fill();c.beginPath();c.arc(s[0],s[1],w1,0,7);c.arc(e[0],e[1],w2,0,7);c.fill()}
function ball(p,r,col){const v=V(p);if(v[2]<NR+.1)return;const s=S(v),R=r*C.F/v[2];if(R<.4||s[0]<-R||s[0]>W+R||s[1]<-R||s[1]>H+R)return;c.fillStyle=col;c.beginPath();c.arc(s[0],s[1],R,0,7);c.fill()}

const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8),ON=OPN.length>4?OPN.slice(0,3)+'…':OPN,BC=ON!==OPN||((OPN.charCodeAt(OPN.length-1)-44032)%28),JI=BC?'이':'가',JE=BC?'을':'를',CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(41);
/* ── 물길: 1m 마다 한 점 ── k 0 물길 · 1 오르막 · 2 폭포 · 3 굴 · 4 여울 */
const P=[],DR=[],LG_=2.9;{let x=0,y=1.6,z=0,h=0,p=0;const put=k=>{P.push({x,y,z,h,p,k});x+=Math.cos(h)*Math.cos(p);z+=Math.sin(h)*Math.cos(p);y+=Math.sin(p)};
 const riv=(n,turn,k=0)=>{for(let i=0;i<n;i++){h+=turn*D*(1-Math.cos((i+.5)/n*6.2832))/n;p+=(0-p)*.35;if(Math.abs(p)<.004)p=0;put(k)}};
 const go=(Y,a,k)=>{const s=Math.sign(a),A=Math.abs(a)*D,r=(k===1?4:k===2?3:k===5?4:2)*D,r2=(k===1?4:k===2?2:k===5?3:1)*D,Y0=y;let g=0,s0=P.length;while(g++<400){const left=Math.abs(Y-y);if((Y-y)*s<=.12)break;const need=(1-Math.cos(Math.abs(p)))/r2;if(left<=need+.05)p-=s*Math.min(r2,Math.abs(p)-.03);else if(Math.abs(p)<A)p+=s*r;if(Math.abs(p)<.03)p=s*.03;put(k)}y=Y;if(k===2)DR.push({a:s0,b:P.length,H:Y0-Y})};
 const fall=a=>{go(5.4,-a,2);go(1.6,-3.4,6)}; /* 폭포 뒤에는 길게 미끄러짐 */
 riv(40,0);go(34,33,1);riv(58,34);fall(46);
 riv(60,-44);riv(70,44,4);go(46,38,1);riv(64,-40);go(39,-34,5);riv(44,26);fall(50);
 riv(56,40);riv(60,-30,3);go(58,40,1);riv(66,44);fall(53);
 riv(70,-44,4);go(72,42,1);riv(60,36);go(64,-36,5);riv(46,-24);fall(56);
 riv(56,-34);riv(60,30,3);go(92,44,1);riv(70,-40);go(84,-36,5);riv(54,26);fall(60);
 riv(200,-14)}
const LEN=P.length-1,at=s=>{s=cl(s,0,LEN-.01);const i=s|0,t=s-i,a=P[i],b=P[i+1];return{x:mix(a.x,b.x,t),y:mix(a.y,b.y,t),z:mix(a.z,b.z,t),h:mix(a.h,b.h,t),p:mix(a.p,b.p,t),k:a.k}};
const pt=(s,l,u)=>{const q=typeof s==='object'?s:at(s),ch=Math.cos(q.h),sh=Math.sin(q.h),sp=Math.sin(q.p),cp=Math.cos(q.p);return[q.x-sh*l-ch*sp*u,q.y+cp*u+(q.k===4?Math.sin((q.x+q.z)*.55)*.12:0),q.z+ch*l-sh*sp*u]};
const DB=5.2,HWD=2.4,LM=1.5; /* 다복 물길까지 · 물길 반 너비 */
/* ── 별 ── */
const ST=[];{let sd=1,s=26;while(s<LEN-86){const n=3+(rnd()*3|0),l0=sd*(.35+rnd()*1.05),dr=(rnd()-.5)*.5;for(let k=0;k<n;k++){const q=s+k*3.6,after=DR.some(d=>q>d.b-5&&q<d.b+24);if(q<LEN-82&&!after)ST.push({s:q,l:cl(l0+dr*k,-1.4,1.4),g:k})}s+=n*3.6+11+rnd()*5;if(rnd()<.8)sd=-sd}}
/* ── 둘레 ── */
const TR=[],PC=['#E5558A','#3E86C6','#F2B632','#8E5BB5','#E8692A','#4FA3A5'],clear=(x,z,d)=>{for(let i=0;i<P.length;i+=4){const q=P[i];if((q.x-x)**2+(q.z-z)**2<d*d)return false}return true};
for(let i=0;i<P.length;i+=3)for(const sd of[-1,1]){const l=sd<0?-(7+rnd()*36):DB+6+rnd()*36,b=pt({...P[i],p:0,k:0},l,0);if(clear(b[0],b[2],6.6))TR.push([b[0],b[2],1.7+rnd()*1.7,rnd()])}
const CL=[],PUF=[],BAL=[],JET=[],PPL=[],ARC=[],BEAR=[],GEM=[];
for(let i=0;i<P.length;i++){const q=P[i];
 if(i%46===12)CL.push([q.x+(rnd()-.5)*300,60+rnd()*60,q.z+(rnd()-.5)*300,8+rnd()*8]);
 if(q.y>27&&q.k!==2&&i%3===0){const l=(rnd()<.5?-1:1)*(6+rnd()*13)+2;PUF.push([...pt(q,l,-4+rnd()*8),1.3+rnd()*2.2])}
 if(q.y>14&&q.k!==2&&i%17===0)BAL.push([...pt(q,(rnd()<.5?-13:17)+rnd()*4,2+rnd()*9),PC[i%6]]);
 if(q.k===4&&i%13===5)JET.push([i,i%2?1:-1]);
 if(q.k===3&&i%2===0)GEM.push([i,rnd()<.5?-1:1,rnd()*3.4+.6,PC[(rnd()*6)|0]])}
DR.forEach((d,j)=>{for(let k=0;k<(j===DR.length-1?34:20);k++){const l=k%2?DB+5+rnd()*3:-5-rnd()*3;PPL.push([d.b+4+rnd()*26,l,PC[k%6],rnd()*6])}});
for(let i=20;i<P.length;i++){const k=P[i].k;if(k===3?i%5===0:k===2?i%8===0:k===5?i%6===0:k===6?i%13===0:k===4?i%22===0:k===0&&i%20===0)ARC.push(i)}
BEAR.push([DR[0].b+48,-9.5],[P.findIndex(q=>q.k===4)+66,DB+10]);
const G={run:false,t:0,s:3,v:0,l:0,vl:0,dl:0,ph:'wait',vt:0,hold:0,me:{st:0,sp:0,pt:0,fast:0},db:{st:0,sp:0,pt:0,fast:0},hand:0,fall:null,wet:0,sh:0,combo:0,mxh:0,skill:.7,d:0,dv:0,go:false,shown:0,shD:0};window.NB_G=()=>G;
const DROPS=[],LENS=[];
const spray=(o,n,pw,sd,rr=1)=>{for(let i=0;i<n;i++){const a=Math.random()*6.283,r=Math.random();DROPS.push({p:[o[0]+Math.cos(a)*r*2,o[1]+.3,o[2]+Math.sin(a)*r*2],v:[Math.cos(a)*pw*.38*r+(sd?sd[0]:0),pw*(.55+Math.random()*.55),Math.sin(a)*pw*.38*r+(sd?sd[2]:0)],t:0,r:(.13+Math.random()*.34)*rr})}};
const eyeY=()=>C.p[1];
function world(){
 const fy=C.f[1],uy=C.u[1],y0=uy<=.03?-9999:H*.5+C.F*fy/uy,hi=cl((C.p[1]-18)/36,0,1);
 const g=c.createLinearGradient(0,y0-H*1.1,0,y0);g.addColorStop(0,LG([64,146,214],[34,104,190],hi));g.addColorStop(.6,LG([146,204,238],[120,190,236],hi));g.addColorStop(1,LG([250,240,214],[255,238,206],hi));c.fillStyle=g;c.fillRect(-20,-20,W+40,H+40);
 if(y0<H+400){const h=c.createLinearGradient(0,y0,0,y0+H*.8);h.addColorStop(0,'#A9CDA0');h.addColorStop(.3,'#8DBE72');h.addColorStop(1,'#6FA95C');c.fillStyle=h;const R=W*1.2;c.save();c.translate(W/2,y0);c.fillRect(-R,0,2*R,H*3);c.restore()}
 for(let i=0;i<16;i++){const a=i*.3927+.2;ball([C.p[0]+Math.cos(a)*330,-40+((i*37)%30),C.p[2]+Math.sin(a)*330],72,i%2?'#8FB7A6':'#9CC2AC')}
 if(G.bow>0){c.globalAlpha=Math.min(.75,G.bow);const X=W/2,Y=Math.max(y0,H*.36)+20;['#F06C6C','#F7A655','#F9DC5C','#7CC96F','#5FA8E6','#9B7BD0'].forEach((k,i)=>{c.strokeStyle=k;c.lineWidth=W*.028;c.beginPath();c.arc(X,Y,W*(.6-i*.028),Math.PI,0);c.stroke()});c.globalAlpha=1}
 CL.forEach(q=>{const v=V(q);if(v[2]>5)for(let k=-1;k<2;k++)ball([q[0]+k*q[3]*C.r[0],q[1]+(k?0:q[3]*.3),q[2]+k*q[3]*C.r[2]],q[3]*(k?.72:1),'rgba(255,255,255,.88)')});
}
const it=[],ad=(p,f,b=0)=>{const v=V(p);if(v[2]>-3&&v[2]<330)it.push([v[2]+b,f])};
const WOOD=['#A9703C','#9B6535'],BARK=['#C08A50','#B47F47'];
function flume(i,j){const a=P[i],b=P[j],m=(i+j)>>1,fl=Math.floor(i/2),dk=a.k===3;
 const e=(q,l,u)=>pt(q,l,u),X0=-HWD-.25,X1=DB+HWD+.25,md=DB/2;
 ad(e(P[m],md,0),()=>{
  if(a.y>3.4&&i%8<(j-i)){[X0,X1].forEach(l=>line([...e(a,l,-.6)],[e(a,l,0)[0],0,e(a,l,0)[2]],.42,'#8B5B33'));if(a.y>9){const y=a.y*.55,p=e(a,X0,0),q=e(a,X1,0);line([p[0],y,p[2]],[q[0],y,q[2]],.3,'#9C683C')}}
  [X0,X1].forEach(l=>{poly([e(a,l,-.9),e(b,l,-.9),e(b,l,.75),e(a,l,.75)],dk?'#5B4330':WOOD[fl&1])});
  poly([e(a,X0,-.12),e(b,X0,-.12),e(b,X1,-.12),e(a,X1,-.12)],a.k===2||a.k===5?'#7FD0F2':a.k===1?'#3F93C4':dk?'#2C6E97':fl&1?'#46A6D8':'#4FB0E0');
  /* 물결 */
  if(j-i<=2)[0,DB].forEach((o,w)=>{const n=a.k===2||a.k===5||a.k===6?6:4;for(let k=0;k<n;k++){const l=o+((k+.5)/n*2-1)*1.95+Math.sin(i*1.7+k)*.25,ph=((i*.37+k*.41+w*.2-G.t*(a.k===2?5:a.k===6?3:1.1))%1+1)%1;if(ph<(a.k===2?.62:.34)){poly([e(a,l-.09,-.08),e(b,l-.03,-.08),e(b,l+.03,-.08),e(a,l+.09,-.08)],a.k===2?'#F4FCFF':'rgba(255,255,255,.75)')}}});
  if(a.k===1&&j-i<=3)[0,DB].forEach(o=>poly([e(a,o-.5,-.05),e(P[i],o+.5,-.05),e(b,o+.5,-.05),e(b,o-.5,-.05)],fl&1?'#E9C24A':'#6A5A48'));
  [X0,md,X1].forEach((l,k)=>{const u=k===1?.42:.75;poly([e(a,l-.2,u),e(b,l-.2,u),e(b,l+.2,u),e(a,l+.2,u)],dk?'#7A5C42':BARK[(fl+k)&1])});
  if(i%5<(j-i)&&j-i<=4)[X0,X1].forEach((l,k)=>{line(e(a,l,.7),e(a,l,1.75),.16,'#FFF3DC');ball(e(a,l,1.85),.22,['#FF6F9F','#FFD257','#6FC8FF'][((i/5|0)+k)%3])});
 poly([e(a,md-.2,-.12),e(b,md-.2,-.12),e(b,md-.2,.42),e(a,md-.2,.42)],dk?'#5B4330':WOOD[(fl+1)&1]);
 },(j-i)*.5)}
function star(p,r,al=1){const v=V(p);if(v[2]<1||v[2]>120)return;const s=S(v),R=r*C.F/v[2];if(R<1)return;c.save();c.globalAlpha=al;c.translate(s[0],s[1]);c.rotate(Math.sin(G.t*2.4+p[0])*.25);c.beginPath();for(let k=0;k<10;k++){const a=k*.6283-1.5708,q=k%2?R*.5:R;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.lineJoin='round';c.lineWidth=R*.34;c.strokeStyle='#fff';c.stroke();c.fillStyle='#FFC71F';c.fill();c.fillStyle='#FFF0A8';c.beginPath();c.arc(-R*.2,-R*.24,R*.17,0,7);c.fill();c.restore()}
/* ── 통나무배 ── u 앞뒤 */
function logb(s,l,me){const q=at(s),n=(u,x,y)=>{const e=at(s+u),z={...q,x:q.x+Math.cos(q.h)*Math.cos(q.p)*u,y:mix(q.y+Math.sin(q.p)*u,e.y,.5),z:q.z+Math.sin(q.h)*Math.cos(q.p)*u};return pt(z,l+x*.88,y)},R=.92;
 const A=[...Array(9)].map((_,k)=>{const a=Math.PI*(k/8);return[Math.cos(a)*R,-Math.sin(a)*.5+.34]});
 poly([n(-2.3,-.7,.12),n(2.1,-.7,.12),n(2.1,.7,.12),n(-2.3,.7,.12)],'#7A4B28');
 [-1,1].forEach(o=>{poly([n(-2.3,o*R,-.1),n(2.2,o*R,-.1),n(2.2,o*R,.72),n(-2.3,o*R,.72)],'#8A5630');poly([n(-2.3,o*(R-.2),.1),n(2.2,o*(R-.2),.1),n(2.2,o*(R-.2),.72),n(-2.3,o*(R-.2),.72)],'#A26B3D');poly([n(-2.3,o*(R-.2),.73),n(2.2,o*(R-.2),.73),n(2.2,o*R,.73),n(-2.3,o*R,.73)],'#D09A60')});
 const face=(u,y1)=>{poly([n(u,-R,y1),n(u,R,y1),...A.map(a=>n(u,a[0],a[1]-.2))],'#E3B67C');};
 const nose=()=>{poly([n(1.75,-R,.74),n(2.5,-R*.8,.96),n(2.5,R*.8,.96),n(1.75,R,.74)],'#C98F55');[.55,.3].forEach((w,k)=>poly([n(1.9+k*.1,-w,.83+k*.03),n(2.36,-w*.8,.94),n(2.36,w*.8,.94),n(1.9+k*.1,w,.83+k*.03)],k?'#E6BC86':'#B57A43'))};
 if(me){poly([n(2.05,-.72,.1),n(2.05,.72,.1),n(2.05,.72,.74),n(2.05,-.72,.74)],'#8F5C34');[.7,-.5].forEach(u=>{poly([n(u,-.74,.44),n(u,.74,.44),n(u+.36,.74,.44),n(u+.36,-.74,.44)],'#C08A52');poly([n(u,-.74,.3),n(u,.74,.3),n(u,.74,.44),n(u,-.74,.44)],'#94602F')});nose();puppy(n)}else{nose();const up=G.dbUp;const b=(u,x,y,r,k)=>ball(n(u,x,y),r,k);b(.2,0,.75,.42,'#E8692A');b(.2,0,1.1,.4,'#E8692A');[-1,1].forEach(o=>{line(n(.2,o*.35,1.2),n(.5,o*(up?.7:.6),up?2.1:.85),.18,'#E8692A');ball(n(.5,o*(up?.7:.6),up?2.15:.85),.14,'#F6D2B0')});b(.26,0,1.62,.38,'#F6D2B0');b(.17,0,1.72,.41,'#3B2C26');face(-2.32,.72);const v=V(n(.2,0,2.6));if(v[2]>1){const p=S(v);c.font='700 15px "Noto Sans KR",sans-serif';const w=c.measureText(ON).width+18;c.fillStyle='#E8692A';c.beginPath();c.roundRect(p[0]-w/2,p[1]-13,w,25,13);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(ON,p[0],p[1])}}}
function puppy(n){const f=cl(G.v/22,0,1),y=.5+Math.abs(Math.sin(G.t*6))*.04+(G.air||0)*.3,T='#C98A4B',K='#F7E9D2';line(n(1.2,0,y-.05),n(1.02,Math.sin(G.t*14)*.22,y+.3),.13,K);ball(n(1.5,0,y),.3,T);ball(n(1.56,0,y+.2),.25,T);poly([n(1.42,-.25,y+.2),n(1.42,.25,y+.2),n(1.38,0,y-.06)],'#E5558A');ball(n(1.66,0,y+.46),.27,T);[-1,1].forEach(o=>{const a=Math.sin(G.t*(8+f*16)+o)*.1*f;line(n(1.6,o*.2,y+.64),n(1.44-f*.3,o*(.36+f*.12),y+.42+f*.36+a),.17,'#7E4F29')});ball(n(1.44,0,y+.5),.1,K)}
/* ── 소리 ── */
let AC=null,mg,wat,wtg,win,wng,muted=false;try{muted=localStorage.getItem('nori-flume-snd')==='0'}catch(e){}$('snd').textContent=muted?'소리 끔':'소리 켬';const nb={};
const au={b:null};
function audio(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)();mg=AC.createGain();mg.gain.value=muted?0:1;const cp=AC.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;mg.connect(cp).connect(AC.destination);const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;au.b=b;
 const lp=(ty,f)=>{const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;s.loop=true;q.type=ty;q.frequency.value=f;q.Q.value=.6;g.gain.value=0;s.connect(q).connect(g).connect(mg);s.start(0,Math.random());return[q,g]};[wat,wtg]=lp('bandpass',900);[win,wng]=lp('lowpass',500)}catch(e){}}
const tone=(f,d,v,ty='sine',f2)=>{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(mg);o.start(t);o.stop(t+d)};
const nz=(d,v,f,f2,pan=0,ty='bandpass')=>{if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),p=AC.createStereoPanner();s.buffer=au.b;s.loop=true;b.type=ty;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);p.pan.value=pan;s.connect(b).connect(g).connect(p).connect(mg);s.start(t,Math.random());s.stop(t+d)};

/* 가락: 물길에서는 통통 · 오르막에서는 조여 오고 · 꼭대기에서는 멈춤 · 떨어진 뒤 다시 터짐 */
const CH=[[0,4,7],[9,12,16],[5,9,12],[7,11,14],[0,4,7],[4,7,11],[5,9,12],[7,11,17]],ME=[0,-1,2,-1,1,2,-1,0, 2,-1,1,-1,0,-1,1,2],NT=(n,o=0)=>261.6*Math.pow(2,(n+o*12)/12);let bt=0,bn=0;
function music(dt){if(!AC||!G.run||G.ph!=='ride')return;bt-=dt;if(bt>0)return;const q=at(G.s),dr=G.fall;if(G.crest||dr){bt=.05;return}
 if(q.k===1){const top=cl((q.y-2)/58,0,1);bt=mix(.17,.085,top);bn++;tone(NT((bn%8)*1+Math.floor(q.y/2.2)%24-12),.09,.05,'triangle');if(bn%2)nz(.05,.12,1500,900);return}
 const fast=q.k===4,b=mix(.165,fast?.095:.105,cl((G.v-12)/14,0,1));bt+=b;if(bt<0)bt=b;const i=bn%16,ch=CH[Math.floor(bn/16)%8],m=ME[(i+Math.floor(bn/32)*3)%16],dk=q.k===3;bn++;
 if(i%4===0)tone(NT(ch[0],-2),.28,.16,'triangle');if(i%8===4)nz(.09,.08,2600,1500);if(fast&&i%2)nz(.04,.045,6000,5000);if(m>=0){tone(NT(ch[m],dk?1:0),dk?.5:.22,dk?.05:.075,dk?'sine':'triangle');if(!dk)tone(NT(ch[m],1),.1,.018)}if(i%8===2||i%8===6)[1,2].forEach(k=>tone(NT(ch[k],-1),.13,.03,'triangle'))}
const boomS=k=>{nz(1.5,.75*k,2400,260);nz(1,.8*k,300,60,0,'lowpass');tone(90,.7,.4*k,'sine',34);setTimeout(()=>nz(1.6,.22*k,5200,1900,-.3),260);setTimeout(()=>nz(1.9,.16*k,4200,1500,.4),480)},fan=k=>[0,4,7,12,16].slice(0,3+k).forEach((n,i)=>setTimeout(()=>{tone(NT(n),.5,.1,'triangle');tone(NT(n,1),.4,.04)},420+i*95));
$('snd').onclick=()=>{muted=!muted;try{localStorage.setItem('nori-flume-snd',muted?'0':'1')}catch(e){}if(mg)mg.gain.value=muted?0:1;$('snd').textContent=muted?'소리 끔':'소리 켬'};
/* ── 놀이 ── */
const score=o=>o.pt+o.sp,show=()=>{};const bump=id=>{const e=$(id);e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')};const FL=[];
let popT=0;const pop=(s,z=30)=>{const e=$('pop');e.textContent=s;e.style.fontSize=z+'px';e.style.opacity=1;popT=1.2};
function start(){audio();Object.assign(G,{run:true,s:4,v:0,l:0,vl:0,dl:0,ph:'board',vt:0,hold:0,me:{st:0,sp:0,pt:0,fast:0},db:{st:0,sp:0,pt:0,fast:0},fall:null,wet:0,sh:0,combo:0,mxh:0,bow:0,di:0,dj:0,crest:false,dbUp:false,skill:.53+Math.random()*.24,air:0,cp:null,d:12,dv:0,dgo:false,dt:0,first:0,lead:-1,off:11,ot:9,shown:0,shD:0,bumpT:0,kick:0,mxv:0});DROPS.length=LENS.length=FL.length=0;bn=0;bt=0;ST.forEach(q=>{q.a=q.b=0;q.ok=Math.random()<G.skill;q.o=(Math.random()<.5?-1:1)*(1+Math.random()*.5)});$('pIntro').classList.add('hidden');$('pEnd').classList.add('hidden');show();tone(880,.5,.08);setTimeout(()=>tone(1175,.7,.08),200)}
const keys={};const setH=()=>{G.hold=(keys.R?1:0)-(keys.L?1:0);const g=!!keys.S;if(g&&!G.go&&G.run){nz(.45,.32,400,2600);tone(150,.4,.12,'sawtooth',420);G.kick=1}G.go=g;$('L').classList.toggle('dn',!!keys.L);$('R').classList.toggle('dn',!!keys.R);$('st').classList.toggle('dn',g)};
[['L','L'],['R','R'],['st','S']].forEach(([id,k])=>{const e=$(id);e.addEventListener('pointerdown',v=>{v.preventDefault();audio();try{e.setPointerCapture(v.pointerId)}catch(x){}keys[k]=1;setH()});['pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>{keys[k]=0;setH()}));e.addEventListener('contextmenu',v=>v.preventDefault())});
const KM={ArrowLeft:'L',ArrowRight:'R',' ':'S'};addEventListener('keydown',e=>{if(KM[e.key]&&!e.repeat){keys[KM[e.key]]=1;setH()}});addEventListener('keyup',e=>{if(KM[e.key]){keys[KM[e.key]]=0;setH()}});
const spd=(q,crest,go,v,dt)=>{if((q.k===2||q.k===5)&&q.p<-.1){const m=go?52:38;return v>m?Math.max(m,v-5*dt):Math.min(m,v+(go?23:14)*Math.sin(-q.p)*dt+(go?2.5*dt:0))}const tv=q.k===1?(go?21:11.5):q.k===6?(go?32:20):crest?(go?20:12.5):q.k===4?(go?30:18):(go?27:15);return v+(tv-v)*Math.min(1,dt*(v>tv?(q.k===6?.22:q.k===1?.42:.3):2.2))};
const near=(s,n)=>!!n&&n.a-s<14&&n.a-s>-2.5;
function gain(o,n,p,db,big){o.pt+=n;FL.push({t:0,n,x:p[0],y:p[1],db,big,r:(Math.random()-.5)*.5});if(!db)bump('sMe')}
const SC=[0,2,4,7,9,12,14,16,19,21,24];
const ding=k=>{const n=SC[Math.min(10,k)];tone(NT(n,1),.32,.17,'triangle');tone(NT(n,2),.42,.08);tone(NT(n,3),.18,.03)};
const splashAt=(b,l,n,pw,f)=>spray(pt(b,l,.2),n,pw,f);
function step(dt){G.t+=dt;G.vt+=dt;
 for(let i=DROPS.length;i--;){const d=DROPS[i];d.t+=dt;d.v[1]-=11*dt;for(let k=0;k<3;k++)d.p[k]+=d.v[k]*dt;if(d.t>2.6||(d.v[1]<0&&d.p[1]<.8))DROPS.splice(i,1)}
 for(let i=LENS.length;i--;){const d=LENS[i];d.t+=dt;d.y+=d.v*dt*(1+d.t);if(d.t>d.L)LENS.splice(i,1)}
 for(let i=FL.length;i--;)if((FL[i].t+=dt)>(FL[i].big?1.7:1))FL.splice(i,1);
 for(let i=SPK.length;i--;)if((SPK[i].t+=dt*2.2)>1)SPK.splice(i,1);
 if(popT>0){popT-=dt;if(popT<.35)$('pop').style.opacity=Math.max(0,popT/.35)}
 if(!G.run)return;if(G.ph==='board'){if(G.vt>2){G.ph='ride';G.vt=0;nz(.6,.35,300,1800)}return}
 G.kick=Math.max(0,G.kick-dt*2.2);
 const q=at(G.s),nd=DR[G.di];G.crest=near(G.s,nd);
 if(G.ph==='out')G.v+=(0-G.v)*Math.min(1,dt*(.35+G.vt*.35));else G.v=spd(q,G.crest,G.go,G.v,dt);
 const s0=G.s;G.s=Math.min(LEN-3,G.s+G.v*dt);G.mxh=Math.max(G.mxh,q.y);G.mxv=Math.max(G.mxv,G.v);
 /* 덜컹: 작은 내리막 */
 if(q.k===5&&!G.dip){G.dip=1;nz(.35,.35,900,250);tone(110,.35,.25,'sine',50);G.air=1}if(q.k!==5&&G.dip){G.dip=0;G.shk=.3;nz(.9,.3,2200,500);const f=[Math.cos(q.h)*G.v*.7,0,Math.sin(q.h)*G.v*.7];[-1,1].forEach(o=>spray(pt(G.s+3,G.l+o*1.2,.2),12,5,f,.6))}if(!G.dip&&!G.fall)G.air=Math.max(0,G.air-dt*3);
 /* 좌우 */
 const cv2=(at(G.s+2).h-at(G.s-1).h)/3*G.v*G.v*.15;/* 속도를 누르는 동안: 좌우를 안 누르면 배가 별 쪽으로 살짝 흐름 */
 const nx=G.go&&!G.hold?ST.find(e=>!e.a&&e.s>G.s+1):0,as=nx&&nx.s-G.s<20?cl((nx.l-G.l)*.8,-.45,.45):0;G.vl+=(G.hold*8.2-cv2*(as?.4:1)+as-G.vl)*Math.min(1,dt*13);G.l+=G.vl*dt;G.hitT=(G.hitT||0)-dt;
 if(Math.abs(G.l)>LM){const o=Math.sign(G.l);if(Math.abs(G.vl)>2&&G.hitT<0){G.hitT=.7;G.shk=Math.max(G.shk||0,.5);nz(.16,.35,420,160,o*.6,'lowpass');nz(.3,.2,2600,900,o*.6);spray(pt(G.s+2,o*2,.2),9,4,[Math.cos(q.h)*G.v*.7,0,Math.sin(q.h)*G.v*.7]);if(navigator.vibrate)try{navigator.vibrate(18)}catch(e){}}G.l=o*LM;G.vl=0}
 /* 다복 배: 따로 달림(보이는 자리를 벗어나지 않게 아주 살짝만 당김) */
 if((G.dt-=dt)<0){G.dt=.8+Math.random()*1.6;G.dgo=Math.random()<.3+G.skill*.5}if((G.ot-=dt)<0){G.ot=4+Math.random()*4;G.off=G.off>0?-7:9+Math.random()*4}
 const dq=at(G.d);if(G.d<LEN-62){G.dv=spd(dq,near(G.d,DR[G.dj]),G.dgo,G.dv,dt);G.d+=G.dv*dt*(G.s>LEN-180?.97:cl(1-(G.d-G.s-G.off)*.045,.7,1.45))}else G.dv*=1-dt*2;
 const tg=ST.find(e=>!e.b&&e.s>G.d),want=tg&&tg.s-G.d<16?(tg.ok?tg.l:cl(tg.l+tg.o,-LM,LM)):0;G.dl+=cl(want-G.dl,-1,1)*Math.min(1,dt*7);G.dbUp=dq.p<-.25;
 const ahead=G.s>G.d?1:-1;if(ahead!==G.lead&&Math.abs(G.s-G.d)>1.5&&G.ph==='ride'){G.lead=ahead;if(ahead>0){pop(`🚀 ${ON}${JE} 앞질렀어요!`,27);tone(NT(7,1),.12,.12,'square');setTimeout(()=>tone(NT(12,1),.25,.12,'square'),110)}else pop(`${ON}${JI} 앞질렀어요!`,25)}
 ST.forEach(e=>{if(!e.a&&G.s+1>=e.s){if(Math.abs(e.l-G.l)<(G.go?.95:.78)){const f=G.go,n=f?20:10;e.a=1;G.me.st++;if(f)G.me.fast++;G.combo++;ding((G.combo-1)%8+(f?2:0));const v=S(V(pt(G.s+1.6,e.l,1)));gain(G.me,n,[cl(W/2+[-.2,.17,-.05,.27][G.me.st%4]*W+(v[0]-W/2)*.3,40,W-40),H*.56],0);spark(cl(v[0],30,W-30),H*.58);if(G.combo%10===0)pop(`🔥 ${G.combo}개 연달아!`,30)}else{e.a=2;G.combo=0}}
  if(!e.b&&G.d+.5>=e.s){e.b=e.ok?1:2;if(e.ok){const n=G.dgo?20:10;G.db.st++;if(G.dgo)G.db.fast++;const v=V(pt(G.d,DB+G.dl,2.4));if(v[2]>2){const p=S(v);gain(G.db,n,p,1)}else{G.db.pt+=n}}}});
 /* 폭포 */
 if(nd){if(!G.fall&&q.k===2&&q.p<-.16){G.fall={d:nd,s0:G.s,h:0};G.sh=0;G.vt=0;nz(.5,.25,300,1600);scream(Math.min(2,Math.round(G.di/2)))}
  if(G.fall){if(G.go)G.fall.h+=G.v*dt;G.sh=cl(G.fall.h/((nd.b-G.fall.s0)*.86),0,1);G.air=Math.min(1,G.vt*2)}
  if(G.s>=nd.b){const g=Math.round(G.sh*30)*10,pw=mix(.45,1,G.sh);G.me.sp+=g;bump('sMe');const wm=Math.round((4+nd.H*.45)*pw);pop(`💦 촤악! ${wm}m`,30);if(g)FL.push({t:0,n:g,x:W/2,y:H*.5,big:1,r:0});const lv=G.di/2;boomS(.6+lv*.2);fan(Math.round(lv));if(g)for(let i=0;i<10;i++)setTimeout(()=>tone(NT(SC[i%11],1),.1,.07,'triangle'),500+i*55);
   const f=[Math.cos(q.h)*17,0,Math.sin(q.h)*17];[-1.9,1.9].forEach(l=>splashAt(nd.b+6,l,60+40*lv,8+nd.H*.16*pw,f));
   for(let i=0;i<(12+lv*7)*pw;i++)LENS.push({x:Math.random(),y:Math.random()*.8,r:5+Math.random()*17,v:.05+Math.random()*.16,t:-Math.random()*.2,L:.9+Math.random()*1.4});G.wet=1;G.shk=.6;nz(3.4,.4,3000,700,-.4);nz(3.8,.34,2400,600,.4);if(navigator.vibrate)try{navigator.vibrate(60+lv*50)}catch(e){}G.fall=null;G.di++}}
 const dn=DR[G.dj];if(dn&&G.d>=dn.b){G.dj++;const k=cl(G.skill+.05+(Math.random()-.35)*.34,.4,1);G.db.sp+=Math.round(k*30)*10;bump('sDb');spray(pt(dn.b,DB,.2),46,7+dn.H*.14*k)}
 if(q.k===6&&G.v>20&&(G.sl=(G.sl||0)-dt)<0){G.sl=.03;const k=cl((G.v-18)/26,0,1);[-1,1].forEach(o=>{for(let i=0;i<2;i++)spray(pt(G.s+3.2,G.l+o*1.15,.1),1,4+7*k,[Math.cos(q.h)*G.v*.86-Math.sin(q.h)*o*(3+4*k),0,Math.sin(q.h)*G.v*.86+Math.cos(q.h)*o*(3+4*k)],.7)})}
 G.wet=Math.max(0,G.wet-dt*1.9);G.shk=Math.max(0,(G.shk||0)-dt*2);if(G.di===DR.length)G.bow=Math.min(1,(G.bow||0)+dt*.7);
 JET.forEach(j=>{if(j[0]>s0&&j[0]<=G.s){nz(.3,.24,2600,900,j[1]*.5);for(let i=0;i<4;i++)LENS.push({x:Math.random(),y:Math.random()*.6,r:4+Math.random()*8,v:.1,t:0,L:.7+Math.random()*.6})}});
 if(ARC.some(a=>a>s0&&a<=G.s)){const k=cl(G.v/30,0,1);nz(.17,.1+.32*k,800+1100*k,300,-.6);nz(.17,.1+.32*k,800+1100*k,300,.6)}
 if(G.v>12&&!G.fall&&(G.sp=(G.sp||0)-dt)<0){G.sp=G.go?.04:.08;[-1,1].forEach(o=>spray(pt(G.s+2.4,G.l+o*1,0),1,G.go?3.6:2.2,[Math.cos(q.h)*G.v*.82-Math.sin(q.h)*o*3,0,Math.sin(q.h)*G.v*.82+Math.cos(q.h)*o*3],.36))}
 if(!G.first){if(G.s>=LEN-74)G.first=1;else if(G.d>=LEN-74)G.first=2;if(G.first){const me=G.first===1;(me?G.me:G.db).sp+=100;bump(me?'sMe':'sDb');pop(me?'🏁 먼저 도착! +100':`🏁 ${ON}${JI} 먼저 도착`,28);if(me){fan(2);FL.push({t:0,n:100,x:W/2,y:H*.5,big:1,r:0})}}}
 if(G.s>=LEN-74&&G.ph==='ride'){G.ph='out';G.vt=0}if(G.ph==='out'&&G.vt>3.6)finish();
}
/* 비명은 폭포마다 다르게 */
function scream(k){if(!AC)return;[[700,1200,.9,2],[560,1350,1.5,3],[480,1500,2.3,5]].slice(k,k+1).forEach(([a,b,d,n])=>{for(let i=0;i<n;i++){const t=AC.currentTime+i*.09,o=AC.createOscillator(),g=AC.createGain(),f1=AC.createBiquadFilter(),f2=AC.createBiquadFilter(),pn=AC.createStereoPanner(),e=a*(1+i*.13),lf=AC.createOscillator(),lg=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(e*.8,t);o.frequency.linearRampToValueAtTime(e*1.18,t+.25);o.frequency.linearRampToValueAtTime(e*.7,t+d);lf.frequency.value=6+i;lg.gain.value=e*.02;lf.connect(lg).connect(o.frequency);f1.type=f2.type='bandpass';f1.frequency.value=1000;f2.frequency.value=2700;f1.Q.value=3;f2.Q.value=5;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16/Math.sqrt(n),t+.08);g.gain.setValueAtTime(.16/Math.sqrt(n),t+d*.6);g.gain.linearRampToValueAtTime(0,t+d);pn.pan.value=i%2?.5:-.5;o.connect(f1).connect(g);o.connect(f2).connect(g);g.connect(pn).connect(mg);o.start(t);lf.start(t);o.stop(t+d);lf.stop(t+d)}})}
const SPK=[];const spark=(x,y)=>{for(let i=0;i<10;i++)SPK.push({a:i*.628+Math.random()*.4,t:0,x,y,r:60+Math.random()*60})};
function finish(){G.run=false;G.ph='wait';ST.forEach(e=>{if(!e.b&&e.ok){e.b=1;G.db.st++;G.db.pt+=10}});while(G.dj<DR.length){G.dj++;G.db.sp+=Math.round(G.skill*30)*10}
 const ff=G.first===1?100:0,fd=G.first===2?100:0;const m=score(G.me),d=score(G.db);$('endTitle').textContent=m>d?'내가 이겼어요! 🪵':m<d?'아쉽게 졌어요':'비겼어요';$('endSub').textContent=`나 ${m}점 · 상대 ${d}점`;$('endCat').innerHTML=[['','나',ON],['⭐ 별',`<b>${G.me.st}개</b>${G.me.pt}점`,`<b>${G.db.st}개</b>${G.db.pt}점`],['💦 폭포 다섯',`<b>${G.me.sp-ff}점</b>`,`<b>${G.db.sp-fd}점</b>`],['🏁 먼저 도착',`<b>${ff}점</b>`,`<b>${fd}점</b>`]].flat().map(x=>`<span>${x}</span>`).join('');$('vMe').textContent=m;$('vDb').textContent=d;$('pEnd').classList.remove('hidden');$('tip').classList.add('hidden');if(m>=d)[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f,.5,.09,'triangle'),i*140))}
function ui(dt=.016){const t=$('tip'),q=at(G.s);$('st').querySelector('i').style.width=(G.fall?G.sh*100:0)+'%';$('st').classList.toggle('hot',!!G.fall);
 if(!G.run)return;[['shown',score(G.me),'vMe'],['shD',score(G.db),'vDb']].forEach(([k,v,id])=>{G[k]=Math.abs(v-G[k])<1.5?v:G[k]+(v-G[k])*Math.min(1,dt*11);$(id).textContent=Math.round(G[k])});
 let s='';if(G.ph==='board')s='출발해요! 속도 버튼 누르기';else if(G.ph==='out')s='다 왔어요';else if(G.fall)s=G.go?'좋아요 · 계속 누르고 있기':'속도 버튼 누르고 있기!';else if(G.crest)s=G.di===0?'곧 폭포예요!':G.di===DR.length-1?'제일 높은 폭포!!':'더 높은 폭포예요!';else if(q.k===1)s=`⬆ ${['첫째','둘째','셋째','넷째','마지막'][G.di]} 폭포로 올라가요`;else if(q.k===6)s='쭈우욱~ 미끄러져요!';else if(q.k===3)s='굴속을 달려요';else if(q.k===4)s='여울 · 빨라져요!';else s=G.di>=DR.length?'무지개다! 끝까지 누르기':G.go?'별이 배로 끌려와요 · 20점!':'속도 버튼을 눌러 보세요';
 if(t.textContent!==s)t.textContent=s;t.classList.remove('hidden');$('hi').textContent='시속 '+Math.round(G.v*3.6);$('hi').style.background=G.v>24?'#FFE2D6':''}
function hands(){const u=G.hand,y=H*mix(.95,.5,u),x=W*mix(.24,.17,u),r=W*.058;c.lineCap='round';
 [-1,1].forEach(s=>{const hx=W/2+s*(W*.5-x)+G.hold*9,wb=u>.2?Math.sin(G.t*15+s)*5*u:0;c.strokeStyle='#E5558A';c.lineWidth=W*.115;c.beginPath();c.moveTo(W/2+s*W*.5,H*1.14);c.quadraticCurveTo(W/2+s*W*.47,mix(H,y,.5),hx+wb,y+r*1.1);c.stroke();c.fillStyle='#F6D2B0';c.beginPath();c.arc(hx+wb,y,r,0,7);c.fill();if(u>.4){c.strokeStyle='#F6D2B0';c.lineWidth=r*.46;for(let k=-1.5;k<2;k++){c.beginPath();c.moveTo(hx+wb+k*r*.42,y-r*.3);c.lineTo(hx+wb+k*r*.62,y-r*1.5+Math.abs(k)*r*.16);c.stroke()}c.beginPath();c.moveTo(hx+wb-s*r*.4,y+r*.1);c.lineTo(hx+wb-s*r*1.3,y-r*.4);c.stroke()}else{c.strokeStyle='#EBC09A';c.lineWidth=2;for(let k=-1;k<2;k++){c.beginPath();c.moveTo(hx+k*r*.42,y-r*.45);c.lineTo(hx+k*r*.42,y+r*.35);c.stroke()}}})}
let CPi=0;
function cam(dt){const q=at(G.s),kv=cl((G.v-12)/24,0,1)*(CALM?.35:1);const lead=G.crest?at(G.s+4).p*.75:0,tp=mix(q.p*.86-.1,Math.min(q.p,lead)-.12,.6);if(G.cp==null)G.cp=tp;G.cp+=(tp-G.cp)*Math.min(1,dt*6);
 const hd=at(G.s+3).h,rl=cl(-(at(G.s+3).h-at(G.s-2).h)*.5-G.vl*.02,-.26,.26),e=pt(G.s-1.9-(G.kick||0)*.5,G.l*.9,2.42),cp=Math.cos(G.cp),sp=Math.sin(G.cp),f=[Math.cos(hd)*cp,sp,Math.sin(hd)*cp],r0=[-Math.sin(hd),0,Math.cos(hd)],u0=cross(r0,f),cr=Math.cos(rl),sr=Math.sin(rl);
 const k=CALM?0:(G.shk||0)*.16+kv*.05;e[1]+=(q.k===4?Math.sin(G.t*13)*.1:Math.sin(G.t*3)*.03)+(Math.random()-.5)*k;
 C={p:e,f,r:r0.map((a,i)=>a*cr+u0[i]*sr),u:u0.map((a,i)=>a*cr-r0[i]*sr),F:Math.max(W*.86,H*.58)*(1-.33*kv)};G.kv=kv}
const LN=[...Array(28)].map(()=>[Math.random()*6.283,Math.random(),.5+Math.random()]);
function draw(){world();it.length=0;const s0=Math.max(0,Math.floor(G.s-5));
 for(let i=s0;i<LEN-1;){const d=i-G.s,n=d<34?1:d<80?2:d<160?4:8,j=Math.min(LEN-1,i-(i%n)+n);if(d>330)break;flume(i,j);i=j}
 TR.forEach(q=>ad([q[0],2,q[1]],()=>{const v=V([q[0],3,q[1]]);if(v[2]>170)return;line([q[0],0,q[1]],[q[0],2.4,q[1]],.5,'#7D5A3C');const a=q[3]<.5?'#3F8450':'#4E9558',b=q[3]<.5?'#56A062':'#68AF6C';if(q[3]<.62){const e=(y,r)=>[[q[0]-C.r[0]*r,y,q[1]-C.r[2]*r],[q[0]+C.r[0]*r,y,q[1]+C.r[2]*r],[q[0],y+r*1.9,q[1]]];poly(e(1.6,q[2]*1.15),a);poly(e(1.6+q[2]*.95,q[2]*.9),b);poly(e(1.6+q[2]*1.8,q[2]*.62),a)}else{ball([q[0],3.6,q[1]],q[2],a);ball([q[0]+.6,4.6,q[1]+.4],q[2]*.7,b)}}));
 ST.forEach(e=>{if(e.s<G.s-2||e.s>G.s+110)return;const y=.75+Math.sin(G.t*3+e.s)*.1;if(e.a!==1){const d=e.s-G.s,m=G.go&&!e.a&&d<9&&Math.abs(e.l-G.l)<1.5?cl(1-(d-1)/8,0,1)**2*.85:0,p=pt(e.s,mix(e.l,G.l,m),y+m*.35);ad(p,()=>star(p,.42),-.6)}if(e.b!==1)ad(pt(e.s,DB+e.l,y),()=>star(pt(e.s,DB+e.l,y),.42),-.6)});
 ARC.forEach(i=>{const a=P[i];if(i<G.s-3||i>G.s+170)return;const l0=-HWD-1,l1=DB+HWD+1,k=a.k,hh=k===3?5.2:5.8,cs=k===3?'#4A3A52':'#C0483F';ad(pt(a,DB/2,2),()=>{const N=10,A=[...Array(N+1)].map((_,m)=>{const t=Math.PI*(m/N);return[DB/2-Math.cos(t)*(l1-l0)/2,1+Math.sin(t)*(hh-1)]});const pts=[[l0,-1],...A,[l1,-1]];for(let m=0;m<pts.length-1;m++)line(pt(a,...pts[m]),pt(a,...pts[m+1]),k===3?1.1:.42,m%2&&k!==3?'#FFF3DC':cs);A.forEach((q,m)=>ball(pt(a,q[0],q[1]-.35),k===3?.12:.2,(m+Math.floor(G.t*8))%2?'#FFE58A':'#fff'))},.3)});
 GEM.forEach(g=>{if(g[0]<G.s-2||g[0]>G.s+70)return;const l=g[1]<0?-HWD-.9:DB+HWD+.9;ad(pt(P[g[0]],l,g[2]),()=>{const p=pt(P[g[0]],l,g[2]);c.globalAlpha=.3;ball(p,.62,g[3]);c.globalAlpha=1;ball(p,.24,'#fff')})});
 JET.forEach(j=>{if(j[0]<G.s-2||j[0]>G.s+90)return;ad(pt(P[j[0]],DB/2,2.5),()=>{for(let k=0;k<22;k++){const t=((k/22+G.t*.9)%1),l=mix(j[1]<0?-HWD-1.3:DB+HWD+1.3,j[1]<0?DB+HWD+1:-HWD-1,t);ball(pt(P[j[0]],l,.8+Math.sin(t*Math.PI)*4.2),.2+.1*Math.sin(k),k%3?'#CFF1FF':'#fff')}})});
 PPL.forEach((q,i)=>{if(q[0]<G.s-3||q[0]>G.s+230)return;const b=pt({...at(q[0]),p:0,k:0},q[1],0),up=G.s>q[0]-46,j=Math.abs(Math.sin(G.t*5+q[3]))*(up?.6:.1);ad([b[0],1,b[2]],()=>{const o=C.r;line([b[0],0,b[2]],[b[0],1.1+j,b[2]],.62,q[2]);ball([b[0],1.85+j,b[2]],.4,'#F6D2B0');ball([b[0]-C.f[0]*.1,2+j,b[2]-C.f[2]*.1],.33,i%3?'#3B2C26':'#6B4630');if(up)[-1,1].forEach(s=>line([b[0]+o[0]*s*.35,1.3+j,b[2]+o[2]*s*.35],[b[0]+o[0]*s*.72,2.5+j,b[2]+o[2]*s*.72],.18,q[2]));if(i%4===0){const u=[b[0],3.1+j,b[2]];line([b[0]+o[0]*.4,1.2+j,b[2]+o[2]*.4],u,.08,'#fff');poly([[u[0]-o[0]*1.2,2.75+j,u[2]-o[2]*1.2],[u[0]+o[0]*1.2,2.75+j,u[2]+o[2]*1.2],[u[0]+o[0]*.7,3.5+j,u[2]+o[2]*.7],[u[0]-o[0]*.7,3.5+j,u[2]-o[2]*.7]],PC[(i+2)%6])}})});
 BEAR.forEach(b=>{if(b[0]<G.s-3||b[0]>G.s+160)return;const o=pt({...P[b[0]],p:0,k:0},b[1],0),B=(l,y,d=0)=>[o[0]+C.r[0]*l-C.f[0]*d,y,o[2]+C.r[2]*l-C.f[2]*d];ad([o[0],3,o[2]],()=>{const w=Math.sin(G.t*3)*.5;ball(B(0,2.6),2.6,'#8B5E3C');ball(B(0,2.4,1.6),1.7,'#C99B6B');line(B(-1.9,4),B(-3.1,6.2+w),1.1,'#8B5E3C');line(B(1.9,4),B(3,2.6),1.1,'#8B5E3C');ball(B(-1.3,7.6),.75,'#8B5E3C');ball(B(1.3,7.6),.75,'#8B5E3C');ball(B(0,6.2),1.9,'#96673F');ball(B(0,5.7,1.6),.85,'#E2BD92');ball(B(0,6,2.3),.32,'#2b2320');[-.7,.7].forEach(l=>ball(B(l,6.7,1.6),.2,'#2b2320'))})});
 BAL.forEach((q,i)=>{const p=[q[0],q[1]+Math.sin(G.t*.8+i)*.8,q[2]];ad(p,()=>{ball(p,2.6,q[3]);ball([p[0],p[1]+.2,p[2]],1.5,'rgba(255,255,255,.28)');line([p[0],p[1]-2.3,p[2]],[p[0],p[1]-4,p[2]],.12,'#fff');ball([p[0],p[1]-4.3,p[2]],.6,'#A9703C')})});
 PUF.forEach(q=>ad(q,()=>{ball(q,q[3],'rgba(255,255,255,.62)');ball([q[0]+C.r[0]*q[3]*.9,q[1]-.3,q[2]+C.r[2]*q[3]*.9],q[3]*.7,'rgba(255,255,255,.55)')}));
 DROPS.forEach(d=>V(d.p)[2]>3&&ad(d.p,()=>ball(d.p,d.r*(1-d.t*.25),d.r>.32?'rgba(255,255,255,.9)':'rgba(214,243,255,.92)')));
 if(G.run&&G.d>G.s-3)ad(pt(G.d,DB,1),()=>logb(G.d,DB+G.dl,false),-2.4);
 it.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
 const q=at(G.s),inT=q.k===3?1:0;G.dark=(G.dark||0)+(inT-(G.dark||0))*.08;if(G.dark>.02){const g=c.createRadialGradient(W/2,H*.48,W*.12,W/2,H*.5,H*.75);g.addColorStop(0,`rgba(30,16,60,${.1*G.dark})`);g.addColorStop(1,`rgba(24,12,52,${.72*G.dark})`);c.fillStyle=g;c.fillRect(0,0,W,H)}
 logb(G.s,G.l,true);
 const k=G.kv||0;if(k>0){c.lineCap='round';LN.forEach(l=>{l[1]=(l[1]+.03*l[2]*(1+k*1.6))%1;const r0=(.42+l[1]*.6)*Math.hypot(W,H)/2,x=Math.cos(l[0]),y=Math.sin(l[0]);c.strokeStyle=`rgba(255,255,255,${.6*k*l[1]})`;c.lineWidth=2.5*l[2];c.beginPath();c.moveTo(W/2+x*r0,H/2+y*r0);c.lineTo(W/2+x*(r0+100*k*l[2]),H/2+y*(r0+100*k*l[2]));c.stroke()})}
 if(G.run)hands();
 if(G.wet>.35){c.fillStyle=`rgba(236,250,255,${(G.wet-.35)*.62})`;c.fillRect(0,0,W,H)}
 LENS.forEach(d=>{if(d.t<0)return;const a=cl((d.L-d.t)*1.4,0,1);c.globalAlpha=a*.85;const x=d.x*W,y=d.y*H,g=c.createRadialGradient(x-d.r*.3,y-d.r*.35,d.r*.1,x,y,d.r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.5,'rgba(205,238,252,.38)');g.addColorStop(1,'rgba(120,186,220,.6)');c.fillStyle=g;c.beginPath();c.ellipse(x,y,d.r*.86,d.r*(1+Math.min(.5,d.t*.25)),0,0,7);c.fill();c.globalAlpha=1});
 SPK.forEach(p=>{c.fillStyle=`rgba(255,205,60,${1-p.t})`;c.beginPath();c.arc(p.x+Math.cos(p.a)*p.r*p.t,p.y+Math.sin(p.a)*p.r*p.t,7*(1-p.t)+1,0,7);c.fill()});
 /* 점수가 띵용 튀어 오름 */
 FL.forEach(f=>{const L=f.big?1.7:1,k=f.t/L,b=f.t<.42?1+Math.exp(-f.t*7)*Math.sin(f.t*26)*.75-Math.exp(-f.t*16):1,sz=f.big?64:f.db?22:f.n>=20?44:34,y=f.y-(f.db?50:f.big?H*.14:H*.3)*(1-Math.pow(1-k,2.2)),x=mix(f.x,f.db?f.x:f.big?f.x:mix(f.x,W*.2,.35),k*k);c.save();c.globalAlpha=cl((1-k)*4,0,1);c.translate(x,y);c.rotate(f.r*(1-k)*.6);c.scale(Math.max(.05,b),Math.max(.05,b*(1+(f.t<.42?Math.cos(f.t*26)*Math.exp(-f.t*7)*.2:0))));c.font=`900 ${sz}px "Noto Sans KR",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=sz*.24;c.strokeStyle=f.db?'#A8430F':'#fff';c.strokeText('+'+f.n,0,0);c.fillStyle=f.db?'#fff':f.big?'#E5558A':f.n>=20?'#E5421F':'#E08A00';c.fillText('+'+f.n,0,0);c.restore()});
}
let last=0;function tick(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;let r=dt;while(r>0){const h=Math.min(r,1/60);step(h);r-=h+1e-9}music(dt);G.hand+=((G.fall&&!G.hold?1:0)-G.hand)*Math.min(1,dt*12);
 if(wtg){const k=cl(G.v/34,0,1),q=at(G.s);const t=AC.currentTime;wtg.gain.setTargetAtTime(G.run?(G.crest&&!G.fall?.05:q.k===4?.3:.13+.2*k):0,t,.1);wat.frequency.setTargetAtTime(700+k*1300,t,.1);wng.gain.setTargetAtTime(G.run&&G.v>12?k*k*.8+(G.go?.06:0):0,t,.08);win.frequency.setTargetAtTime(300+k*900,t,.1)}
 if(!G.run)G.s=G.ph==='wait'&&G.di>=DR.length?G.s:4;cam(dt);ui(dt);draw();requestAnimationFrame(tick)}
$('btnStart').onclick=$('btnAgain').onclick=start;window.NB_G.ST=ST;requestAnimationFrame(tick);
})();
