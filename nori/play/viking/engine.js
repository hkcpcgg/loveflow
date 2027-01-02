/* ★ 현재 버전 ▶ nori/play/viking/index.html 의 engine.js · v1.1 · 270101 · 천막의 뾰족한 지붕을 둥글게(지적 194 · 201번 · 대표 1/1 22:38 OK) · v1.0 · 261227 · 「놀이공원」 둘째 「바이킹」(대표 20:43 「이 상태로 올리고」 · 시안 아티팩트 v0.2 그대로)
   놀이: 맨 끝자리 내 눈높이 · 상대는 맞은편 끝자리에서 한 번에 같이 탐 · 열여섯 번 흔들림 · 약 110초 · 배가 탑을 타고 세 높이(LV)로 올라감 · 다치는 모습 없음
   단추: 왼쪽 밀기 = 내려갈 때 꾹(많이 밀수록 더 크게 흔들림) · 오른쪽 만세 = 꼭대기에서 꾹 · 누른 만큼 한 번에 50점까지
   상대 점수: 내가 누른 만큼의 평균 둘레에서 정해짐(endZone) · 상대 이름은 #opN 글
   그림: 작은 3차원(V · S · poly · line · ball) · 탑과 빛의 고리 tower · 소리는 미리 만든 환호(voices) */
(function(){'use strict';
const $=i=>document.getElementById(i),cv=$('cv'),c=cv.getContext('2d'),D=Math.PI/180,cl=(v,a,b)=>v<a?a:v>b?b:v,mix=(a,b,t)=>a+(b-a)*t;
let W=1,H=1;const fit=()=>{const r=$('board').getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1);W=r.width;H=r.height;cv.width=W*k;cv.height=H*k;c.setTransform(k,0,0,k,0,0)};new ResizeObserver(fit).observe($('board'));fit();
/* ── 3차원 ── x 흔들리는 쪽 · y 위 · z 옆 */
let C={p:[0,9,40],f:[0,0,-1],u:[0,1,0],r:[1,0,0],F:500};
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{const l=Math.hypot(...a)||1;return a.map(v=>v/l)};
const V=p=>{const d=[p[0]-C.p[0],p[1]-C.p[1],p[2]-C.p[2]];return[dot(d,C.r),dot(d,C.u),dot(d,C.f)]};
const LG=(p,q,t)=>`rgb(${[0,1,2].map(i=>Math.round(mix(p[i],q[i],t)))})`;const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8),ON=OPN.length>4?OPN.slice(0,3)+'…':OPN,CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;const NR=.35,S=v=>[W/2+C.F*v[0]/v[2],H*.5-C.F*v[1]/v[2]];
function poly(ps,col){const v=ps.map(V),o=[];for(let i=0;i<v.length;i++){const a=v[i],b=v[(i+1)%v.length];if(a[2]>NR)o.push(a);if((a[2]>NR)!==(b[2]>NR)){const t=(NR-a[2])/(b[2]-a[2]);o.push([mix(a[0],b[0],t),mix(a[1],b[1],t),NR])}}
 if(o.length<3)return;c.beginPath();o.forEach((q,i)=>{const s=S(q);i?c.lineTo(s[0],s[1]):c.moveTo(s[0],s[1])});c.closePath();c.fillStyle=col;c.fill()}
function line(a,b,w,col){let p=V(a),q=V(b);if(p[2]<NR&&q[2]<NR)return;if(p[2]<NR||q[2]<NR){const t=(NR-p[2])/(q[2]-p[2]),m=[mix(p[0],q[0],t),mix(p[1],q[1],t),NR];if(p[2]<NR)p=m;else q=m}
 const s=S(p),e=S(q),w1=cl(w*C.F/p[2],.6,60)/2,w2=cl(w*C.F/q[2],.6,60)/2,n=Math.atan2(e[1]-s[1],e[0]-s[0])+Math.PI/2,cs=Math.cos(n),sn=Math.sin(n);c.fillStyle=col;c.beginPath();c.moveTo(s[0]+cs*w1,s[1]+sn*w1);c.lineTo(e[0]+cs*w2,e[1]+sn*w2);c.lineTo(e[0]-cs*w2,e[1]-sn*w2);c.lineTo(s[0]-cs*w1,s[1]-sn*w1);c.fill();c.beginPath();c.arc(s[0],s[1],w1,0,7);c.arc(e[0],e[1],w2,0,7);c.fill()}
function ball(p,r,col){const v=V(p);if(v[2]<NR+.1)return;const s=S(v),R=r*C.F/v[2];if(R<.4||s[0]<-R||s[0]>W+R||s[1]<-R||s[1]>H+R)return;c.fillStyle=col;c.beginPath();c.arc(s[0],s[1],R,0,7);c.fill()}
/* ── 놀이공원 ── */
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77),TR=[],PPL=[],TENT=[],CL=[];
for(let i=0;i<70;i++){const x=-22-rnd()*95,z=(rnd()-.5)*130;if(Math.abs(z)<9&&x>-60)continue;TR.push([x,z,2.2+rnd()*1.7,rnd()])}
for(let i=0;i<14;i++)TR.push([-4+rnd()*24,-(15+rnd()*22),2+rnd()*1.4,rnd()]);
const PC=['#E5558A','#3E86C6','#F2B632','#8E5BB5','#E8692A','#4FA3A5','#F5F1E6'];
for(let i=0;i<34;i++){const a=rnd()*6.3,r=13.5+rnd()*5;PPL.push([Math.cos(a)*r-1,Math.sin(a)*r*.8,PC[i%7],rnd()*6])}
[[-26,-17,'#E5558A'],[-30,16,'#3E86C6'],[-44,-24,'#F2B632'],[-46,27,'#8E5BB5'],[-19,24,'#E8692A']].forEach(t=>TENT.push(t));
for(let i=0;i<16;i++)CL.push([-60-rnd()*150,34+rnd()*75,(rnd()-.5)*230,5+rnd()*7]);
const HS=[];for(let i=0;i<74;i++){const x=-72-rnd()*170,z=(rnd()-.5)*230;if(Math.abs(z)<12||Math.abs(z-38-x*.12)<13)continue;HS.push([x,z,4+rnd()*4,4+rnd()*5,rnd()<.16?14+rnd()*16:4+rnd()*4,['#D9705F','#5F86B3','#E0A24E','#A56FA0','#C9806A'][i%5],i%3])}
const SEA=[];for(let i=0;i<46;i++){const x=16-rnd()*150,z=(rnd()-.5)*170;if(Math.abs(z)<13&&x>-32)continue;SEA.push([x,30+rnd()*7,z,3.5+rnd()*5])}
const PUF=[];for(let i=0;i<20;i++)PUF.push([-15+rnd()*28,35+rnd()*27,(i%2?1:-1)*(7.2+rnd()*4),1+rnd()*1.3]);
const BAL=[];for(let i=0;i<16;i++)BAL.push([-24+rnd()*34,rnd()*70,(i%2?1:-1)*(7.5+rnd()*9),PC[i%6],1.6+rnd()*1.6]);
const FW=[],boom=()=>{if(FW.length>4)return;const sd=Math.random()<.5?-1:1;FW.push({x:-38-Math.random()*26,y:G.py+2+Math.random()*24,z:sd*(11+Math.random()*26),t:0,c:['#FFE07A','#FF8FB4','#9FD8FF','#FFB45E','#E3B4FF'][Math.random()*5|0]});thump(sd)};
const ring=(x,z,r,n,y=.02)=>[...Array(n)].map((_,i)=>[x+Math.cos(i/n*6.2832)*r,y,z+Math.sin(i/n*6.2832)*r]);
const PLAZA=ring(0,0,24,28),PLZ2=ring(0,0,12.5,28,.03);
function world(t){
 const fy=C.f[1],uy=C.u[1]; /* 땅끝 줄 */
 const y0=uy<=.03?-9999:H*.5+C.F*fy/uy;
 const g=c.createLinearGradient(0,y0-H*1.1,0,y0);const e=G.eve;g.addColorStop(0,LG([78,155,216],[44,48,112],e));g.addColorStop(.55,LG([156,203,234],[176,92,146],e));g.addColorStop(.85,LG([214,226,222],[248,150,112],e));g.addColorStop(1,LG([251,230,198],[255,212,138],e));c.fillStyle=g;c.fillRect(0,0,W,H);
 CL.forEach(q=>{for(let k=-1;k<2;k++)ball([q[0],q[1]+(k?0:1.6),q[2]+k*q[3]*.95],q[3]*(k?.72:1),e>.5?'rgba(255,206,200,.7)':'rgba(255,255,255,.82)')});if(e>.02){ball([-320,30,70],34*e,'rgba(255,226,150,.35)');ball([-320,30,70],23*e,'#FFE9A8')}
 if(y0<H){const h=c.createLinearGradient(0,y0,0,y0+H*.8);h.addColorStop(0,'#BFD39A');h.addColorStop(1,'#8DBB6C');c.fillStyle=h;c.fillRect(0,Math.max(0,y0),W,H-Math.max(0,y0))}
 for(let i=0;i<9;i++)ball([-330,-34+((i*37)%17),-250+i*62],62,i%2?'#A9C6A0':'#9DBD9A');
 if(y0<H&&y0>-H){c.fillStyle='#BFD39A';c.fillRect(0,y0,W,Math.min(26,H*.05))}
 poly([[-24,.01,-4],[-130,.01,-7],[-130,.01,7],[-24,.01,4]],'#EADCBF');poly([[-60,.01,-60],[-66,.01,-60],[-66,.01,60],[-60,.01,60]],'#EADCBF');poly([[-60,.015,20],[-60,.015,42],[-300,.015,14],[-300,.015,-10]],e>.5?'#F0A98E':'#7DB9DE');
 poly(PLAZA,'#EFE3CB');poly(PLZ2,'#DCCBA8');
 const it=[],ad=(p,f)=>{const v=V(p);if(v[2]>-4)it.push([v[2],f])};
 HS.forEach(q=>ad([q[0],q[4]/2,q[1]],()=>{const[x,z,a,b,h,k,w]=q,X=x+a,z1=z-b,z2=z+b,sz=C.p[2]>z?z2:z1;poly([[X,0,z1],[X,0,z2],[X,h,z2],[X,h,z1]],e>.5?'#D9B7A6':'#FFF6E6');poly([[X,0,sz],[x-a,0,sz],[x-a,h,sz],[X,h,sz]],e>.5?'#B890A0':'#E9DDC9');poly([[X,h,z1],[X,h,z2],[x-a,h,z2],[x-a,h,z1]],k);for(let i=0;i<Math.min(4,h/3);i++)[-.5,.5].forEach(j=>poly([[X+.05,1.4+i*3,z+b*j-.8],[X+.05,1.4+i*3,z+b*j+.8],[X+.05,2.9+i*3,z+b*j+.8],[X+.05,2.9+i*3,z+b*j-.8]],e>.35?'#FFD873':'#8FB6D6'))}));
 if(G.py>19){const o=cl((G.py-19)/12,0,1);SEA.forEach(q=>ad(q,()=>{const k=e>.5?`rgba(255,214,206,${.8*o})`:`rgba(255,255,255,${.85*o})`;[-1,0,1].forEach(j=>ball([q[0]+j*.6,q[1]+(j?0:q[3]*.3),q[2]+j*q[3]*.85],q[3]*(j?.75:1),k))}));PUF.forEach(q=>ad(q,()=>{const k=`rgba(255,${e>.5?232:255},${e>.5?226:255},${.42*o})`;ball(q,q[3],k);ball([q[0]+.8,q[1]-.3,q[2]+.9],q[3]*.75,k)}))}
 BAL.forEach(q=>{const y=(q[1]+t*q[4])%74;ad([q[0],y,q[2]],()=>{line([q[0],y-.7,q[2]],[q[0]+Math.sin(t*2+q[1])*.25,y-3,q[2]],.05,'#fff');ball([q[0],y,q[2]],.85,q[3]);ball([q[0]+.3,y+.3,q[2]],.24,'rgba(255,255,255,.55)')})});
 TR.forEach(q=>ad([q[0],2,q[1]],()=>{line([q[0],0,q[1]],[q[0],2.6,q[1]],.5,'#8A6B4C');const a=q[3]<.5?'#5E9A55':'#6FA95C';ball([q[0],3.6,q[1]],q[2],a);ball([q[0]+.7,4.7,q[1]+.5],q[2]*.72,q[3]<.5?'#73AD63':'#86BC6D')}));
 TENT.forEach(q=>ad([q[0],2,q[1]],()=>{const R=ring(q[0],q[1],4,12,3),B=ring(q[0],q[1],3.6,12,0);for(let i=0;i<12;i++){const j=(i+1)%12;poly([B[i],B[j],R[j],R[i]],i%2?'#FFF9EE':'#F1E6D2')}const o=[...Array(12).keys()].sort((a,b)=>V(R[b])[2]-V(R[a])[2]);const L=[[4,3],[3.7,4.05],[3.05,4.95],[2.1,5.6],[1.05,5.95],[0,6.05]].map(k=>ring(q[0],q[1],k[0],12,k[1]));for(let k=0;k<5;k++)o.forEach(i=>{const j=(i+1)%12;poly([L[k][i],L[k][j],L[k+1][j],L[k+1][i]],i%2?q[2]:'#FFF6E4')});ball([q[0],6.15,q[1]],.35,'#F2B632')}));
 ad([-86,20,-30],()=>{const X=-86,Z=-30,Y=21,R=18;line([X,Y,Z],[X,0,Z-9],.9,'#fff');line([X,Y,Z],[X,0,Z+9],.9,'#fff');for(let i=0;i<14;i++){const a=i/14*6.2832+t*.12,b=a+6.2832/14,p=[X,Y+Math.sin(a)*R,Z+Math.cos(a)*R];line([X,Y,Z],p,.25,'#F3E9F0');line(p,[X,Y+Math.sin(b)*R,Z+Math.cos(b)*R],.6,'#E5558A')}for(let i=0;i<14;i++){const a=i/14*6.2832+t*.12;ball([X,Y+Math.sin(a)*R-1.4,Z+Math.cos(a)*R],1.7,PC[i%7])}});
 PPL.forEach((q,i)=>ad([q[0],1,q[1]],()=>{const j=Math.abs(Math.sin(t*5+q[3]))*(G.cheer>0?.7:.16);ball([q[0],.75+j,q[1]],.5,q[2]);ball([q[0],1.6+j,q[1]],.36,'#F6D2B0');ball([q[0]+.06,1.75+j,q[1]],.34,i%3?'#3B2C26':'#6B4630');if(G.cheer>0){line([q[0],1+j,q[1]-.4],[q[0],2.1+j,q[1]-.65],.17,q[2]);line([q[0],1+j,q[1]+.4],[q[0],2.1+j,q[1]+.65],.17,q[2])}}));
 for(let i=0;i<3;i++){const a=t*.5+i*2.1;ad([-38,20+i*3,0],()=>{const x=-38+Math.cos(a)*9,z=Math.sin(a)*16+i*6-6,y=19+i*3,w=Math.sin(t*9+i)*.6;line([x,y,z],[x,y+w,z-1.1],.22,'#fff');line([x,y,z],[x,y+w,z+1.1],.22,'#fff');ball([x,y,z],.3,'#fff')})}
 it.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
 if(e>.02){c.fillStyle=`rgba(74,38,112,${.27*e})`;c.fillRect(0,Math.max(0,y0),W,H)}
 FW.forEach(f=>{const k=f.t/1.7,R=11*(1-Math.pow(1-Math.min(1,k*1.3),3)),al=cl(1.5-k*1.5,0,1);c.globalAlpha=al;for(let i=0;i<44;i++){const v=1-2*(i+.5)/44,w=Math.sqrt(1-v*v),a=i*2.39996;for(let j=0;j<2;j++){const q=R*(1-j*.13);ball([f.x+Math.cos(a)*w*q,f.y+v*q-k*k*3.2,f.z+Math.sin(a)*w*q],.3-j*.09,i%5?f.c:'#fff')}}c.globalAlpha=1});
}
/* ── 배 ── */
const vD=u=>13-.034*u*u,B=(u,v,z,th=G.th)=>{const s=Math.sin(th),k=Math.cos(th);return[u*k+v*s,G.py-v*k+u*s,z]};
const SEAT=[];[5.2,3.1,1.1].forEach((u,i)=>[-1.35,0,1.35].forEach((z,j)=>{SEAT.push([u,z,-1,PC[(i*3+j)%7],(i+j)%3]);SEAT.push([-u,z,1,PC[(i*2+j+3)%7],(i+j+1)%3])}));SEAT.push([-7.2,0,1,'#E8692A',3]);
function rider(u,z,face,col,hr,up,lab){const v=vD(u)-1.05,w=up?-.95:0,j=up?Math.sin(G.t*13+u*3+z)*.08:0;
 ball(B(u,v,z),.46,col);ball(B(u,v+.38,z),.44,col);
 [-1,1].forEach(s=>{const a=B(u,v-.22,z+s*.4),h=up?B(u+face*.15,v-1.42+j,z+s*.62):B(u+face*.55,v+.12,z+s*.36);line(a,h,.2,col);ball(h,.14,'#F6D2B0')});
 const hd=B(u,v-.78,z);ball(B(u-face*.07,v-.86,z),.41,['#3B2C26','#6B4630','#2A2A33','#4A352B'][hr]);ball(B(u+face*.09,v-.74,z),.37,'#F6D2B0');
 if(dot([Math.cos(G.th)*face,Math.sin(G.th)*face,0],C.f)>.35)ball(B(u-face*.1,v-.84,z),.43,['#3B2C26','#6B4630','#2A2A33','#4A352B'][hr]);else{[-.14,.14].forEach(s=>ball(B(u+face*.44,v-.8,z+s),.05,'#2b2320'));ball(B(u+face*.44,v-.6,z),up?.11:.055,'#C4504A');if(C.f[2]>-.6)ball(B(u+face*.2,v-1.08,z),.27,['#3B2C26','#6B4630','#2A2A33','#4A352B'][hr])}
 if(lab){const q=V(B(u,v-1.95,z));if(q[2]>1){const s=S(q);c.font='700 15px "Noto Sans KR",sans-serif';const w2=c.measureText(lab).width+18;c.fillStyle=col;c.beginPath();c.roundRect(s[0]-w2/2,s[1]-13,w2,25,13);c.fill();c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.fillText(lab,s[0],s[1])}}}
const PL=(r,a,z)=>[Math.sin(a)*r,G.py-Math.cos(a)*r,z],TH=68;
function tower(sd,lite){const z=sd*5.6;[-1.5,1.5].forEach(x=>line([x,0,z],[x,TH,z],.42,'#D9485F'));for(let y=0;y<TH;y+=5.2){const q=(y/5.2)%2?1:-1;line([-1.5*q,y,z],[1.5*q,y+5.2,z],.2,'#F2B632');ball([-1.5*q,y,z],.26,(y/5.2+Math.floor(G.t*4))%2<1?'#FFE58A':'#FFF8DD')}
 line([0,G.py,sd*3],[0,G.py,z],.6,'#B8394E');ball([0,G.py,z],1.15,'#F2B632');
 const n=44,hot=cl(Math.abs(G.w)/1.5,0,1),cs=['#FF6F9F','#FFD257','#6FC8FF','#FFA04A'];for(let i=0;i<n;i++){const a=(i/n)*6.2832,b=((i+1)/n)*6.2832;line(PL(11,a,sd*4.6),PL(11,b,sd*4.6),.2,'#FFF3DC')}
 for(let i=0;i<n;i++){const a=(i/n)*6.2832,p=PL(11,a,sd*4.5),k=cs[(i+Math.floor(G.t*9))%4];c.globalAlpha=.3+.3*hot;ball(p,.62,k);c.globalAlpha=1;ball(p,.3,k)}
 if(!lite)for(let g=-6;g<=6;g++){const a=g*20*D,k=cs[(g+8+Math.floor(G.t*3))%4];line(PL(8.4,a,sd*4.6),PL(15.6,a,sd*4.6),.34,k);line(PL(15.6,a,sd*4.6),PL(15.6,a,0),.34,k);[9.2,13,15.4].forEach(q=>ball(PL(q,a,sd*4.5),.24,'#FFFBEA'))}}
function boat(inside){const it=[],ad=(p,f,b=0)=>it.push([V(p)[2]+b,f]),N=12,U=9;
 for(let i=0;i<N;i++){const a=-U+i*2*U/N,b=a+2*U/N,m=(a+b)/2,wz=u=>2.35*Math.sqrt(Math.max(.05,1-Math.pow(Math.abs(u)/10.4,4))),A=vD(a),Bv=vD(b),za=wz(a),zb=wz(b);
  ad(B(m,vD(m),0),()=>{poly([B(a,A+1.5,-za*.45),B(b,Bv+1.5,-zb*.45),B(b,Bv+1.5,zb*.45),B(a,A+1.5,za*.45)],'#7A4526');poly([B(a,A,-za),B(b,Bv,-zb),B(b,Bv,zb),B(a,A,za)],i%2?'#C98A4E':'#BF8046')},3);
  [-1,1].forEach(s=>ad(B(m,vD(m)-.4,s*2.3),()=>{poly([B(a,A,s*za),B(b,Bv,s*zb),B(b,Bv+1.5,s*zb*.45),B(a,A+1.5,s*za*.45)],i%2?'#9A5A30':'#8E522B');poly([B(a,A-.95,s*za),B(b,Bv-.95,s*zb),B(b,Bv,s*zb),B(a,A,s*za)],i%2?'#D9485F':'#F7EBD3');line(B(a,A-.97,s*za),B(b,Bv-.97,s*zb),.2,'#F2B632')},s*C.f[2]>.3?2.2:s*C.f[2]<-.3?-2.4:.4))}
 [-4.2,4.2].forEach(u=>[-1,1].forEach(s=>ad(B(u*.6,8,s*2.6),()=>line(B(0,0,s*3.1),B(u,vD(u)-.6,s*2.35),.3,'#F2B632'),1)));
 [5.2,3.1,1.1,-1.1,-3.1,-5.2,-7.2].forEach(u=>{const f=u>0?1:-1;ad(B(u+f*.5,vD(u),0),()=>{poly([B(u+f*.6,vD(u)-1.1,-2),B(u+f*.6,vD(u)-1.1,2),B(u+f*.6,vD(u)-.1,2),B(u+f*.6,vD(u)-.1,-2)],'#2E6CA4')},u>0?-.1:.5);ad(B(u-f*.7,vD(u)-.8,0),()=>line(B(u-f*.75,vD(u)-.85,-2),B(u-f*.75,vD(u)-.85,2),.13,'#E9EEF3'),-.1)});
 const S1=G.up;SEAT.forEach(q=>ad(B(q[0],vD(q[0])-1,q[1]),()=>rider(q[0],q[1],q[2],q[3],q[4],q[4]===3?G.dbUp:(q[0]>0?S1>0:S1<0),q[4]===3?ON:0)));
 if(!inside)ad(B(7.4,vD(7.4)-1,0),()=>rider(7.4,0,-1,'#E5558A',1,G.meUp,'나'));
 /* 뱃머리 용 */
 const pr=f=>{const u=f*9.2,v=vD(9);[0,1,2,3,4].forEach(k=>ball(B(u+f*(k*.32),v-.5-k*.62,0),.72-k*.06,k%2?'#3E9FA6':'#4DB4B8'));const h=B(u+f*1.3,v-3.4,0);ball(h,.85,'#4DB4B8');ball(B(u+f*2,v-3.2,0),.55,'#5CC3C4');[-1,1].forEach(s=>{ball(B(u+f*1.2,v-3.95,s*.5),.26,'#fff');ball(B(u+f*1.2,v-4,s*.7),.13,'#23303c');line(B(u+f*.8,v-4,s*.35),B(u+f*.2,v-4.75,s*.6),.24,'#F2B632')})};
 ad(B(-9.6,vD(9)-1,0),()=>pr(-1),.2);if(!inside)ad(B(9.6,vD(9)-1,0),()=>pr(1),.2);
 it.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]())}
/* ── 내 손과 손잡이 ── */
function hands(){const u=G.hand,y=H*mix(.93,.42,u),x=W*mix(.2,.27,u),r=W*.062;c.lineCap='round';
 c.strokeStyle='#DCE4EC';c.lineWidth=W*.055;c.beginPath();c.moveTo(-20,H*.965);c.quadraticCurveTo(W/2,H*.9,W+20,H*.965);c.stroke();c.strokeStyle='#F7FAFC';c.lineWidth=W*.016;c.beginPath();c.moveTo(-20,H*.955);c.quadraticCurveTo(W/2,H*.89,W+20,H*.955);c.stroke();
 [-1,1].forEach(s=>{const hx=W/2+s*(W*.5-x),wb=u>.2?Math.sin(G.t*14+s)*4*u:0;c.strokeStyle='#E5558A';c.lineWidth=W*.12;c.beginPath();c.moveTo(W/2+s*W*.47,H*1.12);c.quadraticCurveTo(W/2+s*W*.45,mix(H,y,.5),hx+wb,y+r*1.1);c.stroke();
  c.fillStyle='#F6D2B0';c.beginPath();c.arc(hx+wb,y,r,0,7);c.fill();if(u>.4){c.strokeStyle='#F6D2B0';c.lineWidth=r*.46;for(let k=-1.5;k<2;k++){c.beginPath();c.moveTo(hx+wb+k*r*.42,y-r*.3);c.lineTo(hx+wb+k*r*.62,y-r*1.55+Math.abs(k)*r*.16);c.stroke()}c.beginPath();c.moveTo(hx+wb-s*r*.4,y+r*.1);c.lineTo(hx+wb-s*r*1.35,y-r*.4);c.stroke()}
  else{c.strokeStyle='#EBC09A';c.lineWidth=2;for(let k=-1;k<2;k++){c.beginPath();c.moveTo(hx+k*r*.42,y-r*.45);c.lineTo(hx+k*r*.42,y+r*.35);c.stroke()}}})}
/* ── 소리 ── */
let AC=null,mg,wind,wg,muted=false;try{muted=localStorage.getItem('nori-viking-snd')==='0'}catch(e){}$('snd').textContent=muted?'소리 끔':'소리 켬';
function au(){if(AC){AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)();mg=AC.createGain();mg.gain.value=muted?0:1;const cp=AC.createDynamicsCompressor();cp.threshold.value=-16;cp.ratio.value=5;mg.connect(cp).connect(AC.destination);voices();const b=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;au.b=b;const s=AC.createBufferSource();s.buffer=b;s.loop=true;wind=AC.createBiquadFilter();wind.type='bandpass';wind.Q.value=.7;wg=AC.createGain();wg.gain.value=0;s.connect(wind).connect(wg).connect(mg);s.start()}catch(e){}}
const tone=(f,d,v,ty='sine',f2)=>{if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(mg);o.start(t);o.stop(t+d)};
const VB=[];
/* 환호: 여러 사람 목소리를 미리 만들어 둠(0 와아 · 1 꺄악 · 2 구경꾼 환호와 박수) */
function voices(){[[11,170,330,2.1],[9,420,780,1.9],[16,180,520,3]].forEach(([n,lo,hi,d],k)=>{const O=new OfflineAudioContext(1,Math.ceil(AC.sampleRate*d),AC.sampleRate),o=O.createGain();o.connect(O.destination);
 for(let i=0;i<n;i++){const f=lo+Math.random()*(hi-lo),t=Math.random()*(k===2?.5:.16),e=d*(.62+Math.random()*.34),x=O.createOscillator();x.type='sawtooth';x.frequency.setValueAtTime(f*(k===1?.8:.75),t);x.frequency.linearRampToValueAtTime(f*(k===1?1.22:1.12),t+d*.2);x.frequency.linearRampToValueAtTime(f*(k===1?.86:.72),e);
  const vb=O.createOscillator(),vg=O.createGain();vb.frequency.value=5+Math.random()*3;vg.gain.value=f*.022;vb.connect(vg).connect(x.frequency);vb.start(t);const g=O.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1/n,t+.12);g.gain.setValueAtTime(1/n,Math.max(t+.2,e-.5));g.gain.linearRampToValueAtTime(0,e);
  (k===1?[[950,5,1],[1500,7,.7],[3000,8,.25]]:[[760,5,1],[1180,7,.7],[2600,8,.16]]).forEach(([q,Q,a])=>{const b=O.createBiquadFilter(),h=O.createGain();b.type='bandpass';b.frequency.value=q*(.92+Math.random()*.16);b.Q.value=Q;h.gain.value=a;x.connect(b).connect(h).connect(g)});g.connect(o);x.start(t);x.stop(e)}
 O.startRendering().then(b=>{const q=b.getChannelData(0);if(k===2)for(let i=0;i<150;i++){const a=(Math.random()*q.length*.92)|0;for(let j=0;j<900&&a+j<q.length;j++)q[a+j]+=(Math.random()*2-1)*Math.exp(-j/150)*.05}let m=0;for(const v of q)m=Math.max(m,Math.abs(v));if(m)for(let i=0;i<q.length;i++)q[i]/=m;VB[k]=b})})}
const say=(k,v,pan=0,rate=1)=>{if(!AC||!VB[k])return;const s=AC.createBufferSource(),g=AC.createGain(),p=AC.createStereoPanner();s.buffer=VB[k];s.playbackRate.value=rate*(.95+Math.random()*.1);g.gain.value=v;p.pan.value=pan;s.connect(g).connect(p).connect(mg);s.start()};
const crowd=v=>{say(0,v*3,-.35);say(2,v*2.4,.4)};
const nz=(d,v,f,f2,pan=0,ty='bandpass')=>{if(!AC)return;const t=AC.currentTime,s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain(),p=AC.createStereoPanner();s.buffer=au.b;s.loop=true;b.type=ty;b.frequency.setValueAtTime(f,t);b.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+d*.3);g.gain.linearRampToValueAtTime(0,t+d);p.pan.value=pan;s.connect(b).connect(g).connect(p).connect(mg);s.start(t,Math.random());s.stop(t+d)};
const whoosh=(k,pan)=>nz(.2,.1+.26*k,500+900*k,300,pan),rumble=k=>{nz(.8,.5*k,170,60,0,'lowpass');tone(74,.7,.2*k,'sine',38)},thump=pan=>{nz(.5,.3,240,60,pan*.7,'lowpass');setTimeout(()=>nz(.7,.07,3200,1800,pan*.7),160)};
const creak=()=>tone(150,.5,.05,'triangle',95),bell=()=>{tone(1180,1.1,.07);tone(1770,.8,.03)};
$('snd').onclick=()=>{muted=!muted;try{localStorage.setItem('nori-viking-snd',muted?'0':'1')}catch(e){}if(mg)mg.gain.value=muted?0:1;$('snd').textContent=muted?'소리 끔':'소리 켬'};
/* ── 놀이 ── */
const NS=16,W2=1.42,G={py:17,eve:0,gate:0,fl:[],say:[],run:false,t:0,th:0,w:0,A:0,n:-2,me:[0,0],db:[0,0],hold:0,hand:0,cheer:0,up:0,ph:'wait',vt:0};window.NB_G=()=>G;
const amp=n=>n<0?(n===-2?17:28):n<5?40+n*5.4:n<10?60+(n-5)*3.6:74+(n-10)*2.3;const LV=n=>n<5?17:n<10?34:52;
function start(){au();Object.assign(G,{run:true,t:0,th:.02,w:0,n:-2,me:[0,0],db:[0,0],hold:0,hand:0,cheer:2,up:0,ph:'board',vt:0,A:amp(-2)*D,push:.6,z:null,cur:null,shares:[],luck:(Math.random()-.56)*.13,sideP:1,top:0,meUp:false,dbUp:false,mxh:0,py:17,eve:0,fl:[],say:[]});FW.length=0;$('pIntro').classList.add('hidden');$('pEnd').classList.add('hidden');bell();show()}
const show=()=>{$('vMe').textContent=Math.round(G.me[0]+G.me[1]+(G.cur?G.cur.pt:0));$('vDb').textContent=Math.round(G.db[0]+G.db[1])};
let popT=0;const bub=(t,sd)=>G.say.push({t:0,s:t,sd,y:.3+Math.random()*.16});const pop=(s,z=28)=>{const e=$('pop');e.textContent=s;e.style.fontSize=z+'px';e.style.opacity=1;popT=1.1};
const press=(k,on)=>{if(on){au();G.hold=k}else if(G.hold===k)G.hold=0;$('push').classList.toggle('dn',G.hold===1);$('yell').classList.toggle('dn',G.hold===2)};
[['push',1],['yell',2]].forEach(([id,k])=>{const e=$(id);e.addEventListener('pointerdown',v=>{v.preventDefault();try{e.setPointerCapture(v.pointerId)}catch(x){}press(k,true)});['pointerup','pointercancel'].forEach(n=>e.addEventListener(n,()=>press(k,false)));e.addEventListener('contextmenu',v=>v.preventDefault())});
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key==='ArrowLeft')press(1,true);if(e.key==='ArrowRight')press(2,true)});addEventListener('keyup',e=>{if(e.key==='ArrowLeft')press(1,false);if(e.key==='ArrowRight')press(2,false)});
/* 자리: 2 만세 = 내 쪽 꼭대기 둘레 · 1 밀기 = 내 쪽에서 내려가 맨 아래를 지날 때까지 */
function zone(){if(G.n<0||G.n>=NS||G.ph!=='ride')return[0,0];const q=G.th/G.A;if(G.w>0)return q>.5?[2,0]:q>-.35?[0,2]:[0,0];return q>.74?[2,0]:q>-.42?[1,0]:[0,0]}
function endZone(){const z=G.cur;if(!z)return;G.cur=null;const g=Math.round(50*z.sh);G.me[z.k===2?1:0]+=g;G.shares.push(z.sh);if(z.k===1)G.push=z.sh;
 if(z.sh>.05)pop((z.sh>.85?(z.k===2?'만세~! +':'힘껏! +'):'+')+g);
 const av=G.shares.slice(-4).reduce((a,b)=>a+b,0)/Math.min(4,G.shares.length),s=cl(av+G.luck+(Math.random()-.5)*.22,.36,1);G.db[z.k===2?1:0]+=Math.round(50*s);show()}
function step(dt){G.t+=dt;for(let i=FW.length;i--;)if((FW[i].t+=dt)>1.7)FW.splice(i,1);for(let i=G.say.length;i--;)if((G.say[i].t+=dt)>1.2)G.say.splice(i,1);for(let i=G.fl.length;i--;){const f=G.fl[i];f.t+=dt;f.x+=f.vx*dt;f.y+=f.vy*dt;f.vy+=dt*(f.t<.9?.12:1.1);if(f.t>2.6)G.fl.splice(i,1)}G.vt+=dt;G.cheer-=dt;
 if(popT>0){popT-=dt;if(popT<.35)$('pop').style.opacity=Math.max(0,popT/.35)}
 if(!G.run)return;
 if(G.ph==='board'){if(G.vt>3.2){G.ph='ride';G.vt=0;G.w=.3}return}
 if(G.ph==='out'){G.th+=(0-G.th)*dt*2;if(G.vt>2.6)finish();return}
 const pw=G.w,E=.5*G.w*G.w+W2*(1-Math.cos(G.th)),T=W2*(1-Math.cos(G.ph==='brake'?Math.max(0,G.A):G.A));
 let a=-W2*Math.sin(G.th);const k=cl((T-E)*(G.ph==='brake'?.9:4),-.6,1.5);a+=Math.sign(G.w||1)*k*cl(Math.abs(G.w),.12,1);
 G.w+=a*dt;G.th+=G.w*dt;
 if(G.ph==='brake'){G.A=Math.max(0,G.A-dt*.2);if(G.A<=.03&&Math.abs(G.th)<.05&&G.py<17.4){G.ph='out';G.vt=0;G.cheer=9;bell();crowd(.2)}}
 if(pw>0&&G.w<=0){G.mxh=Math.max(G.mxh,B(7.4,vD(7.4)-1.8,0)[1]);creak()}
 if(pw<0&&G.w>=0){creak();if(G.ph==='ride'){G.n++;if(G.n>=NS){G.ph='brake';pop('다 왔어요!')}else{G.A=amp(G.n)*D*(G.n>0?.86+.14*G.push:1);if(G.n===0)pop('지금부터 점수!');if(G.n===5)pop('더 높이 올라가요!');if(G.n===10)pop('구름 위로!');if(G.n===NS-1)pop('마지막! 가장 높이!')}}}
 const tg=G.ph==='ride'?LV(G.n):17,up=tg-G.py;G.lift=Math.abs(up)>.3?Math.sign(up):0;G.py+=cl(up,-1,1)*dt*(up<0?7:3.3);G.eve+=(cl((G.py-26)/24,0,1)-G.eve)*dt*1.2;
 if(G.lift>0&&(G.ck=(G.ck||0)-dt)<0){G.ck=.16;tone(320,.05,.03,'square',240)}
 const gp=Math.floor((G.th+45*D)/(20*D));if(gp!==G.gate){G.gate=gp;const k=cl(Math.abs(G.w)/1.6,0,1);if(k>.3){whoosh(k,-.7);whoosh(k,.7)}}
 if(pw<0&&G.w<0&&G.th<.12&&!G.rb){G.rb=1;rumble(cl(Math.abs(G.w)/1.7,0,1));if(G.n>8&&navigator.vibrate)try{navigator.vibrate(25)}catch(e){}}if(G.w>0)G.rb=0;
 if(pw>0&&G.w<=0&&G.ph==='ride'&&G.n>=0){const k=.12+.13*G.n/NS;setTimeout(()=>{say(1,k*1.9,.3);say(0,k*1.8,-.4,1.1)},220);bub('꺄아~!',-1);bub('으아아~!',1)}
 if(G.n>=10&&G.ph!=='out'&&(G.fw=(G.fw||0)-dt)<0){G.fw=G.n>=NS-1?.55:1.15;boom()}
 const [z,nx]=zone();G.z=z;G.nx=nx;
 if(G.cur&&G.cur.k!==z)endZone();
 if(z&&!G.cur){G.cur={k:z,h:0,sh:0,pt:0,q:0};if(z===2){G.cheer=2;crowd(.09+.1*G.n/NS);bub('와아아~!',G.n%2?1:-1);for(let i=0;i<26;i++)G.fl.push({t:0,x:.08+Math.random()*.84,y:1.02+Math.random()*.1,vx:(Math.random()-.5)*.14,vy:-.32-Math.random()*.4,c:PC[i%6],r:2.5+Math.random()*4})}}
 if(G.cur){const L=G.cur.k===2?1.05:.8;if(G.hold===G.cur.k){G.cur.h+=dt;G.cur.sh=cl(G.cur.h/L,0,1);G.cur.pt=50*G.cur.sh;show()}}
 const hi=G.ph==='ride'&&G.n>=0;G.up=G.th>.55*G.A&&hi?1:G.th<-.55*G.A&&hi?-1:0;G.meUp=G.hold===2;G.dbUp=G.up<0;
}
function finish(){G.run=false;G.ph='wait';const m=Math.round(G.me[0]+G.me[1]),d=Math.round(G.db[0]+G.db[1]);$('endTitle').textContent=m>d?'내가 이겼어요! ⛵':m<d?'아쉽게 졌어요':'비겼어요';$('endSub').textContent=`나 ${m}점 · 상대 ${d}점`;$('endCat').innerHTML=`<span>⛵ 밀기<b>${Math.round(G.me[0])}점</b><small>만점 ${NS*50}</small></span><span>🙌 만세<b>${Math.round(G.me[1])}점</b><small>만점 ${NS*50}</small></span><span>가장 높이<b>${Math.round(G.mxh)}m</b><small>&nbsp;</small></span>`;$('pEnd').classList.remove('hidden');$('tip').classList.add('hidden');if(m>=d)[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.5,.07,'triangle'),i*150))}
function ui(){const t=$('tip'),z=G.run?G.z:0,n=G.nx;$('push').classList.toggle('on',G.run&&G.ph==='ride'&&z===1);$('yell').classList.toggle('on',G.run&&G.ph==='ride'&&z===2);$('yell').classList.toggle('soon',G.ph==='ride'&&n===2);
 [['push',1],['yell',2]].forEach(([i,k])=>$(i).querySelector('i').style.width=(G.cur&&G.cur.k===k?G.cur.sh*100:0)+'%');
 if(!G.run)return;let s='';if(G.ph==='board')s='안전바를 내렸어요 · 출발!';else if(G.ph==='brake'||G.ph==='out')s='천천히 멈춰요';else if(G.n<0)s='살살 흔들흔들 · 곧 높아져요';else if(z===1)s=G.hold===1?'좋아요 · 계속 누르고 있기':'지금! 밀기 버튼 누르고 있기';else if(z===2)s=G.hold===2?'좋아요 · 만세~!':'지금! 만세 버튼 누르고 있기';else if(G.lift>0&&n!==2)s='⬆ 배가 위로 올라가요';else if(n===2)s='곧 꼭대기 · 만세 버튼 준비';else s=`이제 ${ON} 쪽이 올라가요`;
 if(t.textContent!==s)t.textContent=s;t.classList.remove('hidden');$('hi').textContent=Math.max(1,Math.round(B(7.4,vD(7.4)-1.8,0)[1]))+' m'}
/* ── 보는 자리: 타는 동안은 맨 끝자리 내 눈 · 타기 전과 내린 뒤만 바깥 ── */
function cam(){const tl=.27,th=G.th,a=th+tl*(1-cl((th-.55)/.75,0,1)*.62),eye=B(8.35,vD(8.35)-2.35,0),k=cl(Math.abs(G.w)/1.5,0,1);
 const I={p:eye,f:[-Math.cos(a),-Math.sin(a),0],F:Math.max(W*.86,H*.6)*(1-.24*k)};
 const o=G.t*.12,O={p:[Math.sin(o*.6)*7-2,10,37],F:Math.min(W*1.36,H*1.1)};O.f=nrm([-O.p[0]*.85,-1.2,-O.p[2]]);
 let m=!G.run?0:G.ph==='board'?cl((G.vt-1.5)/1.5,0,1):G.ph==='out'?1-cl((G.vt-.2)/1.3,0,1):1;m=m*m*(3-2*m);
 let p,f,F;if(m<=0){p=O.p;f=O.f;F=O.F}else if(m>=1){p=I.p;f=I.f;F=I.F}else{const s=Math.sin(m*Math.PI)*6;p=[0,1,2].map(i=>mix(O.p[i],I.p[i],m)+(i===0?s*1.6:i===1?s*.5:0));f=nrm([0,1,2].map(i=>mix(O.f[i],I.f[i],m)));F=mix(O.F,I.F,m)}
 const inn=m>=1,up=inn?[-Math.sin(a),Math.cos(a),0]:null;const r=inn?[0,0,-1]:nrm(cross(f,[0,1,0])),u=up||cross(r,f);
 if(inn&&k>.6){const q=(k-.6)*.05;p=[p[0],p[1]+(Math.random()-.5)*q,p[2]+(Math.random()-.5)*q]}C={p,f,u,r,F};return m}
const LN=[...Array(26)].map(()=>[Math.random()*6.283,Math.random(),.5+Math.random()]);
function draw(){const m=cam(),ins=m>.86,sk=m>=1&&!CALM?cl((Math.abs(G.w)-.7)/1,0,1):0;c.save();if(sk>0){c.translate(W/2,H/2);c.rotate(Math.sin(G.t*23)*.007*sk);c.scale(1.03,1.03);c.translate(-W/2+Math.sin(G.t*31)*2*sk,-H/2+Math.cos(G.t*27)*3*sk)}world(G.t);if(ins){tower(-1);tower(1);boat(true)}else{tower(-1);boat(false);tower(1,1)}
 if(m>=1){const k=cl((Math.abs(G.w)-.75)/.9,0,1);if(k>0){c.lineCap='round';LN.forEach(l=>{l[1]=(l[1]+.02*l[2]*(1+k))%1;const r0=(.42+l[1]*.6)*Math.hypot(W,H)/2,x=Math.cos(l[0]),y=Math.sin(l[0]);c.strokeStyle=`rgba(255,255,255,${.5*k*l[1]})`;c.lineWidth=2.5*l[2];c.beginPath();c.moveTo(W/2+x*r0,H/2+y*r0);c.lineTo(W/2+x*(r0+46*k*l[2]),H/2+y*(r0+46*k*l[2]));c.stroke()})}
  G.fl.forEach(f=>{c.fillStyle=f.c;c.beginPath();c.ellipse(f.x*W,f.y*H,f.r,f.r*(.4+.6*Math.abs(Math.sin(f.t*6+f.x*9))),f.t*3,0,7);c.fill()});
  hands();c.restore();G.say.forEach(q=>{const k=Math.min(1,q.t*7),a=cl((1.2-q.t)*4,0,1);c.save();c.globalAlpha=a;c.translate(W/2+q.sd*W*.3,H*q.y-q.t*14);c.rotate(q.sd*.13);c.scale(k,k);c.font='900 22px "Noto Sans KR",sans-serif';const w=c.measureText(q.s).width+24;c.fillStyle='#fff';c.beginPath();c.roundRect(-w/2,-19,w,38,19);c.fill();c.fillStyle='#D9486E';c.textAlign='center';c.textBaseline='middle';c.fillText(q.s,0,1);c.restore()})}else c.restore()}
let last=0;function tick(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;let r=dt;while(r>0){const h=Math.min(r,1/60);step(h);r-=h+1e-9}G.hand+=((G.hold===2&&G.ph==='ride'?1:0)-G.hand)*Math.min(1,dt*11);if(wg){const k=cl(Math.abs(G.w)/1.6,0,1);wg.gain.setTargetAtTime(G.run?k*k*.34:0,AC.currentTime,.08);wind.frequency.setTargetAtTime(260+k*720,AC.currentTime,.08)}ui();draw();requestAnimationFrame(tick)}
$('btnStart').onclick=$('btnAgain').onclick=start;requestAnimationFrame(tick);
})();
