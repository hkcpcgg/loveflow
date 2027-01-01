/* ───────── 승부차기 (261207 · 대표 「축구는 여럿이라 안 되고 페널티킥은 되겠다」 › 시안 v0.4 · 16시 「축구도 이대로 좋아 · 오케이」) ─────────
   정면에서 본 골대 · 우리 편(파랑)과 상대 편(빨강)이 한 사람씩 번갈아 참 · 찬 사람은 가운데 동그라미 줄에서 빠짐 · 같으면 한 사람씩 더.
   처음에 동전 던지기(앞 · 뒤 맞히면 우리 편 먼저) · 세 사람씩 / 다섯 사람씩.
   찰 때: 공을 누른 채 뒤(아래)로 당겼다 놓음 · 당긴 반대쪽으로 · 많이 당길수록 높이(발도 뒤로 빠졌다 나감) · 호루라기 「삑」 뒤에 참.
   막을 때: 왼쪽 · 가운데 · 오른쪽 가운데 공 오는 쪽을 누름 · 골키퍼는 노란 조끼 · 쉬는 골키퍼는 골라인 옆 바깥.
   사장님: BOSS.pk.react(공 보고 가는 비율) · save(같은 쪽으로 날아 막는 비율) · 위 구석은 못 막음(049 잘 차면 들어감).
   친구와: 폰 하나로 · 둘 다 공을 당겨 차고 · 막는 사람은 차기 전에 몰래 세 칸 가운데 하나를 눌러 둠(차는 순간 몸을 날림). */
var pkStart=(function(){
var X=null, W=0,H=0,OX=0, GX,GY,GW,GH, BX,BY,BR, raf=0, G=null, NK=5, FIRST='me', fxT='', fxC='#fff', fxA=0, down=false;
var BLUE='#2F64E0', RED='#D6333F', YEL='#F2C230', WALK=1.1, RUN=1.0;
function U(u){ return GX+(u+1)/2*GW; } function V(v){ return GY+GH-v*GH; }
function pkCol(u){ return u<-.33?-1:(u>.33?1:0); }
function goals(a){ return a.filter(function(x){ return x; }).length; }
function tn(t){ return t==='me'?(two()?'아래 편':'우리 편'):(two()?'친구 편':shopName()+' 편'); }
function lv(){ var b=BOSS.pk||{react:[.12,.18],save:[.72,.78]}; return {react:b.react[0]+Math.random()*(b.react[1]-b.react[0]), save:b.save[0]+Math.random()*(b.save[1]-b.save[0])}; }
function fit(){ var bd=$('board'), c=$('pkcv'); if(!c) return; var bw=bd.clientWidth, bh=bd.clientHeight, d=Math.min(devicePixelRatio||1,2);
  W=Math.min(bw,bh*.66); H=bh; OX=(bw-W)/2; c.width=W*d; c.height=H*d; c.style.width=W+'px'; c.style.height=H+'px'; c.style.left=OX+'px'; X=c.getContext('2d'); X.setTransform(d,0,0,d,0,0);
  GW=W*.76; GH=GW*.36; GX=(W-GW)/2; GY=H*.13; BX=W/2; BY=H*.66; BR=Math.max(13,W*.05); }
function say(h){ $('say').innerHTML=h; }
function dots(){ var n=Math.max(G.me.length,G.op.length,G.n), f=function(a){ var h=''; for(var i=0;i<n;i++) h+='<i class="'+(a[i]===1?'g':(a[i]===0?'x':''))+'"></i>'; return h; };
  S.sc=[goals(G.me),goals(G.op)]; vs(G.st==='end'?null:(G.turn==='me'?0:1));
  var k=Math.min(G.me.length,G.op.length)+1;
  $('act').innerHTML='<div class="pkdots"><span class="a"><b>'+esc(tn('me'))+'</b><em>'+f(G.me)+'</em></span><span class="m">'+(k>G.n?'한 사람씩 더':k+'번째 / '+G.n)+'</span><span class="b"><b>'+esc(tn('op'))+'</b><em>'+f(G.op)+'</em></span></div>'; }
function mine(){ return G.turn==='me'||two(); }   /* 이번 공을 사람이 차는지 */
function setSay(){ if(G.st==='walk'){ say('<b>'+esc(tn(G.turn))+'</b> '+(G[G.turn].length+1)+'번째 선수가 나가요'); return; }
  if(G.turn==='me') say(two()?'<b>아래 편 차례</b> · 공을 누른 채 뒤(아래)로 당겼다 놓아요 · 친구는 막을 쪽을 몰래 눌러 둬요':'공을 누른 채 <b>뒤(아래)로 당겼다</b> 놓아요');
  else say(two()?'<b>친구 편 차례</b> · 친구가 공을 당겨 차요 · 나는 막을 쪽을 몰래 눌러 둬요':'<b>내가 골키퍼</b> · 공 오는 쪽(왼쪽 · 가운데 · 오른쪽)을 눌러요'); }
function fxs(t,c){ fxT=t; fxC=c||'#fff'; fxA=1; }
/* 동전 던지기 */
function coin(){ var bd=$('board'), o=document.createElement('div'); o.className='pkcoin'; o.id='pkcoin';
  o.innerHTML='<div class="cd"><b>동전 던지기</b><p id="pkcm">앞일까요, 뒤일까요?<br>맞히면 '+esc(tn('me'))+'이 먼저 차요.</p><div class="cn" id="pkcn">?</div>'
   +'<div class="pk2" id="pkn"><button type="button" data-n="3">세 사람씩</button><button type="button" data-n="5" class="on">다섯 사람씩</button></div>'
   +'<div class="pk2 big" id="pkab"><button type="button" data-c="앞">앞</button><button type="button" data-c="뒤">뒤</button></div><button type="button" class="pkgo" id="pkgo" hidden>시작</button></div>';
  bd.appendChild(o); NK=5;
  o.querySelectorAll('#pkn button').forEach(function(b){ b.onclick=function(){ o.querySelectorAll('#pkn button').forEach(function(x){ x.classList.toggle('on',x===b); }); NK=+b.getAttribute('data-n'); }; });
  o.querySelectorAll('#pkab button').forEach(function(b){ b.onclick=function(){ var pick=b.getAttribute('data-c'), got=Math.random()<.5?'앞':'뒤', c=$('pkcn'); $('pkab').hidden=true; $('pkn').hidden=true; c.classList.add('spin'); c.textContent=''; $('pkcm').textContent='「'+pick+'」 · 동전이 돌아요…'; snd('glass',.4);
    setTimeout(function(){ c.classList.remove('spin'); c.textContent=got; snd('ding',.4); FIRST=got===pick?'me':'op'; if(!$('pkcm')) return; $('pkcm').innerHTML=(got==='앞'?'앞이':'뒤가')+' 나왔어요!<br>'+(FIRST==='me'?'맞혔어요 · '+esc(tn('me'))+'이 먼저 차요':'못 맞혔어요 · '+esc(tn('op'))+'이 먼저 차요'); $('pkgo').hidden=false; },1300); }; });
  $('pkgo').onclick=function(){ o.remove(); go(); }; NA.unpoint(); say('동전을 던져 먼저 찰 편을 정해요'); }
function go(){ G={gen:S.gen,n:NK,first:FIRST,me:[],op:[],turn:FIRST,st:'walk',t:0,ball:null,keep:{c:0,p:0,who:FIRST==='me'?'op':'me'},res:0,dive:null,pull:null,banner:null,bt:0,L:lv(),saves:0}; dots(); setSay(); }
/* 차기 */
function aimOf(px,py){ var dx=BX-px, dy=py-BY; if(dy<12) return null; var D=BY-(GY+GH*.5); return {u:(dx/dy)*D/(GW/2), v:(Math.hypot(dx,dy)-30)/(H*.30), len:Math.hypot(dx,dy)}; }
function shootHuman(px,py){ var a=aimOf(px,py); if(!a||a.len<30){ say('공을 누른 채 <b>아래로 더 당겼다</b> 놓아요'); return; }
  var u=a.u+(Math.random()-.5)*.08, v=Math.max(.03,a.v+(Math.random()-.5)*.06), kc=null;
  if(G.turn==='me'&&!two()) kc=Math.random()<G.L.react?pkCol(u):[-1,-1,0,1,1][Math.floor(Math.random()*5)];
  kick(u,v,kc,G.turn==='me'?.62:.66); }
function shootCpu(){ var r=Math.random(), u, v;
  if(r<.1){ u=(Math.random()<.5?-1:1)*(1.05+Math.random()*.25); v=.2+Math.random()*.6; }
  else if(r<.16){ u=(Math.random()-.5)*1.6; v=1.08+Math.random()*.2; }
  else if(r<.26){ u=(Math.random()<.5?-1:1)*(.75+Math.random()*.18); v=.82+Math.random()*.12; }
  else { u=(Math.random()*2-1)*.9; v=.06+Math.random()*.62; }
  kick(u,v,null,.72); }
function kick(u,v,kc,T){ var who=G.turn; G.st='fly'; G.t=0; G.ball={u:u,v:v,T:T,who:who};
  if(kc!=null){ G.keep={c:kc,p:0,who:'op',go:.08}; } else { G.keep.who=who==='me'?'op':'me'; if(G.dive!=null){ G.keep.c=G.dive; G.keep.go=0; } else G.keep.go=99; }
  snd('thud',.8); }
function judge(){ var b=G.ball, k=G.keep, c=pkCol(b.u), off=Math.abs(b.u)>1.02||b.v>1.02, res, word='', human=b.who==='op'||two();
  if(off){ res=0; word=b.v>1.02?'골대 위로 넘어갔어요':'옆으로 빗나갔어요'; snd('miss',.6); }
  else { var corner=b.v>.8&&Math.abs(b.u)>.72, rate=(b.who==='me'&&!two())?G.L.save:.85, reach=k.c===c&&k.p>.5&&!corner&&(c===0?b.v<.92:Math.abs(b.u)<.98)&&Math.random()<rate;
    if(reach){ res=0; word='save'; snd('slap',.7); } else { res=1; snd('flip',.8); } }
  G[b.who].push(res); G.res=res; G.save=word==='save'; if(G.save&&b.who==='op') G.saves++; G.st='res'; G.t=0; dots();
  var who=esc(tn(b.who));
  if(res){ fxs(b.who==='me'||two()?'골인!':'골인', b.who==='me'||two()?'#fff':'#FFD7DA'); say('<b>'+who+'</b> 골인!'); }
  else if(G.save){ fxs('막았다!',b.who==='op'||two()?'#fff':'#FFD7DA'); say('<b>'+esc(tn(b.who==='me'?'op':'me'))+'</b> 골키퍼가 막았어요'); }
  else say('<b>'+who+'</b> · '+word); }
function over(){ var a=goals(G.me), b=goals(G.op), nm2=G.me.length, no=G.op.length, N=G.n;
  if(nm2<=N&&no<=N){ if(a+(N-nm2)<b||b+(N-no)<a) return true; if(nm2===N&&no===N) return a!==b; return false; }
  return nm2===no&&a!==b; }
function next(){ G.dive=null; G.pull=null;
  if(over()){ end(); return; }
  var f=G.first, o=f==='me'?'op':'me'; G.turn=G[f].length>G[o].length?o:f;
  if(G.me.length===G.n&&G.op.length===G.n){ G.banner='같아요!\n한 사람씩 더 찹니다'; G.bt=0; }
  G.st='walk'; G.t=0; G.ball=null; G.keep={c:0,p:0,who:G.turn==='me'?'op':'me'}; dots(); setSay(); }
function end(){ G.st='end'; var a=goals(G.me), b=goals(G.op); dots();
  var det=tn('me')+' '+a+'골 · '+tn('op')+' '+b+'골'+(G.me.length>G.n?' · 한 사람씩 더 차서 갈림':'')+(two()?'':' · 내가 막은 공 '+G.saves+'개');
  say(a>b?'<b>'+esc(tn('me'))+'이 이겼다!</b> · '+a+' : '+b:'<em>'+esc(tn('op'))+'이 이겼다</em> · '+a+' : '+b);
  setTimeout(function(){ if(G&&G.gen===S.gen) finish(a>b,a,b,det); },900); }
/* 손가락 */
function pos(e){ var r=$('pkcv').getBoundingClientRect(); return {x:e.clientX-r.left,y:e.clientY-r.top}; }
function bind(){ var c=$('pkcv');
  c.addEventListener('pointerdown',function(e){ if(!G||G.gen!==S.gen) return; e.preventDefault(); NA.unpoint(); var p=pos(e), nearBall=Math.hypot(p.x-BX,p.y-BY)<BR*3.2;
    if(G.st==='aim'&&nearBall&&mine()){ down=true; G.pull=p; try{ c.setPointerCapture(e.pointerId); }catch(x){} return; }
    var keeperHuman=G.turn==='op'||two();
    if(keeperHuman&&G.dive==null&&(G.st==='aim'||G.st==='walk'||G.st==='run'||G.st==='fly')&&!(G.st==='aim'&&nearBall)){ var cc=p.x<W/3?-1:(p.x>W*2/3?1:0); G.dive=cc;
      if(G.st==='fly'||G.st==='run'){ G.keep.c=cc; G.keep.go=G.st==='fly'?G.t:0; }
      if(two()&&G.st!=='fly') say('막을 쪽을 정했어요 · 이제 <b>'+esc(tn(G.turn))+'</b>이 공을 당겨 차요'); return; }
    if(G.st==='aim'&&mine()) say('공을 눌러서 <b>뒤(아래)로 당겨요</b>'); });
  c.addEventListener('pointermove',function(e){ if(down) G.pull=pos(e); });
  function up(e){ if(!down) return; down=false; var p=pos(e); G.pull=null; if(G.st==='aim') shootHuman(p.x,p.y); }
  c.addEventListener('pointerup',up); c.addEventListener('pointercancel',function(){ down=false; if(G) G.pull=null; }); }
/* 움직임 */
var t0=0;
function loop(t){ if(!$('pkcv')) return; var dt=Math.min(.033,(t-(t0||t))/1000); t0=t;
  if(G&&G.gen===S.gen&&G.st!=='end'){ G.t+=dt; var k=G.keep;
    if(G.banner!=null){ G.bt+=dt; if(G.bt>1.9) G.banner=null; }
    if(G.st==='walk'&&G.t>WALK){ G.t=0; whistle(); if(mine()){ G.st='aim'; setSay(); } else { G.st='run'; } }
    else if(G.st==='run'&&G.t>RUN){ shootCpu(); }
    else if(G.st==='fly'){ if(G.t>=k.go) k.p=Math.min(1,k.p+dt/(k.who==='op'&&!two()?.32:.28)); if(G.t>=G.ball.T) judge(); }
    else if(G.st==='run'&&G.dive!=null) k.p=Math.min(1,k.p+dt/.28);
    else if(G.st==='res'){ if(G.save&&G.t>.5) k.p=Math.max(0,k.p-dt/.5); else if(!G.save&&k.go<90) k.p=Math.min(1,k.p+dt/.3); if(G.t>1.8) next(); } }
  fxA=Math.max(0,fxA-dt*.7); draw(); raf=requestAnimationFrame(loop); }
function whistle(){ try{ SND.whistle(.8); }catch(e){} }
/* 사람 그림 */
function rr(x,y,w,h,r){ X.beginPath(); if(X.roundRect) X.roundRect(x,y,w,h,r); else X.rect(x,y,w,h); }
function head(h){ X.fillStyle='#F2C9A0'; X.beginPath(); X.arc(0,-h*.9,h*.12,0,7); X.fill(); X.fillStyle='#2A2A2A'; X.beginPath(); X.arc(0,-h*.94,h*.12,Math.PI,0); X.fill(); }
// 골키퍼: 노란 조끼 · 팔은 편 색 · 흰 장갑 · 몸 날림 c(-1 0 1) · 진행 p · hold 공 안기
function keeper(fx0,fy,h,team,c,p,hold){ X.save(); const lift=c===0?-h*.12*Math.sin(p*Math.PI):-h*.18*p, sx=c*GW*.24*p;
  X.translate(fx0+sx,fy+lift-h*.4); X.rotate(c*1.05*p); X.translate(0,h*.4);
  X.fillStyle='#24303C'; X.fillRect(-h*.16,-h*.34,h*.12,h*.34); X.fillRect(h*.04,-h*.34,h*.12,h*.34);
  const up=hold?0:(c===0?p:p*.5), ay=hold?-h*.6:-h*.72-h*.3*up+h*.1*(1-up), ax=hold?h*.14:h*.42;
  X.strokeStyle=team; X.lineWidth=h*.1; X.lineCap='round'; X.beginPath(); X.moveTo(-h*.2,-h*.72); X.lineTo(-ax,ay); X.moveTo(h*.2,-h*.72); X.lineTo(ax,ay); X.stroke();
  X.fillStyle=YEL; rr(-h*.22,-h*.78,h*.44,h*.46,h*.08); X.fill(); X.fillStyle=team; X.fillRect(-h*.22,-h*.4,h*.44,h*.05);   // 조끼 아랫단은 편 색
  if(hold) ballAt(0,-h*.58,h*.13);
  X.fillStyle='#FFFFFF'; [-1,1].forEach(s=>{ X.beginPath(); X.arc(s*ax,ay,h*.07,0,7); X.fill(); });
  head(h); X.restore(); }
// 차는 선수: 팔은 몸에 붙여 앞뒤로 · run 걸음 박자 · back 뒤로 뺀 발(0~1) · kickP 차는 발(0~1) · joy 두 팔 들기
function kicker(x,y,h,colr,run,back,kickP,joy){ X.save(); X.translate(x,y); const sw=Math.sin(run*Math.PI*2)*.35;
  X.strokeStyle='#24303C'; X.lineCap='round'; X.lineWidth=h*.11;
  X.beginPath(); X.moveTo(-h*.06,-h*.36); X.lineTo(-h*.06+Math.sin(-sw)*h*.34,-h*.36+Math.cos(sw)*h*.34); X.stroke();      // 디딤발
  X.beginPath(); X.moveTo(h*.06,-h*.36);
  if(back>0){ X.lineTo(h*.06+h*.08*back,-h*.36+h*.34*(1-.75*back)); }                        // 뒤로 뺀 발(무릎을 접어 발이 올라감)
  else if(kickP>0){ const a=-.2+kickP*.9; X.lineTo(h*.06+Math.sin(a)*h*.2,-h*.36+h*.34-kickP*h*.3); }   // 앞으로 차올림
  else X.lineTo(h*.06+Math.sin(sw)*h*.34,-h*.36+Math.cos(sw)*h*.34);
  X.stroke();
  X.fillStyle=colr; rr(-h*.17,-h*.8,h*.34,h*.48,h*.08); X.fill();
  X.strokeStyle=colr; X.lineWidth=h*.09; X.beginPath();
  if(joy){ X.moveTo(-h*.14,-h*.74); X.lineTo(-h*.3,-h*1.12); X.moveTo(h*.14,-h*.74); X.lineTo(h*.3,-h*1.12); }
  else { const aw=back>0||kickP>0?.5:sw*.8; X.moveTo(-h*.14,-h*.72); X.lineTo(-h*.2-Math.sin(aw)*h*.08,-h*.42); X.moveTo(h*.14,-h*.72); X.lineTo(h*.2+Math.sin(aw)*h*.08,-h*.42); }
  X.stroke(); head(h); X.restore(); }
function ballAt(x,y,r){ X.fillStyle='#fff'; X.beginPath(); X.arc(x,y,r,0,7); X.fill(); X.fillStyle='#222';
  X.beginPath(); for(let i=0;i<5;i++){ const a=-Math.PI/2+i*Math.PI*2/5; X.lineTo(x+Math.cos(a)*r*.38,y+Math.sin(a)*r*.38); } X.fill(); X.strokeStyle='#222'; X.lineWidth=1; X.beginPath(); X.arc(x,y,r,0,7); X.stroke(); }


function draw(){ if(!X||!W) return; X.clearRect(0,0,W,H);
  X.fillStyle='#3E8E5A'; X.fillRect(0,0,W,H); X.fillStyle='#378252'; var s0=GY+GH, i, j; for(i=0;i<10;i+=2) X.fillRect(0,s0+i*(H-s0)/10,W,(H-s0)/10);
  X.fillStyle='#4A9A66'; X.fillRect(0,0,W,s0);
  X.strokeStyle='rgba(255,255,255,.85)'; X.lineWidth=2;
  X.beginPath(); X.moveTo(0,s0); X.lineTo(W,s0); X.stroke();
  X.beginPath(); X.moveTo(GX-W*.06,s0); X.lineTo(GX-W*.08,s0+H*.05); X.lineTo(GX+GW+W*.08,s0+H*.05); X.lineTo(GX+GW+W*.06,s0); X.stroke();
  var PB=BY+H*.08; X.beginPath(); X.moveTo(0,PB); X.lineTo(W,PB); X.stroke();
  var ra=Math.asin(Math.min(1,(PB-BY)/(W*.2))); X.beginPath(); X.arc(BX,BY,W*.2,ra,Math.PI-ra); X.stroke();
  X.fillStyle='#fff'; X.beginPath(); X.ellipse(BX,BY+BR*.9,5,2.5,0,0,7); X.fill();
  X.beginPath(); X.moveTo(0,H*.985); X.lineTo(W,H*.985); X.stroke(); X.beginPath(); X.arc(BX,H*.985,W*.22,Math.PI,0); X.stroke();
  var bul=null; if(G&&G.st==='res'&&G.res===1&&G.t<.9) bul={x:U(G.ball.u),y:V(G.ball.v),a:(1-G.t/.9)};
  X.fillStyle='rgba(255,255,255,.14)'; X.fillRect(GX,GY,GW,GH); X.strokeStyle='rgba(255,255,255,.38)'; X.lineWidth=1;
  function nx(x,y){ if(!bul) return [x,y]; var d=Math.hypot(x-bul.x,y-bul.y), r=GW*.25; if(d>r) return [x,y]; var f=(1-d/r)*bul.a*Math.sin(G.t*22)*6; return [x+(x-bul.x)/(d||1)*f,y+(y-bul.y)/(d||1)*f]; }
  for(i=1;i<14;i++){ X.beginPath(); for(j=0;j<=10;j++){ var p=nx(GX+GW*i/14,GY+GH*j/10); j?X.lineTo(p[0],p[1]):X.moveTo(p[0],p[1]); } X.stroke(); }
  for(i=1;i<5;i++){ X.beginPath(); for(j=0;j<=14;j++){ var q=nx(GX+GW*j/14,GY+GH*i/5); j?X.lineTo(q[0],q[1]):X.moveTo(q[0],q[1]); } X.stroke(); }
  X.strokeStyle='#fff'; X.lineWidth=Math.max(5,W*.016); X.lineCap='butt'; X.beginPath(); X.moveTo(GX,s0); X.lineTo(GX,GY); X.lineTo(GX+GW,GY); X.lineTo(GX+GW,s0); X.stroke();
  var kh=GH*.82, lh=H*.075, cy=H*.93;
  if(!G){ for(i=0;i<5;i++){ kicker(BX-W*.04-i*lh*.42,cy,lh,BLUE,0,0,0,false); kicker(BX+W*.04+i*lh*.42,cy,lh,RED,0,0,0,false); } keeper(U(0),V(0),kh,RED,0,0,false); keeper(GX/2,s0,kh*.55,BLUE,0,0,false); ballAt(BX,BY,BR); return; }
  var keeperHuman=G.turn==='op'||two();
  if(keeperHuman&&(G.st==='run'||G.st==='fly'||G.st==='walk'||G.st==='aim')&&G.dive==null){ X.fillStyle='rgba(255,255,255,.8)'; X.font='700 '+Math.round(W*.042)+'px sans-serif'; X.textAlign='center';
    ['왼쪽','가운데','오른쪽'].forEach(function(s,n){ X.fillText(s,W*(n*2+1)/6,s0+H*.11); });
    X.strokeStyle='rgba(255,255,255,.25)'; X.setLineDash([4,6]); [1,2].forEach(function(n){ X.beginPath(); X.moveTo(W*n/3,s0+H*.07); X.lineTo(W*n/3,PB-4); X.stroke(); }); X.setLineDash([]); }
  if(two()&&G.dive!=null&&G.st!=='fly'&&G.st!=='res'){ X.fillStyle='rgba(255,255,255,.85)'; X.font='700 '+Math.round(W*.04)+'px sans-serif'; X.textAlign='center'; X.fillText('막을 쪽 정함 ✓',W/2,s0+H*.11); }
  var act=G.st!=='end';
  function wait(team){ return Math.max(0,G.n-G[team].length-(act&&G.turn===team&&G.st!=='res'?1:0)); }
  var wm=wait('me'), wo=wait('op');
  for(i=0;i<wm;i++) kicker(BX-W*.04-i*lh*.42,cy,lh,BLUE,0,0,0,false);
  for(i=0;i<wo;i++) kicker(BX+W*.04+i*lh*.42,cy,lh,RED,0,0,0,false);
  var kTeam=G.keep.who==='me'?BLUE:RED, rest=G.keep.who==='me'?RED:BLUE, rx=G.keep.who==='me'?W-GX/2:GX/2;
  keeper(rx,s0,kh*.55,rest,0,0,false);
  var bx=BX,by=BY,br=BR, behind=false, held=false;
  if(G.ball&&(G.st==='fly'||G.st==='res')){ var b=G.ball, f=Math.min(1,G.t/b.T), e=1-(1-f)*(1-f), tx=U(b.u), ty=V(b.v);
    if(G.st==='res'){ var qq=Math.min(1,G.t/.5); if(G.res===1){ ty+=qq*GH*.08; } else if(G.save){ held=true; } else { ty-=qq*H*.05; tx+=(b.u>0?1:-1)*qq*W*.05; } }
    bx=BX+(tx-BX)*(G.st==='res'?1:e); by=BY+(ty-BY)*(G.st==='res'?1:e)-(G.st==='fly'?Math.sin(f*Math.PI)*H*.03:0); br=BR*(1-.55*(G.st==='res'?1:e)); behind=G.st==='res'&&G.res===1; }
  if(behind) ballAt(bx,by,br);
  var team=G.turn==='me'?BLUE:RED, side=G.turn==='me'?-1:1, spot={x:BX+side*W*.11,y:BY+BR*.9+H*.03}, home={x:BX+side*W*.04,y:cy};
  if(G.st==='walk'){ var w1=Math.min(1,G.t/WALK); kicker(home.x+(spot.x+side*W*.08-home.x)*w1,home.y+(spot.y+H*.04-home.y)*w1,lh+(H*.15-lh)*w1,team,G.t*1.4,0,0,false); }
  else if(G.st==='run'){ var w2=Math.min(1,G.t/RUN); kicker(spot.x+side*W*.08*(1-w2),spot.y+H*.04*(1-w2),H*.15,team,G.t*1.8,0,0,false); }
  else if(G.st==='aim'){ var back=0; if(G.pull){ var a0=aimOf(G.pull.x,G.pull.y); back=a0?Math.min(1,a0.len/(H*.3)):0; } kicker(spot.x,spot.y,H*.15,team,0,back,0,false); }
  else { kicker(spot.x,spot.y,H*.15,team,0,0,G.st==='fly'?Math.min(1,G.t/.12):0,G.st==='res'&&G.res===1&&G.t>.3); }
  if(held){ keeper(U(G.keep.c*.62),V(0),kh,kTeam,G.keep.c,G.keep.p,G.keep.p<.4); if(G.keep.p>=.4) ballAt(U(G.keep.c*.62)+G.keep.c*GW*.24*G.keep.p,V(0)-kh*.6,br); }
  else keeper(U(0),V(0),kh,kTeam,G.keep.c,(two()&&G.st!=='fly'&&G.st!=='res')?0:G.keep.p,false);
  if(!behind&&!held) ballAt(bx,by,br);
  if(G.st==='aim'&&G.pull){ var a=aimOf(G.pull.x,G.pull.y);
    X.strokeStyle='rgba(255,255,255,.55)'; X.lineWidth=3; X.beginPath(); X.moveTo(BX,BY); X.lineTo(G.pull.x,G.pull.y); X.stroke();
    if(a){ var gx=U(Math.max(-1.3,Math.min(1.3,a.u))), gy=V(Math.max(0,Math.min(1.3,a.v)));
      X.strokeStyle='rgba(255,255,255,.9)'; X.setLineDash([6,8]); X.beginPath(); X.moveTo(BX,BY); X.lineTo(gx,gy); X.stroke(); X.setLineDash([]);
      X.strokeStyle='#FFE58A'; X.lineWidth=3; X.beginPath(); X.arc(gx,gy,BR*.6,0,7); X.stroke(); } }
  else if(G.st==='aim'&&mine()){ var pa=(Math.sin(performance.now()/300)+1)/2; X.strokeStyle='rgba(255,255,255,'+(.3+.5*pa)+')'; X.lineWidth=3; X.beginPath(); X.arc(BX,BY,BR+6+pa*6,0,7); X.stroke();
    X.fillStyle='rgba(255,255,255,.92)'; X.font='700 '+Math.round(W*.04)+'px sans-serif'; X.textAlign='center'; X.fillText('공을 누른 채 아래로 당겨요',BX,BY-BR*1.8); }
  if(G.banner){ var ba=Math.min(1,G.bt*4,(1.9-G.bt)*4); X.globalAlpha=ba; X.fillStyle='rgba(30,74,118,.92)'; var bw=W*.84,bh=H*.13; rr((W-bw)/2,H*.42,bw,bh,16); X.fill();
    X.fillStyle='#fff'; X.textAlign='center'; X.font='900 '+Math.round(W*.065)+'px sans-serif'; var L=G.banner.split('\n'); X.fillText(L[0],W/2,H*.42+bh*.43); X.font='700 '+Math.round(W*.048)+'px sans-serif'; X.fillText(L[1]||'',W/2,H*.42+bh*.75); X.globalAlpha=1; }
  if(fxA>0&&fxT){ X.globalAlpha=Math.min(1,fxA*1.6); X.fillStyle=fxC; X.font='900 '+Math.round(W*.11)+'px sans-serif'; X.textAlign='center'; X.fillText(fxT,W/2,s0+H*.2); X.globalAlpha=1; } }
return function(){ var bd=$('board'); bd.classList.add('pk'); bd.innerHTML='<canvas id="pkcv"></canvas>'; G=null; down=false; S.u='골'; S.sc=[0,0]; vs(null);
  $('act').innerHTML='<div class="pkdots"><span class="m">동전을 던져 먼저 찰 편을 정해요</span></div>';
  fit(); bind(); cancelAnimationFrame(raf); t0=0; raf=requestAnimationFrame(loop); coin();
  try{ new ResizeObserver(fit).observe(bd); }catch(e){}
  window.__pk={get G(){ return G; },shootHuman:shootHuman,geo:function(){ return {BX:BX,BY:BY,OX:OX,W:W,H:H}; }}; };
})();
