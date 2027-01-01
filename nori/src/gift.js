/* 그때 그 놀이 · 선물 받기 · 내 선물함 · 관리자 창 v2 (261121)
   claude.ai 시험판: 이 폰 안에만 저장.  Apps Script 웹 앱으로 열리면(google.script.run 있음) 구글 시트에 함께 저장 · 번호 확인은 서버가 함. */
window.GIFT=(function(){
  var $=function(id){return document.getElementById(id);};
  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
  function load(k,d){ try{ var v=JSON.parse(localStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } }
  function save(k,v){ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} if(k==='nori-recs'||k==='nori-mine'){ push(); } }
  /* ── 구글 시트 연결 (웹 앱일 때만) ── */
  var GSR=!!(window.google&&google.script&&google.script.run), API=window.NORI_API||'', CL=GSR||!!API, sent={}, apin='', STOP=false;
  /* 261126 · 서버 v7 · 들어온 길 (?from 공용 이름 — 사랑흐름-총괄-047) · 없으면 ?c → qr · ?edu → edu · 아니면 direct. 한 번 들어온 뒤로는 이 창(세션) 동안 그대로 */
  var FROM=(function(){ var q=location.search, m=/[?&]from=([a-z]+)/.exec(q), v=m?m[1]:'';
    if(['lf','memoir','uri','nori','collab','card','share','use'].indexOf(v)<0){ v=''; }
    try{ var k=sessionStorage.getItem('nori-from'); if(!v&&k){ v=k; } }catch(e){}
    if(!v){ v=/[?&]c=\d/.test(q)?'qr':(/[?&]edu=1/.test(q)?'edu':'direct'); }
    try{ sessionStorage.setItem('nori-from',v); }catch(e){} return v; })();
  window.NORI_FROM=FROM;
  /* 가게 번호 (261125 · 서버 v4): /nori/?c=101 로 들어오면 그 가게 설정 · 기록 · 번호로 놂. 한 번 들어온 폰은 번호를 기억 · 공유 주소에도 붙음 */
  var C=(function(){ var m=/[?&]c=(\d{3,4})(?:&|$)/.exec(location.search), v=m?m[1]:''; try{ if(v){ localStorage.setItem('nori-c',v); } }catch(e){} return v; })();   /* v3.33 · 261214 총괄-1214-05 ② : 기억한 번호를 주소 없는 /nori/ 에 붙이지 않음 — 가게 QR(?c=)로 온 때만 가게 꼴 · 번호 없으면 다복 견본 */
  /* 이야기방 「남기기」 주소 (v3.12 · 서버 v9 · 총괄 59번 · 115차 12번): 초대 링크를 이 화면에 적지 않음. 서버 info 가 돌려주는 room(가게 방 › 기본 방 NORI_ROOM_DEFAULT)을 씀 · 없으면 이야기방 단추를 감춤 */
  window.NORI_ROOM=''; window.NORI_CARD=window.NORI_CARD||'';
  /* v3.30 다복(기본 가게 · 번호 없는 /nori/) 이야기방 = 다복 방(우리-1212-18 · 공동체 C-0300 보기 주소 · 열쇠 없음) · 서버가 기본 방(우리 이야기 첫 화면)을 주면 이것으로 · 서버 v13 이 다복 방을 직접 주면 그 값을 씀 */
  var BASE_ROOM='https://uriyagi.kr/?c=C-0300';
  var BASE_CARD='https://uriyagi.kr/card/C-1003/';   /* v3.33 · 총괄-1214-05 ③ · 다복 견본 놀이판 맨 아래 「다복 명함」 줄(이야기방 · 명함 · 홈 화면에 추가 세 줄 · 총괄-1213-22) */
  var ASK='https://pf.kakao.com/_ExndxfX/chat', FREE=1, PI={plan:'free',until:'',left:null,ended:false}; /* 상담하기 = 사랑흐름 서비스 이용(/use/) 「문의하기」와 같은 카카오톡 채널 상담 */
  function kday(){ return new Date(Date.now()+9*3600e3).toISOString().slice(0,10); }
  /* 이 폰이 오늘 받은 무료 선물 수 (서버가 정하고, 화면은 이름 적기 전에 미리 알려 주려고만 셈) */
  function gUsed(){ var G=load('nori-gday2',{}); return G.d===kday()&&G.n?(G.n[C||'0']||0):0; }   /* 261231 가게마다 따로 셈(서버 v15) */
  function gMark(n){ var G=load('nori-gday2',{}); if(G.d!==kday()||!G.n) G={d:kday(),n:{}}; G.n[C||'0']=n; save('nori-gday2',G); }
  function devId(){ var dev=load('nori-dev',''); if(!dev){ dev='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); save('nori-dev',dev); } return dev; }
  function roomFix(){ var r=document.querySelector('.room'); if(!r) return; if(window.NORI_ROOM){ r.setAttribute('href',window.NORI_ROOM); r.style.removeProperty('display'); } else { r.style.setProperty('display','none','important'); } }
  /* v3.12 · 사업장 소개 ›(261129 대표 말씀): 사장님이 고른 우리 이야기 디지털 명함(무료 · 유료)을 잇기만 · 첫 화면 「함께하는 곳」 위 한 줄 · 명함이 없으면 안 보임 */
  /* v3.30 · 261213 대표 16:18 · 16:25 OK — 이야기방과 같은 모양 세 줄(이야기방 · 명함 · 홈 화면에 추가) · 가게가 주인 · 「함께하는 곳 · 사랑흐름 · 우리 이야기 · 서비스 고르기 · 관리자 창」은 손님 화면에서 걷음(관리자 창은 /nori/#admin · 「내 서비스」로) */
  function rowMk(id,ico,t,s,href){ var a=document.createElement('a'); a.id=id; a.className='room'; a.href=href||'#'; if(href){ a.target='_blank'; a.rel='noopener'; } a.style.marginTop='10px'; a.innerHTML='<span class="ri" aria-hidden="true">'+ico+'</span><span class="rt"><b></b><small></small></span><span class="rv" aria-hidden="true">›</span>'; a.querySelector('b').textContent=t; a.querySelector('small').textContent=s; return a; }
  function cardFix(){ var r=document.querySelector('.room:not(#nCard):not(#nHome)'), a=document.getElementById('nCard'); if(!r) return; if(!window.NORI_CARD){ if(a) a.remove(); homeFix(); return; }
    if(!a){ a=rowMk('nCard','📇','','전화 · 예약 · 오시는 길',window.NORI_CARD); r.parentNode.insertBefore(a,r.nextSibling); }
    a.href=window.NORI_CARD; a.querySelector('b').textContent=shop()+' 명함'; homeFix(); backFix(); }
  function homeFix(){ var r=document.querySelector('.room:not(#nCard):not(#nHome)'); if(!r) return; var h=document.getElementById('nHome'); var after=document.getElementById('nCard')||r;
    if(!h){ h=rowMk('nHome','📲','홈 화면에 추가',''); h.addEventListener('click',function(e){ e.preventDefault(); if(window.LFHomeAdd){ LFHomeAdd(); } else { NA.toast('화면 위 메뉴(⋮ 또는 공유 버튼)에서 「홈 화면에 추가」를 눌러 주세요'); } }); }
    h.querySelector('small').textContent=(shop()?shop()+'에서 ':'')+'즐긴 놀이, 언제 어디서든'; if(h.previousSibling!==after) after.parentNode.insertBefore(h,after.nextSibling);
    if(C){ try{ if(!/[?&]c=/.test(location.search)) history.replaceState(null,'',location.pathname+'?c='+C+location.hash); var mf=document.querySelector('link[rel=manifest]'); if(mf&&!mf.__c){ mf.__c=1; var o={name:(shop().replace(/^가게$/,'')||'그때 그 놀이'),short_name:(shop().replace(/^가게$/,'')||'그때 그 놀이'),start_url:location.origin+'/nori/?c='+C,scope:location.origin+'/nori/',display:'standalone',background_color:'#FFF8E6',theme_color:'#FFC93C',lang:'ko',icons:[{src:location.origin+'/nori/icon-192.png',sizes:'192x192',type:'image/png'},{src:location.origin+'/nori/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any maskable'}]}; mf.href='data:application/manifest+json,'+encodeURIComponent(JSON.stringify(o)); } }catch(x){} } }
  /* v3.72 · 놀이 주소를 바로 열었다가 놀이판으로 온 때(play/out.js 가 알림): 앞 화면이 없으므로 위 띠 「‹」는 메인으로 */
  try{ if(sessionStorage.getItem('nori-first')){ sessionStorage.removeItem('nori-first'); history.replaceState({noriFirst:1},''); } }catch(e){}
  window.LF_WAY=window.LF_WAY||{}; if(!LF_WAY.back) LF_WAY.back=function(){ if(history.state&&history.state.noriFirst){ location.href='/'; return true; } return false; };
  /* v3.14 · 명함으로 돌아가기(261202 · 총괄 444번 ④): 명함에서 연 놀이(?from=card)일 때만 첫 화면 맨 위 한 줄 · 돌아갈 곳은 들어온 명함 주소(referrer) › 없으면 이 가게 명함(info.card) · 둘 다 없으면 안 보임 · 같은 창에서 엶 */
  var BACK=(function(){ var v=''; try{ var r=document.referrer||''; if(/^https:\/\/uriyagi\.kr\/card\/C-\d{4}\/?$/.test(r.split(/[?#]/)[0])){ v=r.split(/[?#]/)[0].replace(/\/?$/,'/'); sessionStorage.setItem('nori-cardback',v); } else { v=sessionStorage.getItem('nori-cardback')||''; } }catch(e){} return v; })();
  window.noriCardBack=function(){ return FROM==='card'?(BACK||window.NORI_CARD||''):''; };
  function backFix(){ var u=window.noriCardBack(), b=document.getElementById('nBack'), bd=document.querySelector('.app .body'); if(!bd) return; if(!u){ if(b) b.remove(); return; }
    if(!b){ b=document.createElement('a'); b.id='nBack'; b.style.cssText='display:flex;align-items:center;min-height:48px;margin:0;padding:0 2px;font-size:15px;font-weight:800;color:#1E4A76;text-decoration:none;border-bottom:1px solid #C9A96E'; bd.insertBefore(b,bd.firstChild); }
    b.href=u; b.textContent='‹ 명함으로 돌아가기'; var a=document.getElementById('nCard'); if(a) a.style.display='none'; /* 같은 명함으로 가는 줄 둘은 두지 않음 */ }
  /* 관리자 창 · 지금 무료 · 유료 한 줄 (유료 기간이 끝나면 유료 기능만 멈추고 안내 · 무료 손님 놀이는 그대로) */
  function planLine(){ var md=function(u){ return Number(u.slice(5,7))+'월 '+Number(u.slice(8,10))+'일'; };
    if(PI.ended) return '<div class="sum" style="background:#FDECEC"><b style="color:#B3261E">유료 이용 기간이 지났어요</b> ('+md(PI.until)+'까지) · 상호 · 단체 이름 넣기 · 선물 직접 정하기 같은 유료 기능이 멈췄어요. 찾아온 분의 놀이는 무료로 그대로 돌아가요.<br><a href="'+esc(ASK)+'" target="_blank" rel="noopener" style="font-weight:900;color:#1E4A76">다시 쓰시려면 그때 그 놀이 신청 상담 ›</a></div>';
    if(PI.plan==='paid') return '<div class="sum">지금 <b style="color:#1E4A76">유료</b>'+(PI.until?' · '+md(PI.until)+'까지'+(PI.left!=null&&PI.left<=30?' · <b>'+PI.left+'일 남았어요</b> <a href="'+esc(ASK)+'" target="_blank" rel="noopener" style="font-weight:900;color:#1E4A76">이어서 쓰기 상담 ›</a>':''):'')+'</div>';
    return '<div class="sum">지금 <b style="color:#1E4A76">무료</b> · 상호 · 단체 이름 넣기 · 선물 직접 정하기 · 우리 사업장 숫자는 유료로 넓어져요 <a href="https://www.loveflow.ai.kr/use/#b-nori" target="_blank" rel="noopener" style="font-weight:900;color:#1E4A76">알아보기 ›</a></div>'; }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',function(){ roomFix(); cardFix(); backFix(); }); else { roomFix(); cardFix(); backFix(); }
  window.NORI_C=C; if(C&&window.NORI_URL){ window.NORI_URL=String(window.NORI_URL).replace(/[?#].*$/,'')+'?c='+C; }
  function run(fn,args,ok,bad,lim){ if(!CL) return; bad=bad||function(){ toast('서버 연결이 잠깐 안 돼요. 다시 눌러 주세요'); };
    if(GSR){ var r=google.script.run.withSuccessHandler(ok||function(){}).withFailureHandler(bad); r[fn].apply(r,args||[]); return; }
    /* /nori/ 손님 화면 → Apps Script(뒤) — 사랑흐름-총괄-002 결정 ② */
    if(STOP&&(fn==='put'||fn==='play')) return;
    /* v3.9c 261225 총괄-1225-25 ⑤: 본부에서 연 화면(lf_from_hq)은 판 기록 · 누름 셈을 서버로 안 보냄 — 방문 통계(lf/frame.js)와 같은 규칙 · 점검기도 이 표시를 씀 · 선물(put)은 그대로 */
    if(fn==='play'){ try{ if(sessionStorage.getItem('lf_from_hq')) return; }catch(e){} }
    var ac=null; try{ ac=new AbortController(); setTimeout(function(){ try{ ac.abort(); }catch(e){} },9000); }catch(e){}
    fetch(API,{method:'POST',body:JSON.stringify({fn:fn,args:args||[],c:C,dev:devId()}),signal:ac?ac.signal:undefined}).then(function(x){ return x.json(); }).then(function(j){
      /* v7 서버: stop = 잘라내기 스위치 · full = 오늘 한도 — 다시 보내지 않음 */
      if(j&&j.err==='stop'){ STOP=true; if(fn==='put') toast('선물은 잠시 쉬어요 · 놀이는 그대로 즐기세요'); if(lim) lim('stop'); return; }
      /* v9 서버: 관리자 · 직원 번호를 10분에 열 번 넘게 틀리면 잠시 막힘 */
      if(j&&j.err==='many'){ toast('번호를 여러 번 틀렸어요. 10분 뒤에 다시 해 주세요'); if(lim) lim('many'); return; }
      if(j&&j.err==='full'){ if(fn==='put') toast('오늘 준비한 선물이 다 나갔어요'); if(lim) lim('full'); return; }
      /* v9 서버: limit = 무료 하루 한 건 (총괄 65번) — 안내만 띄움 */
      if(j&&j.err==='limit'){ if(lim) lim('limit'); else limitSheet(); return; }
      if(!j||!j.ok) throw 0; ok&&ok(j.res); }).catch(function(){ bad(); }); }
  function push(){ if(!CL) return; REC.forEach(function(r){ if(!apin && mine.indexOf(r.id)<0) return; var j=JSON.stringify(r); if(sent[r.id]!==j){ sent[r.id]=j; run('put',[r]); } }); }
  /* plan: 무료 · 유료를 가를 칸 (총괄-009 지시 5, 261123) — 지금은 모두 'free'. 결제하면 'paid' 로 켜짐 */
  var DEF={prizes:{p1:'선물 2',p0:'선물 1',sp:''}, days:30, cond:'a', staffPin:'1234', adminPin:'0000', plan:'free'};
  var PRESET=['음료 한 잔','식혜 한 잔','반찬 하나 더','떡볶이 한 접시','뻥튀기 한 봉','10% 할인','다음 방문 쿠폰'];
  var SET=load('nori-gift-set',DEF); SET.prizes=SET.prizes||DEF.prizes; if(SET.prizes.p2!=null&&SET.prizes.sp==null){ SET.prizes={p1:SET.prizes.p1||DEF.prizes.p1,p0:SET.prizes.p0||DEF.prizes.p0,sp:''}; }
  window.noriPlan=function(){ return (SET&&SET.plan)||'free'; };
  var REC=load('nori-recs',[]), last=null, mine=load('nori-mine',[]), MASTER=null;
  function shop(){ if(C){ if(window.NORI_SN==='') return '가게'; if(window.NORI_SN===undefined){ var m=load('nl-shop',null); return m&&m.c===C&&m.s?m.s:'가게'; } } else if(CL&&window.NORI_SN===undefined) return '다복';   /* 261230 이름을 아직 모르거나 안 넣은 가게에 「다복」이나 앞에 간 가게가 나오던 것 */ var v=load('nori-shop',null); return (v&&v.s)||'다복'; }
  /* 261231 대표 16:30 「선물을 할 수도 있고 쿠폰을 할 수도 있다 이런 것만 보여주는 거」: 가게 번호 없는 견본 놀이판에서는 이름을 안 정했으면 보기 셋을 보여 줌(가게는 그대로 사장님이 정함) · 보여 줄 때만 바꿈 */
  var SMP={1:'식혜 한 잔 (견본)',2:'다음 방문 쿠폰 (견본)',3:'떡볶이 한 접시 (견본)'};
  function smp(v){ var m=C?null:/^선물 ?([123])$/.exec(String(v||'').trim()); return m?SMP[m[1]]:v; }
  /* 261231 놀이를 마치면 받는 선물 하나(대표 OK 12/31 10:27) · 견본 이름은 안 정한 것으로 봄(서버 prizeOf_ 와 같은 규칙) */
  function onePrize(z){ function f(v){ v=String(v||'').trim(); return /^선물 ?[123]$/.test(v)?'':v; } z=z||{}; return f(z.p0)||f(z.p1); }
  var INFO=false, V=0, BADC=false;   /* 서버 답이 옴 · 서버 판 · 없는 가게 번호 */
  function noGift(){ return !!C&&CL&&INFO&&(BADC||(!grapeOn()&&!onePrize(SET.prizes))); }
  function giftFix(){ window.NORI_NOGIFT=noGift(); document.documentElement.classList.toggle('nori-nogift',window.NORI_NOGIFT); }
  var TIER={p1:'놀이 선물',p0:'놀이 선물',g1:'포도 한 송이',g2:'포도 두 송이',g3:'포도 세 송이'};
  var GR=null;   /* v3.43 포도송이 선물 — 서버 v14 info.grape 가 올 때만 · 켜진 사업장만 grapeOn() */
  /* 송이마다 나가는 선물 칸: 마지막 송이는 늘 p[2] · 견본 이름(선물 1 · 2 · 3)이 남은 사업장은 손님 화면에 포도송이를 안 엶(마케-1231-05 ②) · 다복 견본은 그대로 */
  function grapeSet(p,n){ for(var k=0;k<n;k++){ if(!onePrize({p0:p[k===n-1?2:k]})) return false; } return true; }
  function grapeOn(){ if(!(GR&&GR.on&&CL&&!window.NORI_EDU&&window.NORI_GRAPE)) return false; var n=GR.go[0]+GR.go[1]+GR.go[2]; return n>0&&(!C||grapeSet(GR.p,n)); }
  var LVTAG={};
  function tierOf(){ return 'p0'; }
  function code(){ var a='ACDEFGHJKMNPQRTWXY347', s=''; for(var i=0;i<4;i++){ s+=a[Math.floor(Math.random()*a.length)]; } return s; }
  function hm(t){ var d=new Date(t); return (d.getMonth()+1)+'.'+d.getDate()+' '+('0'+d.getHours()).slice(-2)+':'+('0'+d.getMinutes()).slice(-2); }
  var ST={ready:['받을 수 있어요','#2E7D46'], wait:['관계자 확인 기다림','#E09A1A'], old:['기한이 지났어요','#8A8A8A'], story:['이야기방 남기면 열림','#7A3E9D'], given:['전달 완료','#8A8A8A']};

  /* ── 화면 틀 ── */
  var css=document.createElement('style');
  css.textContent='.gs{position:fixed;inset:0;z-index:60;background:rgba(22,24,29,.6);display:none;align-items:flex-end;justify-content:center}'
   +'.gs.on{display:flex}'
   +'.gs>.sh{width:100%;max-width:480px;max-height:92vh;overflow:auto;background:#FFF8E6;border-radius:22px 22px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom,0px));display:flex;flex-direction:column;gap:11px;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1B1A1F}'
   +'.gs h3{margin:0;text-align:center;font-family:"Song Myung",serif;font-weight:400;font-size:25px}'
   +'.gs h3 b{font-weight:400;color:#1D2433}'
   +'.gs .x{align-self:flex-end;border:0;background:none;font:inherit;font-size:14px;font-weight:800;color:#6B5A30;cursor:pointer;padding:4px}'
   +'.gs label{display:flex;flex-direction:column;gap:4px;font-size:12.5px;font-weight:800;color:#6B5A30}'
   +'.gs input,.gs select{font:inherit;font-size:16px;font-weight:700;padding:10px 12px;border-radius:12px;border:0;background:#F1ECE2;color:#1B1A1F;width:100%;min-width:0}'
   +'.gs .row2{display:grid;grid-template-columns:1.4fr 1fr;gap:8px}'
   +'.gs .go{font:inherit;min-height:54px;border:0;border-radius:16px;background:#E1262D;color:#fff;font-size:17px;font-weight:900;cursor:pointer;}'
   +'.gs .go.dark{background:#16181D;color:#FFC21A;box-shadow:none}'
   +'.gs .go.light{background:#EFEAE0;color:#1B1A1F;border:0}'
   +'.gs .sum{background:#fff;border-radius:14px;padding:10px 12px;font-size:14px;line-height:1.55}'
   +'.gs .sum b{color:#1D2433}'
   +'.gs .note{font-size:12px;color:#8A7A50;margin:0;line-height:1.5}'
   +'.cp{position:relative;background:#fff;border-radius:18px;padding:16px 16px 14px;text-align:center;overflow:hidden}'
   +'.cp:before,.cp:after{content:"";position:absolute;top:50%;width:22px;height:22px;border-radius:50%;background:#FFF8E6;transform:translateY(-50%)}'
   +'.cp:before{left:-11px}.cp:after{right:-11px}'
   +'.cp .shop{font-family:"Song Myung",serif;font-size:20px}'
   +'.cp .tier{display:inline-block;margin-top:4px;font-size:13px;font-weight:900;color:#fff;background:#E1262D;border-radius:999px;padding:2px 10px}'
   +'.cp .pz{font-family:"Black Han Sans",sans-serif;font-size:26px;margin:6px 0 2px}'
   +'.cp .cd{font-family:"Black Han Sans",sans-serif;font-size:34px;letter-spacing:.12em;margin:4px 0;border-top:1.5px dashed #CDBF9B;padding-top:8px}'
   +'.cp .meta{font-size:12.5px;color:#6B5A30}'
   +'.chip{display:inline-block;font-size:12px;font-weight:900;color:#fff;border-radius:999px;padding:3px 10px}'
   +'.mlist{display:flex;flex-direction:column;gap:8px}'
   +'.mi{display:grid;grid-template-columns:1fr auto;gap:2px 8px;align-items:center;background:#fff;border-radius:14px;padding:10px 12px;font-size:13.5px}'
   +'.mi b{font-size:15px}.mi small{color:#6B5A30;grid-column:1}'
   +'.mi button{grid-row:1/3;grid-column:2;font:inherit;font-size:13px;font-weight:900;border:0;border-radius:10px;padding:9px 11px;background:#16181D;color:#FFC21A;cursor:pointer}'
   +'.mi button[disabled]{background:#E3DDCF;color:#8A8A8A;cursor:default}'
   +'.tabs2{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}.tabs2.t4{grid-template-columns:1.15fr 1.15fr .85fr .85fr;gap:5px}.tabs2.t4 button{font-size:13px;padding:9px 2px;letter-spacing:-.03em;white-space:nowrap}'
   +'.tabs2 button{font:inherit;font-size:14px;font-weight:900;border:0;background:#EFEAE0;border-radius:12px;padding:9px 4px;cursor:pointer;color:#1B1A1F}'
   +'.tabs2 button[aria-selected="true"]{background:#16181D;color:#FFC21A}'
   +'.stat{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center}'
   +'.stat div{background:#fff;border-radius:12px;padding:8px 4px;font-size:11.5px;font-weight:800;color:#6B5A30}'
   +'.stat b{display:block;font-size:20px;color:#1B1A1F;font-family:"Black Han Sans",sans-serif;font-weight:400}'
   +'.rad{display:flex;flex-direction:column;gap:6px}'
   +'.rad label{flex-direction:row;align-items:flex-start;gap:8px;background:#fff;border-radius:12px;padding:10px;font-size:14px;color:#1B1A1F;font-weight:700}'
   +'.rad input{width:auto;margin-top:3px}'
   +'.rad small{display:block;font-weight:600;color:#6B5A30;font-size:12px}'
   +'.menu{position:fixed;z-index:55;top:calc(60px + env(safe-area-inset-top,0px));right:max(10px,calc(50% - 230px));background:#fff;border-radius:14px;display:none;flex-direction:column;overflow:hidden;min-width:170px}'
   +'.menu.on{display:flex}'
   +'.menu button{font:inherit;font-family:"Noto Sans KR",sans-serif;text-align:left;border:0;background:#fff;padding:13px 16px;font-size:15px;font-weight:800;cursor:pointer;color:#1B1A1F;}';
  css.textContent+='html.nori-nogift .nl-gift,html.nori-nogift .mq{display:none!important}';
  css.textContent+='.gs .cp,.gs label,.gs #gA,.gs #gB{flex:none}.gs label.gO{flex-direction:row;align-items:center;gap:12px;background:#fff;border-radius:14px;padding:12px;font-size:16px;color:#2E3A46;cursor:pointer;min-height:48px}.gs label.gO.s{font-weight:500;margin-top:6px}.gs label.gO input{width:24px;height:24px;flex:none;accent-color:#1E4A76;padding:0}.gs label.gO small{display:block;font-size:13px;font-weight:500;color:#4A525C}.gs .gH{display:block;font-size:15px;color:#2E3A46;margin:14px 0 0}.gs #gRl{margin-top:10px}.gs label.gR{display:grid;grid-template-columns:64px minmax(0,1fr);align-items:center;margin-top:8px;font-size:15px;color:#2E3A46}';
  css.textContent+='.gs .sh.adm,.gs .sh.ad2{background:#FFFCF7}.gs .sh.adm{padding-left:4px;padding-right:4px}.gs .sh.adm .x{padding-right:14px}.lfa-sh .bk,.sh .bk{animation:none!important;transform:none!important}.lfa-sh .two .go{background:#1E4A76!important}.lfa-sh .go.w,.lfa-sh .two .go.w{background:#fff!important;border:1.5px solid #1E4A76!important}.lfa .b button{border:1.5px solid #1E4A76!important}.gs .ad2 h3{font-family:inherit;font-weight:800;font-size:19px;color:#2E3A46;text-align:left}.gs .ad2 .go.dark{background:#1E4A76;color:#fff}.gs .ad2 .go.light{background:#fff;color:#1E4A76;border:1.5px solid #1E4A76!important}.gs .ad2 .sum b{color:#2E3A46}.gs .ad2 .sum,.gs .ad2 label,.gs .ad2 .note{color:#4A525C}.gs .ad2 .stat b{color:#1E4A76}.sh .bk{align-self:flex-start;border:0;background:none;font:inherit;font-size:14px;font-weight:700;color:#1E4A76;cursor:pointer;min-height:44px;padding:0 4px}'
   +'html.nori-gs .lfx-top.pv.cr .lfx-logo,html.nori-gs .lfx-top.pv.cr .lfx-pa:not(.lfx-me){display:none!important}html.nori-gs .lfx-top.pv.cr .lfx-title{display:block!important;flex:1;min-width:0;text-align:left;font:500 14px/1.3 "Noto Sans KR",sans-serif;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}';
  document.head.appendChild(css);
  var gs=document.createElement('div'); gs.className='gs'; gs.setAttribute('role','dialog'); document.body.appendChild(gs);
  var menu=document.createElement('div'); menu.className='menu';
  menu.innerHTML='<button type="button" data-m="mine">내 선물함</button><button type="button" data-m="guide">사용법</button>'+(window.NORI_API?'<button type="button" data-m="home">홈 화면에 추가</button><button type="button" data-m="share">공유하기</button>':'')+'<button type="button" data-m="admin">관리자 창</button>';
  document.body.appendChild(menu);
  function open(h){ gs.innerHTML='<div class="sh">'+h+'</div>'; gs.classList.add('on'); document.documentElement.classList.add('nori-gs'); }   /* v3.35 · 총괄-1214-05 ⑤: 아래 창이 열린 동안 아래 띠를 걷어 「들어가기」 · 「저장」이 안 가림 */
  function close(){ gs.classList.remove('on'); document.documentElement.classList.remove('nori-gs'); crumbOff(); }
  gs.addEventListener('click',function(e){ if(e.target===gs){ close(); } });
  /* 서버 v14 까지는 장부에 이긴 선물 · 참가 선물을 따로 적음 → 손님 쿠폰도 장부와 같은 이름(마케-1231-05 ①) · v15 부터 하나 */
  function prizeName(){ var z=SET.prizes||{}; if(CL&&V<15&&last&&last.win&&onePrize({p0:z.p1})) return onePrize({p0:z.p1}); return onePrize(z)||(C?'':SMP[last&&Number(String(last.id).slice(1))%2?2:1]); }
  function isOld(r){ return !!(r.until&&r.status!=='given'&&kday()>r.until); }
  function untilW(u){ var a=String(u||'').split('-'); return a.length===3?(a[0]!==kday().slice(0,4)?a[0]+'년 ':'')+Number(a[1])+'월 '+Number(a[2])+'일까지':''; }

  /* ── 놀이가 끝났을 때 받는 결과 ── */
  function result(r){ r.id='r'+Date.now(); r.claimed=false; last=r; playLog(r); }
  /* 판 기록 (049 · 승률 보기용): 이기든 지든 모든 판을 짧게 남김 — 놀이 · 이김/짐 · 상대 · 매장 · 기기 · 시각 (이름 · 사진 없음).
     선물 장부와 따로(025 원칙). 대표 승인 261123 21:40 → 손님 화면에서는 서버 'play' 로도 보냄(서버에 play 가 없으면 조용히 넘어감 · 끄려면 window.NORI_PLAYLOG=0). 시험판(lab)은 서버 주소가 비어 안 보냄 */
  /* v3.9a · 261225 · 그때-1225-02 ① 점검: 골목 · 스포츠 스무 놀이는 이름이 세 글자 넘어 서버(두 글자만 받음)가 판 기록을 버리던 것 → 보낼 때만 겹치지 않는 두 글자로 바꿈(화면 · 이야기 · 선물 쪽 이름은 그대로 · 서버 안 건드림) */
  var PCODE={plane:'pp',skip:'sk',jachi:'jc',top:'tp',biseok:'bs',disc:'ds',ttang:'tt',jjim:'jj',tower:'tw',kite:'kt',board:'sn',ski:'sj',pipe:'hp',tramp:'tr',neol:'nl',swing:'sw',vault:'vt',sled:'sl',rope:'jl',bob:'bb',srace:'sr',slalom:'sm',coaster:'cs',viking:'vk',flume:'fl',bike:'mt',dive:'dv'};
  function playLog(r){ if(window.NORI_EDU) return; /* 교육용 주소: 판 기록 안 남김 */ try{ var dev=load('nori-dev',''); if(!dev){ dev='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); save('nori-dev',dev); }
    var vi=visit(), p={v:'nori3.9',t:Date.now(),g:PCODE[r.game]||r.game||'',o:r.out||'',vs:r.lv||'two',sc:(r.sc||[]).join(':'),shop:(load('nori-shop',{}).s||''),dev:dev,lv:(window.BOSS&&BOSS.cur)?Math.round(BOSS.cur*100)/100:'',from:FROM,nw:vi.nw,gap:vi.gap};
    var L=load('nori-plays',[]); L.push(p); if(L.length>300) L=L.slice(-300); save('nori-plays',L);
    if(window.NORI_PLAYLOG!==0&&CL){ run('play',[p],function(){},function(){}); } }catch(e){} }

  /* 처음 / 다시 (261126 · 서버 v7): 이 폰 안에 첫 판 날 · 마지막 날만 둠 — 오늘이 첫 날이면 first, 아니면 again + 지난번에서 며칠 만 */
  function visit(){ var d=new Date(Date.now()+9*3600e3).toISOString().slice(0,10), V=load('nori-visit',null);
    if(!V||!V.f){ V={f:d,l:d,p:''}; } else if(V.l!==d){ V.p=V.l; V.l=d; }
    try{ localStorage.setItem('nori-visit',JSON.stringify(V)); }catch(e){}
    if(V.f===d) return {nw:'first',gap:''};
    return {nw:'again',gap:V.p?Math.max(0,Math.round((Date.parse(d)-Date.parse(V.p))/864e5)):''}; }
  /* 퍼짐 셈 (261126 · 서버 v7): 공유하기 · 결과 사진 저장 · 이야기방 올리기 누름 · 공유 주소 첫 화면 → 판 기록 탭에 「종류」 한 줄 (이름 · 사진 없음) */
  function ev(kind){ if(window.NORI_EDU||STOP||!CL||window.NORI_PLAYLOG===0) return; try{ var dev=load('nori-dev',''); if(!dev){ dev='d'+Date.now().toString(36)+Math.random().toString(36).slice(2,6); save('nori-dev',dev); }
    run('play',[{v:'nori3.9',t:Date.now(),ev:kind,dev:dev,shop:(load('nori-shop',{}).s||''),from:FROM}],function(){},function(){}); }catch(e){} }
  window.noriEv=ev;

  /* ── 선물 받기: 이름 · 자리 적고 쿠폰 받기 ── */
  function note1(t,again){ open('<button class="x" type="button" data-c="x">닫기 ✕</button><div class="sum" style="text-align:center;font-size:16px">'+esc(t)+'</div>'+(again?'<button class="go" type="button" data-c="re">다시 하기</button>':'')); gs.querySelector('[data-c=x]').addEventListener('click',close); if(again) gs.querySelector('[data-c=re]').addEventListener('click',again); }
  function claim(){
    if(STOP){ open('<button class="x" type="button" data-c="x">닫기 ✕</button><h3>선물은 잠시 쉬어요</h3><div class="sum">지금은 선물 받기를 잠시 쉬고 있어요. 놀이는 그대로 즐기세요!</div>'); gs.querySelector('[data-c=x]').addEventListener('click',close); return; }
    /* 261231 가게 답을 아직 못 받았으면 다시 묻고 이어 감 */
    if(CL&&!GSR&&!INFO){ note1('선물을 불러오고 있어요'); infoGet(function(){ close(); claim(); },function(){ note1('인터넷이 잠깐 끊겼어요. 이어지면 다시 눌러 주세요',claim); }); return; }
    if(noGift()){ close(); return; }
    if(grapeOn()){ grapeGo(); return; }
    if(!last){ myBox(); return; }
    if(last.claimed){ coupon(last.rec); return; }
    /* v3.12 · 오늘 무료 한 건을 이미 받은 폰이면 이름 적기 전에 안내 (유료 가게 · 한도 끔은 빼고) */
    if(CL&&!GSR&&SET.plan!=='paid'&&FREE>0&&gUsed()>=FREE){ limitSheet(); return; }
    var t=tierOf(last), nm=load('nori-name','');
    open('<button class="x" type="button" data-c="x">닫기 ✕</button>'
      +'<h3><b>푸짐한</b> 선물을 드려요</h3>'
      +'<div class="sum">'+esc(last.gname)+' · '+esc(last.opp||'')+(LVTAG[last.lv]?' ('+LVTAG[last.lv]+')':'')+'<br>'+(last.win?'<b>이겼어요!</b> ':'수고하셨어요 · ')+esc(last.detail||'')+'<br>받을 선물: <b>'+esc(prizeName())+'</b></div>'
      +'<div class="row2"><label>이름이나 별명<input id="gN" maxlength="10" value="'+esc(nm)+'" placeholder="예: 김다복"></label><label>자리(선택)<input id="gS" maxlength="6" placeholder="예: 3번"></label></div>'
      +'<p class="note">운영하는 분이 누구에게 드릴지 알 수 있게 이름(별명)만 적어요. 전화번호는 받지 않아요.</p>'
      +'<button class="go" type="button" data-c="ok">선물 받기</button>');
    gs.querySelector('[data-c=ok]').addEventListener('click',function(){
      var n=$('gN').value.trim(); if(!n){ $('gN').focus(); $('gN').style.borderColor='#E1262D'; return; }
      save('nori-name',n);
      var rec={id:last.id,t:Date.now(),name:n,seat:$('gS').value.trim(),game:last.game,gname:last.gname,opp:last.opp,lv:last.lv,win:!!last.win,detail:last.detail,tier:t,prize:prizeName(),code:last.pc||(last.pc=code()),
        status: SET.cond==='a'?'ready':(SET.cond==='b'?'wait':'story'), dev:devId()};
      function keep(){ REC.unshift(rec); save('nori-recs',REC); mine.unshift(rec.id); save('nori-mine',mine);
        last.claimed=true; last.rec=rec;
        if(window.SND){ SND.win(.8); }
        coupon(rec); }
      /* 서버 장부에 적힌 뒤에만 쿠폰을 보여 줌(261231 · 끊긴 채 나간 쿠폰은 직원 번호가 안 먹던 것) · 안 되면 같은 자리에서 다시 누름 · 같은 번호로 다시 보내면 서버가 한 줄만 적음 */
      if(CL&&!GSR){ var bt=this; bt.disabled=true; bt.textContent='적는 중…'; sent[rec.id]=JSON.stringify(rec);
        function undo(m){ bt.disabled=false; bt.textContent='선물 받기'; delete sent[rec.id]; if(m) toast2(m); }
        run('put',[rec],function(x){ if(!x||!x.ok){ undo(x&&x.msg==='noset'?'지금은 준비한 선물이 없어요':'선물을 적지 못했어요. 다시 눌러 주세요'); return; } bt.disabled=false; if(SET.plan!=='paid'){ gMark(gUsed()+1); } book(rec,x); keep(); },function(){ undo('인터넷이 잠깐 끊겼어요. 다시 눌러 주세요'); },function(e){ undo(); if(e==='limit'){ gMark(999); limitSheet(); } else close(); });
        return; }
      keep();
    });
    gs.querySelector('[data-c=x]').addEventListener('click',close);
  }

  /* 장부에 적힌 선물 · 번호 · 기한을 그대로 씀(서버 v15) */
  function book(rec,x){ rec.ok=1; if(!x) return; ['prize','code','until'].forEach(function(k){ if(x[k]) rec[k]=x[k]; }); }

  /* ── v3.43 · 포도송이 선물(대표 12/15 20:39) ── 오늘 한 일은 이 폰에 하루만 둠(사업장마다 · 사진은 두지 않음) */
  var GK='nori-grape-'+(C||'0');
  function gLoad(){ var g=load(GK,null); return g&&g.d===kday()?g:{d:kday(),done:[]}; }
  function gURL(){ var u=String(window.NORI_URL||'https://www.loveflow.ai.kr/nori/').replace(/#.*$/,'').replace(/([?&])from=[^&]*&?/,'$1').replace(/[?&]$/,''); return u+(u.indexOf('?')<0?'?':'&')+'from=share'; }
  function gPhoto(){ try{ var f=document.querySelector('iframe'), w=f&&f.contentWindow; return (w&&(w.__noriCardPhoto||w.__noriPhoto))||''; }catch(e){ return ''; } }
  function gVal(){ return {go:GR.go,p:GR.p.map(smp),rv:GR.rv||GR.auto||''}; }
  function grapeGo(){ var g=gLoad(), rec=g.rec?find(g.rec):null;
    if(rec&&rec.status==='given'){ if(SET.plan==='paid'&&last&&!last.claimed){ g={d:kday(),done:[]}; save(GK,g); rec=null; } else { coupon(rec); return; } }
    if(!rec&&SET.plan!=='paid'&&FREE>0&&gUsed()>=FREE){ limitSheet(); return; }
    if(last&&!g.rec){ g.last={id:last.id,game:last.game,gname:last.gname,opp:last.opp,lv:last.lv,win:!!last.win,detail:last.detail}; save(GK,g); }
    if(!g.last){ myBox(); return; }
    close();
    NORI_GRAPE.open({demo:!C&&!grapeSet(GR.p,GR.go[0]+GR.go[1]+GR.go[2]),   /* 261231 마케-1231-26 ④ 견본 선물을 보고 진짜 리뷰를 쓰지 않게 */ shop:shop(),game:g.last.gname,g:gVal(),done:g.done,room:window.NORI_ROOM,url:gURL(),photo:gPhoto(),ev:ev,storyOk:storyOk,
      onDone:function(d){ var x=gLoad(); g.done=d; if(x.d===g.d) save(GK,g); },
      onGift:function(d){ var t='g'+d.length, n=GR.go[0]+GR.go[1]+GR.go[2], pz=d.length===n?GR.p[2]:GR.p[d.length-1];
        function send(r,undo,first){ sent[r.id]=JSON.stringify(r); run('put',[r],function(x){ if(!x||!x.ok){ undo(); toast2('선물을 적지 못했어요. 다시 눌러 주세요'); return; } book(r,x);
            if(first){ if(SET.plan!=='paid') gMark(gUsed()+1); REC.unshift(r); mine.unshift(r.id); save('nori-mine',mine); g.rec=r.id; save(GK,g); if(last) { last.claimed=true; last.rec=r; } }
            save('nori-recs',REC); NORI_GRAPE.close(); if(window.SND) SND.win(.8); coupon(r); },
          function(){ delete sent[r.id]; undo(); toast2('서버 연결이 잠깐 안 돼요. 다시 눌러 주세요'); },
          function(e){ delete sent[r.id]; undo(); NORI_GRAPE.close(); if(e==='limit'){ gMark(999); limitSheet(); } }); }
        if(rec){ if(rec.did&&rec.did.length>=d.length){ NORI_GRAPE.close(); coupon(rec); return; } var old={did:rec.did,tier:rec.tier,prize:rec.prize}; rec.did=d; rec.tier=t; rec.prize=pz; send(rec,function(){ rec.did=old.did; rec.tier=old.tier; rec.prize=old.prize; },false); return; }
        NORI_GRAPE.ask(load('nori-name',''),function(nm,seat,undo){ save('nori-name',nm); var L=g.last;
          send({id:L.id,t:Date.now(),name:nm,seat:seat,game:L.game,gname:L.gname,opp:L.opp,lv:L.lv,win:L.win,detail:L.detail,tier:t,prize:pz,code:code(),status:'wait',did:d,dev:devId()},undo,true); }); } }); }
  function toast2(t){ var hb=gs.classList.contains('on')&&gs.querySelector('.sh'); if(hb){ var q=hb.querySelector('.t2')||document.createElement('p'); q.className='t2'; q.setAttribute('role','alert'); q.style.cssText='margin:0;text-align:center;font-size:15px;font-weight:800;color:#C0201F'; q.textContent=t; hb.appendChild(q); return; } try{ if(window.NA&&NA.toast){ NA.toast(t); return; } }catch(e){} toast(t); }
  function gMore(rec){ var g=gLoad(); return grapeOn()&&rec.did&&g.rec===rec.id&&rec.status!=='given'&&rec.did.length<GR.go[0]+GR.go[1]+GR.go[2]; }
  function gArt(rec){ var k=/^g([123])$/.exec(rec.tier||''); if(!k||!window.NORI_GRAPE) return ''; var h=''; for(var i=0;i<Number(k[1]);i++) h+=NORI_GRAPE.bunch(i,1); return '<div class="gp-mini">'+h+'</div>'; }

  /* ── v3.12 · 무료 하루 한도에 닿았을 때 (총괄 65번 3장 · 네 방 같은 꼴) — 막지만 끊지 않음 · 받은 쿠폰 · 결과 사진은 그대로 ── */
  function limitSheet(w){ var A=w==='story'?['오늘은 이야기방에 한 번 남기셨어요.','내일 또 남겨 주세요.']:['오늘 선물은 받으셨어요.','내일 또 놀러 오세요.'];   /* 261231 손님께는 가게 신청 상담을 안 보임 · 다복 견본(번호 없는 주소)에서만 보임 */
    open('<button class="x" type="button" data-c="x">닫기 ✕</button>'
      +'<div class="sum" style="text-align:center;font-size:16px">'+A[0]+'<br>'+A[1]+'</div>'
      +(w==='story'?'':'<button class="go" type="button" data-c="my">내 선물함</button>')
      +(C?'':'<a class="go light" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="'+esc(ASK)+'" target="_blank" rel="noopener">우리 사업장에도 열기 · 상담 ›</a>'));
    gs.querySelector('[data-c=x]').addEventListener('click',close); var my=gs.querySelector('[data-c=my]'); if(my) my.addEventListener('click',myBox);
  }
  /* 이야기방에 남기기 전에 서버에 물음 (서버 v9 storyOk) — 서버가 없거나 연결이 안 되면 그냥 열어 줌 */
  function storyOk(cb){ if(!CL||GSR||window.NORI_EDU){ cb(true); return; } var done=false; function fin(v){ if(done) return; done=true; cb(v); }
    run('storyOk',[devId()],function(r){ fin(!(r&&r.ok===false&&r.err==='limit')); },function(){ fin(true); },function(e){ if(e==='limit'){ limitSheet('story'); fin(false); } else fin(true); }); }
  window.noriStoryOk=storyOk;

  /* ── 쿠폰 화면 ── */
  function find(id){ for(var i=0;i<REC.length;i++){ if(REC[i].id===id) return REC[i]; } return null; }
  function coupon(rec){
    rec=find(rec.id)||rec; var old=isOld(rec), st=ST[old?'old':rec.status], how='';
    if(old){ how='<p class="note" style="text-align:center">쓰는 기한이 지난 쿠폰이에요.</p>'; }
    else if(rec.status==='ready'){ how='<p class="note" style="text-align:center">계산대 직원에게 이 화면을 보여 주세요. 받으시면 직원이 아래에 번호를 넣어 「전달 완료」를 눌러요.</p>'; }
    if(!old&&rec.status==='wait'){ how='<p class="note" style="text-align:center">직원이 확인하면 선물을 드려요. 이 화면을 직원에게 보여 주세요.</p>'; }
    if(!old&&rec.status==='wait'&&rec.did){ how='<p class="note" style="text-align:center;font-size:15px;font-weight:700;color:#2E3A46">선물은 '+esc(shop())+'에서 받아가세요<br>'+esc(shop())+' 관계자에게 말씀하세요</p>'+(gMore(rec)?'<button class="go light" type="button" data-c="more">포도 더 채우기 ›</button>':''); }
    if(!old&&rec.status==='story'&&!window.NORI_ROOM){ how='<p class="note" style="text-align:center">직원에게 이 화면을 보여 주시면 확인하고 선물을 드려요.</p>'; }
    else if(!old&&rec.status==='story'){ how='<p class="note" style="text-align:center">'+esc(shop())+' 이야기방에 한 줄 남기시면 선물이 열려요.</p>'
      +'<a class="go dark" style="display:flex;align-items:center;justify-content:center;text-decoration:none" href="'+esc(window.NORI_ROOM||'https://uriyagi.kr/')+'" target="_blank" rel="noopener">이야기방에 남기러 가기</a>'
      +'<button class="go light" type="button" data-c="left">이야기방에 남겼어요</button>'; }
    var staff = rec.status!=='given'&&!old ? '<div class="row2"><label>직원 번호<input id="gP" inputmode="numeric" maxlength="6" placeholder="직원만"></label><label>&nbsp;<button class="go dark" type="button" data-c="staff" style="min-height:46px">'+(rec.status==='ready'?'전달 완료':'확인하고 전달')+'</button></label></div>' : '';
    open('<button class="x" type="button" data-c="x">닫기 ✕</button>'
      +'<div class="cp"><div class="shop">'+esc(shop())+'</div>'+gArt(rec)+'<span class="tier">'+(TIER[rec.tier]||'놀이 선물')+'</span><div class="pz">'+esc(smp(rec.prize))+'</div>'
      +'<div class="meta">'+esc(rec.name)+(rec.seat?' · '+esc(rec.seat):'')+' · '+esc(rec.gname)+' · '+hm(rec.t)+'</div>'
      +'<div class="cd">'+esc(rec.code)+'</div><span class="chip" style="background:'+st[1]+'">'+st[0]+'</span>'+(rec.until&&rec.status!=='given'&&!old?'<div class="meta" style="margin-top:6px;font-weight:800">'+untilW(rec.until)+' 쓰세요</div>':'')+'</div>'
      +how+staff);
    gs.querySelector('[data-c=x]').addEventListener('click',close);
    var mo=gs.querySelector('[data-c=more]'); if(mo) mo.addEventListener('click',grapeGo);
    var l=gs.querySelector('[data-c=left]'); if(l){ l.addEventListener('click',function(){ rec.status='ready'; save('nori-recs',REC); coupon(rec); }); }
    var s=gs.querySelector('[data-c=staff]'); if(s){ s.addEventListener('click',function(){
      var pin=$('gP').value.trim();
      function bad(){ $('gP').style.borderColor='#E1262D'; $('gP').value=''; $('gP').placeholder='번호가 달라요'; }
      function ok(){ rec.status='given'; rec.givenAt=Date.now(); sent[rec.id]=JSON.stringify(rec); save('nori-recs',REC); if(window.SND){ SND.ding?SND.ding():SND.win(); } coupon(rec); }
      if(CL){ if(!pin){ $('gP').focus(); return; } s.disabled=true;
        function net(){ s.disabled=false; toast2('인터넷이 잠깐 끊겼어요. 다시 눌러 주세요'); }
        function give(){ run('give',[rec.id,pin],function(r){ s.disabled=false; if(r&&r.ok){ ok(); } else if(r&&r.msg==='old'){ toast2('쓰는 기한이 지났어요. 사장님이 참여 기록에서 전달할 수 있어요'); } else if(r&&r.msg==='norec'){ toast2('이 쿠폰은 가게 장부에 없어요. 사장님께 말씀해 주세요'); } else { bad(); } },net,function(e){ s.disabled=false; if(e==='many') toast2('번호를 여러 번 틀렸어요. 10분 뒤에 다시 해 주세요'); }); }
        /* 앞서 끊긴 채 나간 쿠폰이면 장부에 먼저 적고 전달 */
        if(!rec.ok&&!GSR){ run('put',[rec],function(x){ if(x&&x.ok) book(rec,x); save('nori-recs',REC); give(); },net,function(){ give(); }); return; }
        give(); return; }
      if(pin!==String(SET.staffPin)){ bad(); return; }
      ok(); }); }
  }

  /* ── 내 선물함 (이 폰에서 받은 쿠폰) ── */
  function myBox(){
    var list=REC.filter(function(r){ return mine.indexOf(r.id)>=0; }), h='';
    list.forEach(function(r){ var st=ST[isOld(r)?'old':r.status]; h+='<div class="mi"><b>'+(r.did?TIER[r.tier]+' · ':'')+esc(smp(r.prize))+'</b><small>'+esc(r.gname)+' · '+hm(r.t)+(r.until&&!isOld(r)&&r.status!=='given'?' · '+untilW(r.until):'')+' · <span style="color:'+st[1]+';font-weight:900">'+st[0]+'</span></small><button type="button" data-id="'+r.id+'">쿠폰 보기</button></div>'; });
    open('<button class="x" type="button" data-c="x">닫기 ✕</button><h3>내 선물함</h3>'+(h?'<div class="mlist">'+h+'</div>':'<div class="sum">'+(noGift()?'아직 받은 선물이 없어요.':'아직 받은 선물이 없어요. 놀이를 마치면 <b>푸짐한 선물</b>을 드려요!')+'</div>'));
    gs.querySelector('[data-c=x]').addEventListener('click',close);
    gs.querySelectorAll('.mi button').forEach(function(b){ b.addEventListener('click',function(){ coupon(find(b.getAttribute('data-id'))); }); });
  }

  /* ── v12 카카오 잇기 · 나의 사랑흐름 열쇠(mk)는 /mine/ 카카오 로그인이 이 휴대폰에 둠 ── */
  function MK(){ try{ return localStorage.getItem('lf_mine_mk')||''; }catch(e){ return ''; } }
  function MINE_IN(t){ return 'https://www.loveflow.ai.kr/mine/?back='+encodeURIComponent(location.pathname+location.search+'#admin'+(t?'='+t:'')); }
  function kkPaint(){ var b=document.getElementById('kkB'), sm=document.getElementById('kkS'); if(!b) return; var mk=MK();
    if(!mk){ b.innerHTML='<a class="go dark" href="'+esc(MINE_IN())+'" style="display:flex;align-items:center;justify-content:center;text-decoration:none;background:#FEE500;color:#191919">카카오로 로그인하고 잇기 ›</a>'; return; }
    b.innerHTML='<p class="note">확인하는 중…</p>';
    run('kakaoState',[apin,mk],function(r){ if(!r||!r.ok){ b.innerHTML=''; return; }
      if(!r.who){ b.innerHTML='<a class="go dark" href="'+esc(MINE_IN())+'" style="display:flex;align-items:center;justify-content:center;text-decoration:none;background:#FEE500;color:#191919">카카오로 다시 로그인하고 잇기 ›</a>'; return; }
      if(r.me){ sm.innerHTML='<b>내 카카오에 이어져 있어요 ✓</b><br>다른 휴대폰에서도 「카카오로 들어가기」로 들어와요.'; b.innerHTML='<button class="go light" type="button" data-c="kkU">잇기 풀기</button>';
        b.querySelector('[data-c=kkU]').addEventListener('click',function(e){ var t=e.currentTarget; if(!t.getAttribute('data-sure')){ t.setAttribute('data-sure','1'); t.textContent='한 번 더 누르면 풀어요'; return; } run('kakaoUnlink',[apin,mk],function(x){ if(x&&x.ok){ if(String(apin).indexOf('k.')===0){ close(); toast('잇기를 풀었어요. 다음에는 관리자 번호로 들어와요'); return; } admin('kk'); } }); }); return; }
      sm.innerHTML='우리 사업장 놀이 관리를 내 카카오에 잇습니다. 다른 휴대폰에서도 관리자 번호 없이 카카오로 들어와요.';
      b.innerHTML='<div class="row2"><button class="go dark" type="button" data-c="kkL">잇기</button><button class="go light" type="button" data-c="kkN2">다음에</button></div>';
      b.querySelector('[data-c=kkN2]').addEventListener('click',function(){ b.innerHTML=''; });
      b.querySelector('[data-c=kkL]').addEventListener('click',function(){ run('kakaoLink',[apin,mk],function(x){ if(x&&x.ok) kkPaint(); else if(x&&x.msg==='kakao') location.href=MINE_IN(); }); }); },function(){ b.innerHTML=''; }); }
  /* ── 관리자 창 ── */
  /* v3.35 · 총괄-1214-23 · 25(대표 OK 13:32): 관리자 창은 로그인 없이 「사업장」 칸부터 · 카카오 확인은 저장 · 참여 기록 · 선물 설정 앞에서 한 번
     · 확인 길은 지금처럼 나의 사랑흐름(/mine/)을 거쳐 돌아옴(총괄-1214-21 가) · 적은 값은 이 휴대폰에 남김(nori-shop-pend · lf/biz.js 기억) */
  var GOTAB='';
  function kkTry(done){ var mk=MK(); if(!mk||!window.NORI_KK){ done(false); return; }
    run('kakaoIn',[mk],function(r){ if(r&&r.ok){ apin=r.kt; run('list',[apin],function(x){ if(x&&x.ok){ REC=x.recs; REC.forEach(function(y){ sent[y.id]=JSON.stringify(y); }); } done(true); },function(){ done(true); }); return; } done(false,r); },function(){ done(false); }); }
  function gate(tab){   /* 확인 전 「참여 기록」 · 「선물 설정」 · 「내 카카오에 잇기」 자리 — 말은 lf/admin.js 그대로 */
    return '<div class="sum" style="text-align:center"><b style="color:#1B1A1F">카카오로 한 번 확인해요</b></div>'
      +'<a class="go dark" href="'+esc(MINE_IN(tab))+'" style="display:flex;align-items:center;justify-content:center;text-decoration:none;background:#FEE500;color:#191919">카카오 로그인</a>'
      +'<p class="note" id="kkN" style="margin:0;text-align:center"></p>'
      +(window.NORI_OWNER?'':'<details style="margin-top:4px"><summary style="cursor:pointer;font-size:13px;font-weight:800;color:#6B5A30;min-height:44px;display:flex;align-items:center;justify-content:center">관리자 번호로 들어가기</summary><label>관리자 번호<input id="aP" inputmode="numeric" maxlength="8" placeholder="관리자 번호"></label><button class="go light" type="button" data-c="in" style="width:100%;margin-top:8px">들어가기</button></details>'); }
  function adminLogin(tab){
    if(CL){ GOTAB=tab||window.NORI_ATAB||''; window.NORI_ATAB=''; var want=/^(rec|gift|kk)$/.test(GOTAB)?GOTAB:'';   /* #admin=shop 은 관리 첫 화면(기본 정보) */
      function show(){ if(want) admin(want); else adminHome(); }
      show(); if(apin) return;
      kkTry(function(ok,r){ if(!gs.classList.contains('on')) return;
        if(ok){ var pend=load('nori-shop-pend',null); if(pend){ save('nori-shop-pend',null); shopSave(pend,function(y){ toast(y?'저장했어요 ✓':'저장하지 못했어요. 다시 해 주세요'); adminHome(); }); return; } show(); return; }
        if(r&&r.msg==='none'){ admin('kk'); var n=$('kkN'); if(n) n.textContent='이 계정은 아직 이 사업장에 이어져 있지 않아요.'; var dt=gs.querySelector('details'); if(dt) dt.open=true; } });
      return; }
    open('<button class="x" type="button" data-c="x">닫기 ✕</button><h3>관리자 창</h3><label>관리자 번호<input id="aP" inputmode="numeric" maxlength="8" placeholder="'+(CL?'관리자 번호':'처음 번호 0000')+'"></label><button class="go dark" type="button" data-c="in">들어가기</button>'+(CL?(window.NORI_KK?'<button class="go light" type="button" data-c="kk" style="background:#FEE500;color:#191919">카카오로 들어가기</button><p class="note" id="kkN">놀이를 열 때 받은 관리자 번호를 넣으세요. 「내 카카오에 잇기」를 해 두면 카카오로 바로 들어와요.</p>':'<p class="note">놀이를 열 때 받은 관리자 번호를 넣으세요.</p>'):'<p class="note">시험판 처음 번호는 0000이에요. 들어가서 바꾸세요.</p>'));
    gs.querySelector('[data-c=x]').addEventListener('click',close);
    /* v12 카카오 로그인 하나(운영-1212-05 · 대표 OK 12:35): 이어진 카카오면 번호 없이 · 관리자 번호 길은 그대로 */
    var kb=gs.querySelector('[data-c=kk]'); if(kb){ kb.addEventListener('click',function(){ kakaoIn(true); }); }
    function kakaoIn(ask){ var mk=MK(); if(!mk){ if(ask) location.href=MINE_IN(); return; }
      run('kakaoIn',[mk],function(r){ if(r&&r.ok){ enter(r.kt); return; } if(!ask) return; var n=$('kkN'); if(!n) return;
        if(r&&r.msg==='kakao'){ location.href=MINE_IN(); return; }
        n.textContent='이 카카오는 아직 이 사업장에 이어져 있지 않아요. 관리자 번호로 한 번 들어가 「상품별 관리」의 「내 카카오에 잇기」를 눌러 주세요.'; },function(){}); }
    if(CL&&window.NORI_KK&&MK()) kakaoIn(false);
    function enter(p){ run('list',[p],function(r){ if(r&&r.ok){ apin=p; MASTER=null; if(!C){ run('shopsDl',[p],function(d){ if(d&&d.ok){ MASTER=d; var t=gs.querySelector('.tabs2'); if(t&&!t.querySelector('[data-t=shops]')){ admin(gs.querySelector('.tabs2 [aria-selected=true]').getAttribute('data-t')); } } },function(){}); } REC=r.recs; REC.forEach(function(x){ sent[x.id]=JSON.stringify(x); }); try{ localStorage.setItem('nori-recs',JSON.stringify(REC)); }catch(e){} admin('rec'); } else if(String(p).indexOf('k.')!==0){ $('aP').value=''; $('aP').placeholder='번호가 달라요'; $('aP').style.borderColor='#E1262D'; } }); }
    gs.querySelector('[data-c=in]').addEventListener('click',function(){ var p=$('aP').value.trim();
      if(CL){ enter(p); return; }
      if(p===String(SET.adminPin)){ admin('rec'); } else { $('aP').value=''; $('aP').placeholder='번호가 달라요'; $('aP').style.borderColor='#E1262D'; } });
  }
  /* v3.12 · 우리 사업장 숫자 (261129): 서버에 있는 셈(지난 7일 · 운영자와 놀이 한 판)을 보여 주기만 */
  var GNAME={rp:'가위바위보',hj:'구슬 홀짝',mj:'묵찌빠',br:'쌀보리',dt:'원판 다트',th:'투호',tk:'딱지치기',mb:'구슬치기',pt:'골프',bw:'활쏘기',om:'오목',ak:'알까기',rd:'동그란 딱지',sb:'사방치기',sg:'수건돌리기',aw:'팔씨름',yt:'엿치기',jg:'제기차기',gg:'공기놀이',mg:'무궁화 꽃',yn:'윷놀이',bn:'번데기 돌림판',ru:'운동회 달리기',bk:'박 터뜨리기',gm:'고무줄놀이',gr:'굴렁쇠',gl:'공 굴리기',bc:'벽돌깨기',bm:'돌담 쌓기',cg:'칠교놀이',pp:'종이비행기',sk:'물수제비',jc:'자치기',tp:'팽이치기',bs:'비석치기',ds:'원반 던지기',tt:'땅따먹기',jj:'찜뽕',tw:'나무 탑 뽑기',kt:'연날리기',sn:'스노보드',sj:'스키 점프',hp:'하프파이프',tr:'트램펄린',nl:'널뛰기',sw:'그네 방울 차기',vt:'뜀틀 넘기',sl:'눈썰매 언덕',jl:'긴 줄넘기',bb:'봅슬레이',sr:'눈썰매 경주',sm:'스키 활강',cs:'청룡열차',vk:'바이킹',fl:'통나무배',mt:'산길 자전거',dv:'다이빙'};
  function loadStats(){ var el=document.getElementById('nSt'); if(!el) return;
    run('stats',[apin,7],function(r){ el=document.getElementById('nSt'); if(!el) return; if(!r||!r.ok){ el.textContent='우리 사업장 숫자를 불러오지 못했어요'; return; }
      var g=r.games||{}, top=Object.keys(g).sort(function(a,b){ return g[b].n-g[a].n; }).slice(0,3), sm=r.sum||{n:0};
      el.innerHTML='<b style="color:#1B1A1F">우리 사업장 숫자 · 지난 7일</b><br>운영자와 겨룬 놀이 <b>'+(sm.n||0)+'번</b>'+(sm.n?' · 참여자가 이긴 판 <b>'+sm.rate+'%</b>':'')
        +(top.length?'<br>많이 한 놀이: '+top.map(function(k){ return esc(GNAME[k]||k)+' '+g[k].n+'판('+g[k].rate+'%)'; }).join(' · '):'')
        +'<br><span style="font-size:12px;color:#8A7A50">참여자 승률은 45% 안팎이 알맞아요</span>'; },function(){ var e2=document.getElementById('nSt'); if(e2) e2.textContent='우리 사업장 숫자를 불러오지 못했어요'; }); }
  /* ── v3.39 · 261215 · 관리 첫 화면 = 공통 틀 lf/admin.js v1.1 (방은 값만 넘김 · 총괄 대표 OK 12/14 17:24) ── */
  /* v3.40 · 채우기 셋 앞에 왜 넣는지(대표 12/15 14:13 · 사전 4장 5) — 놀이판에는 전화 · 내비 단추가 없어 부품 글 대신 놀이에서 실제로 생기는 것만 적음 */
  var WHY='상호를 넣으면 놀이판과 QR 안내에 그대로 나와요. 편한 것 하나만 누르세요.';
  document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('.lfa-sh [data-k=fill]')) setTimeout(function(){ var b=document.querySelector('.lfa-sh [data-fill]'), p=b&&b.closest('.lfa-sh').querySelector('h3 + p'); if(p) p.textContent=WHY; },0); },true);
  var BZ='';   /* 「명함으로 한 번에 채우기」에서 고른 것 — biz.js 에서 다시 묻지 않고 바로 엶(실수 27) */
  var P_AD='그때 그 놀이', TT={rec:'참여 기록',gift:'선물 설정',qr:'우리 사업장 QR',kk:'내 카카오에 잇기',biz:'기본 정보',shops:'가게들'};
  function crumbOn(){ var t=document.querySelector('.lfx-top.pv'), on=!!t, lc=gs.querySelector('.lfa-loc'); if(t) t.classList.add('cr'); if(lc) lc.style.visibility=on?'hidden':''; }   /* 위 띠가 있으면 경로는 위 띠 한 줄 · 없으면(사업장 주소 ?c=) 본문 위치 줄 */
  function crumbOff(){ var t=document.querySelector('.lfx-top'); if(t) t.classList.remove('cr'); ['data-lf-crumb','data-lf-title'].forEach(function(k){ document.body.removeAttribute(k); }); }
  function needJs(ok,src,done,bad){ if(ok()){ done(); return; } var sc=document.createElement('script'); sc.src=src; sc.onload=done; sc.onerror=bad; document.head.appendChild(sc); }
  function adminInfo(){ var sp=load('nori-shop',{}); return {'상호':window.NORI_CO||sp.s||'','전화':sp.t||'','주소':sp.a||'','카톡 문의 링크':sp.k||''}; }
  function adminHome(){
    open('<button class="x" type="button" data-c="x">닫기 ✕</button><div id="lfAdmin"></div>'); gs.firstChild.classList.add('adm');
    gs.querySelector('[data-c=x]').addEventListener('click',close);
    needJs(function(){ return !!window.LFAdmin; },'https://www.loveflow.ai.kr/lf/admin.js?v=1.3',mountHome,function(){ var e=$('lfAdmin'); if(e) e.innerHTML='<p class="note">관리 화면을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>'; }); }
  function mountHome(){ var el=$('lfAdmin'); if(!el) return;
    if(!el.getAttribute('data-w')){ el.setAttribute('data-w','1');
      el.parentNode.addEventListener('click',function(e){ if(window.NORI_CO&&e.target.closest('#lfAdmin [data-k=info]')){ e.stopPropagation(); admin('biz'); } },true); }   /* 명함이 이어진 사업장은 상호가 명함에서 옴 */
    var A=LFAdmin.mount('#lfAdmin',{ product:P_AD, paid:PI.plan==='paid'&&!PI.ended, until:String(PI.until||'').replace(/-/g,'.'), info:adminInfo(),
      linked:window.NORI_CARD&&window.NORI_CO?['디지털 명함']:[],
      people:['참여 기록','',['참여 기록 보기']], notice:['선물 안내','',['선물 설정']],
      manage:['우리 사업장 QR'].concat(window.NORI_KK?['내 카카오에 잇기']:[]).concat(MASTER?['가게들']:[]),
      linkable:'모바일 홈 · 명함', admins:null, stats:function(){ admin('rec'); }, loggedIn:function(){ return !!apin; }, login:function(){ location.href=MINE_IN('shop'); },
      fill:function(k){ LFAdminNow.close(); BZ=k==='mine'?'open':'scan'; admin('biz'); },
      save:function(k,v){ var b=load('nori-shop',{}), n={s:b.s||'',h:b.h||'사장님',t:b.t||'',a:b.a||'',k:b.k||''}; n[{'상호':'s','전화':'t','주소':'a','카톡 문의 링크':'k'}[k]]=String(v||'').trim();
        return new Promise(function(ok,bad){ shopSave(n,function(y){ if(y) ok(); else bad(); }); }); },
      act:function(n){ if(n==='참여 기록 보기') admin('rec'); else if(n==='선물 설정') admin('gift'); else if(n==='우리 사업장 QR') admin('qr'); else if(n==='내 카카오에 잇기') admin('kk'); else if(n==='가게들') admin('shops');
        else if(n==='유료 이용 알아보기'||n==='이용 연장') location.href='https://www.loveflow.ai.kr/nori/buy/'; else location.href='https://www.loveflow.ai.kr/mine/'; } });
    window.LFAdminNow=A;
    crumbOn();
    if(apin) run('stats',[apin,7],function(r){ if(!r||!r.ok||!$('lfAdmin')) return; var w=Date.now()-7*864e5;
      A.redraw({nums:[[(r.sum&&r.sum.n)||0,'운영자와 겨룬 놀이'],[REC.filter(function(x){ return x.status==='given'&&x.t>=w; }).length,'전달한 선물']],numsNote:'지난 7일'});
      crumbOn(); },function(){}); }
  function admin(tab){
    if(CL&&tab==='shop'){ adminHome(); return; }
    var tabs=CL?'<button class="bk" type="button" data-c="bk">‹ '+P_AD+' 관리</button><h3>'+TT[tab]+'</h3>':'<div class="tabs2'+(MASTER?' t4':'')+'" role="tablist"><button type="button" data-t="rec" aria-selected="'+(tab==='rec')+'">참여 기록</button><button type="button" data-t="gift" aria-selected="'+(tab==='gift')+'">선물 설정</button><button type="button" data-t="shop" aria-selected="'+(tab==='shop')+'">사업장</button>'+(MASTER?'<button type="button" data-t="shops" aria-selected="'+(tab==='shops')+'">가게들</button>':'')+'</div>', body='';
    if(CL&&!apin&&(tab==='rec'||tab==='gift'||tab==='kk')){ body=gate(tab); }
    else if(tab==='rec'){
      var today=new Date(); today.setHours(0,0,0,0);
      var head=(CL&&(PI.ended||(PI.plan==='paid'&&PI.left!=null&&PI.left<=30))?planLine():'')+(CL?'<div id="nSt" class="sum" style="font-size:13.5px">우리 사업장 숫자 불러오는 중…</div>':'');
      var td=REC.filter(function(r){ return r.t>=today.getTime(); }), wait=td.filter(function(r){ return r.status!=='given'; }).length;
      if(CL&&apin){ setTimeout(loadStats,0); }
      body=head+'<div class="stat"><div><b>'+td.length+'</b>오늘 참여자</div><div><b>'+td.filter(function(r){return r.win;}).length+'</b>이긴 참여자</div><div><b>'+wait+'</b>줄 선물</div><div><b>'+td.filter(function(r){return r.status==='given';}).length+'</b>전달 완료</div></div><div class="mlist">';
      if(!REC.length){ body+='<div class="sum">아직 기록이 없어요. 참여자가 놀이를 마치고 「선물 받기」를 누르면 여기에 쌓여요.</div>'; }
      REC.forEach(function(r){ var st=ST[isOld(r)?'old':r.status]; body+='<div class="mi"><b>'+esc(r.name)+(r.seat?' · '+esc(r.seat):'')+' — '+(r.did||/^g/.test(r.tier)?TIER[r.tier]+' ':'')+esc(smp(r.prize))+'</b><small>'+hm(r.t)+' · '+esc(r.gname)+' · '+esc(r.opp||'')+(LVTAG[r.lv]?'('+LVTAG[r.lv]+')':'')+' · '+(r.win?'이김':'짐')+' · '+esc(r.detail||'')+' · 번호 '+esc(r.code)+' · <span style="color:'+st[1]+';font-weight:900">'+st[0]+'</span></small><button type="button" data-g="'+r.id+'"'+(r.status==='given'?' disabled':'')+'>'+(r.status==='given'?'전달함':'전달하기')+'</button></div>'; });
      body+='</div>'+(REC.length?'<button class="go light" type="button" data-c="clr">이 폰 기록 삭제</button>':'');
    }
    else if(tab==='gift'){
      function sel(id,v){ var inList=PRESET.indexOf(v)>=0; return '<select id="'+id+'">'+PRESET.map(function(x){ return '<option'+(x===v?' selected':'')+'>'+esc(x)+'</option>'; }).join('')+'<option value="__own"'+(inList?'':' selected')+'>직접 쓰기</option></select><input id="'+id+'o" placeholder="선물 이름 쓰기" value="'+(inList?'':esc(v))+'" style="'+(inList?'display:none':'')+'">'; }
      var gv=GR||{on:0,m:[1,1,1],p:['','',''],rv:'',auto:''};
      body=(GR?'<label class="gO"><input type="checkbox" id="gOn"'+(gv.on?' checked':'')+'><span>포도송이 선물 쓰기<small>놀이를 마친 분이 할 일을 하나 할 때마다 포도가 한 송이씩 열리고, 송이 수에 따라 선물이 달라져요</small></span></label>'
        +'<div id="gA"><b class="gH">할 일</b>'+['이야기방에 사진 올리기','공유하기','리뷰 쓰기'].map(function(t,i){ return '<label class="gO s"><input type="checkbox" data-gm="'+i+'"'+(gv.m[i]?' checked':'')+(i===0&&!window.NORI_ROOM?' disabled':'')+'><span>'+t+(i===0&&!window.NORI_ROOM?'<small>이어진 이야기방이 있어야 쓸 수 있어요</small>':'')+'</span></label>'; }).join('')
        +'<label id="gRl">우리 가게 리뷰 링크<input id="gRv" type="url" inputmode="url" maxlength="290" placeholder="네이버 지도에서 복사한 주소" value="'+esc(gv.rv||gv.auto||'')+'"><span class="note" id="gRn">'+(gv.auto&&!gv.rv?'명함에 있는 네이버 주소를 불러왔어요. ':'')+'선물을 건 리뷰에는 선물 이벤트로 쓴 글이라는 말이 있어야 해요. 손님 화면 리뷰 버튼 밑에 안내가 나와요.</span></label>'
        +'<b class="gH">포도송이 선물</b><div id="gP"></div><button class="go light" type="button" data-c="gv" style="width:100%;margin-top:10px">손님 화면에서 보기</button></div>':'')
        +'<div id="gB" style="display:flex;flex-direction:column;gap:11px"><label>놀이를 마치면 받는 선물'+sel('s1',onePrize(SET.prizes))+'</label><p class="note" style="margin:0">이기든 지든 같은 선물을 받아요.'+(onePrize({p0:SET.prizes.p0})&&onePrize({p0:SET.prizes.p1})&&SET.prizes.p0!==SET.prizes.p1?' 앞서 이긴 분께 드리던 「'+esc(SET.prizes.p1)+'」은 이제 안 나가요.':'')+(onePrize(SET.prizes)?'':' 정하시기 앞에는 손님 화면에 선물이 안 나와요.')+'</p><label>오늘의 특별 선물 (비우면 안 보임)<input id="sS" maxlength="30" placeholder="예: 첫 손님 막걸리 한 병" value="'+esc(SET.prizes.sp||'')+'"></label>'
        +'<div class="rad"><b style="font-size:13px;color:#6B5A30">선물 주는 조건</b>'
        +'<label><input type="radio" name="cd" value="a"'+(SET.cond==='a'?' checked':'')+'><span>(가) 놀이만 마치면<small>쿠폰이 바로 열림 · 직원은 전달만 확인</small></span></label>'
        +'<label><input type="radio" name="cd" value="b"'+(SET.cond==='b'?' checked':'')+'><span>(나) 직원이 확인하고<small>직원 번호를 넣어야 전달</small></span></label>'
        +'<label><input type="radio" name="cd" value="c"'+(SET.cond==='c'?' checked':'')+'><span>(다) 이야기방에 남기면<small>참여자가 이야기방에 남긴 뒤 「이야기방에 남겼어요」를 누르면 쿠폰이 열림</small></span></label></div></div>'
        +(V>=15?'<label>쿠폰 쓰는 기한<select id="sD">'+[[1,'받은 날만'],[7,'7일'],[30,'30일'],[90,'90일'],[0,'기한 없음']].map(function(x){ return '<option value="'+x[0]+'"'+(x[0]===Number(SET.days)?' selected':'')+'>'+x[1]+'</option>'; }).join('')+'</select></label>'+(C?'<label>우리 가게 이야기방 주소 (선택)<input id="sR" type="url" inputmode="url" maxlength="290" placeholder="https://uriyagi.kr/ 로 시작하는 주소" value="'+esc(window.NORI_ROOM||'')+'"></label>':''):'')
        +'<div class="row2"><label>직원 번호'+(CL?' (바꿀 때만)':'')+'<input id="sP" inputmode="numeric" maxlength="6" value="'+(CL?'':esc(SET.staffPin))+'"></label><label>관리자 번호'+(CL?' (바꿀 때만)':'')+'<input id="sA" inputmode="numeric" maxlength="8" value="'+(CL?'':esc(SET.adminPin))+'"></label></div>'
        +'<button class="go dark" type="button" data-c="sv">저장</button>';
    }
    var sp=load('nori-shop',{s:'다복'});
    if(tab==='biz'){
      body=window.NORI_CO?'<div class="sum"><b>'+esc(window.NORI_CO)+'</b><br>상호는 <b>우리 디지털 명함</b>에서 와요. 명함에서 수정하면 10분 안에 놀이에도 바뀌어요.</div><a class="go dark" href="https://uriyagi.kr/card/my/?m=1" style="display:flex;align-items:center;justify-content:center;text-decoration:none">명함에서 수정 ›</a>'
        :'<p class="note" style="margin:0;font-size:14.5px">'+WHY+'</p><div id="lfBiz"></div><button class="go dark" type="button" data-c="svs">확인</button>'; }
    if(tab==='kk'&&apin){ body='<div class="sum" id="kkS">우리 사업장 놀이 관리를 내 카카오에 이으면 다른 휴대폰에서도 관리자 번호 없이 카카오로 들어와요. 「나의 사랑흐름」에도 보여요.</div><div id="kkB"></div>'; }
    if(tab==='shop'){ body='<label>상호<input id="hS" maxlength="8" value="'+esc(sp.s||'다복')+'"></label><div class="sum">놀이 상대 이름: <b>'+esc((sp.s||'다복')+' 사장님')+'</b></div><button class="go dark" type="button" data-c="svs">저장</button>'; }
    if(tab==='qr'||tab==='shop'){
      body+=''
        /* 261125 우리 사업장 QR — 포스터 · 현수막 · 탁자 위에 붙일 QR. 주소에 가게 번호(?c=)가 들어감 */
        +'<div class="sum">찾아온 분이 이 QR 로 들어오면 <b>'+esc(sp.s||'다복')+'</b> 놀이 · 선물 · 기록으로 이어져요.<br><span style="font-size:12.5px;word-break:break-all;color:#6B5A30">'+esc(qrURL())+'</span></div>'
        +'<img id="qrP" alt="우리 사업장 QR 포스터" style="display:block;width:100%;max-width:300px;margin:0 auto;border-radius:12px">'
        +'<div class="row2"><button class="go dark" type="button" data-c="qrs">QR 사진 저장</button><button class="go light" type="button" data-c="qru">링크 복사</button></div>'
        +'<p class="note" style="margin:0">저장이 안 되면 그림을 길게 눌러 저장하세요. 인쇄는 A4 한 장에 크게 뽑으면 돼요.</p>'
        /* 261126 사랑흐름 서비스 이용 입구 (총괄 47번 · 놀이 22번 v1.1) — 「매장」 칸 맨 아래 한 줄 · 개인 사업자 칸 */
        +'<p class="fuse" style="margin:14px 0 0;text-align:center"><a href="https://www.loveflow.ai.kr/use/#b" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;min-height:48px;padding:0 10px;font-size:14px;font-weight:800;color:#1E4A76;text-decoration:none">우리 비즈니스를 더 알리려면 · 서비스 이용 ›</a></p>';
    }
    if(tab==='shops'&&MASTER){
      body='<div class="sum">가게 <b>'+MASTER.rows.length+'곳</b> · 가게 명단은 파일 하나로 올려요. 먼저 내려받아 빈칸을 채우고 새 줄을 더해 다시 올리세요.</div>'
        +'<button class="go dark" type="button" data-c="fUp">가게 파일 올리기</button>'
        +'<div class="row2" style="grid-template-columns:1fr 1fr"><button class="go light" type="button" data-c="fDl">가게 내려받기</button><button class="go light" type="button" data-c="fPa">가게 붙여 넣기</button></div>'
        +'<input type="file" id="fF" accept=".xlsx,.csv,.txt,.xls,.hwp,.hwpx,.doc,.docx" hidden>'
        +'<div id="fPB" hidden><textarea id="fPT" rows="5" placeholder="엑셀 · 한글 · 카톡 표를 복사해 여기에 붙여 넣으세요" style="width:100%;font:inherit;font-size:14px;border:0;border-radius:12px;background:#F1ECE2;padding:10px"></textarea><button class="go dark" type="button" data-c="fPG" style="width:100%">가게 붙여 넣기</button></div>'
        +'<div id="fR"></div>'
        +'<div class="mlist" id="fL">'+shopsList()+'</div>';
    }
    open('<button class="x" type="button" data-c="x">닫기 ✕</button>'+(CL?'':'<h3>관리자 창</h3>')+tabs+body+(CL&&!(tab==='rec'&&apin)?'':'<p class="note">'+(CL?'기록은 구글 시트 「손님기록」에 함께 모여요. 「이 폰 기록 삭제」는 이 폰 화면만 비워요(시트는 그대로).':'시험판: 기록은 이 폰에만 남아요. 본 서비스에서는 손님 폰 기록이 구글 시트로 모여 주인장 폰에서 함께 봐요.')+'</p>'));
    gs.querySelector('[data-c=x]').addEventListener('click',close);
    if(CL) gs.firstChild.classList.add('ad2');
    var bk=gs.querySelector('[data-c=bk]'); if(bk) bk.addEventListener('click',adminHome); if(CL) crumbOn();
    if(tab==='kk'&&apin) kkPaint();
    if(tab==='biz'&&!window.NORI_CO) bizMount();
    var ai=gs.querySelector('[data-c=in]'); if(ai){ ai.addEventListener('click',function(){ var p=$('aP').value.trim(); if(!p) return; run('list',[p],function(r){ if(r&&r.ok){ apin=p; REC=r.recs; REC.forEach(function(x){ sent[x.id]=JSON.stringify(x); }); if(!C){ run('shopsDl',[p],function(d){ if(d&&d.ok) MASTER=d; },function(){}); } admin(tab); } else { $('aP').value=''; $('aP').placeholder='번호가 달라요'; $('aP').style.borderColor='#E1262D'; } }); }); }
    gs.querySelectorAll('.tabs2 button').forEach(function(b){ b.addEventListener('click',function(){ admin(b.getAttribute('data-t')); }); });
    gs.querySelectorAll('[data-g]').forEach(function(b){ b.addEventListener('click',function(){ var r=find(b.getAttribute('data-g'));
      if(CL){ run('give',[r.id,apin],function(x){ if(x&&x.ok){ r.status='given'; r.givenAt=Date.now(); sent[r.id]=JSON.stringify(r); save('nori-recs',REC); admin('rec'); } }); return; }
      r.status='given'; r.givenAt=Date.now(); save('nori-recs',REC); admin('rec'); }); });
    var c=gs.querySelector('[data-c=clr]'); if(c){ c.addEventListener('click',function(){ if(c.getAttribute('data-sure')){ REC=[]; mine=[]; save('nori-recs',REC); save('nori-mine',mine); admin('rec'); } else { c.setAttribute('data-sure','1'); c.textContent='한 번 더 누르면 지워져요'; } }); }
    ['s1'].forEach(function(id){ var e=$(id); if(e){ e.addEventListener('change',function(){ $(id+'o').style.display=e.value==='__own'?'':'none'; }); } });
    function pv(id){ var e=$(id); return e.value==='__own'?$(id+'o').value.trim():e.value; }
    /* v3.43 포도송이 칸 */
    var gr=null; if(tab==='gift'&&$('gOn')) (function(){ var P=GR.p.map(function(x){ return C?onePrize({p0:x}):x; }), W=['한','두','세'];
      function ms(){ return [0,1,2].map(function(i){ var e=gs.querySelector('[data-gm="'+i+'"]'); return e.checked&&!e.disabled?1:0; }); }
      function bad(u){ return !u?'':!/^https:\/\/[^\s"'<>]+\.[^\s"'<>]+$/i.test(u)?'https:// 로 시작하는 주소를 넣어 주세요':/^https:\/\/([^\/]*\.)?(google\.|goo\.gl|g\.page|g\.co)/i.test(u)?'구글 지도는 선물을 건 리뷰를 지워요. 네이버 주소를 넣어 주세요':''; }
      function paint(){ var on=$('gOn').checked, m=ms(), n=m[0]+m[1]+m[2], h=''; $('gA').style.display=on?'':'none'; $('gB').style.display=on?'none':'flex'; $('gRl').style.display=m[2]?'':'none';
        for(var k=0;k<n;k++){ var q=k===n-1?2:k; h+='<label class="gR"><span>'+W[k]+' 송이</span><input data-gp="'+q+'" maxlength="20" placeholder="예: '+['음료 한 잔','반찬 하나 더','떡볶이 한 접시'][q]+'" value="'+esc(P[q])+'"></label>'; } $('gP').innerHTML=h||'<p class="note">할 일을 하나 이상 켜 주세요</p>'; }
      gr=function(){ var m=ms(), rv=$('gRv').value.trim(), w=m[2]?(rv?bad(rv):'리뷰 링크를 넣거나 리뷰 쓰기를 꺼 주세요'):''; if(w){ toast2(w); $('gRv').focus(); return null; } if(!(m[0]+m[1]+m[2])){ toast2('할 일을 하나 이상 켜 주세요'); return null; } if(C&&!grapeSet(P,m[0]+m[1]+m[2])){ toast2('포도송이 선물 이름을 모두 적어 주세요'); var ge=[].filter.call(gs.querySelectorAll('[data-gp]'),function(e){ return !onePrize({p0:e.value}); })[0]; if(ge) ge.focus(); return null; } return {on:$('gOn').checked?1:0,m:m,p:P.slice(),rv:bad(rv)||rv===GR.auto?'':rv}; };
      gs.querySelector('#gA').addEventListener('input',function(e){ var q=e.target.getAttribute('data-gp'); if(q!=null) P[q]=e.target.value.trim()||(C?'':GR.p[q]); });
      $('gOn').addEventListener('change',paint); gs.querySelectorAll('[data-gm]').forEach(function(e){ e.addEventListener('change',paint); });
      gs.querySelector('[data-c=gv]').addEventListener('click',function(){ var x=gr(); if(!x) return; NORI_GRAPE.open({preview:1,shop:shop(),g:{go:x.m,p:x.p,rv:x.rv||GR.auto},done:[],room:'',url:'',ev:function(){},onClose:function(){ document.documentElement.classList.add('nori-gs'); }}); });
      paint(); })();
    var v=gs.querySelector('[data-c=sv]'); if(v){ v.addEventListener('click',function(){ var gx; if(gr){ if($('gOn').checked){ gx=gr(); if(!gx) return; } else gx={on:0,m:GR.m,p:GR.p,rv:GR.rv}; } var rm=$('sR')?$('sR').value.trim():null; if(rm&&!/^https:\/\/uriyagi\.kr\/[^\s"'<>]*$/.test(rm)){ toast2('이야기방 주소는 https://uriyagi.kr/ 로 시작해야 해요'); $('sR').focus(); return; } var one=pv('s1'); SET.prizes={p1:one,p0:one,sp:$('sS').value.trim()}; if($('sD')) SET.days=Number($('sD').value); var r=gs.querySelector('input[name=cd]:checked'); SET.cond=r?r.value:'a'; var sp=$('sP').value.trim(), sa=$('sA').value.trim();
      if(CL){ run('setSettings',[apin,{prizes:SET.prizes,cond:SET.cond,shop:load('nori-shop',null)||undefined,grape:gx,days:$('sD')?SET.days:undefined,room:rm==null?undefined:rm},sp,sa],function(x){ if(!x||!x.ok){ toast2('저장하지 못했어요. 다시 눌러 주세요'); return; } if(gx){ GR.on=gx.on; GR.m=gx.m; GR.p=gx.p; GR.rv=gx.rv; if(rm!=null){ window.NORI_ROOM=rm; roomFix(); } GR.go=[gx.m[0]&&window.NORI_ROOM?1:0,gx.m[1],gx.m[2]&&(gx.rv||GR.auto)?1:0]; } if(x&&x.ok){ if(sa){ apin=sa; } if(rm!=null){ window.NORI_ROOM=rm; roomFix(); } save('nori-gift-set',{prizes:SET.prizes,cond:SET.cond}); marquee(); giftFix(); v.textContent='저장했어요 ✓ (모든 참여자 폰에 적용)'; } }); return; }
      SET.staffPin=sp||'1234'; SET.adminPin=sa||'0000'; save('nori-gift-set',SET); marquee(); v.textContent='저장했어요 ✓'; }); }
    var vs=gs.querySelector('[data-c=svs]'); if(vs&&CL&&!window.NORI_CO){ var vb=vs; vb.addEventListener('click',function(){ var vs=vb, b=bizGet(); if(!b.s){ toast('상호를 넣어 주세요'); return; }
        if(!vs.getAttribute('data-sure')){ vs.setAttribute('data-sure','1'); vs.textContent='이대로 저장할까요? · 저장'; var q=document.createElement('div'); q.className='sum'; q.innerHTML='<b>'+esc(b.s)+'</b>'+(b.t?' · '+esc(b.t):'')+(b.a?'<br>'+esc(b.a):'')+(b.k?'<br>'+esc(b.k):''); vs.parentNode.insertBefore(q,vs); return; }
        if(!apin){ save('nori-shop-pend',b); location.href=MINE_IN('shop'); return; }
        shopSave(b,function(ok){ if(ok){ toast('저장했어요 ✓'); } adminHome(); }); }); vs=null; }
    if(vs){ vs.addEventListener('click',function(){ var shp={s:$('hS').value.trim()||'다복',h:'사장님'}; save('nori-shop',shp); shopText();
      if(CL){ run('setSettings',[apin,{prizes:SET.prizes,cond:SET.cond,shop:shp},'',''],function(){ admin('shop'); }); return; } admin('shop'); }); }
    var qp=$('qrP'); if(qp){ var png=qrPoster(); if(png){ qp.src=png; }
      gs.querySelector('[data-c=qrs]').addEventListener('click',function(){ var a=document.createElement('a'); a.href=qp.src; a.download='우리가게QR_'+(C||'기본')+'.png'; document.body.appendChild(a); a.click(); a.remove(); });
      gs.querySelector('[data-c=qru]').addEventListener('click',function(){ var u=qrURL(), b=this; function ok(){ b.textContent='복사했어요 ✓'; }
        if(navigator.clipboard){ navigator.clipboard.writeText(u).then(ok,function(){ prompt('주소',u); }); } else { prompt('주소',u); } }); }    if(tab==='shops'){ shopsWire(); }
  }
  /* v3.35 · 사업장 칸 = 공통 부품 lf/biz.js(명함 사진 읽기 card/parts.js 가 그 안에 있음) · 상호 · 전화 · 주소 세 칸만 */
  function bizMount(){ var el=$('lfBiz'); if(!el) return; var sp=load('nori-shop',{}), pend=load('nori-shop-pend',null)||{};
    var v={ name:pend.s||sp.s||'', tel:pend.t||sp.t||'', addr:pend.a||sp.a||'', kakao:pend.k||sp.k||'' };
    function go(){ try{ LFBiz.mount('lfBiz',{ what:'놀이', ask:false, fields:['name','tel','kakao','addr'], value:(v.name||v.tel||v.addr)?v:null }); if(BZ){ var bb=el.querySelector('[data-a='+BZ+']'); BZ=''; if(bb) bb.click(); } }catch(e){ el.innerHTML='<p class="note">사업장 정보 칸을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>'; } }
    if(window.LFBiz){ go(); return; } var sc=document.createElement('script'); sc.src='https://www.loveflow.ai.kr/lf/biz.js?v=8'; sc.onload=go; sc.onerror=function(){ el.innerHTML='<p class="note">사업장 정보 칸을 불러오지 못했어요. 잠시 뒤 다시 열어 주세요.</p>'; }; document.head.appendChild(sc); }
  function bizGet(){ var g=window.LFBiz?LFBiz.get():{}; ['name','tel','addr','kakao'].forEach(function(k){ var e=gs.querySelector('#lfBiz input[data-k='+k+']'); if(e&&e.value.trim()) g[k]=e.value; });   /* 칸에 적힌 그대로가 먼저 */
    return { s:String(g.name||'').trim(), h:'사장님', t:String(g.tel||'').trim(), a:String(g.addr||'').trim(), k:String(g.kakao||'').trim() }; }
  function shopSave(b,cb){ run('setSettings',[apin,{prizes:SET.prizes,cond:SET.cond,shop:b},'',''],function(x){ var ok=!!(x&&x.ok); if(ok){ save('nori-shop',b); window.NORI_SN=b.s||''; shopText(); } cb(ok); },function(){ cb(false); }); }
  function shopsList(){ return MASTER.rows.slice(0,5).map(function(r){ return '<div class="mi"><b>'+esc(r[0])+' · '+esc(r[1]||'(상호 아직)')+'</b><small>'+esc((function(){ var h=MASTER.head||[], a=h.indexOf('놀이를 마치면 선물'), m=h.indexOf('메모'); if(a<0) a=h.indexOf('참가 선물'); return [r[a]||'',r[m]||''].filter(Boolean).join(' · '); })())+'</small></div>'; }).join('')+(MASTER.rows.length>5?'<div class="sum" style="font-size:12.5px">그 밖 '+(MASTER.rows.length-5)+'곳은 「가게 내려받기」로 보세요</div>':''); }
  /* ── 가게 파일 올리기 (261125 · 사랑흐름-총괄-035 파일 올리기 공통 꼴 · 서버 v5) — 대표 번호 · 기본 주소에서만 ── */
  function shopsWire(){ var R=$('fR'), FR=null, FN='', FQ=''; if(!R) return;
    function loadXlsx(cb){ if(window.XLSX) return cb(); var sc=document.createElement('script'); sc.src='https://cdnjs.cloudflare.com/ajax/libs/xlsx/0.18.5/xlsx.full.min.js'; sc.onload=function(){ cb(); }; sc.onerror=function(){ cb(new Error('x')); }; document.head.appendChild(sc); }
    function splitText(t){ t=String(t||'').replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n'); var L=t.split('\n'); while(L.length&&!L[L.length-1].trim()){ L.pop(); } if(!L.some(function(x){ return x.trim(); })) return [];
      var hd=L.slice(0,10), d=hd.some(function(x){ return x.indexOf('\t')>=0; })?'\t':(hd.some(function(x){ return x.indexOf(',')>=0; })?',':(hd.some(function(x){ return x.indexOf('|')>=0; })?'|':null));
      return L.map(function(x){ if(!x.trim()) return []; if(!d) return x.trim().split(/\s{2,}/); if(d!==',') return x.split(d).map(function(c){ return c.trim(); });
        var o=[],c='',q=false; for(var i=0;i<x.length;i++){ var ch=x[i]; if(q){ if(ch==='"'&&x[i+1]==='"'){ c+='"'; i++; } else if(ch==='"'){ q=false; } else { c+=ch; } } else if(ch==='"'){ q=true; } else if(ch===','){ o.push(c.trim()); c=''; } else { c+=ch; } } o.push(c.trim()); return o; }); }
    function few(list,n,f){ return list.slice(0,n).map(f).join('')+(list.length>n?'<p class="note">그 밖 '+(list.length-n)+'줄</p>':''); }
    function show(d){ if(!d||!d.ok){ R.innerHTML='<div class="sum" style="color:#E1262D">'+esc((d&&d.msg)||'읽지 못했어요')+'</div>'; return; }
      var h='<div class="sum"><b style="color:#1B1A1F">'+esc(FN)+'</b> · '+d.rows+'줄 · 읽은 칸: '+esc(d.head.join(' · '))+(d.refused&&d.refused.length?'<br><span style="color:#E1262D">이 칸은 올리지 않아요: '+esc(d.refused.join(' · '))+'</span>':'')
        +'<br><b style="font-size:15px;color:#1B1A1F">빈칸 채움 '+d.fill+' · 새로 더함 '+d.add+' · 다른 값 '+d.diff+'곳 · 못 맞춘 줄 '+d.miss+'개</b></div>';
      if(d.done){
        h+='<div class="sum">'+(d.again?'이미 넣은 파일이에요(한 번만 넣었어요).':'넣었어요.')+'</div>';
        if(d.news&&d.news.length){ h+='<div class="sum"><b>새 가게 '+d.news.length+'곳</b> — 번호는 지금 한 번만 보여요. 꼭 내려받아 두세요.'+few(d.news,5,function(x){ return '<p class="note" style="color:#1B1A1F">'+esc(x.c)+' · '+esc(x.s||'(상호 아직)')+' · 관리자 '+esc(x.admin)+' · 직원 '+esc(x.staff)+'</p>'; })+'</div><button class="go dark" type="button" data-c="fNew" style="width:100%">새 가게 번호 내려받기</button>'; }
        R.innerHTML=h; try{ R.scrollIntoView({block:'start'}); }catch(e){} var nb=R.querySelector('[data-c=fNew]'); if(nb){ nb.addEventListener('click',function(){ csv('그때그놀이_새가게번호',[['가게 번호','상호','관리자 번호','직원 번호','손님 주소']].concat(d.news.map(function(x){ return [x.c,x.s,x.admin,x.staff,x.url]; }))); }); }
        run('shopsDl',[apin],function(z){ if(z&&z.ok){ MASTER=z; var L=$('fL'); if(L){ L.innerHTML=shopsList(); } var n=gs.querySelector('.sum b'); if(n&&/곳$/.test(n.textContent)){ n.textContent=MASTER.rows.length+'곳'; } } },function(){}); return; }
      if(d.diff){ h+='<label style="flex-direction:row;align-items:center;gap:8px;font-size:14px"><input type="checkbox" id="fOv" style="width:auto"> 다른 값 '+d.diff+'곳은 파일대로</label>'; }
      h+='<div class="row2" style="grid-template-columns:1.4fr 1fr"><button class="go dark" type="button" data-c="fGo"'+((d.fill+d.add+d.diff)?'':' disabled')+'>가게 올리기</button><button class="go light" type="button" data-c="fNo">취소</button></div>';
      if(d.diffs.length){ h+='<p class="note"><b>다른 값</b></p>'+few(d.diffs,3,function(x){ return '<p class="note">'+x.line+'째 줄 · '+esc(x.name)+' · '+esc(x.col)+': 지금 「'+esc(x.old)+'」 › 파일 「'+esc(x.now)+'」</p>'; }); }
      if(d.misses.length){ h+='<p class="note"><b>못 맞춘 줄</b></p>'+few(d.misses,3,function(x){ return '<p class="note" style="color:#E1262D">'+x.line+'째 줄 · '+(x.name?esc(x.name)+' · ':'')+esc(x.why)+'</p>'; }); }
      if(d.notes.length){ h+='<p class="note"><b>넣지 않은 칸</b></p>'+few(d.notes,3,function(x){ return '<p class="note">'+x.line+'째 줄 · '+esc(x.msg)+'</p>'; }); }
      R.innerHTML=h; try{ R.scrollIntoView({block:'start'}); }catch(e){}
      R.querySelector('[data-c=fNo]').addEventListener('click',function(){ FR=null; R.innerHTML=''; });
      R.querySelector('[data-c=fGo]').addEventListener('click',function(){ var b=this; b.disabled=true; b.textContent='넣는 중이에요…'; var ov=$('fOv');
        run('shopFile',[apin,FR,false,!!(ov&&ov.checked),FQ,FN],function(r){ if(!r||!r.ok){ b.disabled=false; b.textContent='가게 올리기'; toast((r&&r.msg)||'넣지 못했어요'); return; } show(r); },function(){ b.disabled=false; b.textContent='가게 올리기'; toast('서버 연결이 잠깐 안 돼요. 다시 눌러 주세요'); }); }); }
    function preview(rows,name){ FR=rows; FN=name; FQ='S'+Date.now().toString(36)+Math.random().toString(36).slice(2,8); R.innerHTML='<div class="sum">맞춰 보는 중이에요…</div>';
      run('shopFile',[apin,rows,true,false,'',name],show,function(){ R.innerHTML=''; toast('서버 연결이 잠깐 안 돼요. 다시 눌러 주세요'); }); }
    function csv(nm,rows){ var t='\uFEFF'+rows.map(function(r){ return r.map(function(c){ c=String(c==null?'':c); return /[",\n]/.test(c)?'"'+c.replace(/"/g,'""')+'"':c; }).join(','); }).join('\n');
      var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([t],{type:'text/csv'})); a.download=nm+'.csv'; document.body.appendChild(a); a.click(); a.remove(); }
    gs.querySelector('[data-c=fUp]').addEventListener('click',function(){ $('fF').click(); });
    gs.querySelector('[data-c=fPa]').addEventListener('click',function(){ var b=$('fPB'); b.hidden=!b.hidden; if(!b.hidden){ $('fPT').focus(); } });
    gs.querySelector('[data-c=fPG]').addEventListener('click',function(){ var r=splitText($('fPT').value); if(!r.length){ toast('붙여 넣은 표가 없어요'); return; } preview(r,'붙여 넣은 표'); });
    $('fF').addEventListener('change',function(){ var f=this.files&&this.files[0]; if(!f) return; var nm=f.name, lo=nm.toLowerCase(); this.value='';
      if(/\.xls$/.test(lo)){ toast('옛 엑셀(.xls)은 읽지 못해요. 표를 복사해 「가게 붙여 넣기」로 넣어 주세요'); return; }
      if(/\.(hwp|hwpx|doc|docx)$/.test(lo)){ toast('한글 · 워드 파일은 읽지 못해요. 표를 복사해 「가게 붙여 넣기」로 넣어 주세요'); return; }
      if(/\.xlsx$/.test(lo)){ loadXlsx(function(err){ if(err){ toast('엑셀을 여는 도구를 불러오지 못했어요. CSV로 저장해 올려 주세요'); return; }
        var rd=new FileReader(); rd.onload=function(){ try{ var wb=XLSX.read(rd.result,{type:'array'}), ws=wb.Sheets[wb.SheetNames[0]]; preview(XLSX.utils.sheet_to_json(ws,{header:1,raw:false,defval:''}),nm); }catch(e){ toast('이 파일은 열 수 없어요. CSV로 저장해 올려 주세요'); } }; rd.readAsArrayBuffer(f); }); return; }
      var rd=new FileReader(); rd.onload=function(){ var t=String(rd.result||''); if(/\uFFFD/.test(t.slice(0,2000))){ var r2=new FileReader(); r2.onload=function(){ preview(splitText(r2.result),nm); }; r2.readAsText(f,'euc-kr'); return; } preview(splitText(t),nm); }; rd.readAsText(f,'utf-8'); });
    gs.querySelector('[data-c=fDl]').addEventListener('click',function(){ var rows=[MASTER.head].concat(MASTER.rows), d=new Date(), nm='그때그놀이_가게_'+String(d.getFullYear()).slice(2)+('0'+(d.getMonth()+1)).slice(-2)+('0'+d.getDate()).slice(-2);
      loadXlsx(function(err){ try{ if(err) throw err; var ws=XLSX.utils.aoa_to_sheet(rows), wb=XLSX.utils.book_new(); ws['!cols']=MASTER.head.map(function(h){ return {wch:/주소|메모|방/.test(h)?34:14}; }); XLSX.utils.book_append_sheet(wb,ws,'가게'); var buf=XLSX.write(wb,{bookType:'xlsx',type:'array'});
        var a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([buf],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'})); a.download=nm+'.xlsx'; document.body.appendChild(a); a.click(); a.remove(); toast('가게 명단을 엑셀로 내려받았어요'); }
        catch(e){ csv(nm,rows); toast('엑셀 도구가 없어 CSV로 내려받았어요'); } }); });
  }
  /* ── 우리 사업장 QR (261125) ── 가게 번호가 있으면 ?c=번호 · 없으면 기본 주소 */
  function qrURL(){ var b=String(window.NORI_URL||'https://www.loveflow.ai.kr/nori/').replace(/[?#].*$/,''); return C?b+'?c='+C:b; }
  function prizeLine(){ var p=grapeOn()?'':onePrize(SET.prizes); return p?'놀이를 마치면 '+p:(noGift()?'휴대폰으로 옛날 놀이 한 번':C?'놀이를 마치면 선물':'놀이를 마치면 선물이나 쿠폰'); }
  function qrPoster(){ if(typeof qrcode!=='function') return '';
    var q=qrcode(0,'M'); q.addData(qrURL()); q.make(); var n=q.getModuleCount();
    var W=1080,H=1440, cv=document.createElement('canvas'); cv.width=W; cv.height=H; var g=cv.getContext('2d'); if(!g) return '';
    var F='"Pretendard","Noto Sans KR","Apple SD Gothic Neo","Malgun Gothic",sans-serif';
    g.fillStyle='#FFFFFF'; g.fillRect(0,0,W,H);
    g.fillStyle='#16181D'; g.fillRect(0,0,W,190);
    g.textAlign='center'; g.textBaseline='middle';
    g.fillStyle='#FFC21A'; g.font='900 92px '+F; g.fillText('그때 그 놀이',W/2,98);
    g.fillStyle='#16181D'; g.font='900 64px '+F; g.fillText(shop()+'에서 옛날 놀이 겨루기!',W/2,292);
    var sz=720, cell=Math.floor(sz/(n+8)), qs=cell*(n+8), x0=Math.round((W-qs)/2), y0=370;
    g.fillStyle='#FFFFFF'; g.fillRect(x0,y0,qs,qs); g.fillStyle='#000000';
    for(var r=0;r<n;r++){ for(var c=0;c<n;c++){ if(q.isDark(r,c)){ g.fillRect(x0+(c+4)*cell,y0+(r+4)*cell,cell,cell); } } }
    var yb=y0+qs+40;
    g.fillStyle='#16181D'; g.font='800 48px '+F; g.fillText('휴대폰 카메라로 비춰 보세요',W/2,yb+20);
    g.fillStyle='#E1262D'; g.font='900 54px '+F; g.fillText(prizeLine(),W/2,yb+110);
    g.fillStyle='#6B5A30'; g.font='700 40px '+F; g.fillText('가입 · 앱 설치 없이 바로 놀아요',W/2,yb+190);
    g.fillStyle='#9A8B66'; g.font='600 28px '+F; g.fillText(qrURL().replace(/^https?:\/\//,''),W/2,H-50);
    try{ return cv.toDataURL('image/png'); }catch(e){ return ''; } }

  /* ── 메인 화면에 선물 · 상호 반영 ── */
  function marquee(){ giftFix(); var m=document.querySelector('.mq-in'); if(!m) return;
    if(grapeOn()){ var n=GR.go[0]+GR.go[1]+GR.go[2], h='<span class="tag">푸짐한 선물</span><span>이곳 사장님의 마음과 정성을 담아 선물을 준비했습니다</span>'; for(var k=0;k<n;k++) h+='<span><b>🍇 '+['한','두','세'][k]+' 송이</b>'+esc(smp(k===n-1?GR.p[2]:GR.p[k]))+'</span>'; m.innerHTML=h+'<span><b>받는 법</b>놀이를 마치면 「선물 받기」</span>'; return; }
    /* v3.44b 대표 12/18 09:24: 「푸짐한 선물」 옆에 사탕 같은 작은 선물 이름을 띄우지 않음 · 서버 답 전에도 같은 글 */
    m.innerHTML='<span class="tag">푸짐한 선물</span><span>이곳 사장님의 마음과 정성을 담아 선물을 준비했습니다</span><span><b>받는 법</b>놀이를 마치면 「선물 받기」</span>'; }
  function shopText(){ var s=shop(); if(!C&&/다복$/.test(s)) s='다복'; document.querySelectorAll('.shopN').forEach(function(e){ e.textContent=s; }); var r=document.querySelector('.room'); if(r&&r.childNodes[1]){ r.childNodes[1].nodeValue=s+' 이야기방'; } }
  function toast(t){ var el=document.getElementById('toast'); if(!el) return; el.textContent=t; el.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(function(){ el.classList.remove('on'); },2400); }

  /* ── 연결 ── */
  /* v3.9b · 261225 · 그때-1218-05 (대표 OK 12/21) 휴대폰 뒤로 가기: 선물 · 내 선물함 · 관리자 창 · 메뉴 · 포도송이가 열린 채 누르면 그 창만 닫힘(놀이 창 · 화면 밖으로 안 나감) · 단추로 닫으면 쌓은 한 칸을 조용히 걷음 · lf/stay.js guard 와 같은 꼴 */
  (function(){ if(!window.MutationObserver||!history.pushState) return; var G=[], skip=0;
    /* 놀이 창 뒤로 가기(build017)가 먼저 불리므로 그쪽이 window.noriShPop() 을 먼저 부름 · 그 처리가 없는 쪽이면 여기서 받음 */
    function pop(){ if(skip>0){ skip--; return true; } var g=G.pop(); if(!g) return false; g.byBack=true; try{ g.close(); }catch(e){} return true; }
    window.noriShPop=pop;
    window.addEventListener('popstate',function(ev){ if(window.__noriOvHook) return; if(pop()) ev.stopImmediatePropagation(); },true);
    function guard(el,cls,cl,late){ var g={close:cl,byBack:false}, was=late?false:el.classList.contains(cls);
      function chk(){ var now=el.classList.contains(cls); if(now===was) return; was=now;
        if(now){ g.byBack=false; try{ history.pushState({noriSh:1},'',location.href); G.push(g); }catch(e){} return; }
        if(g.byBack){ g.byBack=false; return; }
        var i=G.indexOf(g); if(i>-1){ G.splice(i,1); skip++; try{ history.back(); }catch(e){ skip--; } } }
      new MutationObserver(chk).observe(el,{attributes:true,attributeFilter:['class']}); if(late) chk(); }
    guard(gs,'on',close); guard(menu,'on',function(){ menu.classList.remove('on'); });
    var gpD=0; function gpF(){ var r=gpD?null:document.querySelector('body > .gp[role=dialog]'); if(!r) return; gpD=1; gpW.disconnect(); guard(r,'on',function(){ if(window.NORI_GRAPE) NORI_GRAPE.close(); },true); }
    var gpW=new MutationObserver(gpF); gpW.observe(document.body,{childList:true}); gpF();
  })();
  window.addEventListener('message',function(e){ var d=e.data; if(!d||typeof d!=='object') return; if(d.nori==='result'&&d.r){ result(d.r); } if(d.nori==='gift'){ claim(); } });
  var bur=document.querySelector('.burger'); if(bur){ bur.style.cursor='pointer'; bur.setAttribute('role','button'); bur.setAttribute('aria-label','메뉴'); bur.setAttribute('tabindex','0');
    bur.addEventListener('click',function(e){ e.stopPropagation(); menu.classList.toggle('on'); }); }
  document.addEventListener('click',function(){ menu.classList.remove('on'); });
  menu.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; menu.classList.remove('on'); var mm=b.getAttribute('data-m'); if(mm==='mine'){ myBox(); } else if(mm==='guide'){ location.href='guide/'+(C?'?c='+C:''); } else if(mm==='home'){ if(window.LFHomeAdd){ LFHomeAdd(); } else { toast('크롬 · 사파리 메뉴에서 「홈 화면에 추가」를 눌러 주세요'); } } else if(mm==='share'){ var f=document.getElementById('fShare'); if(f){ f.click(); } } else { adminLogin(); } });
  marquee(); shopText();
  /* v3.43 번호 없는 /nori/ 는 사랑흐름 아래 띠가 「내 선물함 · 처음으로 · 공유하기」 줄을 덮어 못 누르던 것 — 띠 높이만큼 올림 */
  function lift(){ var f=document.querySelector('nav.fbar'), t=document.getElementById('lfxTab'); if(!f) return; var h=t&&getComputedStyle(t).display!=='none'&&getComputedStyle(t).position==='fixed'?t.offsetHeight:0; f.style.bottom=h?h+'px':''; document.body.style.paddingBottom=h?(h+f.offsetHeight+8)+'px':''; }
  [300,900,2000,4000].forEach(function(ms){ setTimeout(lift,ms); }); window.addEventListener('resize',lift); try{ new MutationObserver(function(){ setTimeout(lift,30); }).observe(document.documentElement,{attributes:true,attributeFilter:['class']}); }catch(e){}
  /* v3.42 첫 칸 손가락: 처음 온 분께만 · 놀이를 하나 누르면 사라짐 (글 안내 대신 · 대표 12/15 17:34) */
  (function(){ var f=document.querySelector('.grp .games .g:not(.soon)'); if(!f||load('nori-tap',0)) return; f.classList.add('tapme');
    document.addEventListener('click',function(e){ if(e.target.closest&&e.target.closest('.games .g')){ f.classList.remove('tapme'); save('nori-tap',1); } },true); })();
  /* v3.12 · 서버 v9 info.room(남기는 방) · info.ask(상담하기 가는 곳) */
  function roomSet(x){ if(!x) return; window.NORI_SN=(x.set&&x.set.shop&&x.set.shop.s)||''; if(C) shopText(); window.NORI_KK=!!x.kakao; window.NORI_OWNER=!!x.owner;   /* v13 주인 계정이 이어진 사업장이면 관리자 번호 칸을 숨김 */ window.NORI_CO=x.nameFrom==='card'?((x.set&&x.set.shop&&x.set.shop.s)||''):'';   /* v12 상호는 명함에서(총괄-1212-21) */   /* v12 서버가 카카오 잇기를 알 때만 단추 */ PI={plan:x.plan||'free',until:x.until||'',left:(typeof x.left==='number')?x.left:null,ended:!!x.ended}; window.NORI_CARD=(x.card&&/^https:\/\/uriyagi\.kr\/card\/C-\d{4}\/$/.test(x.card))?x.card:''; if(!C&&!window.NORI_CARD) window.NORI_CARD=BASE_CARD; cardFix(); window.NORI_ROOM=(x.room&&/^https:\/\/uriyagi\.kr\//.test(x.room))?x.room:''; if(!C&&(!window.NORI_ROOM||/^https:\/\/uriyagi\.kr\/?$/.test(window.NORI_ROOM))) window.NORI_ROOM=BASE_ROOM; roomFix(); if(x.ask&&/^https:\/\//.test(x.ask)) ASK=x.ask; if(typeof x.free==='number') FREE=x.free; GR=x.grape&&x.grape.go&&x.grape.p?x.grape:null; if(GR) marquee(); }
  /* 시험판(lab)은 기록 서버로 보내지 않음 · 남기는 방을 보려고 info 하나만 읽음(NORI_INFO_API) */
  if(!CL&&window.NORI_INFO_API){ try{ fetch(window.NORI_INFO_API,{method:'POST',body:JSON.stringify({fn:'info',args:[],c:C})}).then(function(r){ return r.json(); }).then(function(j){ if(j&&j.ok) roomSet(j.res); }).catch(function(){}); }catch(e){} }
  function infoGet(ok,bad){ run('info',[],function(x){ if(!x) return; INFO=true; V=Number(x.v)||0; if(x.days!=null) SET.days=x.days; if(x.unknown&&C){ BADC=true; window.NORI_SN=''; window.NORI_ROOM=''; window.NORI_CARD=''; try{ localStorage.removeItem('nori-c'); }catch(e){} shopText(); roomFix(); giftFix(); { var bp=document.getElementById('nBadc')||document.createElement('p'); bp.id='nBadc'; bp.setAttribute('role','status'); bp.style.cssText='margin:8px 16px;text-align:center;font-size:15px;font-weight:700;line-height:1.5'; bp.textContent='이 QR은 지금 쓰지 않는 번호예요. 놀이는 그대로 즐기실 수 있어요.'; var bpAt=function(){ var g=document.querySelector('.nl-gift'), a=document.querySelector('.app'); if(g) g.parentNode.insertBefore(bp,g); else if(!bp.parentNode) a.insertBefore(bp,a.firstChild); }; bpAt(); setTimeout(bpAt,900); setTimeout(bpAt,2600); } if(ok) ok(); /* 261231 없는 번호면 다복 견본을 보이지 않고 사실대로 알림 */ return; } if(!window.NORI_URL){ window.NORI_URL=x.url||''; } if(x.plan){ SET.plan=x.plan; } if(x.stop){ STOP=true; } if(x.set){ if(x.set.prizes){ var xp=x.set.prizes; SET.prizes={p1:xp.p1||'',p0:xp.p0||'',sp:xp.sp||''}; } else if(C){ SET.prizes={p1:'',p0:'',sp:''}; } if(x.set.cond){ SET.cond=x.set.cond; } if(x.set.shop){ save('nori-shop',x.set.shop); } marquee(); shopText(); } else if(C){ SET.prizes={p1:'',p0:'',sp:''}; } roomSet(x); giftFix(); if(ok) ok(); },bad||function(){}); }
  infoGet();
  window.addEventListener('online',function(){ if(!INFO) infoGet(); });
  /* 공유 주소(?from=share)로 들어온 첫 화면 — 이 창(세션)에서 한 번만 */
  try{ if(/[?&]from=share(&|$)/.test(location.search)&&!sessionStorage.getItem('nori-opened')){ sessionStorage.setItem('nori-opened','1'); setTimeout(function(){ ev('open'); },1200); } }catch(e){}
  return {claim:claim, myBox:myBox, result:result, ev:ev, storyOk:storyOk, limit:limitSheet};
})();
