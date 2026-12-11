/* ───────── 탁구 (261206 · 대표 「탁구 만들어 줄 수 있어?」 · 시안 v0.5 「좋아 · 올려 · 엄청 재밌어」 20시 32분) ─────────
   위에서 내려다본 초록 탁구대 · 나는 아래(파랑) · 상대는 위(빨강) · 손가락을 좌우로 밀면 채가 따라옴.
   친 공은 상대 쪽에 한 번 튀고(톡) 채로 · 서브는 내 쪽 한 번 › 상대 쪽 한 번 · 서브 두 번씩 번갈아 · 5점 먼저 낸 쪽이 바로 이김.
   잘 맞추면 반드시 들어감(049): 내가 친 공은 탁구대 가장자리 안쪽(0.15~0.85)에 떨어짐 · 가장자리에서 곧게 받으면 가운데로 조금 휨.
   사장님: BOSS.pong.err 받으러 갈 때 어긋나는 폭(판마다 그 안에서) · 오래 주고받을수록 조금씩 커짐 · 받은 공은 여기저기로(내 채와 먼 쪽을 더 자주).
   친구와: 폰 하나로 · 위쪽 반을 누르면 위 채(친구) · 아래쪽 반은 아래 채(나). */
var PG={TW:1,TH:1.7,PW:.24,PR:.022,BR:.022,GOAL:5,SP0:1.45,SPMAX:2.7}, Pg={}, pgraf=0;
function pgGeo(){ var bd=$('board'), w=bd.clientWidth, h=bd.clientHeight, S=Math.min(w/(PG.TW+.12),h/(PG.TH+.1)); return {w:w,h:h,S:S,ox:(w-PG.TW*S)/2,oy:(h-PG.TH*S)/2}; }
function pgStart(){ var bd=$('board'); bd.classList.add('pong'); bd.innerHTML='<canvas id="pgcv"></canvas><div class="pgmsg" id="pgmsg"></div>';
  var lv=BOSS.pong?BOSS.pong.err:[.035,.045]; Pg={gen:S.gen,me:.5,op:.5,tm:null,to:null,ball:{x:.5,y:0,vx:0,vy:0,z:0,live:false,last:'',arcs:[],ai:0},marks:[],
    serve:0,servN:0,rally:0,best:0,wait:0,pend:'',err:0,eb:(lv[0]+Math.random()*(lv[1]-lv[0]))*(1-((BOSS.cur||1.5)-1.5)*.15)};
  S.u='점'; S.sc=[0,0]; vs(null);
  $('act').innerHTML='<div class="bcstrip" id="pgstrip"><span>◀</span><b>손가락을 좌우로 밀어요</b><span>▶</span></div>';
  pgBind(bd); pgBind($('pgstrip'),true); pgFit(); pgPlace(); cancelAnimationFrame(pgraf); Pg.t0=0; pgraf=requestAnimationFrame(pgLoop);
  try{ new ResizeObserver(pgFit).observe(bd); }catch(e){} }
function pgFit(){ var c=$('pgcv'); if(!c) return; var G=pgGeo(), d=Math.min(devicePixelRatio||1,2); c.width=G.w*d; c.height=G.h*d; c.style.width=G.w+'px'; c.style.height=G.h+'px'; c.getContext('2d').setTransform(d,0,0,d,0,0); Pg.G=G; }
function pgBind(el,strip){ var mv=function(e){ if(S.over) return; var G=Pg.G||pgGeo(), r=$('board').getBoundingClientRect(), x=(e.clientX-r.left-G.ox)/G.S, top=!strip&&two()&&(e.clientY-r.top)<r.height/2; x=Math.max(PG.PW/2,Math.min(PG.TW-PG.PW/2,x)); if(top) Pg.to=x; else Pg.tm=x; NA.unpoint(); };
  el.addEventListener('pointerdown',function(e){ e.preventDefault(); mv(e); var top=!strip&&two()&&(e.clientY-$('board').getBoundingClientRect().top)<$('board').clientHeight/2; if(!Pg.ball.live&&!Pg.pend&&((Pg.serve===0&&!top)||(Pg.serve===1&&two()&&top))){ Pg.wait=0; pgServe(); } });
  el.addEventListener('pointermove',function(e){ if(e.pointerType==='mouse'||e.buttons||e.pressure>0) mv(e); }); el.style.touchAction='none'; }
function pgMsg(t){ var m=$('pgmsg'); if(!m) return; m.textContent=t||''; m.classList.toggle('on',!!t); }
function pgPlace(){ var b=Pg.ball; b.live=false; b.vx=0; b.vy=0; b.z=0; b.arcs=[]; Pg.rally=0;
  if(Pg.serve===0){ b.x=Pg.me; b.y=PG.TH-.11; Pg.wait=two()?0:900; vs(0); $('say').innerHTML='<b>내 서브</b> · 탁구대를 누르면 넘어가요'; if(!two()) Pg.wait=1100; }
  else { b.x=Pg.op; b.y=.11; Pg.wait=two()?0:800; vs(1); $('say').innerHTML='<b>'+esc(nm(1))+' 서브</b>'+(two()?' · 위쪽을 누르면 넘어가요':' · 받을 준비'); } }
function pgArcs(y0,dir,serve){ var A=[], ya=y0, TH=PG.TH; if(serve){ var b1=y0+dir*.32; A.push({a:ya,b:b1,h:.03}); ya=b1; }
  var b2=dir<0?TH*.22+Math.random()*TH*.12:TH*.78-Math.random()*TH*.12; A.push({a:ya,b:b2,h:serve?.045:.07}); A.push({a:b2,b:dir<0?.06:TH-.06,h:.035,last:true}); Pg.ball.arcs=A; Pg.ball.ai=0; }
function pgZ(){ var b=Pg.ball, A=b.arcs; if(!A.length) return 0; var c=A[b.ai];
  while(c&&!c.last&&((b.vy<0&&b.y<=c.b)||(b.vy>0&&b.y>=c.b))){ b.ai++; Pg.marks.push({x:b.x,y:c.b,t:1}); snd('tak',1); c=A[b.ai]; }
  if(!c) return 0; var t=(b.y-c.a)/(c.b-c.a); return c.last&&t>1?Math.max(0,.035*(1-(t-1)*3)):Math.max(0,4*c.h*t*(1-t)); }
function pgErr(){ var e=Pg.eb+.014*Math.min(Pg.rally,8); Pg.err=(Math.random()*2-1)*e*(Math.random()<.3?2:1); }
function pgServe(){ var b=Pg.ball; if(b.live) return; b.live=true; b.last=Pg.serve; var sp=PG.SP0; b.vy=Pg.serve===0?-sp:sp; b.vx=(Math.random()-.5)*(Pg.serve===0?.35:.45); pgArcs(b.y,b.vy<0?-1:1,true); pgErr(); snd('tik',.9); $('say').innerHTML='손가락을 좌우로 밀어 받아 넘겨요'; }
function pgHit(p){ var b=Pg.ball, px=p===0?Pg.me:Pg.op, off=(b.x-px)/(PG.PW/2), sp=Math.min(PG.SPMAX,Math.hypot(b.vx,b.vy)*1.06+.03), vx=off*1.05+b.vx*.25, dir=p===0?-1:1;
  var vy=dir*Math.sqrt(Math.max(.3,sp*sp-vx*vx)), t=Math.abs(PG.TH*.92/vy), land;
  if(p===1&&!two()){ var far=Pg.me<.5?.62+Math.random()*.26:.12+Math.random()*.26; land=Math.random()<.65?far:.18+Math.random()*.64; }
  else { land=b.x+vx*t; if(Math.abs(off)<.35) land+=(.5-b.x)*.45; land=Math.max(.15,Math.min(.85,land)); }
  b.vx=(land-b.x)/t; b.vy=dir*Math.sqrt(Math.max(.3,sp*sp-b.vx*b.vx)); b.last=p; pgArcs(b.y,dir,false); Pg.rally++; Pg.best=Math.max(Pg.best,Pg.rally);
  snd('tik',p===0||two()?1:.8); if(p===0) pgErr(); }
function pgPoint(w){ var g=S.gen, b=Pg.ball; b.live=false; S.sc[w]++; vs(null); snd(w===0?'flip':'thud',.35);
  Pg.servN++; if(Pg.servN>=2){ Pg.servN=0; Pg.serve=1-Pg.serve; }
  var a=S.sc[0], c=S.sc[1], done=a>=PG.GOAL||c>=PG.GOAL;  /* 5점 먼저 낸 쪽이 바로 이김 · 4:4 에서도 다음 1점으로 끝 (대표 261206 20:49) */
  fx(w===0?(two()?'아래 점수!':'내 점수!'):(two()?'위 점수!':nm(1)+' 점수'),w===0?40:30); $('say').innerHTML=(w===0?'<b>나</b>':'<em>'+esc(nm(1))+'</em>')+' 점수 · '+a+' : '+c+(!done&&a===PG.GOAL-1&&c===PG.GOAL-1?' · 다음 1점이면 끝':'');
  Pg.pend=done?'end':'place'; Pg.wait=done?900:700; }
function pgLoop(t){ if(Pg.gen!==S.gen) return; var dt=Math.min(.033,(t-(Pg.t0||t))/1000); Pg.t0=t; var b=Pg.ball, TH=PG.TH, MY=TH-.06, OY=.06;
  if(Pg.tm!=null) Pg.me+=(Pg.tm-Pg.me)*Math.min(1,dt*40);
  if(Pg.wait>0){ Pg.wait-=dt*1000; if(Pg.wait<=0){ Pg.wait=0; if(Pg.pend==='end'){ Pg.pend=''; pgEnd(); return; } else if(Pg.pend==='place'){ Pg.pend=''; pgPlace(); } else if(!b.live&&!(two()&&Pg.serve===1)) pgServe(); } }
  if(!b.live&&!Pg.pend){ b.x=Pg.serve===0?Pg.me:Pg.op; }
  if(two()){ if(Pg.to!=null) Pg.op+=(Pg.to-Pg.op)*Math.min(1,dt*40); }
  else { var tx=b.live&&b.vy<0?b.x+b.vx*Math.max(0,(b.y-OY)/Math.abs(b.vy))+Pg.err:.5+(b.x-.5)*.3; tx=Math.max(PG.PW/2,Math.min(PG.TW-PG.PW/2,tx)); var spd=1.6*dt; Pg.op+=Math.max(-spd,Math.min(spd,tx-Pg.op)); }
  Pg.marks.forEach(function(m){ m.t-=dt*1.6; }); Pg.marks=Pg.marks.filter(function(m){ return m.t>0; });
  if(b.live){ b.x+=b.vx*dt; b.y+=b.vy*dt; b.z=pgZ();
    if(b.x<-.08||b.x>PG.TW+.08) pgPoint(b.last===0?1:0);
    else if(b.vy>0&&b.y>=MY-PG.PR&&b.y<=MY+PG.PR*2&&Math.abs(b.x-Pg.me)<=PG.PW/2+PG.BR) pgHit(0);
    else if(b.vy<0&&b.y<=OY+PG.PR&&b.y>=OY-PG.PR*2&&Math.abs(b.x-Pg.op)<=PG.PW/2+PG.BR) pgHit(1);
    else if(b.y>TH+.06) pgPoint(1); else if(b.y<-.06) pgPoint(0); }
  pgDraw(); pgraf=requestAnimationFrame(pgLoop); }
function pgDraw(){ var c=$('pgcv'); if(!c||!Pg.G) return; var G=Pg.G, S2=G.S, x=c.getContext('2d'), X=function(v){ return G.ox+v*S2; }, Y=function(v){ return G.oy+v*S2; }, TW=PG.TW, TH=PG.TH, b=Pg.ball;
  x.clearRect(0,0,G.w,G.h); x.fillStyle='#1F6B4E'; x.fillRect(X(0),Y(0),TW*S2,TH*S2);
  x.strokeStyle='rgba(255,255,255,.9)'; x.lineWidth=Math.max(2,S2*.008); x.strokeRect(X(0),Y(0),TW*S2,TH*S2); x.lineWidth=Math.max(1,S2*.004); x.beginPath(); x.moveTo(X(TW/2),Y(0)); x.lineTo(X(TW/2),Y(TH)); x.stroke();
  x.fillStyle='#EDEDED'; x.fillRect(X(-.04),Y(TH/2)-S2*.008,(TW+.08)*S2,S2*.016);
  function pad(px,py,col){ x.fillStyle=col; var w=PG.PW*S2, h=Math.max(10,PG.PR*2*S2), l=X(px)-w/2, t=Y(py)-h/2; x.beginPath(); if(x.roundRect) x.roundRect(l,t,w,h,h/2); else x.rect(l,t,w,h); x.fill(); x.strokeStyle='#FFFFFF'; x.lineWidth=Math.max(2.5,S2*.008); x.stroke(); }   /* 261211 대표 「채가 탁구대 색에 섞여 안 보여」 › 밝은 색 · 흰 테두리 */
  pad(Pg.op,.06,'#FF8A1F'); pad(Pg.me,TH-.06,'#FFD23F');   /* 상대 주황 · 나 노랑 */
  Pg.marks.forEach(function(m){ x.strokeStyle='rgba(255,255,255,'+(m.t*.7)+')'; x.lineWidth=2; x.beginPath(); x.arc(X(m.x),Y(m.y),(PG.BR+(1-m.t)*.03)*S2,0,7); x.stroke(); });
  var z=b.live?b.z:0; x.fillStyle='rgba(0,0,0,'+(.3-z*1.2)+')'; x.beginPath(); x.ellipse(X(b.x),Y(b.y),PG.BR*S2*(1-z*.8),PG.BR*S2*.7*(1-z*.8),0,0,7); x.fill();
  x.fillStyle='#FFFFFF'; x.beginPath(); x.arc(X(b.x),Y(b.y)-z*S2*.8,PG.BR*S2*(1+z*2),0,7); x.fill(); }
function pgEnd(){ cancelAnimationFrame(pgraf); var a=S.sc[0], c=S.sc[1], meWin=a>c, o=two()?'친구':nm(1), det='나 '+a+'점 · '+o+' '+c+'점 · 가장 길게 주고받은 공 '+Pg.best+'번';
  $('say').innerHTML=(meWin?'<b>내가 이겼다!</b>':'<em>'+esc(o)+' 이겼다</em>')+' · '+a+' : '+c; finish(meWin,a,c,det); }
