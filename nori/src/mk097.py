# 승부차기 틀 t097.html 만들기 — t071(운동회 달리기) 틀에서 놀이 줄기만 pk_logic.js 로 바꿈 (261207 · mk096 과 같은 꼴)
s=open('t071.html',encoding='utf-8').read()
a=s.index('/* 운동회 달리기 — 흙 운동장'); b=s.index('.feet{')
css=r'''/* 승부차기 — 정면에서 본 골대 · 잔디 · 테두리 · 음영 없음 */
.board.pk{background:#3E8E5A;overflow:hidden}
.board.pk canvas{position:absolute;top:0;display:block;touch-action:none}
.pkcoin{position:absolute;inset:0;z-index:5;background:rgba(17,22,28,.5);display:flex;align-items:center;justify-content:center;padding:14px}
.pkcoin .cd{background:#fff;border-radius:18px;padding:18px 16px;width:100%;max-width:330px;text-align:center}
.pkcoin .cd>b{display:block;font-size:22px;color:#1E4A76}
.pkcoin p{margin:6px 0;font-size:15.5px;line-height:1.55;color:#5F6670}
.pkcoin .cn{width:92px;height:92px;margin:8px auto;border-radius:50%;background:#D9DDE2;border:4px solid #B8BFC7;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:900;color:#4A5560}
.pkcoin .cn.spin{animation:pkspin .18s linear infinite}
@keyframes pkspin{0%{transform:scaleX(1)}50%{transform:scaleX(.08)}100%{transform:scaleX(1)}}
.pk2{display:flex;gap:8px;justify-content:center;margin-top:10px}
.pk2 button{flex:1;min-height:48px;border:1px solid #CBD2DA;background:#fff;border-radius:999px;font-size:15px;font-weight:700;color:#1F2933}
.pk2 button.on{background:#1E4A76;border-color:#1E4A76;color:#fff}
.pk2.big button{min-height:58px;border-radius:14px;background:#1E4A76;border-color:#1E4A76;color:#fff;font-size:22px;font-weight:900}
.pkgo{display:block;width:100%;min-height:56px;margin-top:12px;border:0;border-radius:14px;background:#1E4A76;color:#fff;font-size:19px;font-weight:900}
.pkgo[hidden]{display:none}
.pkdots{display:flex;align-items:center;justify-content:space-between;gap:6px;min-height:56px;padding:6px 10px;border-radius:14px;background:#EEF2F7;font-size:13px;color:#1F2933}
.pkdots span{display:flex;flex-direction:column;gap:4px}.pkdots .b{align-items:flex-end}.pkdots .m{flex:1;text-align:center;font-weight:800;color:#1E4A76;font-size:14px}
.pkdots em{display:flex;gap:3px;font-style:normal}
.pkdots i{width:13px;height:13px;border-radius:50%;border:2px solid #B8BFC7;display:block;position:relative}
.pkdots i.g{background:#2E9E5B;border-color:#2E9E5B}.pkdots i.x{background:#E3E7EC;border-color:#E3E7EC}
.pkdots i.x:after{content:"";position:absolute;left:4px;top:-1px;width:2px;height:11px;background:#D6333F;transform:rotate(45deg)}
.pkdots .a b{color:#2F64E0}.pkdots .b b{color:#D6333F}
'''
s=s[:a]+css+s[b:]
s=s.replace('그때그놀이-071 · 운동회 달리기 청군 백군 (261125 시안) · t060 틀 그대로','그때그놀이-097 · 승부차기 (261207 시안) · t071 틀 그대로')
s=s.replace('<title>운동회 달리기 · 그때 그 놀이</title>','<title>승부차기 · 그때 그 놀이</title>').replace('id="ttl">운동회 달리기<','id="ttl">승부차기<')
a=s.index("var S={k:'run'"); b=s.index("function vs(on)")
s=s[:a]+r'''var S={k:'pk',mode:'cpu1',bet:NA.bet(),gen:0,sc:[0,0],over:true,u:'골'};
function two(){ return S.mode==='two'; }
function nm(p){ return p===0?'나':(two()?'친구':shopName()+' 사장님'); }
function snd(k,v){ try{ SND[k](v); }catch(e){} }
var GN={pk:'승부차기'}, MID={pk:'한 사람씩 번갈아 · 많이 넣은 편이 이김'}, CODE={pk:'pk'};
var RULE={pk:['처음에 <b>동전</b>을 던져요. 앞 · 뒤를 맞히면 우리 편이 먼저 차요. 세 사람씩 · 다섯 사람씩도 골라요.','두 편이 <b>한 사람씩 번갈아</b> 차요. 찬 선수는 가운데 동그라미 줄에서 빠져요.','찰 때는 공을 누른 채 <b>뒤(아래)로 당겼다 놓아요</b>. 당긴 <b>반대쪽</b>으로 날아가고, 많이 당길수록 높이 가요. 너무 당기면 골대 위로 넘어가요.','막을 때는 내가 골키퍼(노란 조끼)예요. 공 오는 쪽(<b>왼쪽 · 가운데 · 오른쪽</b>)을 눌러 몸을 날려요.','다 찬 뒤 <b>많이 넣은 편</b>이 이겨요. 같으면 한 사람씩 더 차요. 더 차도 따라잡을 수 없으면 그 자리에서 끝나요.','친구와 할 때는 둘 다 공을 당겨 차고, 막는 사람은 차기 전에 막을 쪽을 <b>몰래</b> 눌러 둬요.']};
function rules(k){ return '<ol>'+RULE[k].map(function(x){ return '<li>'+x+'</li>'; }).join('')+'</ol>'; }
'''+s[b:]
a=s.index('/* ───────── 운동회 달리기'); b=s.index('/* ───────── 고르기 · 시작')
s=s[:a]+open('pk_logic.js',encoding='utf-8').read()+s[b:]
s=s.replace("$('board').classList.remove('run');","$('board').classList.remove('pk');").replace('runStart();','pkStart();').replace("setGame('run');","setGame('pk');")
assert 'runStart' not in s and 'Rn.' not in s, 'run 줄기 남음'
open('t097.html','w',encoding='utf-8').write(s)
print('t097.html', len(s))
