/* ───────── 돌담 쌓기 (261211 시안 · 대표 20시 34분 「2 가」 · 블록 맞추기를 쏟아지는 놀이로 · 크게 바꾼 꼴) ─────────
   가로 6칸 · 세로 10칸 넓고 큰 칸 · 위에서 돌이 하나씩 내려옴 · 돌은 세 칸 일자 · 세 칸 꺾쇠 · 두 칸 · 한 칸(네 칸 조각 없음).
   아래 단추 ◀ ▶ 로 옮기고 ↻ 로 돌리고 ⬇ 로 바로 내림. 판을 톡: 돌 왼쪽이면 왼쪽 · 오른쪽이면 오른쪽 · 돌 위면 돌리기 · 아래로 쓸면 내림.
   가로 한 줄이 꽉 차면 사라짐(10점 · 한 번에 두 줄 넘게면 두 배) · 놓은 칸 하나에 1점 · 위에 다음 돌 보임.
   한 차례 = 1분 · 새 돌이 들어갈 자리가 없으면 그 자리에서 끝. 나 먼저 · 다음 사장님(친구) 같은 돌 차례 · 점수 높은 쪽이 이김(같으면 한 번 더).
   사장님: 돌마다 놓을 곳을 셈해(지우는 줄 · 빈 구멍 · 높이) 고름 · BOSS.blk.err 비율로 아무 곳 · 2.4배 빨리 보여 줌. */
var BM={C:6, R:10, TIME:60, FAST:2.4, CPU_DT:1.3, LINE:10, G0:.75, G1:.42,
  SH:[ {n:'일자',c:[[0,0],[1,0],[2,0]],w:3}, {n:'꺾쇠',c:[[0,0],[0,1],[1,1]],w:4}, {n:'두 칸',c:[[0,0],[1,0]],w:2}, {n:'한 칸',c:[[0,0]],w:1} ],
  COL:['#8C7B5C','#9A948C','#C2A274','#6F8090','#A3876A']}, Bm={}, bmraf=0;
function bmRot(c){ var r=c.map(function(q){ return [-q[1],q[0]]; }), mx=Math.min.apply(null,r.map(function(q){return q[0];})), my=Math.min.apply(null,r.map(function(q){return q[1];})); return r.map(function(q){ return [q[0]-mx,q[1]-my]; }); }
function bmSeq(n){ var t=0,i,o=[]; BM.SH.forEach(function(s){ t+=s.w; }); for(var k=0;k<n;k++){ var r=Math.random()*t; for(i=0;i<BM.SH.length;i++){ r-=BM.SH[i].w; if(r<0) break; } o.push({s:Math.min(i,BM.SH.length-1),c:BM.COL[Math.floor(Math.random()*BM.COL.length)]}); } return o; }
function bmGeo(){ var bd=$('board'), w=bd.clientWidth, h=bd.clientHeight, top=36, g=Math.floor(Math.min((w-16)/BM.C,(h-top-8)/BM.R)), gx=Math.round((w-g*BM.C)/2);
  return {w:w,h:h,top:top,g:g,gx:gx,gy:top}; }
function bmFits(c,ox,oy){ for(var i=0;i<c.length;i++){ var x=ox+c[i][0], y=oy+c[i][1]; if(x<0||x>=BM.C||y>=BM.R) return false; if(y>=0&&Bm.b[y][x]) return false; } return true; }
function bmStart(){ Bm={gen:S.gen,who:0,ph:'wait',sc:[0,0],tleft:[BM.TIME,BM.TIME],tip:0,seq:bmSeq(400),
    err:BOSS.blk?BOSS.blk.err[0]+Math.random()*(BOSS.blk.err[1]-BOSS.blk.err[0]):.32};
  Bm.err*=1-((BOSS.cur||1.5)-1.5)*.2; S.u='점'; S.sc=[0,0];
  var bd=$('board'); bd.classList.add('blk');
  bd.innerHTML='<div class="bmclk" id="bmclk">1:00</div><div class="bmnext" id="bmnext"></div><div id="bmgrid"></div>';
  bmBind(bd); vs(null); bmTurn(0);
  try{ var lw=bd.clientWidth, lh=bd.clientHeight; new ResizeObserver(function(){ if(S.over||!Bm.b||(bd.clientWidth===lw&&bd.clientHeight===lh)) return; lw=bd.clientWidth; lh=bd.clientHeight; bmLay(); }).observe(bd); }catch(e){} }
function bmBtns(on){ $('act').innerHTML='<div class="bmkeys"><button type="button" data-k="L" aria-label="왼쪽">◀<small>왼쪽</small></button><button type="button" data-k="R" aria-label="돌리기">↻<small>돌리기</small></button><button type="button" data-k="D" aria-label="내리기">⬇<small>내리기</small></button><button type="button" data-k="Rt" aria-label="오른쪽">▶<small>오른쪽</small></button></div>';
  [].forEach.call($('act').querySelectorAll('button'),function(b){ b.disabled=!on; b.addEventListener('pointerdown',function(e){ e.preventDefault(); bmKey(b.getAttribute('data-k')); }); }); }
function bmTurn(p){ var g=S.gen; Bm.who=p; Bm.ph='wait'; Bm.sc[p]=0; Bm.tleft[p]=BM.TIME; Bm.qi=0; Bm.cur=null; vs(p);
  Bm.b=[]; for(var y=0;y<BM.R;y++){ Bm.b.push([]); for(var x=0;x<BM.C;x++) Bm.b[y].push(''); }
  bmClock(); col(p===0?'l':'r',{pw:0,on:true});
  bmBtns(p===0||two());
  if(p===1&&two()){ $('say').innerHTML='<b>친구 차례</b> · 폰을 친구에게 넘겨 주세요 · 같은 돌 차례';
    $('act').innerHTML='<div class="sbrow"><button type="button" class="big" id="bmRdy">친구 · 준비됐어요</button></div>';
    $('bmRdy').addEventListener('click',function(){ bmBtns(true); bmGo(); }); bmLay(); return; }
  $('say').innerHTML= p===0 ? '<b>내 차례</b> · 내려오는 돌을 옮겨 가로 한 줄을 채워요' : '<em>'+esc(nm(1))+' 차례</em> · 지켜보세요 (빨리 보기)';
  bmLay(); setTimeout(function(){ if(g===S.gen) bmGo(); },p===0?600:1000); }
function bmSpawn(){ var q=Bm.seq[Bm.qi++%Bm.seq.length], c=BM.SH[q.s].c.map(function(v){ return v.slice(); }), w=0; c.forEach(function(v){ w=Math.max(w,v[0]+1); });
  Bm.cur={c:c,col:q.c,x:Math.floor((BM.C-w)/2),y:0}; Bm.fall=0;
  if(!bmFits(Bm.cur.c,Bm.cur.x,Bm.cur.y)){ Bm.cur=null; bmLay(); bmEnd('stuck'); return false; }
  Bm.plan=null; bmLay(); return true; }
function bmGo(){ var g=S.gen; Bm.ph='go'; Bm.last=performance.now(); Bm.cpuAt=Bm.last+500; if(!bmSpawn()) return;
  if(Bm.who===0&&Bm.tip<1){ Bm.tip++; var e=document.querySelector('#act .bmkeys button[data-k="D"]'); if(e) NA.point(e,'왼쪽 · 오른쪽 버튼으로 옮기고, 돌려서 내려요',.5,.5); setTimeout(function(){ NA.unpoint(); },3500); }
  cancelAnimationFrame(bmraf); (function lp(){ if(g!==S.gen||Bm.ph!=='go') return; var now=performance.now(), cpu=Bm.who===1&&!two(), k=cpu?BM.FAST:1, dt=Math.min(.05,(now-Bm.last)/1000)*k; Bm.last=now;
    Bm.tleft[Bm.who]-=dt; bmClock(); if(Bm.tleft[Bm.who]<=0){ bmEnd('time'); return; }
    if(cpu){ if(now>=Bm.cpuAt){ Bm.cpuAt=now+BM.CPU_DT*1000/BM.FAST*(.8+Math.random()*.4); bmCpu(); if(Bm.ph!=='go') return; } }
    else if(Bm.cur){ var gv=BM.G0+(BM.G1-BM.G0)*(1-Bm.tleft[Bm.who]/BM.TIME); Bm.fall+=dt; if(Bm.fall>=gv){ Bm.fall=0; bmDown(); if(Bm.ph!=='go') return; } }
    bmraf=requestAnimationFrame(lp); })(); }
function bmClock(){ var t=Math.max(0,Bm.tleft[Bm.who]), s=Math.ceil(t); $('bmclk').textContent=Math.floor(s/60)+':'+('0'+(s%60)).slice(-2); }
function bmLay(){ var G=bmGeo(), h='', cur={}, ghost={};
  if(Bm.cur){ Bm.cur.c.forEach(function(q){ cur[(Bm.cur.x+q[0])+'_'+(Bm.cur.y+q[1])]=1; });
    var gy=Bm.cur.y; while(bmFits(Bm.cur.c,Bm.cur.x,gy+1)) gy++; if(gy>Bm.cur.y) Bm.cur.c.forEach(function(q){ ghost[(Bm.cur.x+q[0])+'_'+(gy+q[1])]=1; }); }
  for(var y=0;y<BM.R;y++) for(var x=0;x<BM.C;x++){ var k=x+'_'+y, v=Bm.b[y][x], cls='bmc', bg='';
    if(v){ cls+=' on'; bg=v; } else if(cur[k]){ cls+=' on cur'; bg=Bm.cur.col; } else if(ghost[k]) cls+=' gh';
    h+='<i class="'+cls+'" id="bmc'+k+'" style="left:'+(G.gx+x*G.g+1)+'px;top:'+(G.gy+y*G.g+1)+'px;width:'+(G.g-2)+'px;height:'+(G.g-2)+'px'+(bg?';background:'+bg:'')+'"></i>'; }
  $('bmgrid').innerHTML=h;
  var nq=Bm.seq[Bm.qi%Bm.seq.length], nc=BM.SH[nq.s].c, s=Math.max(8,Math.min(10,Math.floor(G.g*.22))), nh='<b>다음</b><span style="position:relative;display:inline-block;width:'+(3*s)+'px;height:'+(2*s)+'px">';
  nc.forEach(function(q){ nh+='<i style="left:'+(q[0]*s)+'px;top:'+(q[1]*s)+'px;width:'+(s-2)+'px;height:'+(s-2)+'px;background:'+nq.c+'"></i>'; }); $('bmnext').innerHTML=nh+'</span>'; }
function bmMine(){ return Bm.ph==='go'&&(Bm.who===0||two())&&Bm.cur; }
function bmKey(k){ if(!bmMine()) return; NA.unpoint(); var c=Bm.cur;
  if(k==='L'&&bmFits(c.c,c.x-1,c.y)){ c.x--; snd('tak',.25); }
  else if(k==='Rt'&&bmFits(c.c,c.x+1,c.y)){ c.x++; snd('tak',.25); }
  else if(k==='R'){ var r=bmRot(c.c), kicks=[0,-1,1,-2]; for(var i=0;i<kicks.length;i++) if(bmFits(r,c.x+kicks[i],c.y)){ c.c=r; c.x+=kicks[i]; snd('tak',.3); break; } }
  else if(k==='D'){ while(bmFits(c.c,c.x,c.y+1)) c.y++; bmLock(); return; }
  bmLay(); }
function bmDown(){ var c=Bm.cur; if(!c) return; if(bmFits(c.c,c.x,c.y+1)){ c.y++; bmLay(); } else bmLock(); }
function bmBind(bd){ var st=null;
  function pt(e){ var r=bd.getBoundingClientRect(); return {x:e.clientX-r.left, y:e.clientY-r.top}; }
  bd.addEventListener('pointerdown',function(e){ if(!bmMine()) return; e.preventDefault(); st=pt(e); try{ bd.setPointerCapture(e.pointerId); }catch(x){} });
  function up(e){ if(!st) return; var a=st; st=null; if(!bmMine()) return; var P=pt(e), G=bmGeo(), c=Bm.cur;
    if(P.y-a.y>G.g*1.4&&Math.abs(P.y-a.y)>Math.abs(P.x-a.x)){ bmKey('D'); return; }   /* 아래로 쓸면 내림 */
    var xs=c.c.map(function(q){ return G.gx+(c.x+q[0]+.5)*G.g; }), lo=Math.min.apply(null,xs)-G.g*.5, hi=Math.max.apply(null,xs)+G.g*.5;
    if(a.x<lo) bmKey('L'); else if(a.x>hi) bmKey('Rt'); else bmKey('R'); }
  bd.addEventListener('pointerup',up); bd.addEventListener('pointercancel',function(){ st=null; }); bd.style.touchAction='none'; }
function bmLock(){ var c=Bm.cur, me=Bm.who; if(!c) return; Bm.cur=null; var over=false;
  c.c.forEach(function(q){ var y=c.y+q[1]; if(y<0){ over=true; return; } Bm.b[y][c.x+q[0]]=c.col; });
  var rows=[]; for(var y=0;y<BM.R;y++){ if(Bm.b[y].every(function(v){ return !!v; })) rows.push(y); }
  var n=rows.length, gain=c.c.length+n*BM.LINE*(n>=2?2:1), loud=me===0||two();
  if(n){ var flash=rows.slice(); rows.forEach(function(r){ Bm.b.splice(r,1); var e=[]; for(var i=0;i<BM.C;i++) e.push(''); Bm.b.unshift(e); });
    bmLay(); flash.forEach(function(r){ for(var i=0;i<BM.C;i++){ var e=$('bmc'+i+'_'+r); if(e) e.classList.add('pop'); } }); snd('flip',loud?.55:.3); fx(n>=2?n+'줄!':'한 줄!',n>=2?52:44); }
  else snd('putt',loud?.3:.15);
  Bm.sc[me]+=gain; S.sc=[Bm.sc[0],Bm.sc[1]]; vs(me); col(me===0?'l':'r',{pw:Math.min(1,Bm.sc[me]/200),on:true});
  if(loud) $('say').innerHTML='<b>+'+gain+'점</b>'+(n?' · '+n+'줄 지움':'')+' · 지금 '+Bm.sc[me]+'점';
  if(over){ bmLay(); bmEnd('stuck'); return; }
  bmSpawn(); }
/* 사장님: 돌림 넷 × 칸 자리마다 떨어뜨려 (지우는 줄 × 100 − 빈 구멍 × 12 − 높이 × 2 + 맞닿는 변) 으로 셈 · err 비율로 아무 곳 */
function bmCpu(){ var c=Bm.cur; if(!c) return; var all=[], best=null, r=c.c;
  for(var k=0;k<4;k++){ var w=0; r.forEach(function(q){ w=Math.max(w,q[0]+1); });
    for(var x=0;x+w<=BM.C;x++){ if(!bmFits(r,x,0)) continue; var y=0; while(bmFits(r,x,y+1)) y++;
      var set={}; r.forEach(function(q){ set[(x+q[0])+'_'+(y+q[1])]=1; }); var full=function(a,b){ return set[a+'_'+b]||(b>=0&&b<BM.R&&Bm.b[b][a]); };
      var sc=0, lines=0, holes=0, top=BM.R; for(var yy=0;yy<BM.R;yy++){ var f=true; for(var xx=0;xx<BM.C;xx++) if(!full(xx,yy)){ f=false; break; } if(f) lines++; }
      for(var xx2=0;xx2<BM.C;xx2++){ var seen=false; for(var y2=0;y2<BM.R;y2++){ if(full(xx2,y2)){ if(!seen){ seen=true; top=Math.min(top,y2); } } else if(seen) holes++; } }
      r.forEach(function(q){ var a=x+q[0], b=y+q[1]; [[1,0],[-1,0],[0,1]].forEach(function(d){ var p=a+d[0], s2=b+d[1]; if(p<0||p>=BM.C||s2>=BM.R||(!set[p+'_'+s2]&&Bm.b[s2]&&Bm.b[s2][p])) sc++; }); });
      sc+=lines*100-holes*12-(BM.R-top)*2+Math.random()*.5; var mv={c:r,x:x,y:y,sc:sc}; all.push(mv); if(!best||sc>best.sc) best=mv; }
    r=bmRot(r); }
  if(!best){ bmLock(); return; }
  var m=Math.random()<Bm.err?all[Math.floor(Math.random()*all.length)]:best; c.c=m.c; c.x=m.x; c.y=m.y; bmLay(); bmLock(); }
function bmEnd(why){ var g=S.gen, p=Bm.who; Bm.ph='end'; cancelAnimationFrame(bmraf); NA.unpoint();
  fx(why==='time'?'1분 끝!':'꽉 찼어요',why==='time'?44:36); if(why==='stuck') snd('thud',.4);
  $('say').innerHTML='<b>'+(p===0?'내':esc(p===1&&two()?'친구':nm(1)))+' 차례 끝</b> · <b>'+Bm.sc[p]+'점</b>'+(why==='stuck'?' · 돌이 위까지 찼어요':'');
  setTimeout(function(){ if(g!==S.gen) return; if(p===0){ bmTurn(1); return; } bmResult(); },1500); }
function bmResult(){ var g=S.gen, a=Bm.sc[0], b=Bm.sc[1];
  if(a===b){ fx('비겼다!',44); $('say').innerHTML='<b>똑같은 점수</b> · 한 번 더!'; setTimeout(function(){ if(g===S.gen) bmTurn(0); },1600); return; }
  var meWin=a>b, o=two()?'친구':nm(1), det='나 '+a+'점 · '+o+' '+b+'점';
  $('say').innerHTML=(meWin?'<b>내가 더 높이!</b>':'<em>'+esc(o)+' 더 높이</em>')+' · '+det; finish(meWin,a,b,det); }
window.addEventListener('resize',function(){ if($('bmgrid')&&!S.over&&Bm.b) bmLay(); });
