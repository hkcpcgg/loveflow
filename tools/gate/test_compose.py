import subprocess,os,sys,shutil
# ★ tools/gate/test_compose.py · v0.1 · 261227 · 쓰는 법: python3 test_compose.py <uriyagi 폴더> <자동 판 번호>(지금 사이트의 자동 낱장만 모은 판)
R,A=sys.argv[1:3]; T=os.path.dirname(os.path.abspath(__file__))+'/'
def g(*a,inp=None,env=None): return subprocess.run(['git','-C',R,*a],input=inp,capture_output=True,env=env,check=True).stdout
def mut(add={},rm=[],mode='100644'):
    e=dict(os.environ,GIT_INDEX_FILE='/tmp/ix-adv')
    if os.path.exists('/tmp/ix-adv'): os.remove('/tmp/ix-adv')
    g('read-tree',A,env=e)
    if rm: g('update-index','--force-remove','--',*rm,env=e)
    for p,b in add.items():
        s=g('hash-object','-w','--stdin',inp=b).decode().strip(); g('update-index','--add','--cacheinfo',f'{mode},{s},{p}',env=e)
    return g('write-tree',env=e).decode().strip()
def run(t):
    shutil.rmtree('/tmp/out-adv',ignore_errors=True)
    r=subprocess.run([sys.executable,T+'compose.py',R,'origin/main',t,T+'rules-uriyagi.json','/tmp/out-adv'],capture_output=True,text=True); return r.returncode,r.stdout+r.stderr
card=g('show',A+':card/C-1010/index.html'); L=g('ls-tree','-r','--name-only','-z',A).decode().split('\0')[:-1]; ok=ng=0
def t(n,want,tr,has=''):
    global ok,ng; rc,o=run(tr); good=(rc==want and has in o and (want==0 or not os.path.exists('/tmp/out-adv'))); ok+=good; ng+=not good
    print('된다   ' if good else '안 된다','·',n,'' if good else '→ %s %s'%(rc,o[-300:]))
t('새 명함 미리보기가 나감',0,mut({'card/C-2001/index.html':card.replace(b'C-1010',b'C-2001')})); assert os.path.exists('/tmp/out-adv/card/C-2001/index.html')
G=g('show',A+':g/1008/index.html'); t('새 짧은 주소가 나감',0,mut({'g/2001/index.html':G.replace(b'C-1008',b'C-2001').replace(b'/g/1008',b'/g/2001')}))
rm=[p for p in L if p.startswith('room/C-')][0]; RP=g('show',A+':'+rm); n=rm.split('/')[1].encode(); t('새 방 소개가 나감',0,mut({'room/C-2099/index.html':RP.replace(n,b'C-2099')}))
t('스크립트 주소(javascript:) 링크도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<a href=" java\nscript:steal()">x</a></body>')}),'처음 보는')
t('밖의 꾸밈 파일(css)도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</head>',b'<link rel=stylesheet href="https://bad.example/x.css"></head>')}),'처음 보는')
S=next(x for x in (g('show',A+':'+p) for p in L if p.startswith('card/C-')) if b'window.CARD_SEED=' in x); a=S.index(b'window.CARD_SEED='); e=S.index(b';</script>',a)
t('손님이 이름을 바꾼 명함이 나감',0,mut({'card/C-2003/index.html':S[:a]+b'window.CARD_SEED={"no": "C-2003", "name": "x"}'+S[e:]}))
t('손님 자료 뒤에 명령을 붙이면 멈춤',1,mut({'card/C-2003/index.html':S[:e]+b';steal()'+S[e:]}),'처음 보는')
t('손님 자료 자리에 명령을 넣으면 멈춤',1,mut({'card/C-2003/index.html':S[:a]+b'window.CARD_SEED={"no":steal()}'+S[e:]}),'처음 보는')
t('닫은 방의 화면이 사이트에서 없어짐',0,mut(rm=[next(p for p in L if p.startswith('room/C-'))]),'지운 자동 낱장 1')
t('첫 화면을 바꾸려 하면 멈춤',1,mut({'index.html':b'x'}),'규칙에 없는')
t('결제 부품을 바꾸려 하면 멈춤',1,mut({'card/pay.js':b'x'}),'규칙에 없는')
t('손으로 지은 명함을 덮으면 멈춤',1,mut({'card/C-1001/index.html':card}),'사람이 지은')
t('낯선 스크립트를 넣으면 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<script>steal()</script></body>')}),'처음 보는')
t('밖의 스크립트를 부르면 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<script src="https://bad.example/x.js"></script></body>')}),'처음 보는')
t('그림에 숨긴 명령(onerror)도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<img src=x onerror=steal()></body>')}),'처음 보는')
t('줄에 붙은 명령(<svg/onload)도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<svg/onload=steal()></body>')}),'처음 보는')
t('다른 사이트로 넘기는 줄(refresh)도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</head>',b'<meta http-equiv="refresh" content="0;url=https://bad.example"></head>')}))
t('밖의 창틀(iframe)도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<iframe src="https://bad.example"></iframe></body>')}))
t('밖으로 보내는 칸(form)도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'</body>',b'<form action="https://bad.example"></form></body>')}))
t('기준 주소(base) 바꾸기도 멈춤',1,mut({'card/C-1010/index.html':card.replace(b'<head>',b'<head><base href="https://bad.example/">')}))
t('그림 이름의 다른 파일이면 멈춤',1,mut({'card/C-1010/og.png':b'<html>'}),'그림이 아님')
t('바로 가기 파일(링크)이면 멈춤',1,mut({'card/C-2002/index.html':b'../../index.html'},mode='120000'),'보통 파일이')
t('갑자기 거의 다 사라지면 멈춤',1,mut(rm=L[:int(len(L)*.8)]),'줄어듦')
print('된다',ok,'· 안 된다',ng)
