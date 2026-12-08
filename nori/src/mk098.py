# 줄넘기 틀 t098.html 만들기 — t071(운동회 달리기) 틀에서 놀이 줄기만 pk_logic.js 로 바꿈 (261208 · mk097 과 같은 꼴)
s=open('t071.html',encoding='utf-8').read()
a=s.index('/* 운동회 달리기 — 흙 운동장'); b=s.index('.feet{')
css=r'''/* 줄넘기 — 옆에서 본 학교 운동장 · 테두리 · 음영 없음 */
.board.jr{background:#D9B98A;overflow:hidden}
.board.jr canvas{position:absolute;top:0;display:block;touch-action:none}
.jrbtn{display:block;width:100%;min-height:64px;border:0;border-radius:16px;background:#2F64E0;color:#fff;font-size:21px;font-weight:900;touch-action:none;user-select:none;-webkit-user-select:none}
.jrbtn:active{background:#2453C2}.jrbtn.ready{background:#1E4A76}.jrbtn.op{background:#D6333F}.jrbtn.op:active{background:#B82A35}
.jr2{display:flex;gap:8px}.jr2 .jrbtn{flex:1;font-size:18px}
'''
s=s[:a]+css+s[b:]
s=s.replace('그때그놀이-071 · 운동회 달리기 청군 백군 (261125 시안) · t060 틀 그대로','그때그놀이-098 · 줄넘기 (261208 시안) · t071 틀 그대로')
s=s.replace('<title>운동회 달리기 · 그때 그 놀이</title>','<title>줄넘기 · 그때 그 놀이</title>').replace('id="ttl">운동회 달리기<','id="ttl">줄넘기<')
a=s.index("var S={k:'run'"); b=s.index("function vs(on)")
s=s[:a]+r'''var S={k:'rope',mode:'cpu1',bet:NA.bet(),gen:0,sc:[0,0],over:true,u:'개'};
function two(){ return S.mode==='two'; }
function nm(p){ return p===0?'나':(two()?'친구':shopName()+' 사장님'); }
function snd(k,v){ try{ SND[k](v); }catch(e){} }
var GN={rope:'줄넘기'}, MID={rope:'나란히 같이 뛰어 먼저 걸리면 짐'}, CODE={rope:'jr'};
var RULE={rope:['나와 상대가 <b>나란히 같이</b> 뛰어요. 먼저 줄에 걸리는 쪽이 져요.','줄은 발뒤꿈치 뒤에서 시작해요. 준비되면 <b>「시작」</b>을 누르세요.','줄이 머리 위를 넘어 발 앞으로 내려와 <b>초록</b>이 되고 「띵」 소리가 나면 <b>「폴짝!」</b>. 발밑으로 지나가면 하나!','너무 일찍 누르면 줄이 오기 전에 내려와 걸리고, 늦으면 발에 걸려요.','20개 · 30개 · 40개 · 50개마다 줄이 빨라져요. 두 번 빠르게 누르면 <b>쌩쌩이</b>(높이 뛰고 줄이 두 번).','상대가 먼저 걸리면 이긴 거예요. 나는 걸릴 때까지 계속 넘어 기록을 늘려요.','친구와 할 때는 아래 단추 <b>왼쪽은 나</b>, <b>오른쪽은 친구</b>예요.']};
function rules(k){ return '<ol>'+RULE[k].map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ol>'; }
'''+s[b:]
a=s.index('/* ───────── 운동회 달리기'); b=s.index('/* ───────── 고르기 · 시작')
s=s[:a]+open('jr_logic.js',encoding='utf-8').read()+s[b:]
s=s.replace("$('board').classList.remove('run');","$('board').classList.remove('jr');").replace('runStart();','jrStart();').replace("setGame('run');","setGame('rope');")
assert 'runStart' not in s and 'Rn.' not in s, 'run 줄기 남음'
open('t098.html','w',encoding='utf-8').write(s)
print('t098.html', len(s))
