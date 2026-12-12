import re,json,collections
exec(open('/tmp/cons/scan.py').read().split("print('files'")[0])
def room(tag,rel):
    if tag=='UR': return '우리 이야기'
    if rel.startswith('/nori/'): return '그때 그 놀이'
    if rel.startswith('/lf/') or rel in ('/index.html','/guide/index.html') or rel.startswith(('/use/','/mine/')): return '총괄'
    return '상품 공사'
SAMPLE=re.compile(r'/sample|/C-\d|sample-|/room/C-|/heyri/|intro-demo|poster-sample|/demo')
ISS=[('카카오 주소에 /chat 없음',r'pf\.kakao\.com/_ExndxfX(?!/chat)',False),
('카카오 단추 말이 표준과 다름',r'>\s*(?:문의하기|문의|상담하기 ›|상담하기|카카오톡 채널 열기 ›|카카오톡 채널로 문의하기 ›|로그인 없이 카카오 채널로 상담하기|카톡 문의|1:1 문의)\s*<',True),
('「고치기 · 고쳐」 → 「수정」',r'고치기|고쳐 쓰기|고치면|고칠 수|고쳐요|고쳐 주',False),
('「한 판」',r'한 ?판',False),
('「나도 만들기」',r'나도 (?:무료로 )?만들기',False),
('「사장님」(견본 밖)',r'사장님',True),
('「브라우저」',r'브라우저',False),
('홈 말 제각각(홈으로 · 처음으로 · 메인으로)',r'홈으로|처음으로|메인으로',False),
('단추 화살표 → · ▶',r'(?:만들기|보기|구매하기|상담|하기)\s*(?:→|&rarr;)',False),
('진한 파랑이 표준(#1E4A76)과 다름',r'#(?:163A5C|163a5e|173A5A|1B2C47|24365A|1F2A44|1e3a5f|1E3A5F|22406b)\b',False),
('「준비 중」 남음',r'준비 ?중',False)]
res=collections.defaultdict(lambda: collections.defaultdict(list))
for (tag,rel),s in TXT.items():
    if '/lf/' in rel and tag=='UR': continue
    for name,pat,skip_sample in ISS:
        if skip_sample and SAMPLE.search(rel): continue
        n=len(re.findall(pat,s))
        if n: res[name][room(tag,rel)].append((tag+rel,n))
out=[]
for name,_,_ in ISS:
    for rm,lst in sorted(res[name].items()):
        out.append((name,rm,sum(n for _,n in lst),len(lst),[f for f,_ in sorted(lst,key=lambda x:-x[1])]))
json.dump(out,open('/tmp/cons/rooms.json','w'),ensure_ascii=False,indent=1)
for o in out: print(f"{o[0]} | {o[1]} | {o[2]}곳 · {o[3]}화면 | "+', '.join(o[4][:6]))
