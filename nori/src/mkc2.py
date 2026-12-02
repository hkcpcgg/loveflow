# 261202 · 색 c2 · 대표 OK 21:35 「그대로 가세요」 · 빌드 끝에 늘 돌림: python3 mkc2.py loveflow/nori/index.html in · python3 mkc2.py loveflow/nori/lab/index.html in
# (처음: 색 시안 c2 (대표 21:17 「온통 누렇다 · 화장실 냄새」) · lab/index.html 을 받아 바깥 틀 색만 바꿔 lab/c2/index.html 로 씀
# 원칙: 남색 #1E4A76 · 금색 #C9A96E 는 가는 선만 · 바탕 #FFFCF7 · 놀이판 안 그림 색(딱지 · 원판 · 사람 그림)은 그대로
import os,sys,re
src=sys.argv[1] if len(sys.argv)>1 else 'loveflow/nori/lab/index.html'
s=open(src,encoding='utf-8').read(); n0=len(s)
NAVY='#1E4A76'
R=[
 # 금색 면 › 남색 면 흰 글자 (금색은 가는 선만)
 ('.fbar .home{background:#C9A96E!important;color:#1E4A76!important}.fbar .home svg{stroke:#1E4A76!important}','.fbar .home{background:#FFFFFF!important;color:#1E4A76!important}.fbar .home svg{stroke:#1E4A76!important}'),
 ('.fbar button svg{stroke:#C9A96E!important}','.fbar button svg{stroke:#FFFFFF!important}'),
 ('.nbar .home{background:#C9A96E!important}','.nbar .home{background:#1E4A76!important}.nbar .home svg{stroke:#FFFFFF!important}'),
 ('.ncard .bt2 .gift{background:#C9A96E!important;color:#1E4A76!important}','.ncard .bt2 .gift{background:#1E4A76!important;color:#FFFFFF!important}'),
 ('.ncard .bt2 .gift{background:#FFC21A;color:#1C1D21;font-weight:900}','.ncard .bt2 .gift{background:#1E4A76;color:#FFFFFF;font-weight:900}'),
 ('background:#FFC21A;color:#1C1D21;font-weight:900;font-size','background:#1E4A76;color:#FFFFFF;font-weight:900;font-size'),
 ('stroke:#FFC21A;stroke-width:2.6','stroke:#1E4A76;stroke-width:2.6'),
 ('<meta name="theme-color" content="#FFC93C">','<meta name="theme-color" content="#1E4A76">'),
 # 놀이 안 바깥 틀의 노란 말풍선 · 진짜 때리기 띠 › 옅은 남색 (놀이판 그림은 그대로)
 (".na-ptr b{background:#FFF1C7",".na-ptr b{background:#EEF2F7"),
 ("transform:translateX(-50%);background:#FFF1C7","transform:translateX(-50%);background:#EEF2F7"),
 (".na-bets .real{grid-column:1/-1;background:#FFE9A6",".na-bets .real{grid-column:1/-1;background:#EEF2F7"),
]
def fix(s,show=False):
  for a,b in R:
    if show: print(s.count(a),a[:50])
    s=s.replace(a,b)
  for a,b in TONE:
    for v in (a,a.lower()):
      if show: print(s.count(v),v)
      s=s.replace(v,b)
  return s
TONE=[('#F6F1E6','#EEF2F7'),('#F4EEE4','#EEF2F7'),('#F2EBDB','#EEF2F7'),('#7A6E55','#5F6670'),('#8A7A50','#737A85'),('#9A8E70','#8A909A'),('#C9BFA8','#B8BEC8')]
import base64
def sub(m):
  t=base64.b64decode(m.group(2)).decode('utf-8'); t2=fix(t)
  return m.group(1)+(base64.b64encode(t2.encode('utf-8')).decode() if t2!=t else m.group(2))+m.group(3)
s=re.sub(r'(["\'])([A-Za-z0-9+/=]{2000,})(["\'])',sub,s)
s=fix(s,True)
s=s.replace('<head>','<head>\n<!-- 색 c2 · 261202 · 바깥 틀만 · 놀이판 안 그림 색 그대로 -->',1)
if len(sys.argv)>2 and sys.argv[2]=='in': open(src,'w',encoding='utf-8').write(s); print('c2 in',src,n0,len(s))
else:
  os.makedirs('loveflow/nori/lab/c2',exist_ok=True); open('loveflow/nori/lab/c2/index.html','w',encoding='utf-8').write(s); print('c2 ok',n0,len(s))
