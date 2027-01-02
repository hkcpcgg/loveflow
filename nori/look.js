/* ★ 현재 버전 ▶ nori/look.js · v1.3 · 270101 · 본부에서 연 때 「본부로」 띠가 「명함으로 돌아가기」를 덮던 것(대표 1/1 22:38 OK) · v1.2 · 261230 · 가게 모습 (대표 12/30 17:34 「ok」 · 시안 「가게 색 놀이판」 v0.5 · 지적 모음 192 · 193 · 196 · 198번)
   하는 일: 놀이판 첫 화면 · 놀이 시작 화면 · 결과 카드에 가게 사진과 가게 색을 입힘. 무늬 없음 · 사진 한 장 · 큰 버튼 하나 · 놀이는 셋씩, 열 때마다 섞임.
   원칙: 원래 놀이판(nori/index.html)은 안 바꿈. 이 파일이 안 열리거나 주소에 ?look=0 이 있으면 앞 모습 그대로.
   가게 더하기: SHOPS 에 한 줄(상호 · 사진 · 로고 · 색). 없는 가게는 사진 대신 놀이 장면을 크게 보임. 가게가 스스로 고르는 칸은 놀이 서버가 있어야 함(대표 승인 뒤). */
(function(){
  'use strict';
  var d=document, H=d.documentElement; if(/[?&]look=0(&|$)/.test(location.search)||window.NORI_EDU) return;
  var app=d.querySelector('.app'), ovF=d.getElementById('ovF'); if(!app||!d.querySelector('.shopN')) return;
  var B='/nori/img/look/';
  /* 색: bg 바탕 · pan 연한 칸 · ink 글자 · main 버튼 · on 버튼 글자 — 같은 계열에서 밝기만 다르게 */
  var COL={baekja:{bg:'#F5F1E8',pan:'#FFFFFF',ink:'#24201C',main:'#2B2622',on:'#F8F3E8'}};
  /* 이름이 아니라 가게 번호로 찾음(이름이 비슷한 다른 가게에 안 나오게 · 마케-1230-09 ①). 다복은 번호 없는 주소라 c 가 빈 글 */
  var SHOPS=[{c:'',img:B+'shop-dabok.jpg',logo:B+'shop-dabok-logo.png',col:'baekja'}];
  var GAMES=[['coaster','청룡열차','만세를 부르며 뚝 떨어져요'],['dive','다이빙','높은 곳에서 빙글 돌아 쏙'],['ski','스키 점프','바람을 타고 멀리 날아요'],['board','스노보드','하늘에서 빙글빙글 돌아요'],['tramp','트램펄린','점점 더 높이 튀어 올라요'],['neol','널뛰기','짝꿍과 번갈아 솟아올라요'],['swing','그네 방울 차기','높은 방울일수록 점수가 많아요'],['srace','눈썰매 경주','눈 언덕을 나란히 내려가요'],['kite','연날리기','상대 연줄을 먼저 끊어요'],['bob','봅슬레이','넷이 함께 얼음 길을 달려요'],['slalom','스키 활강','깃발 문 사이를 빠져나가요'],['pipe','하프파이프','벽을 차고 하늘로 솟아요']];
  function link(k){ return d.querySelector('a.g[href^="/nori/play/'+k+'/"]'); }
  GAMES=GAMES.filter(function(g){ return link(g[0]); }); if(GAMES.length<6) return;
  for(var i=GAMES.length-1;i>0;i--){ var r=Math.floor(Math.random()*(i+1)), t=GAMES[i]; GAMES[i]=GAMES[r]; GAMES[r]=t; }
  /* 가게 번호로 온 손님: 서버가 상호를 알려 주기 앞에는 아무 가게 이름도 사진도 안 보임(다복이나 앞에 간 가게가 잠깐 나오던 것) · 한 번 알면 이 폰에 기억 */
  var CQ=(/[?&]c=(\d{3,4})(?:&|$)/.exec(location.search)||[])[1]||'', late=false, mem=null; try{ mem=JSON.parse(localStorage.getItem('nl-shop')||'null'); }catch(e){}
  function known(){ return !CQ||window.NORI_C===''||window.NORI_SN!==undefined||!!(mem&&mem.c===CQ&&mem.s); }
  function name(){ if(CQ&&window.NORI_C!==''){ if(window.NORI_SN===undefined) return mem&&mem.c===CQ?mem.s:''; if(!window.NORI_SN) return ''; } return (d.querySelector('.shopN').textContent||'').trim()||'다복'; }
  function shop(){ var c=window.NORI_C===''?'':CQ; for(var i=0;i<SHOPS.length;i++) if(SHOPS[i].c===c) return SHOPS[i]; return {col:'baekja'}; }
  function vars(c){ return '--nl-bg:'+c.bg+';--nl-pan:'+c.pan+';--nl-ink:'+c.ink+';--nl-main:'+c.main+';--nl-on:'+c.on; }
  function el(t,c,p){ var e=d.createElement(t); if(c) e.className=c; if(p) p.appendChild(e); return e; }
  function css(doc,txt){ var s=doc.createElement('style'); s.textContent=txt; doc.head.appendChild(s); }

  css(d,'html.nl,html.nl body,html.nl .app,html.nl .body{background:var(--nl-bg)!important}html.nl .app{color:var(--nl-ink)}'
    +'html.nl .top .ttl,html.nl .mq,html.nl .how1{display:none!important}html.nl .top{position:absolute!important;top:0;left:0;right:0;z-index:5;background:none!important;height:0!important;padding:0!important}html.nl .top button{background:rgba(255,255,255,.88)!important;color:#24201C!important}'
    +'html.nl .app{position:relative}html.nl:not(.nl-all) .grp,html.nl:not(.nl-all) nav.fbar{display:none!important}html.nl:not(.nl-all) .app{padding-bottom:0}'
    +'html.nl.nl-all .nl-home{display:none}html:not(.nl-all) .nl-bar{display:none}.nl-bar{display:flex;align-items:center;justify-content:center;min-height:58px;font-weight:700;font-size:19px;padding:0 84px;text-align:center}'
    +'html.nl .g{background:var(--nl-pan)!important}html.nl .grp h2,html.nl .g b{color:var(--nl-ink)!important}html.nl nav.fbar{background:var(--nl-bg)!important}html.nl nav.fbar button{background:var(--nl-main)!important;color:var(--nl-on)!important}html.nl nav.fbar button svg{stroke:currentColor!important}html.nl nav.fbar button.home{background:var(--nl-pan)!important;color:var(--nl-ink)!important}'
    +'html.nl .room{background:var(--nl-pan)!important}html.nl .room .ri{background:var(--nl-bg)}'
    +/* 명함에서 온 손님(?from=card)의 「명함으로 돌아가기」: 첫 화면은 사진 왼쪽 위 · 놀이 모두 보기는 맨 위 한 줄(총괄-1230-35) */'html.nl #nBack{color:var(--nl-ink)!important;border-bottom:0!important}html.nl:not(.nl-all) #nBack{position:absolute!important;top:7px;left:8px;z-index:5;min-height:44px!important;padding:0 16px 0 12px!important;border-radius:22px;background:rgba(255,255,255,.92);color:#24201C!important}'
    +/* 본부에서 연 때: 맨 위 「본부로」 띠가 「명함으로 돌아가기」와 「소리」를 덮지 않게 그만큼 내림(v1.3) */'html.nl #lfHqBack~.app{margin-top:49px}'
    +'.nl-home{display:flex;flex-direction:column;text-align:center;min-height:max(640px,min(100vh,800px));min-height:max(640px,min(100svh,800px));font-size:16px;line-height:1.5;word-break:keep-all}.nl-home *{box-sizing:border-box}'
    +'.nl-home button{font:inherit;color:inherit;border:0;background:none;padding:0;cursor:pointer}.nl-home button:focus-visible{outline:3px solid var(--nl-main);outline-offset:2px}'
    +'.nl-pic{display:block;width:100%;flex:1 1 190px;min-height:190px;max-height:400px;overflow:hidden;border-radius:0 0 50% 50%/0 0 34px 34px;background:var(--nl-pan)}.nl-pic img{display:block;width:100%;height:100%;object-fit:cover}'
    +'.nl-logo{display:block;height:84px;margin:12px auto 0;flex:none}.nl-name{font-family:"Gowun Batang","Noto Sans KR",serif;font-weight:700;font-size:31px;line-height:1.25;margin:20px 18px 4px;overflow-wrap:anywhere}.nl-name.lg{font-size:25px}.nl-gift{margin:0 20px 14px}'
    +'.nl-sw{flex:none;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain}.nl-sw::-webkit-scrollbar{display:none}.nl-sw>div{flex:0 0 100%;scroll-snap-align:start;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding:0 20px;align-items:start}'
    +'.nl-sw button{font-size:15px;font-weight:600;line-height:1.3}.nl-sw img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:24px;margin-bottom:6px;background:var(--nl-pan)}'
    +'.nl-dot{flex:none;display:flex;justify-content:center;margin:0 0 2px}.nl-dot button{width:44px;height:40px;display:grid;place-items:center}.nl-dot button::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--nl-ink);opacity:.28}.nl-dot button[aria-current=true]::before{opacity:1}'
    +'.nl-home .nl-go{flex:none;margin:0 24px;min-height:56px;border-radius:28px;background:var(--nl-main);color:var(--nl-on);font-weight:700;font-size:18px}.nl-link{flex:none;display:flex;justify-content:center;gap:18px;padding:4px 0 12px}.nl-link button{min-height:48px;padding:0 12px;font-size:15px}'
    +'html.nl.lfx:not(.lfx-own) .nl-home{min-height:max(540px,min(100svh - 116px,800px))}html.nl.lfx:not(.lfx-own) .nl-pic{flex-basis:150px;min-height:150px}'
    +'@media (max-height:600px){html.nl .nl-home{min-height:min(100svh,600px)}html.nl.lfx:not(.lfx-own) .nl-home{min-height:0}html.nl .nl-home .nl-pic{flex:0 0 118px;min-height:118px}.nl-home .nl-logo{height:60px;margin-top:8px}.nl-home .nl-name{font-size:25px;margin-top:10px}.nl-home .nl-gift{margin-bottom:8px}.nl-home .nl-sw img{width:84%;margin:0 auto 4px}.nl-home .nl-sw button{font-size:14px}.nl-home .nl-dot button{height:26px}.nl-home .nl-go{min-height:50px}}'
    +'html.nl .gs>.sh{background:var(--nl-bg)!important;color:var(--nl-ink)!important}html.nl .gs .go{background:var(--nl-main)!important;color:var(--nl-on)!important}html.nl .gs h3 b,html.nl .gs .sum b{color:var(--nl-ink)!important}html.nl .cp:before,html.nl .cp:after{background:var(--nl-bg)!important}html.nl .cp .tier{background:var(--nl-main)!important;color:var(--nl-on)!important}'
    +'@media (prefers-reduced-motion:reduce){.nl-sw{scroll-behavior:auto!important}}');
  var lk=el('link'); lk.rel='stylesheet'; lk.href='https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@700&display=swap'; d.head.appendChild(lk);

  var home=el('section','nl-home'), bar=el('div','nl-bar'); home.setAttribute('aria-label','첫 화면');
  var pic=el('button','nl-pic',home), pimg=el('img','',pic), nm=el('div','',home), gift=el('p','nl-gift',home), sw=el('div','nl-sw',home), dot=el('div','nl-dot',home), go=el('button','nl-go',home), ln=el('div','nl-link',home);
  pic.type='button'; gift.textContent='푸짐한 선물 받아가세요'; go.type='button'; go.textContent='놀이 모두 보기';
  [['내 선물함','fGift'],['공유하기','fShare']].forEach(function(x){ var b=el('button','',ln); b.type='button'; b.textContent=x[0]; b.onclick=function(){ var t=d.getElementById(x[1]); if(t) t.click(); }; });
  function play(k){ var a=link(k); if(a) a.click(); }
  function pages(list){ sw.textContent=''; dot.textContent=''; for(var i=0;i+3<=list.length;i+=3){ var p=el('div','',sw); list.slice(i,i+3).forEach(function(g){ var b=el('button','',p), m=el('img','',b); b.type='button'; m.src=B+g[0]+'.jpg'; m.alt=''; m.width=m.height=640; if(i) m.loading='lazy'; b.appendChild(d.createTextNode(g[1])); b.onclick=function(){ play(g[0]); }; });
      (function(n){ var q=el('button','',dot); q.type='button'; q.setAttribute('aria-label','놀이 '+(n+1)+'쪽'); q.onclick=function(){ sw.scrollTo({left:n*sw.clientWidth,behavior:'smooth'}); }; })(i/3); } mark(); }
  function mark(){ var n=Math.round(sw.scrollLeft/(sw.clientWidth||1)); [].forEach.call(dot.children,function(b,i){ b.setAttribute('aria-current',i===n); }); }
  sw.addEventListener('scroll',mark,{passive:true});
  var last=null;
  function draw(){ if(CQ&&window.NORI_C!==''&&window.NORI_SN){ try{ localStorage.setItem('nl-shop',JSON.stringify({c:CQ,s:name()})); }catch(e){} } var ok=known()||late, n=name(), key=ok+n; if(key===last) return; last=key; var s=shop(); H.setAttribute('style',(H.getAttribute('style')||'').replace(/--nl-[^;]+;?/g,'')+vars(COL[s.col])); H.classList.add('nl');
    var g=GAMES[0]; pic.style.visibility=ok?'':'hidden'; nm.style.visibility=ok?'':'hidden'; if(ok) pimg.src=s.img||B+g[0]+'.jpg'; var t=n||'그때 그 놀이'; pimg.alt=s.img?n+' 사진':g[1]+' 놀이 장면'; pic.disabled=!!s.img; pic.onclick=s.img?null:function(){ play(g[0]); }; pic.setAttribute('aria-label',s.img?n+' 사진':g[1]+' 하기');
    nm.textContent=''; if(s.logo){ nm.className=''; var l=el('img','nl-logo',nm); l.src=s.logo; l.alt=n; } else { nm.className='nl-name'+(t.length>9?' lg':''); nm.textContent=t; }
    bar.textContent=t; pages(s.img?GAMES:GAMES.slice(1)); }
  app.insertBefore(bar,app.firstChild); app.insertBefore(home,app.firstChild); draw();
  new MutationObserver(draw).observe(d.querySelector('.shopN'),{childList:true,characterData:true,subtree:true});
  if(CQ&&window.NORI_SN===undefined) d.querySelectorAll('.shopN').forEach(function(e){ e.textContent=known()?mem.s:'가게'; });
  if(!known()) setTimeout(function(){ late=true; draw(); },4000);
  function all(on){ H.classList.toggle('nl-all',on); window.scrollTo(0,0); }
  go.onclick=function(){ try{ history.pushState({nlall:1},''); }catch(e){} all(true); };
  window.addEventListener('popstate',function(e){ if(!(e.state&&e.state.nlall)&&H.classList.contains('nl-all')&&!H.classList.contains('nori-ov')) all(false); });
  var fh=d.getElementById('fHome'); if(fh) fh.addEventListener('click',function(){ if(H.classList.contains('nl-all')) all(false); });

  /* 놀이 창: 여는 글에 가게 색을 끼움(build017 이 부름). 안 되면 글을 그대로 돌려줌 */
  window.NORI_LOOK={doc:function(h,k){ try{
    var s=shop(), c=COL[s.col], g=null, cut='</bo'+'dy>', at; h=h.split('#1E4A76').join(c.main); at=h.lastIndexOf(cut); if(at<0) return h; GAMES.forEach(function(x){ if(x[0]===k) g=x; }); var im=s.img||(g?B+g[0]+'.jpg':'');
    var t='<script>window.NORI_LK='+JSON.stringify(c)+';'+(im?'(function(){var i=new Image();i.src="'+im+'";window.NORI_LK.img=i})();':'')+'<\/script><style>:root{--navy:'+c.main+';'+vars(c)+'}.top{background:var(--nl-main)!important;color:var(--nl-on)!important}.top button,.top a{color:var(--nl-on)!important}'
      +'#pIntro>img:not(.nl-g){display:none!important}.go2,.go{background:var(--nl-main);color:var(--nl-on)}.go2.sub,.go.sub{background:var(--nl-pan);color:var(--nl-ink)}.panel{background:var(--nl-bg)}.panel .story,.panel .steps div{background:var(--nl-pan)}.nb-go,.nb-b button.on,.na-go,.na-bets button.on,.na-who button.on,#nExit [data-x=go]{background:var(--nl-main)!important;color:var(--nl-on)!important}.ncard .nlinks a{color:var(--nl-ink)!important}.nb-b button.on small,.na-bets button.on small{color:var(--nl-on)!important}'
      +'.nbar button.home{background:var(--nl-main)!important;color:var(--nl-on)!important}.nbar button.home svg{stroke:var(--nl-on)!important}'
      +'.ncard{background:var(--nl-bg)!important}.ncard .cd{background:var(--nl-pan)!important}.ncard .bt2 .gift{background:var(--nl-main)!important;color:var(--nl-on)!important}.ncard .bt2 .row button{background:var(--nl-pan)!important;color:var(--nl-ink)!important}.ncard .ph,.ncard .memo{background:var(--nl-bg)!important}'
      +'.ncard.on .ph{height:clamp(150px,27vh,240px)!important}.ncard.on .ph:not(.has){font-size:0!important;justify-content:flex-end!important;padding-bottom:12px;box-sizing:border-box'+(im?';background:linear-gradient(rgba(20,16,12,0) 40%,rgba(20,16,12,.72)),url('+im+') center/cover!important;color:#fff!important':';font-size:15px!important;color:var(--nl-ink)!important')+'}'+(im?'.ncard.on .ph>i{display:none!important}':'')+'.ncard.on .ph>small{display:block!important;font-size:12px!important;font-weight:600!important;line-height:1.4;text-align:center;padding:0 12px;margin-top:4px;color:inherit}.ncard .ph .pb{display:flex;gap:8px;margin:0}.ncard .ph.has .pb{display:none}.ncard .ph .pb label{display:flex;align-items:center;min-height:44px;padding:0 14px;border-radius:999px;background:#fff;color:#24201C;font-size:14px;font-weight:700;cursor:pointer}'
      +'.ncard.on .sc em{font-size:38px!important}.ncard .sc .a,.ncard .sc .b,.ncard .res,.ncard .lure,.ncard .lure b,.ncard .hd,.ncard .gn{color:var(--nl-ink)!important}#mdgCard{display:none!important}.nbar{background:var(--nl-bg)!important}'
      +(g?'.nl-in{position:fixed!important;inset:0!important;z-index:20!important;max-width:480px;margin:0 auto!important;max-height:none!important;height:100%;border-radius:0!important;padding:0 0 12px!important;box-shadow:none!important;text-align:center}.nl-in:not(.hidden){display:flex!important;flex-direction:column}.nl-in>img:not(.nl-g),.nl-in .story,.nl-in [data-lf-cr]{display:none!important}.nl-g{flex:1 1 200px;min-height:150px;width:100%;object-fit:cover;border-radius:0 0 50% 50%/0 0 34px 34px;display:block}.nl-t{font-family:"Gowun Batang","Noto Sans KR",serif;font-weight:700;font-size:30px;line-height:1.25;margin:18px 16px 2px;color:var(--nl-ink)}.nl-p{margin:0 20px 8px;font-size:16px;color:var(--nl-ink)}.nl-in .steps{margin:4px 22px 6px!important;gap:0!important}.nl-in .steps div{background:none!important;text-align:left!important;padding:5px 0!important;font-size:15.5px!important}.nl-in .gobar{position:static!important;background:none!important;box-shadow:none!important;margin:0!important;padding:0!important;display:flex;flex-direction:column;flex:none}.nl-in .gobar .sub{width:auto;margin:8px 24px 0!important;border:0!important}.nl-in #btnStart{width:auto;flex:none;margin:6px 24px 0!important;min-height:56px}.nl-b{flex:none;align-self:center;font:inherit;font-size:15px;border:0;background:none;color:var(--nl-ink);min-height:48px;padding:0 16px}':'')+'</style>';
    if(g) t+='<link rel="stylesheet" href="'+lk.href+'"><script>(function(){var p=document.getElementById("pIntro"),b=document.getElementById("bk"),s=p&&p.querySelector(".steps"),g=document.getElementById("btnStart");if(!p||!s||!g||!b)return;p.classList.add("nl-in");var i=new Image();i.className="nl-g";i.alt="";i.src="'+B+g[0]+'.jpg";p.insertBefore(i,p.firstChild);var t=document.createElement("div");t.className="nl-t";t.textContent="'+g[1]+'";p.insertBefore(t,i.nextSibling);var q=document.createElement("p");q.className="nl-p";q.textContent="'+g[2]+'";p.insertBefore(q,t.nextSibling);var r=document.createElement("button");r.type="button";r.className="nl-b";r.textContent="놀이판으로";r.onclick=function(){b.click()};p.appendChild(r)})()<\/script>';
    return h.slice(0,at)+t+h.slice(at);
  }catch(e){ return h; } }};
})();
