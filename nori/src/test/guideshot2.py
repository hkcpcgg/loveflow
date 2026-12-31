# 사용법 그림 다시 찍기 (261231) — walk.py 의 가짜 서버로 · 가게 이름은 지어 낸 「햇살식당」
from walk import *
import re,os
SRC=open('/home/claude/lw/nori/src/test/guideshot.py',encoding='utf-8').read(); BUB=re.search(r'BUB = """(.*?)"""',SRC,re.S).group(1); O='/home/claude/w/shop/g/'; os.makedirs(O,exist_ok=True)
api('/props',{'NORI_SHEET_ID':'x'}); A=api('/new',{'s':'햇살식당','p0':'음료 한 잔','cond':'a','room':'https://uriyagi.kr/?c=C-0999'}); q='?c='+A['c']; print(A['c'])
P=sync_playwright().start(); b=P.chromium.launch(executable_path='/usr/bin/google-chrome')
def ctx2():
    c,st=ctx(b,w=375,h=667,s=2); return c
import playwright
def shot(g,n,sel=None,t='',root=None):
    if t: g.evaluate(BUB,[sel,t,root]); g.wait_for_timeout(200)
    g.screenshot(path=O+n+'.png'); g.evaluate("document.querySelectorAll('.gbub').forEach(x=>x.remove())")
c=ctx2(); g=op(c,q); g.wait_for_timeout(500)
g.evaluate("document.querySelector('.nl-sw button').id='g1'"); shot(g,'c1_home','#g1','놀이를 하나 골라 눌러요')
g.click('.nl-go'); g.wait_for_timeout(500); g.evaluate("document.querySelector('.room').scrollIntoView({block:'center'})"); g.wait_for_timeout(300); shot(g,'c1b_room','.room','오늘 놀이 추억을\n사업장 이야기방에 남겨요')
g.evaluate("document.querySelector('.g[data-go=bc]').click()"); g.wait_for_timeout(1800); fr=[f for f in g.frames if f!=g.main_frame][-1]
shot(g,'c2_ready','#naWho [data-w=cpu]','운영하는 분이나 친구와\n겨룰지 골라요','iframe')
fr.click('#naBets [data-b=none]'); fr.click('#naWho [data-w=cpu]'); shot(g,'c2b_go','#naGo','시작을 눌러요','iframe'); fr.click('#naGo'); g.wait_for_timeout(1700); shot(g,'c3_play',None,'반투명 손가락이 가리키는 곳을\n따라 하면 돼요')
fr.evaluate("()=>{S.gen++; finish(true,3,1,'');}"); g.wait_for_timeout(9000); shot(g,'c4_card','.ncard.on [data-c=save]','결과 사진은 내 휴대폰에\n저장하거나 공유해요','iframe'); shot(g,'c5_gift','.ncard.on .gift','「선물 받기」를 눌러요','iframe')
fr.click('.ncard.on .gift'); g.wait_for_timeout(700); g.fill('#gN','김민수'); shot(g,'c6_name','.gs.on [data-c=ok]','이름이나 별명만 적어요\n전화번호는 받지 않아요'); g.click('.gs.on [data-c=ok]'); g.wait_for_timeout(1000); shot(g,'c7_coupon','.gs.on .cp','이 쿠폰을 직원에게\n보여 주면 선물을 받아요')
c=ctx2(); g=op(c,q+'#admin'); g.wait_for_timeout(1500)
def clk(t): r=g.evaluate("t=>{const L=[...document.querySelectorAll('.gs.on button,.gs.on summary')].filter(e=>e.offsetParent&&e.textContent.trim().startsWith(t));if(!L.length)return 0;L[L.length-1].click();return 1}",t); g.wait_for_timeout(700); r or print('없음',t)
def tag(t,i): return g.evaluate("([t,i])=>{const L=[...document.querySelectorAll('.gs.on button')].filter(e=>e.offsetParent&&e.textContent.trim().startsWith(t));if(L.length){L[L.length-1].id=i}return L.length}",[t,i])
clk('선물 안내'); print(tag('선물 설정','gA')); shot(g,'o2_menu','#gA','「선물 안내」를 열고\n「선물 설정」을 눌러요')
clk('선물 설정'); clk('관리자 번호로'); g.fill('#aP',A['admin']); clk('들어가기'); g.wait_for_timeout(600); shot(g,'o3_gift','#s1','놀이를 마치면 받는 선물을\n고르거나 직접 써요')
clk('‹'); clk('상품별 관리'); clk('우리 사업장 QR'); g.evaluate("document.querySelector('#qrP').scrollIntoView({block:'center'})"); g.wait_for_timeout(300); shot(g,'o4_qr','#qrP','우리 사업장 QR 포스터를\n내려받아 탁자에 붙여요')
clk('‹'); clk('참여 기록'); clk('참여 기록 보기'); shot(g,'o5_rec','.gs.on .stat','오늘 몇 분이 놀았는지\n선물을 몇 개 드렸는지 봐요')
print(g.err); b.close()
from PIL import Image
import glob
L=sorted(glob.glob(O+'*.png')); S=Image.new('RGB',(7*260,2*480),'#888')
for i,k in enumerate(L):
    m=Image.open(k).convert('RGB'); w,h=m.size; m.resize((560,round(h*560/w)),Image.LANCZOS).save('/home/claude/lw/nori/guide/img/'+os.path.basename(k)[:-4]+'.jpg',quality=74,optimize=True); m.thumbnail((252,470)); S.paste(m,((i%7)*260,(i//7)*480))
S.save('/home/claude/w/shop/out/s3.png')
