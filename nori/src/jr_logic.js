/* ───────── 줄넘기 (261208 · 대표 「줄넘기」 › 시안 v0.5 · 15시 5분 「올려」) ─────────
   옆에서 본 학교 운동장 · 나(남자 아이 · 파랑 · 왼쪽)와 사장님(여자 아이 · 빨강 · 오른쪽)이 나란히 같은 빠르기로 동시에 뜀 · 먼저 걸리는 쪽이 짐.
   줄은 발뒤꿈치 뒤 땅에서 시작 · 「시작」을 눌러야 돎(첫 발밑까지 한 바퀴 틈) · 줄이 발 앞에서 초록 + 「띵」 + 발밑 「지금!」일 때 「폴짝!」.
   빠르기 다섯 단계(20 · 30 · 40 · 50) · 두 번 빠르게 누르면 쌩쌩이 · 걸리면 일찍 · 늦게를 알려 줌 · 양쪽 뒤에서 친구가 하나 · 둘 … 세어 줌.
   사장님: BOSS.rope.target 넘다가 걸릴 수(최소 · 최대) · 사장님이 먼저 걸리면 나는 걸릴 때까지 계속 뛰어 기록을 늘림.
   친구와: 폰 하나로 · 아래 단추 왼쪽은 나 · 오른쪽은 친구 · 먼저 걸리는 쪽이 짐(그 자리에서 끝). */
var jrStart=(function(){
var X=null, W=0,H=0, raf=0, G=null, fxT='', fxA=0, fxC='#1E4A76';
var BLUE='#2F64E0', RED='#D6333F';
var AIR=.42, AIR2=.66, SSP=.31, WIN0=.34, WIN1=.08;
var TIER=[[0,'천천히'],[20,'보통'],[30,'빠르게'],[40,'아주 빠르게'],[50,'가장 빠르게']];
function tier(n){ var k=0; for(var i=0;i<TIER.length;i++) if(n>=TIER[i][0]) k=i; return k; }
function period(){ var n=G.turns; return n<20?1.1-n*.009:(n<50?[0,.8,.67,.57][tier(n)]:Math.max(.4,.5-(n-50)*.007)); }
function win0(){ return Math.min(WIN0,period()*.38); }
function ttFeet(th){ var w=2*Math.PI/period(), d=((Math.PI-(th%(2*Math.PI)))+2*Math.PI)%(2*Math.PI); return d/w; }
function height(j){ if(!j) return 0; var x=j.t/j.T; return Math.max(0,4*x*(1-x)); }
function mkP(){ return {cnt:0,th:Math.PI+.05,jump:null,dead:false,landT:-9,beeped:false,tapT:0,cheerT:0}; }
function fx2(t,c){ fxT=t; fxC=c||'#1E4A76'; fxA=1; }
function say(h){ $('say').innerHTML=h; }
function opName(){ return two()?'친구':shopName()+' 사장님'; }
function fit(){ var bd=$('board'), c=$('jrcv'); if(!c) return; var bw=bd.clientWidth, bh=bd.clientHeight, d=Math.min(devicePixelRatio||1,2);
  W=Math.min(bw,bh*.85); H=bh; c.width=W*d; c.height=H*d; c.style.width=W+'px'; c.style.height=H+'px'; c.style.left=((bw-W)/2)+'px'; X=c.getContext('2d'); X.setTransform(d,0,0,d,0,0); }
function lv(){ var b=(BOSS.rope&&BOSS.rope.target)||[15,40]; return Math.round(b[0]+Math.random()*(b[1]-b[0])); }
function newGame(){ G={gen:S.gen,st:'ready',t:0,turns:0,me:mkP(),op:mkP(),target:lv(),first:null}; S.sc=[0,0]; vs(null); acts(); say(two()?'둘 다 준비되면 <b>「시작」</b>을 누르세요':'준비되면 <b>「시작」</b>을 누르세요'); }
function acts(){ var a=$('act');
  if(G.st==='ready'){ a.innerHTML='<button type="button" class="jrbtn ready" id="jrgo">시작</button>'; $('jrgo').addEventListener('pointerdown',function(e){ e.preventDefault(); begin(); }); setTimeout(function(){ if(G&&G.st==='ready') NA.point($('jrgo'),'여길 누르세요'); },300); return; }
  if(two()){ a.innerHTML='<div class="jr2"><button type="button" class="jrbtn" id="jrme">나 폴짝!</button><button type="button" class="jrbtn op" id="jrop">친구 폴짝!</button></div>';
    $('jrme').addEventListener('pointerdown',function(e){ e.preventDefault(); press('me'); }); $('jrop').addEventListener('pointerdown',function(e){ e.preventDefault(); press('op'); }); }
  else { a.innerHTML='<button type="button" class="jrbtn" id="jrme">폴짝!</button>'; $('jrme').addEventListener('pointerdown',function(e){ e.preventDefault(); press('me'); }); } }
function begin(){ if(!G||G.st!=='ready') return; NA.unpoint(); G.st='go'; G.t=0; acts(); fx2('하나 넘어갑니다~'); say('줄이 뒤에서 머리 위로 넘어와요 · <b>초록</b>이 되면 「폴짝!」'); }
function press(who){ if(!G||G.gen!==S.gen) return; if(G.st==='ready'){ begin(); return; } if(G.st!=='go') return; var p=G[who]; if(p.dead) return; var now=performance.now()/1000;
  if(p.jump&&!p.jump.ss&&p.jump.t<.16&&now-p.tapT<.3){ p.jump.ss=true; p.jump.T=AIR2; snd('glass',.35); p.tapT=0; return; }   // 두 번 빠르게 = 쌩쌩이
  p.tapT=now; if(p.jump) return; p.jump={t:0,T:AIR,ss:false,passes:0}; snd('putt',.15); }
function cpu(){ var p=G.op; if(p.jump||p.dead) return; var tt=ttFeet(p.th);
  if(p.cnt<G.target&&tt<AIR*.5+.01&&tt>AIR*.5-.04) p.jump={t:0,T:AIR,ss:false,passes:0}; }
function human(who){ return who==='me'||two(); }
function stepP(p,dt,who){ var j=p.jump, w=2*Math.PI/period(); if(j&&j.ss) w=2*Math.PI/SSP;
  var prev=p.th; p.th+=w*dt;
  if(human(who)&&!j&&!p.beeped&&ttFeet(p.th)<win0()){ p.beeped=true; if(who==='me') snd('beep',1); }
  if(j){ j.t+=dt; if(j.t>=j.T){ p.landT=G.t; if(j.ss&&j.passes>=2&&human(who)) fx2('쌩쌩이!','#2E7D46'); p.jump=null; } }
  var k0=Math.floor((prev-Math.PI)/(2*Math.PI)), k1=Math.floor((p.th-Math.PI)/(2*Math.PI));
  if(k1>k0){ p.beeped=false; if(who==='me') snd('tak',1);
    if(height(p.jump)>.2){ p.cnt++; p.cheerT=performance.now()/1000+.45; if(p.jump) p.jump.passes++; if(who==='me'&&TIER.some(function(x){ return x[0]===p.cnt&&x[0]>0; })) fx2('더 빨라져요!','#C0392B'); S.sc=[G.me.cnt,G.op.cnt]; vs(null); }
    else caught(p,who); } }
function caught(p,who){ var late=!p.jump&&(G.t-p.landT>.3); p.dead=true; p.why=late?'조금 늦게 뛰었어요':'조금 일찍 뛰었어요'; snd('miss',.6); if(!G.first) G.first=who;
  if(who==='op'&&!two()){ if(!G.me.dead){ fx2(opName()+' 걸렸어요!','#2E7D46'); say('<b>이겼어요!</b> 계속 넘어서 기록을 늘려 봐요'); } return; }
  fx2('걸렸다!','#C0392B'); say(two()?'<b>'+(who==='me'?'나':'친구')+'</b>가 먼저 걸렸어요 · '+p.why:'내 기록 <b>'+p.cnt+'번</b> · '+p.why);
  G.st='end'; G.t=0; $('act').innerHTML=''; setTimeout(end,1400); }
function end(){ if(!G||G.gen!==S.gen) return; var a=G.me.cnt, b=G.op.cnt, win=G.first==='op';
  var det='나 '+a+'개 · '+opName()+' '+b+'개 · '+(win?opName()+'이 먼저 걸림':'내가 먼저 걸림 · '+G.me.why);
  finish(win,a,b,det); }
function step(dt){ G.t+=dt; if(G.st!=='go') return;
  var before=Math.floor((G.me.th-Math.PI)/(2*Math.PI));
  if(!G.op.dead){ if(!two()) cpu(); stepP(G.op,dt,'op'); }
  if(G.st==='go'&&!G.me.dead) stepP(G.me,dt,'me');
  if(Math.floor((G.me.th-Math.PI)/(2*Math.PI))>before) G.turns++; }
/* 그림 (시안 v0.5 그대로) */
function kid(x,y,h,shirt,mood,t,face){ // 옆에서 세어 주는 친구 · mood 1 환호 · -1 아이고 · 0 보통
  X.save(); X.translate(x,y+(mood>0?-Math.abs(Math.sin(t*12))*h*.06:0)); X.lineCap='round';
  X.strokeStyle='#24303C'; X.lineWidth=h*.1; X.beginPath(); X.moveTo(-h*.07,-h*.36); X.lineTo(-h*.08,0); X.moveTo(h*.07,-h*.36); X.lineTo(h*.08,0); X.stroke();
  X.fillStyle=shirt; rr(-h*.17,-h*.8,h*.34,h*.47,h*.08); X.fill();
  X.strokeStyle=shirt; X.lineWidth=h*.09; X.beginPath();
  if(mood>0){ X.moveTo(-h*.14,-h*.74); X.lineTo(-h*.3,-h*1.1); X.moveTo(h*.14,-h*.74); X.lineTo(h*.3,-h*1.1); }
  else if(mood<0){ X.moveTo(-h*.14,-h*.74); X.lineTo(-h*.06,-h*.92); X.moveTo(h*.14,-h*.74); X.lineTo(h*.06,-h*.92); }
  else { X.moveTo(-h*.14,-h*.74); X.lineTo(-h*.22,-h*.44); X.moveTo(h*.14,-h*.74); X.lineTo(h*.22,-h*.44); }
  X.stroke(); X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,-h*.92,h*.13,0,7); X.fill(); X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(0,-h*.96,h*.13,Math.PI,0); X.fill();
  if(face==='girl'){ X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(-h*.14,-h*.88,h*.05,0,7); X.arc(h*.14,-h*.88,h*.05,0,7); X.fill(); }
  X.restore(); }
function bubble(x,y,txt,col,below){ if(below){ X.font='900 '+Math.round(H*.03)+'px sans-serif'; const w=X.measureText(txt).width+H*.026, h=H*.046, bx=Math.min(Math.max(x,w/2+4),W-w/2-4);
    X.fillStyle='#fff'; rr(bx-w/2,y,w,h,h/2); X.fill(); X.beginPath(); X.moveTo(x-7,y+1); X.bezierCurveTo(x-3,y-10,x+3,y-10,x+7,y+1); X.fill();
    X.fillStyle=col||'#1E4A76'; X.textAlign='center'; X.textBaseline='middle'; X.fillText(txt,bx,y+h/2); X.textBaseline='alphabetic'; return; }
   X.font='900 '+Math.round(H*.032)+'px sans-serif'; const w=X.measureText(txt).width+H*.03, h=H*.05, bx=Math.min(Math.max(x,w/2+4),W-w/2-4);
  X.fillStyle='#fff'; rr(bx-w/2,y-h,w,h,h/2); X.fill(); X.beginPath(); X.moveTo(x-7,y-1); X.bezierCurveTo(x-3,y+11,x+3,y+11,x+7,y-1); X.fill();
  X.fillStyle=col||'#1E4A76'; X.textAlign='center'; X.textBaseline='middle'; X.fillText(txt,bx,y-h/2); X.textBaseline='alphabetic'; }

const T10=['','열','스물','서른','마흔','쉰','예순','일흔','여든','아흔'], T1=['','하나','둘','셋','넷','다섯','여섯','일곱','여덟','아홉'];
function count(n){ return n<100?T10[Math.floor(n/10)]+T1[n%10]:String(n); }   // 하나 · 둘 … 열하나 · 스물 · 서른 · 마흔 · 쉰
function rr(x,y,w,h,r){ X.beginPath(); if(X.roundRect) X.roundRect(x,y,w,h,r); else X.rect(x,y,w,h); }
function tag(x,y,txt,col){ X.font='900 '+Math.round(H*.027)+'px sans-serif'; const w=X.measureText(txt).width+H*.026, h=H*.042;
  X.fillStyle=col; rr(x-w/2,y-h,w,h,h/2); X.fill(); X.beginPath(); X.moveTo(x-6,y-1); X.bezierCurveTo(x-3,y+9,x+3,y+9,x+6,y-1); X.fill();
  X.fillStyle='#fff'; X.textAlign='center'; X.textBaseline='middle'; X.fillText(txt,x,y-h/2); X.textBaseline='alphabetic'; }
// 줄넘는 아이 하나 (옆에서 본 모습 · 오른쪽을 봄) · girl 이면 묶은 머리와 치마
function jumper(p,cx,gy,hh,col,girl,cue){ const j=p.jump, lift=p.dead?0:height(j)*hh*(j&&j.ss?.4:.27);
  const feet=gy-lift, hip=feet-hh*.42, sh=hip-hh*.34, hd=sh-hh*.13, hx=cx+hh*.12, hy=hip-hh*.02;
  const th=p.th, Rx=hh*.42, cyR=(hd-hh*.2+feet+hh*.04)/2, Ry=(feet+hh*.04-(hd-hh*.2))/2;
  const go=cue&&!p.dead&&G.st==='go'&&!j&&ttFeet(p.th)<win0()&&ttFeet(p.th)>WIN1;
  X.fillStyle='rgba(0,0,0,'+(.2-lift/hh*.3)+')'; X.beginPath(); X.ellipse(cx,gy+3,hh*.2*(1-lift/hh*.6),hh*.035,0,0,7); X.fill();
  const P=a=>[cx+Rx*Math.sin(a), cyR-Ry*Math.cos(a)];
  const rope=back=>{ if(p.dead){ X.strokeStyle='#7A3B1E'; X.lineWidth=3; X.beginPath(); X.moveTo(hx,hy); X.quadraticCurveTo(cx+hh*.3,feet+hh*.06,cx-hh*.05,feet+hh*.01); X.stroke(); return; }
    const a0=th-.75, a1=th+.75, p0=P(a0), p1=P(a1);
    X.strokeStyle=go?'#2E9E5B':(back?'rgba(122,59,30,.5)':'#7A3B1E'); X.lineWidth=go?6:(back?3:4); X.lineCap='round';
    X.beginPath(); X.moveTo(hx,hy); X.quadraticCurveTo((hx+p0[0])/2+(p0[1]-hy)*.15,(hy+p0[1])/2,p0[0],p0[1]); for(let a=a0;a<=a1;a+=.05){ const q=P(a); X.lineTo(q[0],q[1]); } X.quadraticCurveTo((hx+p1[0])/2,(hy+p1[1])/2,hx,hy); X.stroke(); };
  const behind=!p.dead&&Math.sin(th)<0;
  if(behind) rope(true);
  X.lineCap='round'; X.strokeStyle='#24303C'; X.lineWidth=hh*.075; const bend=j?Math.min(1,height(j)*1.5)*hh*.1:0;
  X.beginPath(); X.moveTo(cx,hip); X.lineTo(cx-bend*.6,hip+hh*.21-bend*.3); X.lineTo(cx,feet); X.stroke();
  X.fillStyle='#1F2933'; rr(cx-hh*.02,feet-hh*.03,hh*.11,hh*.035,4); X.fill();
  X.fillStyle=col; rr(cx-hh*.1,sh,hh*.2,hip-sh+hh*.03,hh*.05); X.fill();
  if(girl){ X.beginPath(); X.moveTo(cx-hh*.11,hip-hh*.04); X.lineTo(cx+hh*.11,hip-hh*.04); X.lineTo(cx+hh*.15,hip+hh*.09); X.lineTo(cx-hh*.15,hip+hh*.09); X.closePath(); X.fill(); }
  X.strokeStyle=col; X.lineWidth=hh*.065; X.beginPath(); X.moveTo(cx+hh*.02,sh+hh*.05);
  if(p.dead){ X.lineTo(cx+hh*.04,sh-hh*.06); X.lineTo(cx+hh*.02,hd+hh*.02); } else { X.lineTo(cx+hh*.06,hy-hh*.08); X.lineTo(hx,hy); } X.stroke();
  if(!p.dead){ X.fillStyle='#8B5A2B'; rr(hx-hh*.02,hy-hh*.05,hh*.04,hh*.1,3); X.fill(); }
  X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(cx,hd,hh*.085,0,7); X.fill(); X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(cx-hh*.01,hd-hh*.025,hh*.085,Math.PI*.95,Math.PI*1.95); X.fill();
  if(girl){ X.beginPath(); X.arc(cx-hh*.1,hd-hh*.02,hh*.04,0,7); X.fill(); X.fillStyle='#E8577A'; X.beginPath(); X.arc(cx-hh*.07,hd-hh*.06,hh*.022,0,7); X.fill(); }
  X.fillStyle='#1F2933'; X.beginPath(); X.arc(cx+hh*.045,hd-hh*.005,hh*.012,0,7); X.fill();
  if(!behind) rope(false);
  if(go){ X.fillStyle='#2E9E5B'; X.font='900 '+Math.round(H*.045)+'px sans-serif'; X.textAlign='center'; X.fillText('지금!',cx,gy+H*.06); }
  return hd-hh*.12; }
function draw(){ if(!X) return; if(!W) return; X.clearRect(0,0,W,H); const GY0=H*.5;
  X.fillStyle='#DCEFF8'; X.fillRect(0,0,W,GY0);
  X.fillStyle='#F3E7D3'; X.fillRect(W*.08,GY0-H*.18,W*.84,H*.18); X.fillStyle='#E4D3B7'; X.fillRect(W*.08,GY0-H*.18,W*.84,H*.022);
  X.fillStyle='#9FC3DA'; for(let r=0;r<2;r++) for(let c=0;c<7;c++) X.fillRect(W*(.12+c*.115),GY0-H*(.145-r*.065),W*.07,H*.035);
  X.fillStyle='#E4D3B7'; X.fillRect(W*.46,GY0-H*.225,W*.08,H*.05); X.fillStyle='#fff'; X.beginPath(); X.arc(W*.5,GY0-H*.2,H*.015,0,7); X.fill();
  [.05,.95].forEach(x=>{ X.fillStyle='#7A5A3A'; X.fillRect(W*x-W*.01,GY0-H*.09,W*.02,H*.09); X.fillStyle='#6DAE6B'; X.beginPath(); X.arc(W*x,GY0-H*.11,H*.045,0,7); X.fill(); });
  X.fillStyle='#D9B98A'; X.fillRect(0,GY0,W,H-GY0); X.fillStyle='#CFAE7E'; X.fillRect(0,GY0,W,4);
  X.strokeStyle='rgba(255,255,255,.75)'; X.lineWidth=2; X.beginPath(); X.ellipse(W/2,H*.9,W*.47,H*.05,0,0,7); X.stroke();
  X.setLineDash([6,8]); X.beginPath(); X.moveTo(W/2,GY0+H*.06); X.lineTo(W/2,H); X.stroke(); X.setLineDash([]);
  if(!G) return;
  const gy=H*.88, hh=Math.min(H*.32,W*.42), now=performance.now()/1000;
  [[G.me,W*.09,'#3BA370','boy'],[G.op,W*.91,'#F2B32C','girl']].forEach(([p,x,c,f])=>{ const ky=gy-H*.09, kh=hh*.48, m=p.dead?-1:(G.st==='go'&&p.cheerT>now?1:0);
    kid(x,ky,kh,c,m,now,f); const by=ky+H*.02;   // 말풍선은 친구 발 아래(이름표와 안 겹치게)
    const txt=G.st==='ready'?'준비~':(p.dead?'아이고!':(p.cnt?count(p.cnt)+'!':'하나 가자~')); bubble(Math.min(Math.max(x,W*.1),W*.9),by,txt,p.dead?'#C0392B':(p===G.me?BLUE:RED),true); });
  const t1=jumper(G.me,W*.27,gy,hh,BLUE,false,true), t2=jumper(G.op,W*.73,gy,hh,RED,true,two());
  tag(W*.27,t1,'나',BLUE); tag(W*.73,t2,two()?'친구':shopName()+' 사장님',RED);
  X.textAlign='center'; X.font='900 '+Math.round(H*.07)+'px sans-serif';
  X.fillStyle=BLUE; X.fillText(G.me.cnt,W*.27,H*.1); X.fillStyle=RED; X.fillText(G.op.cnt,W*.73,H*.1);
  X.font='700 '+Math.round(H*.024)+'px sans-serif'; X.fillStyle='#5F6670';
  X.fillText(G.st==='ready'?'준비':(tier(G.turns)+1)+'단계 '+TIER[tier(G.turns)][1],W/2,H*.165);
  if(G.op.dead){ X.fillStyle='#C0392B'; X.fillText('걸렸어요',W*.73,H*.14); }
  if(G.st==='ready'){ X.fillStyle='rgba(30,74,118,.92)'; const bw=W*.8,bh=H*.1; rr((W-bw)/2,H*.2,bw,bh,14); X.fill(); X.fillStyle='#fff'; X.font='900 '+Math.round(H*.032)+'px sans-serif'; X.fillText(two()?'둘 다 준비되면 「시작」':'준비되면 아래 「시작」',W/2,H*.2+bh*.62); }
  if(fxA>0&&fxT){ X.globalAlpha=Math.min(1,fxA*1.6); X.fillStyle=fxC; X.font='900 '+Math.round(H*.05)+'px sans-serif'; X.textAlign='center'; X.fillText(fxT,W/2,H*.25); X.globalAlpha=1; } }


var t0=0;
function loop(t){ if(!$('jrcv')) return; var dt=Math.min(.033,(t-(t0||t))/1000); t0=t; if(G&&G.gen===S.gen) step(dt); fxA=Math.max(0,fxA-dt*1.1); draw(); raf=requestAnimationFrame(loop); }
return function(){ var bd=$('board'); bd.classList.add('jr'); bd.innerHTML='<canvas id="jrcv"></canvas>'; S.u='개'; fit(); newGame();
  bd.querySelector('canvas').addEventListener('pointerdown',function(e){ e.preventDefault(); if(!G) return; if(G.st==='ready'){ begin(); return; } if(two()){ var r=this.getBoundingClientRect(); press(e.clientX-r.left<r.width/2?'me':'op'); } else press('me'); });
  cancelAnimationFrame(raf); t0=0; raf=requestAnimationFrame(loop);
  try{ new ResizeObserver(fit).observe(bd); }catch(e){}
  window.__jr={get G(){ return G; },press:press,ttFeet:ttFeet}; };
})();
