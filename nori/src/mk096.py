# 탁구 틀 t096.html 만들기 — t071(운동회 달리기) 틀에서 놀이 줄기만 pong_logic.js 로 바꿈 (261206 · mk093 과 같은 꼴)
s=open('t071.html',encoding='utf-8').read()
a=s.index('/* 운동회 달리기 — 흙 운동장'); b=s.index('.feet{')
css=r'''/* 탁구 — 위에서 본 초록 탁구대 · 테두리 · 음영 없음(공 그림자만) */
.board.pong{background:#FFFCF7;overflow:hidden}
.board.pong canvas{position:absolute;left:0;top:0;display:block;touch-action:none}
.pgmsg{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);z-index:4;font-weight:900;font-size:15px;color:#fff;opacity:0}.pgmsg.on{opacity:1}
.bcstrip{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:64px;padding:0 18px;border-radius:16px;background:var(--blu);color:#fff;font-weight:900;font-size:16px;touch-action:none;user-select:none;-webkit-user-select:none;cursor:grab}
.bcstrip b{display:flex;flex-direction:column;align-items:center;line-height:1.15}.bcstrip span{font-size:18px;opacity:.85}
'''
s=s[:a]+css+s[b:]
s=s.replace('그때그놀이-071 · 운동회 달리기 청군 백군 (261125 시안) · t060 틀 그대로','그때그놀이-096 · 탁구 (261206 시안) · t071 틀 그대로')
s=s.replace('<title>운동회 달리기 · 그때 그 놀이</title>','<title>탁구 · 그때 그 놀이</title>').replace('id="ttl">운동회 달리기<','id="ttl">탁구<')
a=s.index("var S={k:'run'"); b=s.index("function vs(on)")
s=s[:a]+r'''var S={k:'pong',mode:'cpu1',bet:NA.bet(),gen:0,sc:[0,0],over:true,u:'점'};
function two(){ return S.mode==='two'; }
function nm(p){ return p===0?'나':(two()?'친구':shopName()+' 사장님'); }
function snd(k,v){ try{ SND[k](v); }catch(e){} }
var GN={pong:'탁구'}, MID={pong:'5점 먼저 · 서브는 두 번씩 번갈아'}, CODE={pong:'tg'};
var RULE={pong:['손가락을 탁구대나 아래 <b>파란 띠</b>에서 <b>좌우로 밀면</b> 내 채(파랑)가 따라와요.','친 공은 상대 쪽 탁구대에 <b>한 번 튀고</b> 넘어가요. 상대가 친 공도 내 쪽에 한 번 튀어요.','채의 <b>가운데</b>로 받으면 곧게 · <b>끝</b>으로 받으면 비스듬히 날아가요.','공을 놓치면 상대 점수. 서브는 <b>두 번씩</b> 번갈아 넣고 · 내 서브는 탁구대를 누르면 넘어가요.','<b>5점</b>을 먼저 낸 쪽이 이겨요(4 : 4 부터는 2점 앞서야 끝).','친구와 할 때는 폰을 가운데 두고 · <b>위쪽 반</b>을 누르면 위 채(친구) · <b>아래쪽 반</b>은 내 채.']};
function rules(k){ return '<ol>'+RULE[k].map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ol>'; }
'''+s[b:]
a=s.index('/* ───────── 운동회 달리기'); b=s.index('/* ───────── 고르기 · 시작')
s=s[:a]+open('pong_logic.js',encoding='utf-8').read()+s[b:]
s=s.replace("$('board').classList.remove('run');","$('board').classList.remove('pong');").replace('runStart();','pgStart();').replace("setGame('run');","setGame('pong');")
assert 'runStart' not in s and 'Rn.' not in s, 'run 줄기 남음'
open('t096.html','w',encoding='utf-8').write(s)
print('t096.html', len(s))
