# 놀이 버튼 · 안내 말 점검 (261228 대표 16:59 「고객이 오해가 생길 수 있는 것들은 다 지워버리고」)
# 쓰기: python3 tools/check/3_words.py [놀이 폴더 …]  · 걸리면 1 로 끝남
# 보는 것: ① 그림 글자 뒤에 「나 · 와 · 로」가 붙어 무슨 뜻인지 모를 말 ② 이름 없이 색 동그라미로 부르는 버튼 ③ 반쪽 화살표 ◀ | ▶ ④ 버튼 이름이 될 수 없는 소리 말 ⑤ 화살표만 있고 이름이 없는 버튼 ⑥ 「단추」(표준은 버튼)
import re,sys,glob
CM=re.compile(r'/\*.*?\*/|<!--.*?-->',re.S)
R=[('그림 글자 + 나 · 와 · 로',r'[◀▶↺↻⬅➡]\s*(?:나|이나|와|로|도)(?=[\s<\'"·]|$)'),('색 동그라미로 부름',r'🟡'),('반쪽 화살표',r'◀ ?\| ?▶'),
   ('소리 말 버튼',r'>\s*(?:통|빙글|쭉~|붕)\s*<|「(?:통|빙글)」'),('이름 없는 버튼',r'<button[^>]*>\s*[◀▶↺↻⬇⬆]\s*</button>'),('단추',r'단추')]
bad=0
for f in sorted(x for a in (sys.argv[1:] or ['nori/play/*','nori/src']) for x in glob.glob(a+'/index.html')+glob.glob(a+'/engine.js')+(glob.glob(a+'/*_logic.js')+glob.glob(a+'/nav.js') if a.endswith('src') else [])):
  s=CM.sub(lambda m:'\n'*m[0].count('\n'),open(f).read())
  for n,p in R:
    for m in re.finditer(p,s): bad+=1; print('✗',f,s.count('\n',0,m.start())+1,n,'›',s[max(0,m.start()-15):m.end()+20].replace('\n',' '))
print('버튼 · 안내 말',f'걸림 {bad}' if bad else '걸림 0'); sys.exit(bad>0)
