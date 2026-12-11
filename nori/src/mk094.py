# 블록 맞추기 틀 t094.html 만들기 — t071(운동회 달리기) 틀에서 놀이 줄기만 block_logic.js 로 바꿈 (261126 · mk093 과 같은 꼴)
s=open('t071.html',encoding='utf-8').read()
a=s.index('/* 운동회 달리기 — 흙 운동장'); b=s.index('.feet{')
css=r'''/* 돌담 쌓기 — 따뜻한 흙빛 바탕 · 가로 6칸 큰 칸 · 돌 색 다섯 · 빨간 원 · 빛살 · 테두리 · 음영 없음 */
.board.blk{background:#EFE8DA;overflow:hidden}
.bmclk{position:absolute;left:8px;top:6px;z-index:3;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,.85);font-weight:900;font-size:13px;font-variant-numeric:tabular-nums;color:var(--ink)}
.bmnext{position:absolute;right:8px;top:4px;z-index:3;display:flex;align-items:center;gap:6px;padding:2px 10px;border-radius:999px;background:rgba(255,255,255,.85);font-size:12px;color:var(--ink)}.bmnext i{position:absolute;border-radius:3px}
.bmc{position:absolute;border-radius:6px;background:#FFFCF7;z-index:1}
.bmc.gh{background:#E3D8C4}
.bmc.pop{animation:bmpop .35s ease}@keyframes bmpop{0%{background:#FFE08A;transform:scale(1.08)}100%{background:#FFFCF7;transform:none}}
.bmkeys{display:grid;grid-template-columns:1fr 1fr 1fr 1fr;gap:8px}.bmkeys button{min-height:60px;border:0;border-radius:16px;background:#1E4A76;color:#fff;font-size:26px;font-weight:900;font-family:inherit;touch-action:none}.bmkeys button:active{background:#163A5E}.bmkeys button:disabled{background:#C9CFD8}
'''
s=s[:a]+css+s[b:]
s=s.replace('그때그놀이-071 · 운동회 달리기 청군 백군 (261125 시안) · t060 틀 그대로','그때그놀이-094 · 돌담 쌓기 (261211 시안 · 블록 맞추기 바꿈) · t071 틀 그대로')
s=s.replace('<title>운동회 달리기 · 그때 그 놀이</title>','<title>돌담 쌓기 · 그때 그 놀이</title>').replace('id="ttl">운동회 달리기<','id="ttl">돌담 쌓기<')
a=s.index("var S={k:'run'"); b=s.index("function vs(on)")
s=s[:a]+r'''var S={k:'blk',mode:'cpu1',bet:NA.bet(),gen:0,sc:[0,0],over:true,u:'점'};
function two(){ return S.mode==='two'; }
function nm(p){ return p===0?'나':(two()?'친구':shopName()+' 사장님'); }
function snd(k,v){ try{ SND[k](v); }catch(e){} }
var GN={blk:'돌담 쌓기'}, MID={blk:'1분 · 줄 채우기 · 점수 높은 쪽이 이김'}, CODE={blk:'bm'};
var RULE={blk:['위에서 <b>돌이 하나씩</b> 내려와요. 아래 단추 <b>◀ ▶</b> 로 옮기고 <b>↻</b> 로 돌리고 <b>⬇</b> 로 바로 내려요.','판을 톡 해도 돼요. 돌 왼쪽을 톡 하면 왼쪽 · 오른쪽을 톡 하면 오른쪽 · 돌을 톡 하면 돌려요.','<b>가로 한 줄이 꽉 차면</b> 사라져요. 한 줄에 10점 · 한 번에 두 줄 넘게 지우면 두 배 · 놓은 칸 하나에 1점.','<b>1분</b>이 되거나 <b>돌이 위까지 차면</b> 차례 끝.','나 먼저 · 다음 상대가 <b>같은 차례의 돌</b>로 쌓아요. <b>점수가 높은</b> 쪽이 이겨요.','친구와 할 때는 내 차례가 끝나면 폰을 친구에게 넘겨요.']};
function rules(k){ return '<ol>'+RULE[k].map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ol>'; }
'''+s[b:]
a=s.index('/* ───────── 운동회 달리기'); b=s.index('/* ───────── 고르기 · 시작')
s=s[:a]+open('block_logic.js',encoding='utf-8').read()+s[b:]
s=s.replace("$('board').classList.remove('run');","$('board').classList.remove('blk');").replace('runStart();','bmStart();').replace("setGame('run');","setGame('blk');")
assert 'runStart' not in s and 'Rn.' not in s and 'rnr' not in s.split('</style>')[1], 'run 줄기 남음'
open('t094.html','w',encoding='utf-8').write(s)
print('t094.html', len(s))
