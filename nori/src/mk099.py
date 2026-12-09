# 족구 틀 t099.html 만들기 — t071(운동회 달리기) 틀에서 놀이 줄기만 pk_logic.js 로 바꿈 (261208 · mk098 과 같은 꼴)
s=open('t071.html',encoding='utf-8').read()
a=s.index('/* 운동회 달리기 — 흙 운동장'); b=s.index('.feet{')
css=r'''/* 족구 — 내 뒤에서 보는 족구장 · 흙바닥 · 테두리 · 음영 없음 */
.board.jk{background:#D9B98A;overflow:hidden}
.board.jk canvas{position:absolute;left:0;top:0;display:block;touch-action:none}
.jksw{display:flex;gap:6px;margin-bottom:6px}.jksw button{flex:1;min-height:44px;border:1px solid #1E4A76;border-radius:12px;background:#fff;color:#1E4A76;font-size:16px;font-weight:800;font-family:inherit}.jksw button.on{background:#1E4A76;color:#fff}
.jkinfo{display:flex;align-items:center;justify-content:center;min-height:52px;padding:6px 12px;border-radius:16px;background:#1E4A76;color:#fff;font-size:17px;font-weight:900;text-align:center;line-height:1.3}
'''
s=s[:a]+css+s[b:]
s=s.replace('그때그놀이-071 · 운동회 달리기 청군 백군 (261125 시안) · t060 틀 그대로','그때그놀이-099 · 족구 (261208 시안) · t071 틀 그대로')
s=s.replace('<title>운동회 달리기 · 그때 그 놀이</title>','<title>족구 · 그때 그 놀이</title>').replace('id="ttl">운동회 달리기<','id="ttl">족구<')
a=s.index("var S={k:'run'"); b=s.index("function vs(on)")
s=s[:a]+r'''var S={k:'jokgu',mode:'cpu1',bet:NA.bet(),gen:0,sc:[0,0],over:true,u:'점'};
function two(){ return S.mode==='two'; }
function nm(p){ return p===0?'나':(two()?'친구':shopName()+' 사장님'); }
function snd(k,v){ try{ SND[k](v); }catch(e){} }
var GN={jokgu:'족구'}, MID={jokgu:'떨어질 자리를 찍어 넘기기 · 5점 먼저'}, CODE={jokgu:'jk'};
var RULE={jokgu:['놀이판 아래 <b>「내가 선수 · 내가 감독」</b> 단추로 골라요. 공을 <b>받는 건 선수가 알아서</b> 해요.','<b>내가 선수</b>: <b>파랑 옷(「나」)</b>이 나예요. 공이 넘어오면 <b>상대 땅에 공이 떨어질 자리</b>를 찍으세요. 찍은 곳(✕)에 공이 <b>정확히</b> 떨어져요.','<b>내가 감독</b>: 자리를 바꿔 <b>우리 선수(파랑)</b>는 그물 건너 위, 상대는 아래에 서요. 감독이 아래 <b>상대 땅</b>을 찍으면 우리 선수가 <b>그 ✕ 자리로</b> 차요.','상대가 없는 <b>빈 곳</b>을 찍으면 점수 내기 쉬워요. 줄 밖을 찍으면 빨간 ✕ 「밖!」 그대로 나가요.','공이 오는 동안은 다시 찍어 바꿀 수 있어요. 안 찍으면 가운데로 가요.','상대도 내 땅에 빨간 ✕ 를 찍고 그리로 차요. 점수 낸 쪽이 서브하고, <b>5점</b> 먼저 낸 쪽이 이겨요.','친구와 할 때는 폰을 가운데 두고, 공이 친구 쪽이면 친구가 아래(내) 땅에 떨어질 자리를 찍어요.']};
function rules(k){ return '<ol>'+RULE[k].map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ol>'; }
'''+s[b:]
a=s.index('/* ───────── 운동회 달리기'); b=s.index('/* ───────── 고르기 · 시작')
s=s[:a]+open('jk_logic.js',encoding='utf-8').read()+s[b:]
s=s.replace("$('board').classList.remove('run');","$('board').classList.remove('jk');").replace('runStart();','jkStart();').replace("setGame('run');","setGame('jokgu');")
assert 'runStart' not in s and 'Rn.' not in s, 'run 줄기 남음'
open('t099.html','w',encoding='utf-8').write(s)
print('t099.html', len(s))
