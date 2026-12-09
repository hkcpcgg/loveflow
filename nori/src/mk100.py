# 배드민턴 틀 t100.html 만들기 (261209 · mk099 꼴 그대로) — t071(운동회 달리기) 틀에서 놀이 줄기만 pk_logic.js 로 바꿈 (261208 · mk098 과 같은 꼴)
s=open('t071.html',encoding='utf-8').read()
a=s.index('/* 운동회 달리기 — 흙 운동장'); b=s.index('.feet{')
css=r'''/* 배드민턴 — 내 뒤에서 보는 공원 코트 · 잔디 · 테두리 · 음영 없음 */
.board.bd{background:#8FC27A;overflow:hidden}
.board.bd canvas{position:absolute;left:0;top:0;display:block;touch-action:none}
.jkinfo{display:flex;align-items:center;justify-content:center;min-height:60px;padding:6px 12px;border-radius:16px;background:#1E4A76;color:#fff;font-size:17px;font-weight:900;text-align:center;line-height:1.3}
'''
s=s[:a]+css+s[b:]
s=s.replace('그때그놀이-071 · 운동회 달리기 청군 백군 (261125 시안) · t060 틀 그대로','그때그놀이-100 · 배드민턴 (261209 시안 v0.5) · t071 틀 그대로')
s=s.replace('<title>운동회 달리기 · 그때 그 놀이</title>','<title>배드민턴 · 그때 그 놀이</title>').replace('id="ttl">운동회 달리기<','id="ttl">배드민턴<')
a=s.index("var S={k:'run'"); b=s.index("function vs(on)")
s=s[:a]+r'''var S={k:'badminton',mode:'cpu1',bet:NA.bet(),gen:0,sc:[0,0],over:true,u:'점'};
function two(){ return S.mode==='two'; }
function nm(p){ return p===0?'나':(two()?'친구':shopName()+' 사장님'); }
function snd(k,v){ try{ SND[k](v); }catch(e){} }
var GN={badminton:'배드민턴'}, MID={badminton:'떨어질 자리를 찍어 넘기기 · 5점 먼저'}, CODE={badminton:'bd'};
var RULE={badminton:['그물 건너 상대와 셔틀콕을 주고받아요. 셔틀콕을 <b>받는 건 선수가 알아서</b> 해요.','셔틀콕이 넘어오면 손가락으로 <b>상대 땅에 떨어질 자리</b>를 찍으세요. 찍은 곳(✕)에 <b>정확히</b> 떨어져요.','뒤쪽 깊게 찍으면 높이 멀리, 그물 바로 뒤를 찍으면 살짝 넘겨요. 높이 뜬 공이 앞으로 오면 저절로 <b>스매시!</b>','상대가 없는 <b>빈 곳</b>을 찍으면 점수 내기 쉬워요. 줄 밖을 찍으면 빨간 ✕ 「밖!」 그대로 나가요.','점수 낸 쪽이 서브하고, <b>5점</b> 먼저 낸 쪽이 이겨요.','친구와 할 때는 폰을 가운데 두고, 셔틀콕이 친구 쪽이면 친구가 아래(내) 땅에 떨어질 자리를 찍어요.']};
function rules(k){ return '<ol>'+RULE[k].map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ol>'; }
'''+s[b:]
a=s.index('/* ───────── 운동회 달리기'); b=s.index('/* ───────── 고르기 · 시작')
s=s[:a]+open('bd_logic.js',encoding='utf-8').read()+s[b:]
s=s.replace("$('board').classList.remove('run');","$('board').classList.remove('bd');").replace('runStart();','bdStart();').replace("setGame('run');","setGame('badminton');")
assert 'runStart' not in s and 'Rn.' not in s, 'run 줄기 남음'
open('t100.html','w',encoding='utf-8').write(s)
print('t100.html', len(s))
