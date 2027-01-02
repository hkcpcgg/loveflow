/* ★ 현재 버전 ▶ nori/play/tower/engine.js · v1.1 · 270102 · 놀이 자리가 0이거나 아주 좁을 때 그리다 멈추던 것(운영-0102-43) | (v1.0) 261218 · 나무 탑 뽑기(대표 19:57 OK) — 층마다 엇갈린 토막 셋 · 위 무게 중심이 아래층 받침 안에 있는지 셈 · 돌리기 · 빡빡함 · 힘 막대 · 끝 줄은 playcard.js 꼴(나 n번 · 상대 n번) */
(function(){
var $=function(i){return document.getElementById(i);};
var cv=$('cv'),cx=cv.getContext('2d'),bd=$('board'),W=0,H=0,DPR=Math.min(2,window.devicePixelRatio||1);
/* 나무 탑: 한 층 = 토막 셋 · 층마다 방향이 엇갈림(짝수 층은 가로 · 홀수 층은 세로) · 토막 길이 3 · 너비 1 · 높이 .6 */
var LV=15, BL=3, BH=.6, L=[], F=[], turn=0, mode='cpu', cnt=[0,0], busy=false, over=false, drag=null, shake=0, fall=null, fly=null, demo=0;
var yaw=-0.62, P=.56, cP=Math.cos(P), sP=Math.sin(P), S=30, X0=0, Y0=0, polys=[], lean={x:0,z:0}, spin=null;
var PAL=['#E0B074','#D4A060','#E9C38D','#E8574B','#F2B632','#4DAA6B','#3F7FD6','#F08A3C','#9B6BD3','#2BB3B1'];
function col(){return Math.random()<.5?1+Math.floor(Math.random()*3):4+Math.floor(Math.random()*7);}
function fr(){return Math.round((.15+Math.random()*.8)*100)/100;}
function reset(){L=[];F=[];for(var i=0;i<LV;i++){L.push([col(),col(),col()]);F.push([fr(),fr(),fr()]);}turn=0;cnt=[0,0];over=false;fall=null;fly=null;shake=0;drag=null;busy=false;ui();}
/* 토막 가운데(세상 좌표) · 축 방향 */
function axis(i){return i%2===0?{x:1,z:0}:{x:0,z:1};}
function ctr(i,k,off){var a=axis(i),o=off||0;return i%2===0?{x:o,y:i*BH+BH/2,z:k-1}:{x:k-1,y:i*BH+BH/2,z:o};}
/* 받침 계산: 층 i 위의 무게 중심이 층 i-1 토막이 받치는 폭 안에 있는가(밖이면 무너짐) */
function margins(){var n=L.length,res={m:9,at:-1,dx:0,dz:0};
  for(var i=1;i<n;i++){var sx=0,sz=0,c=0;for(var u=i;u<n;u++)for(var k=0;k<3;k++)if(L[u][k]){var p=ctr(u,k);sx+=p.x;sz+=p.z;c++;}
    if(!c)continue;var cx_=sx/c,cz_=sz/c,lo=9,hi=-9,any=false;for(k=0;k<3;k++)if(L[i-1][k]){any=true;lo=Math.min(lo,k-1-.5);hi=Math.max(hi,k-1+.5);}
    if(!any){return {m:-1,at:i,dx:0,dz:0};}
    var v=(i-1)%2===0?cz_:cx_,m=Math.min(v-lo,hi-v),other=(i-1)%2===0?Math.min(cx_+1.5,1.5-cx_):Math.min(cz_+1.5,1.5-cz_);m=Math.min(m,other);
    if(m<res.m){res={m:m,at:i,dx:(i-1)%2===0?0:(v-(lo+hi)/2),dz:(i-1)%2===0?(v-(lo+hi)/2):0};}}
  return res;}
function lim(){var T=L.length-1,full=L[T][0]&&L[T][1]&&L[T][2];return full?T:T-1;}
function canPull(i){return i<lim();}
function vmax(i,k){var f=F[i]?F[i][k]:.5,load=(L.length-i)/L.length;return 1.45-f*.85-load*.25;}
/* 투영: 돌림(yaw) · 내려다봄(P) */
function pr(x,y,z){var c=Math.cos(yaw),s=Math.sin(yaw),xr=x*c-z*s,zr=x*s+z*c;var a=sway();x=xr;var yy=y;
  return {X:X0+(xr+a.x*yy)*S,Y:Y0-yy*S*cP+zr*S*sP,d:zr*cP+yy*sP};}
var SW={x:0,t:0};function sway(){return SW;}
function size(){var r=bd.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+'px';cv.style.height=H+'px';}
function geo(){var n=L.length+1.5,needH=n*BH*cP+4.3*sP+1.2;S=Math.min((W-36)/4.6,(H-70)/needH,44);X0=W/2;Y0=H-34-2.1*sP*S;}
function sh(c,k){var n=parseInt(c.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;r=Math.max(0,Math.min(255,r+k));g=Math.max(0,Math.min(255,g+k));b=Math.max(0,Math.min(255,b+k));return 'rgb('+r+','+g+','+b+')';}
/* 상자 하나 그리기(보이는 면만) · 끝면엔 나이테 · 긴 면엔 나뭇결 */
function box(c,ax,C,hi,keep){var hx=ax.x?BL/2:.5,hz=ax.z?BL/2:.5,hy=BH/2,cy=Math.cos(yaw),sy=Math.sin(yaw);
  var V=function(dx,dy,dz){return pr(c.x+dx,c.y+dy,c.z+dz);};
  var faces=[{n:[0,1,0],p:[[-hx,hy,-hz],[hx,hy,-hz],[hx,hy,hz],[-hx,hy,hz]],k:26,t:'top'},
    {n:[1,0,0],p:[[hx,-hy,-hz],[hx,-hy,hz],[hx,hy,hz],[hx,hy,-hz]],k:-30,t:ax.x?'end':'side'},{n:[-1,0,0],p:[[-hx,-hy,hz],[-hx,-hy,-hz],[-hx,hy,-hz],[-hx,hy,hz]],k:-30,t:ax.x?'end':'side'},
    {n:[0,0,1],p:[[-hx,-hy,hz],[hx,-hy,hz],[hx,hy,hz],[-hx,hy,hz]],k:-12,t:ax.z?'end':'side'},{n:[0,0,-1],p:[[hx,-hy,-hz],[-hx,-hy,-hz],[-hx,hy,-hz],[hx,hy,-hz]],k:-12,t:ax.z?'end':'side'}];
  var out=[];faces.forEach(function(f){var nzr=f.n[0]*sy+f.n[2]*cy;if(f.t!=='top'&&nzr<=0.02)return;var q=f.p.map(function(p){return V(p[0],p[1],p[2]);});
    var lit=f.t==='top'?26:(f.n[0]*cy-f.n[2]*sy)>0?-38:-14;cx.fillStyle=sh(C,lit+(hi?30:0));cx.beginPath();q.forEach(function(p,i){i?cx.lineTo(p.X,p.Y):cx.moveTo(p.X,p.Y);});cx.closePath();cx.fill();
    cx.strokeStyle=hi?'#FFF6C8':'rgba(60,35,15,.5)';cx.lineWidth=hi?2:1;cx.stroke();
    cx.save();cx.clip();cx.strokeStyle='rgba(70,40,15,.18)';cx.lineWidth=1;cx.beginPath();
    if(f.t==='end'){var m={X:(q[0].X+q[2].X)/2,Y:(q[0].Y+q[2].Y)/2},r=Math.hypot(q[0].X-q[1].X,q[0].Y-q[1].Y);cx.ellipse(m.X,m.Y,r*.18,r*.12,0,0,6.3);cx.moveTo(m.X+r*.34,m.Y);cx.ellipse(m.X,m.Y,r*.34,r*.22,0,0,6.3);}
    else{for(var g=1;g<3;g++){var a=lerp(q[0],q[3],g/3),b=lerp(q[1],q[2],g/3);cx.moveTo(a.X,a.Y);cx.quadraticCurveTo((a.X+b.X)/2,(a.Y+b.Y)/2+(g%2?1.5:-1.5),b.X,b.Y);}}
    cx.stroke();cx.restore();out.push(q);});
  return out;}
function lerp(a,b,u){return {X:a.X+(b.X-a.X)*u,Y:a.Y+(b.Y-a.Y)*u};}
/* 장면 */
var FLAG=['#E8574B','#F2B632','#4DAA6B','#3F7FD6','#F08A3C','#9B6BD3'];
function room(){var g=cx.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFF3DC');g.addColorStop(1,'#FBE3C0');cx.fillStyle=g;cx.fillRect(0,0,W,H);
  cx.fillStyle='rgba(255,255,255,.55)';for(var k=0;k<6;k++){cx.beginPath();cx.arc((k*97+40)%W,40+(k*53)%Math.max(60,H*.4),10+(k%3)*6,0,6.3);cx.fill();}
  var t=cx.createLinearGradient(0,H-40,0,H);t.addColorStop(0,'#A9693A');t.addColorStop(.15,'#C98A52');t.addColorStop(1,'#9A5C30');cx.fillStyle=t;cx.fillRect(0,H-40,W,40);
  cx.strokeStyle='rgba(80,40,15,.25)';cx.beginPath();for(var k=0;k<3;k++){cx.moveTo(0,H-30+k*10);cx.bezierCurveTo(W*.3,H-27+k*10,W*.7,H-33+k*10,W,H-30+k*10);}cx.stroke();}
function bunting(t){var y0=8,n=Math.ceil(W/26)+1;cx.strokeStyle='rgba(90,60,30,.5)';cx.lineWidth=1;cx.beginPath();cx.moveTo(0,y0);cx.quadraticCurveTo(W/2,y0+22,W,y0);cx.stroke();
  for(var k=0;k<n;k++){var x=k*26+6,u=x/W,y=y0+(1-Math.pow(2*u-1,2))*11,sw=Math.sin(t/600+k)*1.5;cx.fillStyle=FLAG[k%FLAG.length];cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+16,y+1);cx.bezierCurveTo(x+16+sw,y+18,x+sw,y+18,x,y);cx.closePath();cx.fill();}}
function pup(t,j){var x=W-24,y=H-3;cx.globalAlpha=1;cx.fillStyle='#000';cx.font='30px serif';cx.textAlign='center';cx.textBaseline='bottom';cx.fillText('🐶',x,y+(j?-6*Math.abs(Math.sin(t/90)):Math.sin(t/500)*1.5));
  if(j){cx.font='bold 15px sans-serif';cx.fillStyle='#B3261E';cx.fillText('멍!',x-6,y-34);}
  cx.fillStyle='#000';cx.font='28px serif';cx.fillText('🧒',22,y+Math.sin(t/430)*1.2);cx.textAlign='left';cx.textBaseline='alphabetic';}
function draw(t){cx.setTransform(DPR,0,0,DPR,0,0);cx.clearRect(0,0,W,H);room();bunting(t);
  if(fall){fall.forEach(function(b){cx.save();cx.translate(b.x,b.y);cx.rotate(b.a);flat(b);cx.restore();});pup(t,true);return;}
  geo();var M=margins(),risk=Math.max(0,.7-M.m);SW.x=(Math.sin(t/240)*(risk*.012+shake*.004));
  var sh0=pr(0,0,0);cx.fillStyle='rgba(60,30,10,.22)';cx.beginPath();cx.ellipse(sh0.X,sh0.Y+2,2.3*S,2.3*S*sP,0,0,6.3);cx.fill();
  polys=[];var c=Math.cos(yaw),s=Math.sin(yaw);
  for(var i=0;i<L.length;i++){var row=[];for(var k=0;k<3;k++){if(!L[i][k]||(fly&&fly.i===i&&fly.k===k))continue;var off=(drag&&drag.i===i&&drag.k===k)?drag.o:0,p=ctr(i,k,off);row.push({k:k,p:p,zr:p.x*s+p.z*c,hi:off!==0});}
    row.sort(function(a,b){return a.zr-b.zr;});row.forEach(function(r){var q=box(r.p,axis(i),PAL[(L[i][r.k]-1)%PAL.length],r.hi);polys.push({i:i,k:r.k,q:q});});}
  if(fly){var u=Math.min(1,(performance.now()-fly.t0)/500),e=1-Math.pow(1-u,3),a=fly.from,b=ctr(fly.i,fly.k);box({x:a.x+(b.x-a.x)*e,y:a.y+(b.y-a.y)*e+Math.sin(u*Math.PI)*1.6,z:a.z+(b.z-a.z)*e},axis(fly.i),PAL[(fly.c-1)%PAL.length],true);if(u>=1)fly=null;}
  if(drag&&drag.x0!=null){var q=ctr(drag.i,drag.k,drag.o),pp=pr(q.x,q.y+BH*.9,q.z),r2=Math.min(1.3,(drag.v||0)/vmax(drag.i,drag.k)),mw=70,mx=pp.X-mw/2,my=pp.Y-18;
    cx.fillStyle='rgba(255,255,255,.92)';cx.fillRect(mx-2,my-2,mw+4,10);cx.fillStyle=r2<.7?'#2E9E5B':r2<1?'#F08A3C':'#D6333F';cx.fillRect(mx,my,mw*Math.min(1,r2),6);cx.strokeStyle='rgba(0,0,0,.25)';cx.strokeRect(mx-2,my-2,mw+4,10);}
  if(demo){var dd=(Math.sin(t/420)+1)/2;drag={i:5,k:1,o:dd*1.4,demo:1};var q2=ctr(5,1,dd*1.4),fp=pr(q2.x+(5%2?0:1.4),q2.y,q2.z+(5%2?1.4:0)),f=$('finger');f.style.left=(fp.X-10)+'px';f.style.top=(fp.Y-10)+'px';}
  pup(t,shake>1.2||M.m<.3);}
function flat(b){var C=PAL[(b.c-1)%PAL.length];var g=cx.createLinearGradient(0,-b.h/2,0,b.h/2);g.addColorStop(0,sh(C,16));g.addColorStop(1,sh(C,-22));cx.fillStyle=g;cx.fillRect(-b.w/2,-b.h/2,b.w,b.h);cx.strokeStyle='rgba(60,35,15,.5)';cx.strokeRect(-b.w/2,-b.h/2,b.w,b.h);
  cx.fillStyle=sh(C,30);cx.beginPath();cx.moveTo(-b.w/2,-b.h/2);cx.lineTo(-b.w/2+b.h*.6,-b.h);cx.lineTo(b.w/2+b.h*.6,-b.h);cx.lineTo(b.w/2,-b.h/2);cx.closePath();cx.fill();cx.stroke();}
function loop(t){if(shake>0)shake*=.94;
  if(spin){var u=Math.min(1,(t-spin.t0)/350);yaw=spin.a+(spin.b-spin.a)*(1-Math.pow(1-u,3));if(u>=1)spin=null;}
  if(fall){var now=performance.now(),all=true;fall.forEach(function(b){var u=Math.max(0,Math.min(1,(now-fall.t0-b.d)/b.D));if(u<1)all=false;b.x=b.sx+(b.tx-b.sx)*(1-Math.pow(1-u,2));b.y=b.sy+(b.ty-b.sy)*u*u-Math.sin(u*Math.PI)*b.up;b.a=b.ta*u;});
    if(all&&!fall.done){fall.done=1;setTimeout(end,500);}}
  if(W<60||H<120)size();   /* 자리가 아직 안 펴졌으면 다시 재고, 그 장은 그리지 않음(운영-0102-43) */
  if(W>=60&&H>=120)draw(t);requestAnimationFrame(loop);}
/* 소리 */
var AC=null,SND=true;try{SND=localStorage.getItem('nori-tower-snd')!=='0';}catch(e){}
function ac(){if(!SND)return null;if(!AC){try{AC=new (window.AudioContext||window.webkitAudioContext)();}catch(e){}}if(AC&&AC.state==='suspended')AC.resume();return AC;}
function knock(f,v,d){var a=ac();if(!a)return;var t=a.currentTime,o=a.createOscillator(),g=a.createGain(),bq=a.createBiquadFilter();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+d);bq.type='bandpass';bq.frequency.value=f*1.6;bq.Q.value=3;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(bq);bq.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.02);}
function scrape(){var a=ac();if(!a)return;var t=a.currentTime,n=a.sampleRate*.06,b=a.createBuffer(1,n,a.sampleRate),c=b.getChannelData(0);for(var i=0;i<n;i++)c[i]=(Math.random()*2-1)*(1-i/n);var s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=900;f.Q.value=1.2;g.gain.value=.12;s.connect(f);f.connect(g);g.connect(a.destination);s.start(t);}
function crash(){for(var k=0;k<14;k++)(function(k){setTimeout(function(){knock(260+Math.random()*420,.22,.12+Math.random()*.1);},k*45+Math.random()*40);})(k);}
function tada(win){if(!ac())return;(win?[523,659,784,1047]:[392,349,330,262]).forEach(function(f,k){setTimeout(function(){knock(f,.18,.35);},k*150);});}
function paintSnd(){$('snd').textContent=SND?'소리 켬':'소리 끔';}
$('snd').onclick=function(){SND=!SND;try{localStorage.setItem('nori-tower-snd',SND?'1':'0');}catch(e){}paintSnd();if(SND)knock(520,.2,.12);};paintSnd();
/* 판 흐름 */
/* 가게 이름: 놀이판이 넣어 준 상호를 씀 · 받침에 맞춰 이/가 (총괄-1230-13 ⑥) */
function SN(){var e=document.querySelector('.shopN');return (e&&e.textContent.trim())||'다복';}
function SNi(){var n=SN(),c=n.charCodeAt(n.length-1)-44032;return n+(c>=0&&c<=11171&&c%28===0?'가':'이');}
function ga(n){return n==='나'?'내가':n===SN()?SNi():n==='친구'?'친구가':n+'이';}
function who(k){return mode==='cpu'?(k===0?'나':SN()):(k===0?'나':'친구');}
function ui(){$('bMe').textContent=cnt[0];$('bOp').textContent=cnt[1];$('scMe').classList.toggle('on',turn===0&&!over);$('scOp').classList.toggle('on',turn===1&&!over);
  $('scMe').firstChild.nodeValue='나 ';$('opN').textContent=mode==='cpu'?SN():'친구';
  $('chN').textContent='뺀 토막 '+(cnt[0]+cnt[1])+'개';var m=L.length?margins().m:9,c=$('chR');c.textContent=m>.6?'탑 튼튼':m>.3?'조금 흔들':'와르르 직전';c.className=m>.6?'':m>.3?'warn':'bad';}
function say(s){$('say').textContent=s;}
function toast(s){var e=$('toast');e.textContent=s;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(function(){e.classList.remove('on');},1700);}
function place(c,from){var T=L[L.length-1],i=L.length-1,k;if(T[0]&&T[1]&&T[2]){L.push([0,0,0]);F.push([fr(),fr(),fr()]);i++;}
  T=L[i];var order=[1,0,2];for(var n=0;n<3;n++){k=order[n];if(!T[k])break;}T[k]=c;F[i][k]=fr();fly={i:i,k:k,c:c,from:from,t0:performance.now()};}
/* 뺀 뒤: 받침이 모자라면 무너짐 · 아슬아슬하면 가끔 · 세게 빼면 더 */
function after(i,k,hard,who_,o){var c=L[i][k],from=ctr(i,k,o||0);L[i][k]=0;var M=margins();
  var p=M.m<0?1:Math.min(.9,(M.m<.3?(.3-M.m)*1.1:0)+(hard?.14:0)+.01);
  if(Math.random()<p){collapse(who_,M);return;}
  shake=hard?3:1;knock(hard?300:420,.3,.14);setTimeout(function(){knock(560,.25,.1);},480);cnt[who_]++;place(c,from);
  var M2=margins();if(M2.m<0){setTimeout(function(){collapse(who_,M2);},520);return;}
  turn=1-turn;ui();if(!hard&&M2.m<.3)toast('아슬아슬! 친구들이 숨죽여요 😮');else if(hard)toast('휴, 세게 뺐어요! 탑이 흔들려요');next();}
function next(){if(over)return;if(mode==='cpu'&&turn===1){say(SN()+' 차례 · 살살 빼는 중…');busy=true;setTimeout(cpu,800);}else{busy=false;say(who(turn)+' 차례 · 토막을 살살 밀어 빼요');}}
function collapse(k,M){over=true;busy=true;geo();var a=[],dir=(M&&(M.dx+M.dz))>=0?1:-1;var c=Math.cos(yaw),s=Math.sin(yaw);
  for(var i=0;i<L.length;i++)for(var q=0;q<3;q++)if(L[i][q]){var p=ctr(i,q),P2=pr(p.x,p.y,p.z),ax=axis(i),wd=Math.abs((ax.x*c-ax.z*s))*BL*S+S*.9;a.push({sx:P2.X,sy:P2.Y,x:P2.X,y:P2.Y,w:Math.max(S*1.1,wd*.72),h:BH*S,c:L[i][q],lv:i/L.length});}
  var w=a.length?a[0].w:S*2,h=BH*S,per=Math.max(3,Math.floor((W-8)/(S*1.9)));a.sort(function(p,q){return p.lv-q.lv;});
  a.forEach(function(b,n){var r=Math.floor(n/per),cc=n%per;var x=8+(W-16)*(cc+.5)/per+(Math.random()-.5)*S*.8+dir*S*.4*r;b.tx=Math.max(b.w/2,Math.min(W-b.w/2,x));b.ty=H-34-h*(r+.5)+Math.random()*3;b.ta=(Math.random()-.5)*(.15+.4*b.lv)+dir*.12*b.lv;b.d=(1-b.lv)*120+Math.random()*80;b.D=700+b.lv*500;b.up=20+b.lv*40;});
  fall=a;fall.t0=performance.now();fall.loser=k;say('와르르!');crash();}
function end(){var k=fall.loser,w=1-k;$('endTitle').textContent=k===0?(mode==='cpu'?SNi()+' 이겼어요':'친구가 이겼어요'):'내가 이겼어요!';
  $('endSub').innerHTML=ga(who(k))+' 탑을 무너뜨렸어요 · 탑 높이 '+L.length+'층<br>뺀 토막 나 '+cnt[0]+'번 · '+who(1)+' '+cnt[1]+'번';$('pEnd').classList.remove('hidden');ui();tada(mode==='cpu'?k===1:true);}
/* 다복: 빼고 나서 받침이 가장 넉넉한 토막 · 헐거운 것 먼저 · 가끔 아슬아슬하게 */
function cpu(){if(over)return;var list=[];for(var i=0;i<lim();i++)for(var k=0;k<3;k++){if(!L[i][k])continue;var v=L[i][k];L[i][k]=0;var m=margins().m;L[i][k]=v;list.push({i:i,k:k,m:m-F[i][k]*.08+Math.random()*.05});}
  list.sort(function(a,b){return b.m-a.m;});var best=list[Math.random()<.85?0:Math.min(list.length-1,1+Math.floor(Math.random()*3))];if(!best){collapse(1);return;}
  var dir=Math.random()<.5?-1:1,t0=performance.now(),D=1100,g=drag={i:best.i,k:best.k,o:0,cpu:1};
  /* 상대가 빼는 동안 화면을 만지면 drag 가 바뀌어 놀이가 멈추던 것 (261230) */
  (function st(t){if(drag!==g)return;var u=Math.min(1,(t-t0)/D);drag.o=dir*3.2*u*u;if(!drag.sc||t-drag.sc>120){drag.sc=t;scrape();}if(u<1){requestAnimationFrame(st);}else{var o=drag.o;drag=null;after(best.i,best.k,false,1,o);}})(t0);}
/* 손가락: 토막을 누르면 그 토막의 길이 방향으로 밀어 빼기 · 빈 곳을 옆으로 밀면 탑이 돎 */
function inPoly(x,y,q){var c=false;for(var i=0,j=q.length-1;i<q.length;j=i++){if(((q[i].Y>y)!==(q[j].Y>y))&&(x<(q[j].X-q[i].X)*(y-q[i].Y)/(q[j].Y-q[i].Y)+q[i].X))c=!c;}return c;}
function hit(x,y){for(var n=polys.length-1;n>=0;n--){var P_=polys[n];for(var f=0;f<P_.q.length;f++)if(inPoly(x,y,P_.q[f]))return P_;}return null;}
function pos(e){var r=cv.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
function axScreen(i){var a=axis(i),c=Math.cos(yaw),s=Math.sin(yaw);return {x:(a.x*c-a.z*s)*S,y:(a.x*s+a.z*c)*S*sP};}
cv.addEventListener('pointerdown',function(e){if(drag&&drag.cpu)return;if(drag&&drag.back)drag=null;if(over||!$('pIntro').classList.contains('hidden'))return;var p=pos(e),h=busy?null:hit(p.x,p.y);
  cv.setPointerCapture(e.pointerId);
  if(!h){drag={rot:1,x0:p.x,y0:yaw};return;}
  if(!canPull(h.i)){toast('맨 위 두 층은 뺄 수 없어요');drag={rot:1,x0:p.x,y0:yaw};return;}
  $('finger').classList.add('hidden');knock(700,.12,.05);drag={i:h.i,k:h.k,o:0,x0:p.x,y0p:p.y,t:performance.now(),v:0,ax:axScreen(h.i)};});
cv.addEventListener('pointermove',function(e){if(!drag||drag.demo)return;var p=pos(e);
  if(drag.rot){yaw=drag.y0+(p.x-drag.x0)*.012;return;}
  if(drag.x0==null)return;var now=performance.now(),a=drag.ax,len2=a.x*a.x+a.y*a.y,want=((p.x-drag.x0)*a.x+(p.y-drag.y0p)*a.y)/Math.max(1,len2);
  var f=F[drag.i][drag.k],no=drag.o+(want-drag.o)*(1-f*.45);var v=Math.abs(no-drag.o)*S/Math.max(8,now-drag.t);drag.v=drag.v*.6+v*.4;drag.t=now;
  if(Math.abs(no-drag.o)>.06&&(!drag.sc||now-drag.sc>90)){drag.sc=now;scrape();}drag.o=no;var vm=vmax(drag.i,drag.k);
  if(drag.v>vm){shake=Math.min(5,shake+.5);drag.over=(drag.over||0)+1;if(!drag.tt&&f>.6){drag.tt=1;toast('빡빡해요 · 더 살살!');knock(180,.15,.18);}}
  if(Math.abs(no)>3.1){var d=drag,hard=(d.over||0)>3;drag=null;after(d.i,d.k,hard,turn,d.o);}});
function up(){if(!drag)return;if(drag.rot){drag=null;return;}if(drag.x0!=null){var d=drag;drag={i:d.i,k:d.k,o:d.o,back:1};(function bk(){if(!drag||!drag.back)return;drag.o*=.7;if(Math.abs(drag.o)<.02){drag=null;return;}requestAnimationFrame(bk);})();}}
cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
function turnBy(d){if(fall)return;spin={a:yaw,b:yaw+d,t0:performance.now()};}
$('rotL').onclick=function(){turnBy(-Math.PI/4);};$('rotR').onclick=function(){turnBy(Math.PI/4);};
function start(m){demo=0;drag=null;$('finger').classList.add('hidden');mode=m;reset();$('pIntro').classList.add('hidden');$('pEnd').classList.add('hidden');next();}
$('btnStart').onclick=function(){start('cpu');};$('btnTwo').onclick=function(){start('two');};$('btnAgain').onclick=function(){start(mode);};
window.addEventListener('resize',size);size();reset();demo=1;$('finger').classList.remove('hidden');$('finger').style.animation='none';requestAnimationFrame(loop);
window.__tower={L:function(){return L;},state:function(){return {turn:turn,over:over,cnt:cnt.slice(),m:margins().m,n:L.length,yaw:yaw};},
  pick:function(i,k){var r=cv.getBoundingClientRect();for(var n=0;n<polys.length;n++)if(polys[n].i===i&&polys[n].k===k){for(var f=0;f<polys[n].q.length;f++){var q=polys[n].q[f],cxp=0,cyp=0;q.forEach(function(p){cxp+=p.X;cyp+=p.Y;});cxp/=4;cyp/=4;var h=hit(cxp,cyp);if(h&&h.i===i&&h.k===k)return {x:r.left+cxp,y:r.top+cyp,ax:axScreen(i)};}}return null;},
  margins:margins,setYaw:function(v){yaw=v;}};
})();
