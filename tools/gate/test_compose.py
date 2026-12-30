import subprocess,os,re,sys,shutil
# ★ tools/gate/test_compose.py · v0.2 · 261227 · 쓰는 법: python3 test_compose.py <uriyagi 폴더> <자동 판 번호>(지금 사이트의 자동 낱장만 모은 판)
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
def run(t,*pv):
    shutil.rmtree('/tmp/out-adv',ignore_errors=True)
    r=subprocess.run([sys.executable,T+'compose.py',R,'origin/main',t,T+'rules-uriyagi.json','/tmp/out-adv',*pv],capture_output=True,text=True); return r.returncode,r.stdout+r.stderr
card=g('show',A+':card/C-1010/index.html'); L=g('ls-tree','-r','--name-only','-z',A).decode().split('\0')[:-1]; ok=ng=0
def t(n,want,tr,has=''):
    global ok,ng; rc,o=run(tr); good=(rc==want and has in o and (want==0 or not os.path.exists('/tmp/out-adv'))); ok+=good; ng+=not good
    print('된다   ' if good else '안 된다','·',n,'' if good else '→ %s %s'%(rc,o[-300:]))
def h(n,tr,p='card/C-1010/index.html'):   # 그 한 장만 붙들고(앞 장 그대로) 나머지는 나감
    global ok,ng; rc,o=run(tr); f='/tmp/out-adv/'+p; b=open(f,'rb').read() if os.path.exists(f) else None; w=g('show',A+':'+p) if p in L else None
    good=rc==0 and '붙듦 1 ' in o and ('· '+p) in o and b==w and os.path.exists('/tmp/out-adv/index.html'); ok+=good; ng+=not good; print('된다   ' if good else '안 된다','·',n,'' if good else '→ %s %s'%(rc,o[-300:]))
t('새 명함 미리보기가 나감',0,mut({'card/C-2001/index.html':card.replace(b'C-1010',b'C-2001')})); assert os.path.exists('/tmp/out-adv/card/C-2001/index.html')
G=g('show',A+':g/1008/index.html'); t('새 짧은 주소가 나감',0,mut({'g/2001/index.html':G.replace(b'C-1008',b'C-2001').replace(b'/g/1008',b'/g/2001')}))
rm=[p for p in L if p.startswith('room/C-')][0]; RP=g('show',A+':'+rm); n=rm.split('/')[1].encode(); t('새 방 소개가 나감',0,mut({'room/C-2099/index.html':RP.replace(n,b'C-2099')}))
h('스크립트 주소(javascript:) 링크도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<a href=" java\nscript:steal()">x</a></body>')}))
h('밖의 꾸밈 파일(css)도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</head>',b'<link rel=stylesheet href="https://bad.example/x.css"></head>')}))
S=next(x for x in (g('show',A+':'+p) for p in L if p.startswith('card/C-')) if b'window.CARD_SEED=' in x); a=S.index(b'window.CARD_SEED='); e=S.index(b';</script>',a)
t('손님이 이름을 바꾼 명함이 나감',0,mut({'card/C-2003/index.html':S[:a]+b'window.CARD_SEED={"no": "C-2003", "name": "x"}'+S[e:]}))
h('손님 자료 뒤에 명령을 붙이면 그 장만 붙듦',mut({'card/C-2003/index.html':S[:e]+b';steal()'+S[e:]}),'card/C-2003/index.html')
h('손님 자료 자리에 명령을 넣으면 그 장만 붙듦',mut({'card/C-2003/index.html':S[:a]+b'window.CARD_SEED={"no":steal()}'+S[e:]}),'card/C-2003/index.html')
t('닫은 방의 화면이 사이트에서 없어짐',0,mut(rm=[next(p for p in L if p.startswith('room/C-'))]),'지운 자동 낱장 1')
t('첫 화면을 바꾸려 하면 멈춤',1,mut({'index.html':b'x'}),'규칙에 없는')
t('결제 부품을 바꾸려 하면 멈춤',1,mut({'card/pay.js':b'x'}),'규칙에 없는')
t('손으로 지은 명함을 덮으면 멈춤',1,mut({'card/C-1001/index.html':card}),'사람이 지은')
h('낯선 스크립트를 넣으면 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<script>steal()</script></body>')}))
h('밖의 스크립트를 부르면 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<script src="https://bad.example/x.js"></script></body>')}))
h('그림에 숨긴 명령(onerror)도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<img src=x onerror=steal()></body>')}))
h('줄에 붙은 명령(<svg/onload)도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<svg/onload=steal()></body>')}))
h('다른 사이트로 넘기는 줄(refresh)도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</head>',b'<meta http-equiv="refresh" content="0;url=https://bad.example"></head>')}))
h('밖의 창틀(iframe)도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<iframe src="https://bad.example"></iframe></body>')}))
h('밖으로 보내는 칸(form)도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'</body>',b'<form action="https://bad.example"></form></body>')}))
h('기준 주소(base) 바꾸기도 그 장만 붙듦',mut({'card/C-1010/index.html':card.replace(b'<head>',b'<head><base href="https://bad.example/">')}))
t('그림 이름의 다른 파일이면 멈춤',1,mut({'card/C-1010/og.png':b'<html>'}),'그림이 아님')
t('바로 가기 파일(링크)이면 멈춤',1,mut({'card/C-2002/index.html':b'../../index.html'},mode='120000'),'보통 파일이')
t('갑자기 거의 다 사라지면 멈춤',1,mut(rm=L[:int(len(L)*.8)]),'줄어듦')
def bd(x): return mut({'card/C-1010/index.html':card.replace(b'</body>',x+b'</body>')})
for n,x in [('noscript 안 주석 뒤에 숨긴 명령',b'<noscript><!--</noscript><script>steal()</script>--></noscript>'),('CDATA 뒤에 숨긴 명령',b'<![CDATA[><script>steal()</script>]]>'),('그림(svg) 속 CDATA 에 숨긴 명령',b'<svg><![CDATA[><script>steal()</script>]]></svg>'),
 ('글상자 속에 숨긴 명령',b'<textarea><!--</textarea><script>steal()</script>--></textarea>'),('별난 주석 끝(--!>) 뒤의 명령',b'<!-- --!><script>steal()</script> -->'),('빈 주석(<!-->) 뒤의 명령',b'<!--><img src=x onerror=steal()>-->'),
 ('제목 속에 숨긴 명령',b'<title><!--</title><img src=x onerror=steal()>--></title>'),('따옴표 안에 숨긴 명령',b'<a title="</noscript><img src=x onerror=steal()>">'),('글자로 바꿔 쓴 스크립트 주소',b'<a href="&#106;avascript&colon;steal()">x</a>'),('그림(svg) 속 움직임으로 바꾼 주소',b'<svg><a><animate attributeName=href values=javascript:steal() /><text>x</text></a></svg>'),
 ('글자 바꿈표(charset) 바꾸기',b'<meta charset=iso-2022-jp>'),('아는 명령을 그림(svg) 속에 넣기',b'<svg><script src="/card/env.js"></script></svg>'),('닫지 않은 명령',b'<script>steal()')]: h(n+'도 그 장만 붙듦',bd(x))
g1=next(x for x in (g('show',A+':'+p) for p in L if re.match(r'g/\d+/',p)) if b'D={"name": ' in x); i=g1.index(b',D={"name": ')+3; j=g1.index(b'}',i)+1
t('새 손님 이름의 선물 짧은 주소가 나감',0,mut({'g/2002/index.html':g1[:i]+'{"name": "새 손님", "co": "새 가게", "title": "대표"}'.encode()+g1[j:]}),'붙듦 0')
h('선물 짧은 주소의 이름 자리에 명령을 넣으면 그 장만 붙듦',mut({'g/2002/index.html':g1[:i]+b'{"name":steal()}'+g1[j:]}),'g/2002/index.html')
old=card.replace(b'</title>',b' OLD</title>'); PV=mut({'card/C-1010/index.html':old}); run(bd(b'<script>steal()</script>'),PV); x=open('/tmp/out-adv/card/C-1010/index.html','rb').read()==old; ok+=x; ng+=not x; print('된다   ' if x else '안 된다','· 붙든 장은 바로 앞에 내보낸 장으로 둠')
print('된다',ok,'· 안 된다',ng)
