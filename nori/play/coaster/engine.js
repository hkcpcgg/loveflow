/* ★ 현재 버전 ▶ nori/play/coaster/index.html 의 engine.js · v1.0 · 261227 · 스포츠 열셋째 「청룡열차」(대표 13:37 「조정해서 올리세요 · 너무 재밌어요 · 좋습니다」 · 시안 아티팩트 v0.8 그대로)
   놀이: 맨 앞자리에서 긴 길(약 1,950미터)을 한 번씩 · 첫 오르막 하나 · 내리막 넷 · 큰 회전 두 바퀴 · 트위스트 세 바퀴 + 한 바퀴 · 터널 · 구름다리 · 맞은편 열차 · 다치는 모습 없음
   단추: 왼쪽 하나 = ◀ | ▶ 굽는 쪽 꾹 · 오른쪽 🟡 = 내리막 · 회전에서 꾹(만세) · 누르고 있던 만큼 한 곳에 100점
   다복: 내가 먼저 타고, 다복은 내 점수 둘레의 솜씨로 단추를 진짜로 누름 · 「차례 넘기기」는 나머지를 바로 셈
   길: 1미터마다 한 점의 진짜 3차원(u = 길이 · 높이 · 각도 / screw = 회전 · 트위스트) · 스치는 것 PROP · 상대 이름은 #opN 글 */

(function(){
const $=i=>document.getElementById(i),cv=$('cv'),cx=cv.getContext('2d'),bd=$('board'),go=$('go'),sp=$('sp'),fg=$('fg'),TAU=Math.PI*2;
const OPN=(($('opN')||{}).textContent||'다복').trim().slice(0,8),ON=OPN.length>4?OPN.slice(0,3)+'…':OPN,CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=0,H=0,DPR=1;
const fit=()=>{DPR=Math.min(2,devicePixelRatio||1);const r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px'};
addEventListener('resize',fit);fit();if(window.ResizeObserver)new ResizeObserver(fit).observe(bd);
const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a+(b-a)*t;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;

/* ── 길 ── 차례로 이어 붙임 · u(길이, 높이 바뀜, 굽는 각도, 이름) */
const ease=(t,r=.24)=>{const k=1/(1-r);return t<r?k*t*t/(2*r):t>1-r?1-k*(1-t)*(1-t)/(2*r):k*(t-r/2)};
let RFR;const P=[],BEND=[],DROP=[],LIFT=[];let N,END;
{let x=0,y=4,z=0,yaw=0;
 const u=(len,dh=0,deg=0,tag='')=>{const a=P.length,y0=y;for(let i=0;i<len;i++){const h=t=>y0+dh*ease(cl(t/len,0,1)),sl=cl(h(i+1)-h(i),-.97,.97),t=(i+.5)/len,k=deg?deg*Math.PI/180/len*1.25*cl(Math.min(t,1-t)*5,0,1):0;
     P.push({x,y,z,yaw,th:Math.asin(sl),k,bank:0,lp:0});yaw+=k;y=h(i+1);const c=Math.sqrt(1-sl*sl);x+=Math.sin(yaw)*c;z+=Math.cos(yaw)*c}
   const b=P.length;if(tag==='drop')DROP.push({a:a+2,b:b-3});if(tag==='lift')LIFT.push({a,b});if(deg)BEND.push({a:a+3,b:b-3,dir:Math.sign(deg),tun:tag==='tun'});return a};
 const RF={},screw=(A=62,side=1,R0=9,kind=1,turns=1)=>{const a=P.length,y0=y,x0=x,z0=z,sy=Math.sin(yaw),cy=Math.cos(yaw),pt=t=>{const e=turns>1?(t<=0?0:t>=1?1:ease(t,.42/turns)):t*t*(3-2*t),ph=side*TAU*turns*e,l=-R0*Math.sin(ph),d=A*t;return[x0+sy*d+cy*l,y0+R0*(1-Math.cos(ph)),z0+cy*d-sy*l,ph]};
   const nm=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)},cr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],T=[0];let L=0,o=pt(0);for(let i=1;i<=2000;i++){const q=pt(i/2000);L+=Math.hypot(q[0]-o[0],q[1]-o[1],q[2]-o[2]);T.push(L);o=q}
   const len=Math.round(L),ts=[];let k=0;for(let i=0;i<len;i++){while(T[k+1]<i/len*L)k++;const t=(k+(i/len*L-T[k])/(T[k+1]-T[k]))/2000,p=pt(t),q=pt(t+.003),b=pt(t-.003),f=nm([0,1,2].map(n=>q[n]-b[n])),S=Math.sin(p[3]),c=[cy*S,Math.cos(p[3]),-sy*S],rt=nm(cr(c,f));RF[a+i]={f,r:rt,u:cr(f,rt)};if(Math.abs(p[3])>=TAU*(ts.length+1)-.25)ts.push(a+i);P.push({x:p[0],y:p[1],z:p[2],yaw,th:Math.asin(f[1]),k:0,bank:0,lp:1})}
   [x,y,z]=pt(1);y=y0;DROP.push({a:a+5,b:a+len-6,loop:kind,ts:turns>1?ts.slice(0,turns-1):[]})};
 u(32);u(132,56,0,'lift');u(9);u(78,-55,0,'drop');u(46);screw(92,1,9.5,1,2);u(24);
 u(54,25);u(7);u(46,-24,0,'drop');u(20);u(92,2,150);
 for(let i=0;i<3;i++){u(19,7);u(19,-7)}
 u(108,0,-175,'tun');u(18);u(60,29);u(6);u(62,-31,0,'drop');u(26);screw(114,1,4.3,2,3);u(26);
 u(138,12,330);u(64,-9,-120);u(60,0,110);u(60,27);u(6);u(56,-29,0,'drop');u(26);u(96,0,-160);u(22,8);u(22,-8);u(20);screw(58,-1,5,2);u(24);END=u(44)+36;u(46);N=P.length;RFR=RF;
 for(let i=0;i<N;i++){let b=0,n=0;for(let j=-6;j<=6;j++){const q=P[i+j];if(q){b+=q.k;n++}}P[i].bank=b/n*16+(P[i].roll||0);P[i].roll=0}}
const at=s=>{s=cl(s,0,N-1.001);const i=s|0,t=s-i,a=P[i],b=P[i+1],o={};for(const k in a)o[k]=mix(a[k],b[k],t);if(b.th<a.th-3)o.th=mix(a.th,b.th+TAU,t);const db=b.bank-a.bank;if(Math.abs(db)>3)o.bank=mix(a.bank,b.bank-Math.sign(db)*TAU,t);o.sl=Math.sin(o.th);o.c=Math.cos(o.th);o.at=s;return o};
/* 길 위 한 점의 오른쪽 · 위 방향 */
const frame=q=>{if(q.at!=null){const i=q.at|0,t=q.at-i,a=FR[i],b=FR[i+1],o={};for(const k of['f','r','u']){const v=a[k].map((n,j)=>mix(n,b[k][j],t)),l=Math.hypot(...v);o[k]=v.map(n=>n/l)}return o}const sy=Math.sin(q.yaw),cy=Math.cos(q.yaw),f=[sy*q.c,q.sl,cy*q.c],r0=[cy,0,-sy],u0=[-sy*q.sl,q.c,-cy*q.sl],cb=Math.cos(q.bank),sb=Math.sin(q.bank);
  return{f,r:r0.map((v,i)=>v*cb-u0[i]*sb),u:u0.map((v,i)=>v*cb+r0[i]*sb)}};
for(const p of P){p.sl=Math.sin(p.th);p.c=Math.cos(p.th)}
const FR=P.map((p,i)=>RFR[i]||frame(p)),off=(s,a,b)=>{const q=at(s),f=frame(q);return[q.x+f.r[0]*a+f.u[0]*b,q.y+f.r[1]*a+f.u[1]*b,q.z+f.r[2]*a+f.u[2]*b]};
const bendAt=s=>BEND.find(b=>s>b.a&&s<b.b),TU=BEND.find(b=>b.tun),tunAt=s=>s>TU.a+14&&s<TU.b-14,liftAt=s=>LIFT.find(l=>s>=l.a&&s<l.b);

/* ── 놀이공원 ── */
const COLS=[['#3E7CB1','#E04B4B'],['#F2A541','#3E7CB1'],['#8E5BB5','#F6E7A8'],['#E04B4B','#F2C14E'],['#5B4A8A','#F2A541'],['#2E9AA6','#D9488B']];
const OBJ=[],PATCH=[];
for(const d of DROP)if(d.loop)for(let i=d.a+8;i<d.b-6;i++){const k=i-d.a+5,L=84;if(k%12===0&&RFR[i&~1].u[1]>-.1)P[i&~1].pole=1}
const near=(x,z,d)=>P.some((p,i)=>i%4===0&&(p.x-x)**2+(p.z-z)**2<d*d);
{for(let n=0;n<470;n++){const p=P[(rnd()*N)|0],a=rnd()*TAU,d=12+rnd()*75,x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d;if(near(x,z,9))continue;
   const t=rnd();OBJ.push({x,y:0,z,k:t<.7?'tree':t<.8?'tent':t<.9?'balloon':'bush',s:.8+rnd()*.7,c:(rnd()*6)|0})}
 for(let n=0;n<190;n++){const p=P[(rnd()*N)|0],a=rnd()*TAU,d=rnd()*80;PATCH.push({x:p.x+Math.cos(a)*d,z:p.z+Math.sin(a)*d,r:4+rnd()*9,c:rnd()<.12?'#8CCBEA':rnd()<.35?'#EBD9AE':rnd()<.6?'#A9D68A':'#8CC774'})}
 const w=P[LIFT[0].b+110];OBJ.push({x:w.x+62,y:0,z:w.z+60,k:'wheel',s:1},{x:w.x-52,y:0,z:w.z+10,k:'merry',s:1},{x:P[60].x-38,y:0,z:P[60].z+30,k:'merry',s:.9});
 const fan=(s,a,y)=>{const q=at(s),f=frame(q);OBJ.push({x:q.x+f.r[0]*a,y:y!=null?q.y:0,z:q.z+f.r[2]*a,k:'fan',s:1,c:(rnd()*6)|0,g:rnd()<.5,i:(rnd()*99)|0})};
 for(let s=6;s<31;s+=3.2)for(const d of[-1,1])fan(s,d*(3+rnd()),4);
 for(let s=END-18;s<END+26;s+=3)for(const d of[-1,1])fan(s,d*(3+rnd()),4);
 for(let i=0;i<DROP.length;i++)if(!DROP[i].loop)for(let s=DROP[i].b+3;s<DROP[i].b+22;s+=5)for(const d of[-1,1])fan(s,d*(5+rnd()*2));
 for(const b of BEND)if(!b.tun)for(let s=b.a;s<b.b;s+=7)fan(s,-b.dir*(6+rnd()*3));
 const dg=(s,a,c,h)=>{const q=at(s),f=frame(q);OBJ.push({x:q.x+f.r[0]*a,y:q.y,z:q.z+f.r[2]*a,k:'dog',s:1,c,h})};dg(24,-2.6,'#ffffff');dg(28,2.6,'#D9A441');dg(END+8,-2.3,'#ffffff',1);dg(END+11,2.4,'#D9A441')}
const CLOUD=Array.from({length:12},(_,i)=>({a:i/12*TAU+rnd()*.4,e:.1+rnd()*.42,s:.7+rnd()*.8}));

/* ── 길 바로 옆을 스치는 것 ── 한 구간에 한 가지만 · 첫 오르막 · 꼭대기 · 고리 안은 비움 */
const PROP=[],GATE=['#F2C14E','#3E86CF','#8E5BB5','#2E9AA6'];
{const D=DROP.filter(d=>!d.loop),B=BEND.filter(b=>!b.tun),sc=DROP.filter(d=>d.loop),ok=s=>!DROP.some(d=>d.loop&&s>d.a-12&&s<d.b+8)&&!(s>TU.a-10&&s<TU.b+6)&&s<END-30;
 const add=(a,b,st,f)=>{for(let s=a;s<b;s+=st)if(ok(s))f(s,Math.round((s-a)/st))};
 D.forEach((d,i)=>add(d.a+(i?4:16),d.b+6,i?8:10,(s,n)=>PROP.push({s,k:'gate',c:GATE[i%4],n})));
 for(const b of B)if(at(b.a).y<11&&at(b.b).y<13)add(b.a-4,b.b+4,2.6,(s,n)=>{const sd=n%2?1:-1,inn=sd===b.dir;PROP.push({s,k:'tree',a:sd*((inn?4.4:3.3)+rnd()*1.3),h:2.6+rnd()*1.8,c:n%3})});
 add(B[1].a,B[1].b,6,s=>PROP.push({s,k:'lamp',a:-B[1].dir*2.7}));
 const lamp=(a,b)=>add(a,b,7,(s,n)=>{for(const sd of[-1,1])PROP.push({s,k:'lamp',a:sd*2.7,q:sd<0})});
 lamp(D[0].b+14,sc[0].a);lamp(sc[0].b+12,D[1].a-22);lamp(TU.b+10,D[2].a-40);lamp(D[2].b+10,sc[1].a);lamp(sc[1].b+10,B[1].a-8);lamp(B[3].b+8,D[3].a-24);
 const h0=B[0].b;for(const s of[h0+28,h0+66,h0+104,B[B.length-1].b+14])if(ok(s))PROP.push({s,k:'bridge'})}
PROP.sort((a,b)=>a.s-b.s);
for(const o of PROP){const V=(a,b)=>off(o.s,a,b);if(o.k==='gate')o.v=[[-1,-.35],[-3,-.35],[-3,2.4],...Array.from({length:11},(_,i)=>[-3*Math.cos(i/10*Math.PI),2.4+3*Math.sin(i/10*Math.PI)]),[3,-.35],[1,-.35]].map(([a,b])=>V(a,b));
  else if(o.k==='lamp')o.v=[V(o.a*.36,-.3),V(o.a,-.3),V(o.a,2.9),V(o.a*.95,3.35),V(o.a*.82,3.6),V(o.a*.7,3.5)];else if(o.k==='tree'){const p=V(o.a,0);o.v=[[p[0],0,p[2]],[p[0],p[1]+o.h,p[2]]]}
  else{const p=at(o.s),f=frame(p),l=Math.hypot(f.r[0],f.r[2]),X=(a,y)=>[p.x+f.r[0]/l*a,y,p.z+f.r[2]/l*a],y=p.y+3.7;o.v=[X(-16,y),X(16,y),X(-16,y+1.3),X(16,y+1.3),X(-8,0),X(-8,y),X(5,0),X(5,y)];o.b=[-12,-8,-4,0,4,8,12].map(a=>X(a,y+1.3))}}
/* 맞은편 열차 길: 통통 언덕 옆 · 양 끝은 바깥으로 휘어 나감 */
const OP={a:BEND[0].b+6,b:TU.a-8};OP.off=s=>{const e=Math.max(0,OP.a+30-s,s-OP.b+30);return -4.7-(e/30)**2*17};

/* ── 소리 ── */
let AC=null,muted=false;try{muted=localStorage.getItem('nori-coaster-snd')==='0'}catch(e){}$('snd').textContent=muted?'소리 끔':'소리 켬';const AE={};
const ac=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return null}
  const a=AC,len=a.sampleRate*2,buf=a.createBuffer(1,len,a.sampleRate),d=buf.getChannelData(0);let b=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;b=.97*b+.03*w;d[i]=w*.5+b*3}
  AE.buf=buf;AE.out=a.createGain();AE.out.gain.value=.55;const cp=a.createDynamicsCompressor();cp.threshold.value=-16;cp.connect(a.destination);AE.out.connect(cp);
  const ir=a.createBuffer(2,a.sampleRate*1.3,a.sampleRate);for(let c=0;c<2;c++){const x=ir.getChannelData(c);for(let i=0;i<x.length;i++)x[i]=(Math.random()*2-1)*(1-i/x.length)**2.6}
  const cn=a.createConvolver();cn.buffer=ir;AE.wet=a.createGain();AE.wet.gain.value=0;AE.out.connect(cn);cn.connect(AE.wet);AE.wet.connect(cp);
  const src=a.createBufferSource();src.buffer=buf;src.loop=true;const ch=(type,f,q)=>{const x=a.createBiquadFilter(),g=a.createGain();x.type=type;x.frequency.value=f;x.Q.value=q;g.gain.value=0;src.connect(x);x.connect(g);g.connect(AE.out);return{x,g}};
  AE.roll=ch('lowpass',260,.8);AE.wind=ch('bandpass',800,.6);src.start()}
  if(AC.state==='suspended')AC.resume();return AC};
const noise=(dur,f0,f1,q,vol,type='bandpass',dl=0)=>{const a=ac();if(!a||muted)return;const t=a.currentTime+dl,s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=AE.buf;f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.15);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f);f.connect(g);g.connect(AE.out);s.start(t,Math.random());s.stop(t+dur)};
const tone=(fr,to,dur,vol,type='triangle',dl=0)=>{const a=ac();if(!a||muted)return;const t=a.currentTime+dl,o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(AE.out);o.start(t);o.stop(t+dur)};
const S={clack:v=>{tone(150,70,.12,.35*v);noise(.07,900,300,1.5,.35*v);tone(120,60,.1,.22*v,'triangle',.13);noise(.05,700,260,1.5,.2*v,'bandpass',.13)},
  heart:()=>{tone(62,45,.14,.5,'sine');tone(58,42,.16,.35,'sine',.19)},drop:()=>{noise(1.9,300,2400,.7,.45);tone(320,70,1.1,.14,'sine')},
  yay:()=>{noise(1.2,1300,1900,.9,.2);noise(1,1700,1200,.9,.13,'bandpass',.25)},aw:()=>tone(300,190,.35,.12),pip:()=>tone(660,680,.09,.12),
  whip:(k,v)=>{const g=.1+v*.2;if(k==='gate'||k==='bridge'){noise(.2,260,1100,.8,g*1.15);noise(.13,1500,420,.9,g*.5,'bandpass',.05)}else noise(k==='tree'?.11:.13,k==='tree'?700:1100,k==='tree'?1700:480,1,g*.75)},cross:()=>{noise(.95,240,1500,.7,.4);noise(.8,1700,300,.8,.25,'bandpass',.3);S.yay()},
  bell:()=>{for(const[m,v]of[[1,.28],[2.76,.1],[5.4,.05]])tone(880*m,880*m,1.8,v,'sine')},brake:()=>noise(1.5,2600,900,.8,.13)};
const setA=(p,v,t=.08)=>p.setTargetAtTime(v,AC.currentTime,t);
let DEMO=0,demoK='';
const sound=R=>{if(!AC||!AE.roll)return;const dm=performance.now()<DEMO,on=dm||(R&&R.ph==='ride'),v=dm?26:on?R.v:0,k=cl(v/30,0,1);
  setA(AE.out.gain,muted?0:.55);setA(AE.roll.g.gain,on?.12+k*.5:R&&R.ph==='lift'?.12:0);setA(AE.roll.x.frequency,160+k*900);setA(AE.wind.g.gain,on?Math.max(0,k-.35)*.6:0,.15);setA(AE.wind.x.frequency,500+k*1100,.15);setA(AE.wet.gain,(dm?demoK==='tun':on&&tunAt(R.s))?.7:.04,.15)};
$('snd').onclick=()=>{muted=!muted;try{localStorage.setItem('nori-coaster-snd',muted?'0':'1')}catch(e){}$('snd').textContent=muted?'소리 끔':'소리 켬';if(!muted)ac()};
$('ear').onclick=()=>$('sndP').classList.toggle('hidden');
$('sndP').onclick=e=>{const k=e.target.dataset.k;if(!k)return;ac();if(k==='x')$('sndP').classList.add('hidden');else if(k==='clack')for(let i=0;i<4;i++)setTimeout(()=>S.clack(1),i*450);else if(k==='wheel'||k==='tun'){demoK=k;DEMO=performance.now()+2200}else if(k==='cheer')S.yay();else S[k]()};

/* ── 놀이 ── */
const ORDER=['me','db'],BEAT=.62,LV=14,LB=5;
let G;
const pop=t=>{const p=$('pop');p.textContent=t;if(G)G.popT=G.clock;p.animate([{transform:'scale(.5)',opacity:0},{transform:'scale(1.12)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1,offset:.75},{opacity:0}],{duration:1000,fill:'forwards'})};
const board=()=>{for(const w of['me','db']){$(w==='me'?'dMe':'dDb').innerHTML=[0].map(i=>{const r=G.res[w][i],now=ORDER[G.turn]===w&&i===0;return`<i class="${r!=null?'ok':now?'now':''}">${r??''}</i>`}).join('');$(w==='me'?'sMe':'sDb').textContent=G.res[w].reduce((a,b)=>a+b,0)}};
const newGame=run=>{G={map:{DROP,BEND},cat:{},turn:0,res:{me:[],db:[]},R:null,clock:0,part:[],run,beatSeen:0};board();ride()};
const ride=()=>{const who=ORDER[G.turn];G.R={who,ph:'wait',t:0,s:16,v:0,pts:0,hold:false,arm:0,lean:0,steer:0,sway:0,hat:true,di:0,d:null,cat:[0,0],bend:null,bq:0,bt:0,cheerT:0,sk:who==='db'?cl((G.res.me[0]||0)/(100*(DROP.length+BEND.length))+(Math.random()-.55)*.13,.35,.93):0,plan:null,shake:0,pitch:0};G.part=[];board();if(G.run)pop(who==='me'?'내 차례!':OPN+' 차례!');ui()};
const toDrop=R=>{const d=DROP[R.di];if(!d||R.d)return 9;if(R.ph==='top')return R.wait-R.t+.3;if(R.ph==='lift'){const l=liftAt(R.s);return l&&l.b-R.s<LB?(l.b+5-R.s)/R.v+.75:9}return R.ph==='ride'?(d.a-R.s)/Math.max(8,R.v):9};
const share=(h,l)=>cl(h/Math.max(.1,l-.45),0,1);
const yell=(R,e)=>{const d=R.d||(R.d={i:R.di,t:0,held:0,len:0,p:0});d.on=true;R.cheerT=1;pop('만세~!');S.yay()};
const press=(R,on)=>{if(!R)return;R.hold=on;if(on){
  const t=toDrop(R);if(R.d&&!R.d.on)yell(R,R.d.t);else if(!R.d&&t<.7)yell(R,t);else if(!R.d&&t<2.2)pop('조금 일러요 · 그대로 누르고 있기')}ui()};
const steer=(R,d)=>{if(R&&R.steer!==d){R.steer=d;ui()}};
const ai=(R,dt)=>{ /* 다복: 손님이 보고 배우게 단추를 진짜로 누름 · 자리마다 늦게 누르는 만큼 점수가 줄어듦 */
  const late=()=>{const q=cl(R.sk+(Math.random()-.5)*.2,.05,1);return 1-(q<.9?q*.835:.75+(q-.9)*2.5)},D=DROP[R.di];
  if(D){if(R.pdi!==R.di){R.pdi=R.di;R.at=late()}const L=D.b-D.a,on=R.s>D.a-2+R.at*L;if(on&&!R.hold)press(R,true);if(!on&&R.hold)press(R,false)}else if(R.hold)press(R,false);
  const b=bendAt(R.s+2);if(b){if(!R.bp||R.bp.b!==b)R.bp={b,a:b.a+late()*(b.b-b.a)-2};steer(R,R.s>R.bp.a&&R.s<b.b?b.dir:0)}else steer(R,0)};
const step=dt=>{G.clock+=dt;const R=G.R;if(!R){return}
  for(const p of G.part){p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;p.vy-=5*dt;p.l-=dt;p.r+=dt*7}G.part=G.part.filter(p=>p.l>0);
  if(!G.run)return;R.t+=dt;R.shake=Math.max(0,R.shake-dt);if(R.who==='db')ai(R,dt);
  const q=at(R.s);
  if(R.ph==='wait'){if(R.t>1.5){R.ph='go';R.t=0}}
  else if(R.ph==='go'){R.v=Math.min(LV,R.v+5*dt);R.s+=R.v*dt;if(R.s>LIFT[0].a){R.ph='lift';R.t=0}}
  else if(R.ph==='lift'){{const near=(LIFT[R.li||0].b+5-R.s)<13;R.v+=((near?8:LV)-R.v)*Math.min(1,dt*(near?2.2:4))};R.s+=R.v*dt;const b=Math.floor(R.t/BEAT);if(b!==R.cb){R.cb=b;S.clack(.35);R.shake=.12}const lf=LIFT[R.li||0];
    if(R.s>=lf.b+5){R.li=(R.li||0)+1;R.ph='top';R.t=0;R.wait=.4;R.top=R.s}}
  else if(R.ph==='top'){if(!R.hb){R.hb=1;S.heart()}R.v+=(7.5-R.v)*Math.min(1,dt*2.2);R.s+=R.v*dt;if(R.t>R.wait){R.ph='ride';R.t=0;R.hb=0}}
  else if(R.ph==='ride'){
    R.v+=(-9.8*q.sl*(q.sl<0?1.15:1)-.012*R.v)*dt;{const mn=q.lp?17:15;if(R.v<mn)R.v=Math.min(mn,R.v+(R.s<LIFT[0].b+60?2:14)*dt);R.v=Math.min(R.v,38)}const nl=LIFT[R.li||0];if(nl&&R.s>nl.a){R.ph='lift';R.t=0;pop('또 올라가요!')}if(R.s>END-46){if(!R.br){R.br=1;S.brake()}R.v=Math.min(R.v,Math.sqrt(Math.max(.01,2*9*(END-R.s)))+.3)}
    R.s+=R.v*dt;R.shake=Math.max(R.shake,R.v>22?.1:0);
    const D=DROP[R.di];
    if(D&&R.s>=D.a&&!R.fell){R.fell=1;S.drop();if(!R.d)R.d={i:R.di,t:0,held:0,len:0,p:0,on:false};if(!R.d.on&&R.hold)yell(R,.4)}
    if(R.fell&&D.ts&&D.ts.length){R.tn=R.tn||0;if(R.tn<D.ts.length&&R.s>D.ts[R.tn]){R.tn++;pop(R.tn===1?'한 바퀴!':'두 바퀴!');S.yay()}}
    if(R.fell){R.d.t+=dt;R.d.len+=dt;if(R.d.on&&R.hold)R.d.held+=dt;
      if(R.s>D.b){const d=R.d;if(d.on){const g=Math.round(100*share(d.held,d.len));R.pts+=g;R.cat[0]+=g;pop((D.loop===2?(D.ts.length?'트위스트 세 바퀴! +':'트위스트~! +'):D.loop?'두 바퀴! +':'만세! +')+g)}
        else{pop(R.hat?'앗, 모자가 훌렁~':'앗, 놓쳤어요~');S.aw();if(R.hat){R.hat=false;const f=frame(q),c=off(R.s,0,2);G.part.push({k:'hat',x:c[0],y:c[1],z:c[2],vx:f.r[0]*3-f.f[0]*2+f.f[0]*R.v*1.25,vy:6,vz:f.r[2]*3+f.f[2]*R.v*1.25,l:3,r:0,c:R.who})}}
        R.d=null;R.fell=0;R.tn=0;R.di++;R.plan=null}}
    const b=bendAt(R.s);if(b!==R.bend){if(R.bend){const k=share(R.bq,R.bt),g=Math.round(100*k);R.pts+=g;R.cat[1]+=g;pop(k>.8?'잘 버텼어요! +'+g:k>.4?'+'+g:'휘청~ +'+g)}R.bend=b;R.bq=R.bt=0}
    if(b){R.bt+=dt;if(R.steer===b.dir)R.bq+=dt}
    if(R.s>=END-.35){R.ph='done';R.t=0;R.v=0;G.res[R.who][0]=R.pts;G.cat[R.who]=R.cat;board();S.bell();S.yay();pop(R.pts+'점!');R.cheerT=9}}
  else if(R.ph==='done'&&R.t>2.6){G.turn++;if(G.turn<ORDER.length)ride();else fin();return}
  if(R.pi==null)R.pi=PROP.findIndex(o=>o.s>R.s);
  while(PROP[R.pi]&&PROP[R.pi].s<R.s+1){const o=PROP[R.pi++];if(R.v>10&&(R.wt||0)<G.clock){R.wt=G.clock+(o.k==='gate'||o.k==='bridge'?.05:.085);S.whip(o.k,cl(R.v/36,0,1));if(o.k==='gate'||o.k==='bridge')R.shake=Math.max(R.shake,.05)}}
  if(R.op==null&&R.s>OP.a+4){R.op=OP.b-2}if(R.op!=null&&R.op>OP.a-20){R.op-=24*dt;if(!R.ox&&R.op<R.s+14){R.ox=1;S.cross()}}
  const g=R.bend?-R.bend.dir*R.v/22:0;R.sway+=((g+(R.steer||0)*.95)*.9-R.sway)*Math.min(1,dt*4);
  R.arm+=((R.d&&R.d.on&&R.hold||R.ph==='done'?1:0)-R.arm)*Math.min(1,dt*10);if(G.clock-(G.uiT||0)>.06){G.uiT=G.clock;ui()}};
const fin=()=>{const[a,b]=['me','db'].map(w=>G.res[w].reduce((x,y)=>x+y,0));$('endTitle').textContent=a>b?'내가 이겼어요! 🎢':a===b?'비겼어요':'아쉽게 졌어요';$('endSub').textContent=`나 ${a}점 · 상대 ${b}점`;{const c=G.cat.me||[0,0];$('endCat').innerHTML=[['내리막 · 회전',c[0],DROP.length*100],['굽은 길',c[1],BEND.length*100]].map(([t,v,m])=>`<span>${t}<b>${v}점</b><small>만점 ${m}</small></span>`).join('')}$('pEnd').classList.remove('hidden');G.run=false;ui()};
/* 단추 */
let uiS='';
const skip=$('skip');skip.onclick=()=>{const R=G.R;if(!R||R.who!=='db')return;const m=muted;muted=true;let n=0;while(G.R===R&&G.run&&n++<20000&&!(R.ph==='done'))step(1/60);muted=m;R.t=2;};
const ui=()=>{const R=G.R;skip.classList.toggle('hidden',!(G.run&&R&&R.who==='db'&&R.ph!=='done'));const set=(L,wl,rt,ws,fgx)=>{const k=JSON.stringify([L,wl,rt,ws,fgx,R&&R.who]);if(k===uiS)return;uiS=k;
    go.className=wl?'wait':'';go.innerHTML=[['◀ 왼쪽',L[0],L[2]],['오른쪽 ▶',L[1],L[3]]].map(([t,c,s])=>`<span class="${c}">${t}<small>${s}</small></span>`).join('');sp.className=ws;sp.innerHTML=rt[0]+'<small>'+rt[1]+'</small>';$('ctl').className=R&&R.who==='db'?'db':'';fg.style.display=fgx?'block':'none';if(fgx)fg.style.left=fgx+'%'};
  if(!R||!G.run||R.ph==='wait'||R.ph==='go'||R.ph==='done')return set(['','','굽은 길에서','굽은 길에서'],1,['🙌 만세',R&&R.who==='db'&&G.run?OPN+' 차례':'잠깐'],'wait',0);
  const me=R.who==='me'&&G.turn===0;
  if(R.ph==='lift'&&toDrop(R)>3)return set(['','','굽은 길에서','굽은 길에서'],1,['🙌 만세','떨어질 때 누르기'],'wait',0);
  const t=toDrop(R),nb=BEND.find(b=>b.b>R.s&&b.a-R.s<16),w=nb&&!R.d?nb.dir:0;
  const l=R.steer<0?'on':w<0?'now':'',r=R.steer>0?'on':w>0?'now':'',y=R.d||t<1;
  set([l,r,w<0?'지금 누르기':'굽은 길에서',w>0?'지금 누르기':'굽은 길에서'],!w&&!R.steer,y?[R.d&&R.d.on&&R.hold?'🙌 만세~':'🙌 지금 만세!',R.d&&R.d.on?'끝날 때까지 누르기':'누르고 있기']:['🙌 만세','떨어질 때 누르기'],R.hold?'on':y?'now':'wait',me?(y&&!(R.d&&R.d.on)?75:w&&R.steer!==w?(w<0?14:37):0):0)};
const mine=()=>G.R&&G.R.who==='me'&&G.run?G.R:null;
const pad=e=>{const r=go.getBoundingClientRect();steer(mine(),e.clientX<r.left+r.width/2?-1:1)};
const cap=(el,e)=>{try{el.setPointerCapture(e.pointerId)}catch(x){}};
go.addEventListener('pointerdown',e=>{e.preventDefault();ac();cap(go,e);pad(e)});go.addEventListener('pointermove',e=>{if(e.buttons||e.pressure>0)pad(e)});
for(const n of['pointerup','pointercancel']){go.addEventListener(n,()=>steer(mine(),0));sp.addEventListener(n,()=>press(mine(),false))}
sp.addEventListener('pointerdown',e=>{e.preventDefault();ac();cap(sp,e);press(mine(),true)});
addEventListener('keydown',e=>{if(e.repeat)return;if(e.key==='ArrowLeft')steer(mine(),-1);if(e.key==='ArrowRight')steer(mine(),1);if(e.key===' '&&mine()){e.preventDefault();press(mine(),true)}});
addEventListener('keyup',e=>{if(e.key.startsWith('Arrow'))steer(mine(),0);if(e.key===' ')press(mine(),false)});
addEventListener('contextmenu',e=>e.preventDefault());
$('btnStart').onclick=()=>{ac();$('pIntro').classList.add('hidden');newGame(true)};
$('btnAgain').onclick=()=>{$('pEnd').classList.add('hidden');newGame(true)};

/* ── 그리기 ── */
let C;
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const pj=(x,y,z)=>{const d=[x-C.p[0],y-C.p[1],z-C.p[2]],w=dot(d,C.f);return{z:w,x:W/2+C.F*dot(d,C.r)/w,y:H*.47-C.F*dot(d,C.u)/w,k:C.F/w}};
const poly=(c,...p)=>{if(p.some(q=>q.z<.5))return;cx.fillStyle=c;cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(q.x,q.y):cx.moveTo(q.x,q.y));cx.closePath();cx.fill()};
const ball=(c,x,y,r,ry)=>{cx.fillStyle=c;cx.beginPath();cx.ellipse(x,y,r,ry??r,0,0,TAU);cx.fill()};
const rr=(c,x,y,w,h,r)=>{cx.fillStyle=c;cx.beginPath();cx.roundRect(x,y,w,h,r);cx.fill()};
const txt=(t,x,y,s,c,a='center')=>{cx.font=`800 ${s}px "Apple SD Gothic Neo","Noto Sans KR",sans-serif`;cx.textAlign=a;cx.fillStyle=c;cx.fillText(t,x,y)};
const line=(c,w,...p)=>{cx.strokeStyle=c;cx.lineWidth=w;cx.lineCap=cx.lineJoin='round';cx.beginPath();for(let i=0;i<p.length;i+=2)i?cx.lineTo(p[i],p[i+1]):cx.moveTo(p[i],p[i+1]);cx.stroke()};
const RG=DROP.find(d=>d.loop===1),sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
const camera=R=>{const s=R.s,sh=!CALM&&R.shake>0?.03:0,q=at(s),U=frame(q);
  /* 맨 앞자리 눈 */
  let p=off(s-.2,R.sway*.35,1.75),lk=sm((s-RG.a+22)/26)*(1-sm((s-RG.b+14)/24)),t=off(s+9+4*lk,0,1.15+.3*lk),u=U.u.map((v,i)=>v+U.r[i]*R.sway*.16),F=W*mix(.92,.6,cl((R.v-8)/26,0,1))*(1-.1*lk),w=0,A=null;
  t=t.map(v=>v+(Math.random()-.5)*sh*7);
  w=R.ph==='wait'||R.ph==='done'&&R.t>.45?1:0;if(w>0)A=[off(s+12,5.2,3.4),off(s-3,-.3,1.7),W*1.15];
  let f=norm(t.map((v,i)=>v-p[i]));
  if(w>0){const f2=norm(A[1].map((v,i)=>v-A[0][i]));p=p.map((v,i)=>mix(v,A[0][i],w));f=norm(f.map((v,i)=>mix(v,f2[i],w)+(i===1?.0001:0)));u=u.map((v,i)=>mix(v,i===1?1:0,w));F=mix(F,A[2],w)}
  const r=norm(cross(u,f));u=cross(f,r);C={p,f,r,u,F,w,tilt:Math.atan2(r[1],u[1])}};
const fan=(o,q,T,R)=>{const m=q.k/38,y=o.i%2?'clap':'yay',b=Math.abs(Math.sin(T*8+o.i))*7,[jk,hat]=COLS[o.c];cx.save();cx.translate(q.x,q.y-b*m);cx.scale(m,m);
  line('#3a3a4a',5,-4,0,-3,-14);line('#3a3a4a',5,4,0,3,-14);rr(jk,-9,-34,18,22,7);const w=Math.sin(T*13+o.i)*4;if(y==='yay'){line(jk,5,-7,-30,-13+w,-46);line(jk,5,7,-30,13-w,-46)}else{const c=Math.abs(w);line(jk,5,-7,-30,-2-c,-36);line(jk,5,7,-30,2+c,-36)}
  ball('#f3cfa9',0,-41,7.5);if(o.g){ball('#4a2c1d',-6,-36,4);ball('#4a2c1d',6,-36,4)}cx.fillStyle=hat;cx.beginPath();cx.arc(0,-43,8,Math.PI,0);cx.fill();ball('#222',-2.6,-41,1);ball('#222',2.6,-41,1);cx.fillStyle='#8a3b2a';cx.beginPath();cx.arc(0,-38.5,2.4,0,Math.PI);cx.fill();cx.restore();
  const ph=(T*.7+o.i*.37)%2.4;if(m>.35&&ph<1&&o.i%3===0){const w=R.ph==='done'?['잘했어!','최고!']:['와아!','힘내!','간다~'],t=w[o.i%w.length],z=Math.min(17,13*m+3);cx.globalAlpha=Math.min(1,(1-ph)*3);cx.font=`800 ${z}px sans-serif`;const n=cx.measureText(t).width+14;rr('#fff',q.x-n/2,q.y-72*m-z,n,z+8,9);txt(t,q.x,q.y-72*m+1,z,'#B5307A');cx.globalAlpha=1}};
const cap2=(x,y,c,s=1)=>{cx.fillStyle=c;cx.beginPath();cx.arc(x,y,17*s,Math.PI,0);cx.fill();rr(c,x-20*s,y-3*s,40*s,6*s,3*s)};
const dog=(o,q,T,R)=>{const m=q.k/45;cx.save();cx.translate(q.x,q.y-Math.abs(Math.sin(T*9))*5*m);cx.scale(m,m);const c=o.c;rr(c,-11,-9,5,9,2);rr(c,6,-9,5,9,2);ball(c,0,-13,14,8);line(c,4,-13,-14,-20,-22+Math.sin(T*12)*4);ball(c,14,-21,8,7);ball(c==='#ffffff'?'#e8ddd0':'#9a6a2c',10,-26,3.5,6);ball('#222',17,-22,1.5);ball('#222',22,-20,2);if(o.h&&!R.hat&&R.s>700)cap2(23,-13,R.who==='me'?'#D9488B':'#E8692A',.55);cx.restore()};
const wheel=(q,T)=>{const m=q.k;if(m<.3)return;const y=q.y-19*m,r=16*m;line('#F4F0E6',m*.7,q.x-8*m,q.y,q.x,y,q.x+8*m,q.y);cx.strokeStyle='#F4F0E6';cx.lineWidth=m*.5;cx.beginPath();cx.arc(q.x,y,r,0,TAU);cx.stroke();for(let i=0;i<10;i++){const a=i/10*TAU+T*.15,X=q.x+Math.cos(a)*r,Y=y+Math.sin(a)*r;line('#E9E2D2',m*.2,q.x,y,X,Y);rr(COLS[i%6][0],X-1.3*m,Y,2.6*m,2.5*m,1*m)}};
const merry=(q,m)=>{for(let i=-2;i<3;i++)rr('#fff',q.x+i*2.4*m-.2*m,q.y-5*m,.4*m,5*m,0);rr('#E7D3A6',q.x-6.5*m,q.y-.7*m,13*m,.9*m,.4*m);cx.fillStyle='#E86A8A';cx.beginPath();cx.moveTo(q.x-7*m,q.y-4.6*m);cx.quadraticCurveTo(q.x-2*m,q.y-6.5*m,q.x,q.y-10*m);cx.quadraticCurveTo(q.x+2*m,q.y-6.5*m,q.x+7*m,q.y-4.6*m);cx.closePath();cx.fill();for(let i=-3;i<4;i++)ball(i%2?'#FFF4D6':'#F2C14E',q.x+i*2*m,q.y-4.6*m,1.05*m,.8*m);ball('#F2C14E',q.x,q.y-10*m,.6*m)};
const obj=(o,q,T,R)=>{const m=q.k*o.s;if(o.k==='fan')return fan(o,q,T,R);if(o.k==='dog')return dog(o,q,T,R);if(o.k==='wheel')return wheel(q,T);if(o.k==='merry')return merry(q,m);
  if(o.k==='tree'){rr('#8A6240',q.x-.25*m,q.y-2.6*m,.5*m,2.6*m,.1*m);const c=['#5FAE6B','#6DBB74','#4F9F63'][o.c%3];ball(c,q.x,q.y-4.1*m,2*m,2.1*m);ball(c,q.x-1.2*m,q.y-3.3*m,1.3*m);ball(c,q.x+1.2*m,q.y-3.3*m,1.3*m)}
  else if(o.k==='bush')ball('#6DBB74',q.x,q.y-.5*m,1.4*m,.8*m);
  else if(o.k==='balloon'){for(let i=-1;i<2;i++){const b=Math.sin(T*1.5+o.c+i)*.2;line('#ffffff',Math.max(.6,.05*m),q.x,q.y-1.2*m,q.x+(i*1.1+b)*m,q.y-4*m);ball(COLS[(o.c+i+6)%6][0],q.x+(i*1.1+b)*m,q.y-(4.6+(i?0:.7))*m,.75*m,.9*m)}}
  else{const c=COLS[o.c][0];rr('#FFF6E4',q.x-2*m,q.y-2.4*m,4*m,2.4*m,.2*m);cx.fillStyle=c;cx.beginPath();cx.moveTo(q.x-2.6*m,q.y-2.2*m);cx.quadraticCurveTo(q.x,q.y-3*m,q.x,q.y-4.4*m);cx.quadraticCurveTo(q.x,q.y-3*m,q.x+2.6*m,q.y-2.2*m);cx.closePath();cx.fill();for(let i=-2;i<3;i++)ball(i%2?'#fff':c,q.x+i*1.04*m,q.y-2.2*m,.54*m,.42*m)}};
/* 밖에서 본 청룡열차 한 칸 · 어느 쪽에서 봐도 같은 둥근 꼴 */
const wag=(R,i,T,O)=>{const c=O?R.op+i*4.3:R.s-1.5-i*4.3,me=R.who==='me',V=(ds,a,b)=>O?pj(...off(c-ds,OP.off(c-ds)-a,b)):pj(...off(c+ds,a,b)),m0=V(0,0,1),m=m0.k;if(m0.z<1.2)return;
  const ln=(col,w,...v)=>{if(v.every(q=>q.z>.8))line(col,w*m,...v.flatMap(q=>[q.x,q.y]))},bl=(col,q,rad)=>{if(q.z>.8)ball(col,q.x,q.y,rad*q.k)};
  const K0=O?['#7A4A9E','#9A66BD']:['#1F4F86','#3F86CF'];if(i<4)ln(K0[0],.7,V(-1.5,0,.7),V(-2.9,0,.7));else{ln(K0[1],1.1,V(-1.4,0,1),V(-3,0,1.3));ln(K0[1],.7,V(-3,0,1.3),V(-4.4,0,2.3));bl('#F2C14E',V(-4.7,0,2.7),.6)}
  const K=O?['#7A4A9E','#9A66BD','#B98AD6']:['#1F4F86','#3F86CF','#5B9BDD'],K2=O?'#8E5BB5':'#2F6FB4';const C1=i||O?COLS[(i*2+1)%6]:[me?'#D9488B':'#E8692A',me?'#F7A6C8':'#FFD9A8'],up=i||O?.85:Math.max(R.arm,.0),wv=Math.sin(T*13+i*2)*.18;
  for(const s of[-1,1])ln(C1[0],.42,V(s*.25,s*.5,2.2),V(s*.75,s*.95,mix(2.1,3.3,up)),V(s*.7+wv,s*.95,mix(1.6,4.3,up)));
  for(const s of[-1,1])bl('#f3cfa9',V(s*.7+wv,s*.95,mix(1.6,4.4,up)),.26);
  ln(C1[0],1.25,V(0,0,1.4),V(0,0,2.2));bl(i%2?'#2b2320':'#4a2c1d',V(-.12,0,3.15),.72);bl('#f3cfa9',V(.16,0,3.05),.6);if(i||O||R.hat){bl(C1[1],V(-.05,0,3.5),.56);ln(C1[1],.2,V(-.6,0,3.42),V(.75,0,3.42))}
  for(const s of[-1,1])bl('#222',V(.68,s*.24,3.1),.08);bl('#8a3b2a',V(.7,0,2.8),.14);
  ln(K[0],2,V(-1.15,0,.95),V(1.15,0,.95));ln(K2,1.6,V(-1.15,0,1),V(1.15,0,1));for(let j=-1;j<2;j++)bl(K[2],V(j*.9,0,1.25),.24);ln('#F2C14E',.18,V(-1.6,0,.55),V(1.6,0,.55));
  if(!i){ln(K2,1.5,V(1.3,0,1.1),V(2.6,0,1.9));for(const s of[-1,1]){ln('#F2C14E',.28,V(2.5,s*.6,2.9),V(1.8,s*.9,3.8),V(1.9,s*1,4.4));bl(K[1],V(2.2,s*1.3,2.4),.42)}for(let j=0;j<4;j++)bl('#F6D775',V(1.2+j*.45,0,2.3+j*.28),.36);
    const fr=dot(C.f,frame(at(c)).f)*(O?-1:1)<0;const sn=()=>{bl(K[2],V(4.1,0,1.75),.85);for(const s of[-1,1]){bl('#1F4F86',V(4.9,s*.3,1.95),.12);ln('#F2C14E',.12,V(4.6,s*.7,1.6),V(4.2,s*1.6,1.3),V(3.6,s*2,1.7))}ln('#fff',.16,V(4.85,-.4,1.35),V(4.95,0,1.25),V(4.85,.4,1.35))};if(!fr)sn();bl(K[1],V(3,0,2),1.25);if(fr)sn();
    for(const s of[-1,1])if(Math.abs(dot(C.f,frame(at(c)).r))<.8||dot(C.f,frame(at(c)).r)*s*(O?-1:1)<0){bl('#fff',V(3.7,s*.75,2.6),.36);bl('#222',V(3.95,s*.78,2.62),.18)}}};
/* 맨 앞자리에서 보이는 것: 청룡 뒤통수 · 손잡이 · 내 두 손 */
const seat=(R,T)=>{const me=R.who==='me',m=W/390,a=R.arm,c=me?'#D9488B':'#E8692A',j=!CALM&&R.shake>0?(Math.random()-.5)*3:0;cx.save();cx.globalAlpha=cl(1-C.w*4,0,1);cx.translate(W/2+R.sway*-10*m,H+j+C.w*160);cx.rotate(R.sway*.07);cx.scale(m,m);
  for(const s of[-1,1]){line('#F2C14E',9,s*22,-74,s*34,-92,s*29,-106);ball('#3F86CF',s*50,-58,15,10)}ball('#3F86CF',0,-48,50,36);for(let i=0;i<4;i++)ball('#F6D775',0,-80+i*13,10-i*.6,8);
  rr('#1F4F86',-150,-34,300,70,30);rr('#2F6FB4',-150,-28,300,70,28);for(let i=-3;i<4;i++)if(Math.abs(i)>0)ball('#5B9BDD',i*38,-9,14,8);line('#F2C14E',8,-128,-36,128,-36);
  rr('#fff',-30,-25,60,25,12);txt(me?'나':ON,0,-6,ON.length>3&&!me?12:18,me?'#D9488B':'#C9500F');
  for(const s of[-1,1]){const wv=Math.sin(T*15+s)*6*a,x=mix(s*96,s*128+wv,a),y=mix(-40,-176,a);line(c,30,s*mix(176,170,a),mix(26,30,a),mix(s*126,s*146+wv*.5,a),mix(-18,-120,a));ball('#f3cfa9',x,y,17);for(let f=-1;f<2;f++)line('#f3cfa9',8,x+f*9,y-4,x+f*mix(9,13,a),y+mix(8,-24,a))}
  cx.restore()};
const arch=(q,m,t,c)=>{line(c,.5*m,q.x-3.4*m,q.y,q.x-3.4*m,q.y-5.2*m);line(c,.5*m,q.x+3.4*m,q.y,q.x+3.4*m,q.y-5.2*m);rr(c,q.x-4*m,q.y-7*m,8*m,2*m,1*m);txt(t,q.x,q.y-5.55*m,Math.max(1,1.25*m),'#fff')};
const draw=()=>{const R=G.R,T=G.clock;cx.setTransform(DPR,0,0,DPR,0,0);camera(R);const inT=tunAt(R.s);
  const g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#58ADEB');g.addColorStop(1,'#D6F0FD');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  /* 구름 · 해: 아주 먼 곳 */
  for(const c of CLOUD){const q=pj(C.p[0]+Math.sin(c.a)*900,C.p[1]+Math.tan(c.e)*900,C.p[2]+Math.cos(c.a)*900);if(q.z>0){const m=q.k*70*c.s;ball('#ffffffe6',q.x,q.y,m*.62,m*.3);ball('#ffffffe6',q.x-m*.45,q.y+m*.1,m*.4,m*.2);ball('#ffffffe6',q.x+m*.45,q.y+m*.1,m*.42,m*.2)}}
  {const q=pj(C.p[0]+500,C.p[1]+430,C.p[2]+700);if(q.z>0)ball('#FFF3C4',q.x,q.y,24)}
  /* 땅 */
  {const e=(x,y)=>C.f[1]+(x-W/2)/C.F*C.r[1]+(H*.47-y)/C.F*C.u[1],half=(col,d)=>{const V=[[0,0],[W,0],[W,H],[0,H]],o=[];V.forEach((v,i)=>{const w=V[(i+1)%4],a=e(...v)-d,b=e(...w)-d;if(a<0)o.push({x:v[0],y:v[1]});if(a*b<0){const t=a/(a-b);o.push({x:mix(v[0],w[0],t),y:mix(v[1],w[1],t)})}});if(o.length>2)poly(col,...o)};half('#B9DDB0',.022);half('#9BD07F',-.012)}
  for(const p of PATCH){const c=pj(p.x,0,p.z);if(c.z<8||c.z>260)continue;const pts=[];let ok=1;for(let i=0;i<12;i++){const a=i/12*TAU,q=pj(p.x+Math.cos(a)*p.r,0,p.z+Math.sin(a)*p.r*.8);if(q.z<1.5){ok=0;break}pts.push(q)}if(ok)poly(p.c,...pts)}
  const L=[];
  for(const o of OBJ){const q=pj(o.x,o.y,o.z);if(q.z>2.2&&q.z<(o.k==='fan'?100:o.k==='wheel'?330:240)&&q.x>-300&&q.x<W+300)L.push([q.z,()=>{if(Math.abs(C.tilt)<.02)return obj(o,q,T,R);cx.save();cx.translate(q.x,q.y);cx.rotate(C.tilt);cx.translate(-q.x,-q.y);obj(o,q,T,R);cx.restore()}])}
  /* 길 */
  const cs=Math.max(0,Math.floor(R.s-(C.w>.02?100:3)));
  const ST=i=>i-cs>170?4:i-cs>70?2:1;for(let i=(N-4)&~3;i>=cs;i-=ST(i)){const st=ST(i),a=P[i],b=P[Math.min(N-1,i+st)],fa=FR[i],fb=FR[Math.min(N-1,i+st)],c=pj(a.x,a.y,a.z);if(c.z>240||c.z<-3)continue;
    const pt=(p,f,x,y)=>pj(p.x+f.r[0]*x+f.u[0]*y,p.y+f.r[1]*x+f.u[1]*y,p.z+f.r[2]*x+f.u[2]*y),A=x=>pt(a,fa,x,0),B=x=>pt(b,fb,x,0);
    if(c.z<.9||pj(b.x,b.y,b.z).z<.9)continue;
    L.push([c.z+.6,()=>{const m=c.k;
      if((i<31||i>END-26)&&i<N-4){for(const s of[-1,1]){poly('#E7D9BE',A(s*1.5),B(s*1.5),B(s*5.5),A(s*5.5));poly('#D9488B',A(s*1.5),B(s*1.5),B(s*1.75),A(s*1.75))}}
      if(a.lp&&a.pole&&c.z>5){const h=pj(a.x,0,a.z);if(h.z>1)line('#FFF8EA',Math.max(1,.6*m),c.x,c.y,h.x,h.y)}
      if(i%12===0&&a.y>2&&c.z>5&&!a.lp){const g0=pj(a.x,0,a.z);if(g0.z>1){for(const s of[-1,1]){const t=pt(a,fa,s*.9,-.4),h=pj(a.x+fa.r[0]*s*(1+a.y*.09),0,a.z+fa.r[2]*s*(1+a.y*.09));if(h.z>1&&t.z>1)line('#FFF8EA',Math.max(1,.34*Math.min(t.k,60)),t.x,t.y,h.x,h.y)}
        for(let y=8;y<a.y-2;y+=9){const w=1+(a.y-y)*.09,l=pj(a.x-fa.r[0]*w,y,a.z-fa.r[2]*w),r=pj(a.x+fa.r[0]*w,y,a.z+fa.r[2]*w);if(l.z>1&&r.z>1)line('#F0E3CB',Math.max(.8,.2*Math.min(l.k,60)),l.x,l.y,r.x,r.y)}}}
      {const e=st>1?.6:.36,mid=(u,v)=>({x:mix(u.x,v.x,e),y:mix(u.y,v.y,e)});poly('#FFF4DC',A(-1.15),A(1.15),mid(A(1.15),B(1.15)),mid(A(-1.15),B(-1.15)))}
      poly('#C98F52',pt(a,fa,-.3,-.1),pt(a,fa,.3,-.1),pt(b,fb,.3,-.1),pt(b,fb,-.3,-.1));
      for(const s of[-1,1])poly('#DE4B4B',pt(a,fa,s*.78,.12),pt(a,fa,s*1.0,.12),pt(b,fb,s*1.0,.12),pt(b,fb,s*.78,.12));
      if(tunAt(i)&&!inT){const V=[[-3.4,-.6],[-3.4,2.6],[-2.6,4.6],[-1,5.7],[1,5.7],[2.6,4.6],[3.4,2.6],[3.4,-.6]],q=V.map(([x,y])=>[pt(a,fa,x,y),pt(b,fb,x,y)]);if(q.every(v=>v[0].z>.8&&v[1].z>.8)){const o=[0,6,1,5,2,4,3];for(const j of o)poly(['#46557A','#4F5F87','#5B6C96','#6577A3','#5B6C96','#4F5F87','#46557A'][j],q[j][0],q[j+1][0],q[j+1][1],q[j][1]);
          if(!tunAt(i-1)){poly('#FFE3A0',...V.map(([x,y])=>pt(a,fa,x*1.14,y*1.1)));poly('#1B2440',...V.map(([x,y])=>pt(a,fa,x*.94,y*.95)))}}}
      if(tunAt(i)&&i%2===0&&inT){const o=pt(a,fa,0,0),x=pt(a,fa,1,0),an=Math.atan2(x.y-o.y,x.x-o.x),k=Math.hypot(x.x-o.x,x.y-o.y),z=5;cx.save();cx.translate(o.x,o.y);cx.rotate(an);cx.scale(k,k);cx.fillStyle=i%4?'#3C4A6B':'#46557A';cx.beginPath();cx.roundRect(-3.2*z,-6*z,6.4*z,6*z+12,3*z);cx.roundRect(-3.2,-5.6,6.4,9,3);cx.fill('evenodd');if(i%8===0)for(const s of[-1,1])ball('#FFE38A',s*2.6,-4.2,.22);cx.restore()}
      if(i===32)arch(c,m,'청룡열차','#2F6FB4');if(i===((END-10)&~1))arch(c,m,'도 착','#B5307A');
      const B0=BEND.find(q=>i===((q.a-12)&~1));if(B0&&c.z>8){const w=3.6*m,x=c.x+B0.dir*3.6*m,y=c.y-3.4*m;line('#fff',.2*m,x,y,x,c.y+m);rr('#FFD23F',x-w/2,y-1.1*m,w,1.6*m,.8*m);txt(B0.dir<0?'◀ 왼쪽':'오른쪽 ▶',x,y+.02*m,Math.max(1,.8*m),'#7a1e51')}
    }])}
  if(C.w>.3)for(let i=0;i<5;i++){const q=pj(...off(R.s-1.5-i*4.3,0,1));L.push([q.z-1.4,()=>wag(R,i,T)])}
  /* 스치는 것 */
  for(const o of PROP){if(o.s<R.s-1||o.s>R.s+(o.k==='tree'?85:120))continue;const V=o.v.map(p=>pj(...p)),z=o.k==='gate'?V[8].z:o.k==='bridge'?(V[0].z+V[1].z)/2:V[1].z;if(z<.9)continue;const mk=Math.min(V[1].k,420),gd=V.every(q=>q.z>.45);
    L.push([z+.3,()=>{
      if(o.k==='gate'){if(!gd)return;const P2=V.flatMap(q=>[q.x,q.y]),m=Math.min(V[8].k,400);line(o.c,.62*m,...P2);line('#FFF8EA',.16*m,...P2)}
      else if(o.k==='lamp'){if(!gd)return;line('#3B5573',.2*mk,...V.flatMap(q=>[q.x,q.y]));ball('#FFE38A',V[5].x,V[5].y,.36*mk);ball('#FFF6CF',V[5].x,V[5].y,.2*mk)}
      else if(o.k==='tree'){const b=V[0],t=V[1],c=['#5FAE6B','#6DBB74','#4F9F63'][o.c];if(b.z>.45)line('#8A6240',.42*mk,b.x,b.y,t.x,t.y);const dx=(b.x-t.x)/Math.hypot(b.x-t.x,b.y-t.y||1),dy=(b.y-t.y)/Math.hypot(b.x-t.x,b.y-t.y||1);ball(c,t.x,t.y,1.35*mk);ball(c,t.x+dx*1.1*mk+dy*.8*mk,t.y+dy*1.1*mk-dx*.8*mk,1*mk);ball(c,t.x+dx*1.1*mk-dy*.8*mk,t.y+dy*1.1*mk+dx*.8*mk,1*mk)}
      else{const m=Math.min((V[0].k+V[1].k)/2,300);if(!gd)return;line('#EFE3CC',.7*m,V[4].x,V[4].y,V[5].x,V[5].y);line('#EFE3CC',.7*m,V[6].x,V[6].y,V[7].x,V[7].y);line('#C98F52',.75*m,V[0].x,V[0].y,V[1].x,V[1].y);line('#FFF8EA',.2*m,V[2].x,V[2].y,V[3].x,V[3].y);o.b.forEach((p,i)=>{const q=pj(...p);if(q.z>.5)ball(COLS[i%6][0],q.x,q.y,.42*m)})}}])}
  /* 맞은편 길과 열차 */
  if(R.s>OP.a-90&&R.s<OP.b+6){for(let i=Math.floor(OP.a);i<OP.b;i+=2){if(i<R.s-1)continue;const a=OP.off(i),b=OP.off(i+2),v=(s,x,y)=>pj(...off(s,x,y)),c=v(i,a,0);if(c.z<1||c.z>150)continue;L.push([c.z+.7,()=>{poly('#FFF4DC',v(i,a-1.1,0),v(i,a+1.1,0),v(i+.7,mix(a,b,.35)+1.1,0),v(i+.7,mix(a,b,.35)-1.1,0));for(const e of[-.9,.9])poly('#8E5BB5',v(i,a+e-.11,.12),v(i,a+e+.11,.12),v(i+2,b+e+.11,.12),v(i+2,b+e-.11,.12))}])}
    if(R.op!=null&&C.w<.3)for(let i=0;i<5;i++){const c=R.op+i*4.3;if(c<OP.a||c>OP.b||c<R.s-2)continue;const q=pj(...off(c,OP.off(c),1));if(q.z>2)L.push([q.z-.6,()=>wag(R,i,T,1)])}}
  for(const p of G.part){const q=pj(p.x,p.y,p.z);if(q.z>.8)L.push([q.z,()=>{cx.save();cx.translate(q.x,q.y);cx.rotate(p.r);cap2(0,0,p.c==='me'?'#F7A6C8':'#FFD9A8',q.k/55);cx.restore()}])}
  if(inT){cx.fillStyle='#2C3856';cx.fillRect(0,0,W,H)}
  L.sort((a,b)=>b[0]-a[0]);for(const l of L)if(!(inT&&l[0]>75))l[1]();
  if(inT){const v=cx.createRadialGradient(W/2,H*.5,W*.2,W/2,H*.5,W*.95);v.addColorStop(0,'#10183000');v.addColorStop(1,'#101830cc');cx.fillStyle=v;cx.fillRect(0,0,W,H)}
  if(C.w<.25)seat(R,T);
  /* 바람 줄 */
  if(R.v>19&&!CALM&&C.w<.5){const k=Math.min(1,(R.v-19)/14);for(let i=0;i<16;i++){const a=i*2.4+Math.floor(T*14+i*.37)*1.7,r0=W*(.42+.2*((i*37%10)/10)),r1=r0+W*.22*k;cx.globalAlpha=.55*k;line('#fff',2.4,W/2+Math.cos(a)*r0,H*.47+Math.sin(a)*r0,W/2+Math.cos(a)*r1,H*.47+Math.sin(a)*r1)}cx.globalAlpha=1}
  if(!G.run)return;
  /* 닿는 동그라미(박자 · 만세 같은 꼴) */
  const ring=(f,t,hot)=>{const y=H*.37;cx.strokeStyle='#B5307A';cx.lineWidth=6;cx.beginPath();cx.arc(W/2,y,24+42*f,0,TAU);cx.stroke();ball(hot?'#FFD23F':'#ffffffe0',W/2,y,24);txt(t,W/2,y+5,15,'#1E3A5F')};
  const t=toDrop(R);if(!R.d&&t<1.1)ring(cl(t/1.1,0,1),'만세',t<.28);
  /* 높이 · 빠르기 */
  rr('#ffffffd9',10,10,104,46,14);txt('높이 '+Math.round(at(R.s).y)+' m',62,29,15,'#1E4A76');txt(Math.round(R.v*3.6)+' km/h',62,48,14,'#1E4A76');
  const col=R.who==='me'?'#B5307A':'#C9500F';let lv=0,tt='';
  if(R.d&&R.fell){const D=DROP[R.di],k=cl((R.s-D.a)/(D.b-D.a),0,1);tt=!R.d.on?'만세 버튼을 누르고 떼지 마세요!':R.hold?'좋아요 · 끝까지 누르고 있기':'만세 버튼을 다시 누르세요!';if(R.d.on)lv=Math.round(100*share(R.d.held,R.d.len)*k)}
  else if(R.bend){const b=R.bend,k=cl((R.s-b.a)/(b.b-b.a),0,1);lv=Math.round(100*share(R.bq,R.bt)*k);tt=R.steer===b.dir?'좋아요 · 끝까지 누르고 있기':(R.steer?'반대쪽이에요 · ':'')+(b.dir<0?'왼쪽 버튼 누르고 있기':'오른쪽 버튼 누르고 있기')}
  else if(R.ph==='lift'&&toDrop(R)>3)tt='덜컹덜컹 · 꼭대기까지 올라가요';
  else{const t=toDrop(R),nb=BEND.find(q=>q.a>R.s&&q.a-R.s<45);if(t<2.4)tt=t<.6?'만세 버튼을 누르고 떼지 마세요!':(DROP[R.di].loop?'곧 돌아요':'곧 떨어져요')+' · 만세 버튼 준비';else if(nb&&R.ph==='ride')tt=nb.dir<0?'곧 왼쪽으로 굽어요':'곧 오른쪽으로 굽어요'}
  rr('#ffffffe6',W-104,10,94,46,14);txt((R.who==='me'?'내':ON)+' 점수',W-57,28,13,'#1E4A76');txt(R.pts+lv+'점',W-57,49,19,col);
  {const b=R.bend||BEND.find(q=>q.a>R.s&&q.a-R.s<45);if(b&&!R.d&&R.ph==='ride'&&R.steer!==b.dir&&toDrop(R)>.7){const y=H*.56;for(let i=0;i<3;i++){const x=W/2+b.dir*(W*.2+i*30),a=.35+.65*Math.max(0,Math.sin(T*9-i*1.1));cx.globalAlpha=a;line('#fff',17,x-b.dir*9,y-19,x+b.dir*9,y,x-b.dir*9,y+19);line(col,10,x-b.dir*9,y-19,x+b.dir*9,y,x-b.dir*9,y+19)}cx.globalAlpha=1}}
  const quiet=G.clock-(G.popT||-9)<.95;if(tt){cx.font='800 14px sans-serif';const n=cx.measureText(tt).width+26,y=68;if(!quiet){rr('#ffffffe6',W/2-n/2,y,n,28,14);txt(tt,W/2,y+19,14,col)}if(lv>0){cx.lineWidth=7;cx.strokeStyle='#fff';cx.lineJoin='round';cx.font='900 34px "Apple SD Gothic Neo","Noto Sans KR",sans-serif';cx.textAlign='center';cx.strokeText('+'+lv,W/2,y+66);cx.fillStyle=col;cx.fillText('+'+lv,W/2,y+66)}}};
let last=0;
const tick=dt=>{step(dt);if(!G.run&&!$('pIntro').classList.contains('hidden'))G.R.s=16;draw();sound(G.R)};
const loop=t=>{const dt=Math.min(.034,(t-last)/1000||0);last=t;tick(dt);requestAnimationFrame(loop)};
window.NB_G=()=>G;
newGame(false);requestAnimationFrame(loop);
})();
