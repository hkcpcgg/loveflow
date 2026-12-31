import re, base64
m=open('그때그놀이-016_메인화면7차_오목·알까기·소리_261121.html',encoding='utf-8').read()
# 261129 소리 묶음은 늘 sound.js 원본으로(016 안 옛 사본 갈음 · 상품 공사 소통 60번)
_i=m.find('/* 그때 그 놀이 · 소리 묶음'); _j=m.find('return S;\n})();',_i)+len('return S;\n})();')
assert _i>0 and _j>_i
m=m[:_i]+open('sound.js',encoding='utf-8').read().strip()+m[_j:]
css=m[m.index('<style>')+7:m.index('</style>')]
# body: from top bar to end of .body
a=m.index('<div class="top">'); b=m.index('<p class="cap">메인 7차')
scr=m[a:b]
scr=scr[:scr.rstrip().rfind('</div>')]  # drop .scr close
scr=scr[:scr.rstrip().rfind('</div>')]  # drop .phone close
go={'rd':'rd','stone':'om','clack':'ak','putt':'pt','bow':'bw','dart':'dt','glass':'mb','slap':'tk','pong':'th'}
def tobtn(mm):
    s_=mm.group(1); return '<button class="g" type="button" data-s="%s" data-go="%s">%s</button>'%(s_,go[s_],mm.group(2))
scr=re.sub(r'<a class="g" href="[^"]*" target="_blank" rel="noopener" data-s="(\w+)">(.*?)</a>',tobtn,scr,flags=re.S)
scr=scr.replace('<div class="g more"><b>놀이 더 보기</b></div>','<button class="g more" type="button" data-soon="1"><b>놀이 더 보기</b></button>')
import re as _re
scr=_re.sub(r'<div class="g" data-s="(dart|glass|slap|pong)" role="button" tabindex="0">(.*?)</b></div>', lambda m_: '<button class="g" type="button" data-s="%s" data-go="%s">%s</b></button>'%(m_.group(1),go[m_.group(1)],m_.group(2)), scr, flags=_re.S)
scr=scr.replace('<div class="btn start">','<button class="btn start" type="button" id="bStart">').replace('게임 시작</div>','게임 시작</button>')
scr=scr.replace('<div class="btn gift">','<button class="btn gift" type="button" id="bGift">').replace('선물 받기</div>','선물 받기</button>',1)
scr=scr.replace('<div class="btn half"><svg class="i" viewBox="0 0 24 24"><circle cx="18"','<button class="btn half" type="button" id="bShare"><svg class="i" viewBox="0 0 24 24"><circle cx="18"').replace('공유하기</div>','공유하기</button>')
scr=scr.replace('<div class="btn half"><svg class="i" viewBox="0 0 24 24"><circle cx="9"','<button class="btn half" type="button" id="bInvite"><svg class="i" viewBox="0 0 24 24"><circle cx="9"').replace('친구 초대</div>','친구 초대</button>')
scr=scr.replace('<div class="room">','<a class="room" href="https://uriyagi.kr/" style="display:none!important" target="_blank" rel="noopener">').replace('다복 이야기방<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span></div>','다복 이야기방<span class="chev"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg></span></a>')
exec(open('home_layout.py',encoding='utf-8').read())
scr=restructure(scr)
css=css.replace('.scr{','.scr-unused{')
css+='''
html,body{margin:0;background:#E9E6DE}
.app{max-width:480px;margin:0 auto;min-height:100vh;background:#fff;position:relative}
.app .top{padding-top:env(safe-area-inset-top,0px);box-sizing:content-box}
.app .body{padding-bottom:calc(env(safe-area-inset-bottom,0px))}
button.g{font:inherit;color:inherit;border:0;width:100%;-webkit-tap-highlight-color:transparent}
button.btn{cursor:pointer;width:100%}
a.room{color:inherit;text-decoration:none}
.fam a{white-space:nowrap}
.g .soon{position:absolute;top:8px;right:9px;font-size:10px;font-weight:800;color:#9A8E70}
.g.ready{animation:nudge .5s ease-in-out 2}
@keyframes nudge{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.toast{position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%) translateY(20px);background:#16181D;color:#fff;font-size:14.5px;font-weight:700;padding:11px 16px;border-radius:14px;max-width:88vw;text-align:center;opacity:0;transition:.25s;z-index:30;pointer-events:none}
.toast.on{opacity:1;transform:translateX(-50%) translateY(0)}
.ov{position:fixed;inset:0;z-index:20;background:#F7EFD8;display:none}
.ov.on{display:block}
.ov iframe{border:0;width:100%;height:100%;display:block}
.ov .back{display:none!important;position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:max(8px,calc(50% - 232px));width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.16);border:0;color:#fff;display:grid;place-items:center;cursor:pointer;z-index:2}
.ov .back svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
'''
css+=HOME_CSS
css+=V02_HOME
# 디자인 A 2차 (261122): 손놀이(024, 이미 A) 말고 모든 놀이에 A 공통(pre.js · pen.js)을 아래 막대 스크립트 앞에 넣음 → nav.js 가 A 틀 · 시작 전 창 · 벌칙을 덧씌움
A_HEAD=('<script>window.NORI_A=1;window.NORI_BOARD=".brd,#oB,.board";</script>\n<script>\n'+open('pre.js',encoding='utf-8').read()+'\n</script>\n<script>\n'+open('pen.js',encoding='utf-8').read()+'\n</script>\n')
def askin(h):
    if 'window.NORI_A=1' in h: return h
    i=h.index('/* 그때 그 놀이 · 아래 막대'); j=h.rfind('<script>',0,i); assert j>0
    return h[:j]+A_HEAD+h[j:]
# 통합 표준 v0.2 화면 틀 색 · 누르는 곳 48 (대표 승인 261124 21:29 · 가 안) — 틀(위 띠 · 바탕 · 글자 · 아래 띠 홈 · 결과 카드)만 바꾸고 놀이판 안 색은 그대로(그때 그 놀이 정체성)
V02_GAME=(':root{--ink:#2E3A46;--sub:#4A525C;--chip:#F4EEE4;--btn:#F4EEE4}html,body{background:#FFFCF7!important}'
  '.top{background:#1E4A76!important;color:#fff!important}.top .ttl,.top>span{color:#fff!important}.top button{background:rgba(255,255,255,.14)!important;color:#fff!important}.na-snd,.na-cam,html body .top .na-tr .na-snd,html body .top .na-tr .na-cam{position:relative!important}.na-snd::before,.na-cam::before{content:"";position:absolute;left:-4px;right:-4px;top:-7px;bottom:-7px}'
  '.nbar .home{background:#C9A96E!important}.ncard{background:#FFFCF7!important}.ncard .bt2 .gift{background:#C9A96E!important;color:#1E4A76!important}'
  '.kgs{width:48px!important;height:48px!important;margin:-24px 0 0 -24px!important}.kgs::after{left:11px!important;top:13px!important}'
  '.grid5 .bt,.spd button,.rules button,#oUndo,.ncard .bt2 button{min-height:48px!important}html body .ncard .bt2 .row.one{grid-template-columns:1fr!important}')
def guest(path, extra_css, extra_js=''):
    h=askin(open(path,encoding='utf-8').read())
    h=h.replace('</style>',extra_css+V02_GAME+'\n</style>',1)
    h=h.replace('</body>','<script>'+extra_js+'</script>\n<script src="/nori/play/madang.js?v=2"></script>\n</body>',1)   # v3.34 · 261214 마당 식구(madang.js · 친구 셋 · 흰둥이 · 누렁이 · 참새)
    return base64.b64encode(h.encode('utf-8')).decode()
T13=guest('그때그놀이-013_동그란딱지시험판_261121.html','.shop{display:none!important}.note{display:none}.top .ttl{padding:0 46px}'
  # 작은 폰(360x640)에서 「딱지 내기」가 아래 막대에 가리던 것 (261123 기술 이사 점검)
  +'@media (max-height:700px){h3{font-size:22px!important;margin:4px 0!important}.flip{width:min(100%,120px)!important}.pile{min-height:20px!important}}')
T18=guest('그때그놀이-020_골프·활쏘기시안v6_261121.html','.shopset{display:none!important}.note{display:none}')
T22=guest('그때그놀이-022_딱지치기·투호·구슬치기·원판다트_261121.html','.note{display:none}')
T24=guest('그때그놀이-024_손놀이_가위바위보·구슬홀짝·묵찌빠·보리쌀_261122.html','')
T30=guest('그때그놀이-030_팔씨름·엿치기_261123.html','')
T52=guest('그때그놀이-052_제기차기·공기놀이·무궁화꽃_261123.html','')
T57=guest('그때그놀이-057_윷놀이_261123.html','')
T60=guest('그때그놀이-060_번데기돌림판_261124.html','')
T71=guest('그때그놀이-071_운동회달리기_261125.html','')
T74=guest('그때그놀이-074_박터뜨리기_261125.html','')
T76=guest('그때그놀이-076_고무줄놀이_261125.html','')
T80=guest('그때그놀이-080_굴렁쇠_261125.html','')
T81=guest('그때그놀이-081_공굴리기_261125.html','')
T93=guest('그때그놀이-093_벽돌깨기_261126.html','')
T094=guest('그때그놀이-094_블록맞추기_261126.html','')
T095=guest('그때그놀이-095_칠교놀이_261126.html','')
T096=guest('그때그놀이-096_탁구_261206.html','')
T097=guest('그때그놀이-097_승부차기_261207.html','')
T098=guest('그때그놀이-098_줄넘기_261208.html','')
T099=guest('그때그놀이-099_족구_261208.html','')
T100=guest('그때그놀이-100_배드민턴_261209.html','')
T15=guest('그때그놀이-015_오목·알까기시험판_261121.html','.shopset{display:none!important}.note{display:none}')
html='''<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>그때 그 놀이 · 옛 놀이 · 게임</title>
<meta name="description" content="윷놀이 · 제기차기 · 투호 · 족구 같은 옛 놀이와 추억의 게임을 QR로 바로 즐기고 선물도 받아요.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Black+Han+Sans&family=Song+Myung&family=Noto+Sans+KR:wght@400;500;700;800;900&display=swap">
<script>window.NORI_EDU=/[?&]edu=1(&|$)/.test(location.search);if(window.NORI_EDU){document.documentElement.classList.add('edu');}</script>
<style>'''+css.replace('/* 그때그놀이-016 · 메인 화면 7차','/* 그때그놀이-017 · 다복 손님용 놀이 입구(링크 하나로 바로 놂) — 016 메인 7차 바탕')+'html.nori-ov .lfx-tab,html.nori-ov .lfx-top,html.nori-ov .lfx-back,html.nori-ov .lfx-fab{display:none!important}html.nori-gs .lfx-tab,html.nori-gs .lfx-back,html.nori-gs .lfx-fab{display:none!important}  /* v3.33 놀이 창이 열린 동안 사랑흐름 위 · 아래 띠를 걷음(놀이 안 ‹ 놀이판 · 놀이 방법 · 다시 하기로 다님) */'+'''</style>
</head>
<body>
<div class="app">
'''+scr+'''
</div>
<div class="ov" id="ov" role="dialog" aria-label="놀이">
  <button class="back" type="button" id="ovBack" aria-label="놀이 고르기로"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg></button>
  <iframe id="ovF" title="놀이"></iframe>
</div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
'''+m[m.index('<script>')+8:m.index('</script>')]+'''
(function(){
  var T={rd:"'''+T13+'''", om:"'''+T15+'''", pt:"'''+T18+'''", g4:"'''+T22+'''", hd:"'''+T24+'''", pa:"'''+T30+'''", jm:"'''+T52+'''", yn:"'''+T57+'''", bn:"'''+T60+'''", ru:"'''+T71+'''", bk:"'''+T74+'''", gm:"'''+T76+'''", gr:"'''+T80+'''", gl:"'''+T81+'''", bc:"'''+T93+'''", cg:"'''+T095+'''", bm:"'''+T094+'''", tg:"'''+T096+'''", pk:"'''+T097+'''", jr:"'''+T098+'''", jk:"'''+T099+'''", bd:"'''+T100+'''"};
  function dec(b){ var s=atob(b), u=new Uint8Array(s.length); for(var i=0;i<s.length;i++){ u[i]=s.charCodeAt(i); } return new TextDecoder().decode(u); }
  var ov=document.getElementById('ov'), fr=document.getElementById('ovF'), cur='';
  var RRS='<script>/* 옛 휴대폰: 둥근 네모 그리기가 없으면 대신 그림 (마케-1230-01 ⑨) */(function(){var P=window.CanvasRenderingContext2D&&CanvasRenderingContext2D.prototype;if(P&&!P.roundRect)P.roundRect=function(x,y,w,h,r){if(w<0){x+=w;w=-w}if(h<0){y+=h;h=-h}r=Math.max(0,Math.min(+(r&&r.length?r[0]:r)||0,w/2,h/2));this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath()}})()<\\/script>';
  function open(k){
    var key= k==='rd'?'rd':(k==='pt'||k==='bw'?'pt':((k==='tk'||k==='th'||k==='mb'||k==='dt')?'g4':((k==='rp'||k==='hj'||k==='mj'||k==='br')?'hd':((k==='aw'||k==='yt'||k==='sb'||k==='sg')?'pa':((k==='jg'||k==='gg'||k==='mg')?'jm':(k==='yn'?'yn':(k==='bn'?'bn':(k==='ru'?'ru':(k==='bk'?'bk':(k==='gm'?'gm':(k==='gr'?'gr':(k==='gl'?'gl':(k==='bc'?'bc':(k==='bm'?'bm':(k==='cg'?'cg':(k==='tg'?'tg':(k==='pk'?'pk':(k==='jr'?'jr':(k==='jk'?'jk':(k==='bd'?'bd':'om')))))))))))))))))))), doc=dec(T[key]).replace('<he'+'ad>',function(m){ return m+RRS; }).replace(/function shopName\(\)\{/g,function(m){ return m+' try{ var pn=parent.document.querySelector(".shopN").textContent.trim(); if(pn) return pn; }catch(e){}'; });   /* 261230 가게 이름은 놀이판에 뜬 것과 같게 */ var rn=((document.querySelector('.shopN')||{}).textContent||'').replace(/[^0-9A-Za-z가-힣 ·.-]/g,'').trim(); if(rn&&rn!=='다복') doc=doc.replace(/다복(이나|이와|과|은|이|을)(?![가-힣])/g,function(m,p){ return rn+josa(rn,p); }).split('다복').join(rn);   /* 261231 모든 놀이: 다른 가게의 결과 카드 머리 · 상대 이름에 「다복」이 나오던 것(앞은 동그란 딱지만 바꿨음) */
    var solo={om:'omok',ak:'alkkagi',pt:'putt',bw:'bow',tk:'ttak',th:'tuho',mb:'marble',dt:'dart',rp:'rps',hj:'holjjak',mj:'mjb',br:'bori',aw:'arm',yt:'yeot',sb:'sab',sg:'sug',jg:'jegi',gg:'gong',mg:'mugung',yn:'yut',bn:'bun',ru:'run',bk:'bak',gm:'gomu',gr:'gul',gl:'ball',bc:'brick',cg:'chil',bm:'blk',tg:'pong',pk:'pk',jr:'rope',jk:'jokgu',bd:'badminton'}[k]; if(solo){ doc=doc.replace('</body>','<script>solo("'+solo+'");<\\/script></body>'); }
    
    if(cur!==k){ fr.srcdoc=window.NORI_LOOK?NORI_LOOK.doc(doc,k):doc; cur=k; } else { try{ fr.contentWindow.postMessage('nori-open','*'); }catch(e){} }
    ov.classList.add('on'); document.body.style.overflow='hidden'; document.documentElement.classList.add('nori-ov');   /* v3.33 · 261214 대표 08:43 · 총괄-1214-02 ★4③ : 놀이 창이 열린 동안 아래 띠(홈 · 전체 서비스 · 내 서비스)를 내림 → 「시작!」 · 「다시 하기」가 안 가림 */
    try{ history.pushState({nori:k},''); }catch(e){}
  }
  /* v3.45 골목 놀이 여덟도 놀이 창 안에서(총괄-1217-15): 그 쪽 글을 읽어 사업장 이름으로 바꾸고 결과 카드 부품을 끼워 넣음 · 못 읽으면 전처럼 그 쪽으로 감 */
  var PL={plane:'종이비행기',skip:'물수제비',jachi:'자치기',top:'팽이치기',biseok:'비석치기',disc:'원반 던지기',ttang:'땅따먹기',jjim:'찜뽕',tower:'나무 탑 뽑기',kite:'연날리기',board:'스노보드',ski:'스키 점프',pipe:'하프파이프',tramp:'트램펄린',neol:'널뛰기',swing:'그네 방울 차기',vault:'뜀틀 넘기',sled:'눈썰매 언덕',rope:'긴 줄넘기',bob:'봅슬레이',srace:'눈썰매 경주',slalom:'스키 활강',coaster:'청룡열차',viking:'바이킹',flume:'통나무배',bike:'산길 자전거',dive:'다이빙'}, plB=0;
  /* 상호 뒤 「과 · 은 · 이 · 을」을 받침에 맞춤 (마케-1230-01 ⑤ · 카페과 › 카페와) */
  function josa(w,p){ if(w==='다복') return p; var c=w.charCodeAt(w.length-1)-44032; if(c<0||c>11171||c%28) return p==='이와'?'과':p; return {'과':'와','은':'는','이':'가','을':'를','이나':'나','이와':'와'}[p]; }
  function play(k,href){ if(plB) return; plB=1; fetch('/nori/play/'+k+'/').then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(h){ plB=0;
      var s=(((document.querySelector('.shopN')||{}).textContent||'').replace(/[^0-9A-Za-z가-힣 ·.-]/g,'').trim())||'다복', cut='</bo'+'dy>';
      if(h.indexOf('id="pEnd"')<0||h.indexOf(cut)<0) throw 0;
      h=h.replace(/<script src="\/lf\/frame\.js[^>]*><\/script>/,'').replace(/다복(이나|이와|과|은|이|을)(?![가-힣])/g,function(m,p){ return s+josa(s,p); }).split('다복').join(s);
      h=h.replace('<bo'+'dy>',function(m){ return m+'<span class="shopN" hidden>'+s+'</span>'; });   /* 이름 칸은 놀이(engine.js)보다 먼저 있어야 첫 점수 칸부터 그 가게 이름 (마케-1230-12 ①) */
      h=h.replace(cut,function(){ return '<script>window.NORI_A=1;window.NORI_PLAY={k:"'+k+'",n:"'+PL[k]+'"};<\/script><script src="/nori/play/card.js?v=21"><\/script>'+cut; });
      fr.srcdoc=window.NORI_LOOK?NORI_LOOK.doc(h,k):h; cur='p:'+k; ov.classList.add('on'); document.body.style.overflow='hidden'; document.documentElement.classList.add('nori-ov'); try{ history.pushState({nori:cur},''); }catch(e){}
    }).catch(function(){ plB=0; location.href=href; }); }
  document.addEventListener('click',function(e){ var a=e.target.closest&&e.target.closest('a.g[href^="/nori/play/"]'); if(!a||e.metaKey||e.ctrlKey||e.shiftKey) return; var k=a.getAttribute('href').split('/')[3]; if(!PL[k]) return; e.preventDefault(); play(k,a.href); });
  function close(){ if(cur.indexOf('p:')===0){ cur=''; fr.srcdoc=''; } ov.classList.remove('on'); document.body.style.overflow=''; document.documentElement.classList.remove('nori-ov'); }
  /* 홈: 놀이 창을 바로 닫고 첫 화면 맨 위로. 놀이 안 주소 바뀜(#)이 뒤로가기 기록을 먹어 history.back 이 안 먹던 문제 고침 (261122) */
  function home(){ close(); try{ if(history.state&&history.state.nori){ history.replaceState(null,''); } }catch(x){} window.scrollTo(0,0); }
  document.getElementById('ovBack').addEventListener('click',home);
  window.__noriOvHook=1;   /* v3.9b 261225 그때-1218-05: 선물 · 메뉴 · 포도송이 창이 열려 있으면 뒤로 가기는 그 창만 닫음(gift.js noriShPop) */
  window.addEventListener('popstate',function(){ if(window.noriShPop&&window.noriShPop()) return; try{ var w=fr.contentWindow; if(ov.classList.contains('on')&&w&&w.__noriPlaying&&w.noriAskExit){ history.pushState({nori:cur},''); w.noriAskExit(); return; } }catch(e){} close(); });
  /* 놀이 안 아래 막대가 보내는 말: 놀이 목록 / 다른 놀이로 */
  window.addEventListener('message',function(e){ var d=e.data; if(d==='nori-close'){ home(); } else if(d&&d.nori==='story'){ try{ if(window.NORI_ROOM) window.open(window.NORI_ROOM,'_blank'); }catch(x){} } else if(d&&d.nori==='go'&&d.k){ cur=''; open(d.k); } });
  var tt=0, toast=document.getElementById('toast');
  function say(t){ toast.textContent=t; toast.classList.add('on'); clearTimeout(tt); tt=setTimeout(function(){ toast.classList.remove('on'); },2200); }
  var gs=document.querySelectorAll('.g');
  for(var i=0;i<gs.length;i++){ gs[i].addEventListener('click',function(){
    var k=this.getAttribute('data-go');
    if(k){ var me=this; setTimeout(function(){ open(k); },140); }
    /* 261126 총괄-050: 「준비 중」 칸 없음(27가지 모두 열림) — 놀이 번호 없는 칸은 아무 일 없음 */
  }); }
  document.getElementById('fGift').addEventListener('click',function(){ GIFT.myBox(); });
  document.getElementById('fHome').addEventListener('click',function(){ window.scrollTo({top:0,behavior:'smooth'}); });
  function share(){
    var su=String(window.NORI_URL||location.href).replace(/#.*$/,'').replace(/([?&])from=[^&]*&?/,'$1').replace(/[?&]$/,''); su=su+(su.indexOf('?')<0?'?':'&')+'from=share'; if(window.noriEv){ noriEv('share'); }
    var d={title:'그때 그 놀이',text:'옛날 놀이로 겨뤄 봐요! '+((document.querySelector('.shopN')||{}).textContent||'다복')+'에서 준비한 푸짐한 선물 받아가세요',url:su};
    if(navigator.share){ navigator.share(d).catch(function(){}); }
    else if(navigator.clipboard){ navigator.clipboard.writeText(su).then(function(){ say('링크를 복사했어요'); },function(){ say('링크를 복사하지 못했어요'); }); }
  }
  document.getElementById('fShare').addEventListener('click',share);
})();
</script>
<script>
'''+open('qr.js',encoding='utf-8').read()+'''
</script>
<script>
'''+open('grape.js',encoding='utf-8').read()+'''
</script>
<script>
'''+open('gift.js',encoding='utf-8').read()+'''
</script>
<script>
'''+open('pre.js',encoding='utf-8').read()+'''
/* 디자인 A: 오른쪽 위 「🔈 소리」 · 맨 아래 사장님 줄(관리자 창 · 홈 화면에 추가 — ☰ 대신) */
(function(){ var r=document.querySelector('.top .topr'); if(r){ NA.sndBtn(r); }
  [].forEach.call(document.querySelectorAll('.own [data-own]'),function(b){ b.addEventListener('click',function(e){ e.stopPropagation(); var k=b.getAttribute('data-own');
    if(k==='home'){ if(window.LFHomeAdd){ LFHomeAdd(); } else { NA.toast('화면 위 메뉴(⋮ 또는 공유 버튼)에서 「홈 화면에 추가」를 눌러 주세요'); } return; }
    var m=document.querySelector('.menu [data-m='+k+']'); if(m){ m.click(); } }); });
  /* 261212 손님 길 표준 v1 자리 8 「수정 · 관리」: /nori/#admin 으로 오면 관리자 창(번호 넣는 곳)을 바로 엶 */
  /* v3.30 놀이 전체 보기(/nori/all/ · 총괄-1212-49 ②)에서 놀이 이름을 누르면 /nori/#g=번호 → 그 놀이를 바로 엶 · 주소의 #g= 는 지워 뒤로 가면 놀이판 */
  var gm=/^#g=([a-z]{2})$/.exec(location.hash); if(gm){ var gb=document.querySelector('.g[data-go='+gm[1]+']'); try{ history.replaceState(null,'',location.pathname+location.search); }catch(e){} if(gb) setTimeout(function(){ gb.click(); },400); }
  var am=/^#admin(?:=(rec|gift|shop|kk))?$/.exec(location.hash); if(am){ window.NORI_ATAB=am[1]||''; var tries=0; (function go(){ tries++; if(window.NORI_API&&window.NORI_KK===undefined&&tries<12){ setTimeout(go,300); return; } var b=document.querySelector('.own [data-own=admin]'); if(b) b.click(); })(); } })();   /* v3.28 서버 답(카카오 단추 여부)을 3초까지 기다림 */
</script>
<script src="https://www.loveflow.ai.kr/lf/back.js?v=1" defer></script>
<script src="https://www.loveflow.ai.kr/lf-foot.js" defer></script>
<script src="/nori/look.js?v=5"></script>
</body>
</html>
'''
open('그때그놀이-017_다복손님용놀이입구_261121.html','w',encoding='utf-8').write(html)
print(len(html))
