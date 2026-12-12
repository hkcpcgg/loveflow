import re,glob,os,collections,json
EX=re.compile(r'/(hq|lab|src|old|backup|tools|admin|test|v|d|g|settle|node_modules|design|tpl|data|\.git|\.github)/|_v\d|index_|showcase_|hq-|보관|\.min\.|/p/|/staff|/ops/|/manual')
files=[]
for R,tag in (('/home/claude/loveflow','LF'),('/home/claude/hkcpcgg/uriyagi','UR')):
    for f in glob.glob(R+'/**/*.html',recursive=True)+glob.glob(R+'/lf/*.js')+glob.glob(R+'/card/*.js')+glob.glob(R+'/home/*.js'):
        if EX.search(f[len(R):]): continue
        files.append((tag,f[len(R):],f))
def strip_comments(s):
    s=re.sub(r'<!--.*?-->','',s,flags=re.S)
    s=re.sub(r'/\*.*?\*/','',s,flags=re.S)
    s=re.sub(r'(?m)^\s*//.*$','',s)
    return s
TXT={}
for tag,rel,f in files:
    TXT[(tag,rel)]=strip_comments(open(f,encoding='utf-8',errors='ignore').read())
print('files',len(TXT))
def count(pat,flags=0,show=6,group=0):
    c=collections.Counter();where=collections.defaultdict(set)
    for k,s in TXT.items():
        for m in re.finditer(pat,s,flags):
            v=m.group(group).strip();c[v]+=1;where[v].add(k[0]+k[1])
    return c,where
out={}
# A consult/문의 button labels
c,w=count(r'>\s*([^<>{}\'"`]{0,24}(?:문의|상담)[^<>{}\'"`]{0,14}?)\s*<',group=1)
out['A_상담문의_단추글']=[(k,v,sorted(w[k])[:4]) for k,v in c.most_common(40)]
c2,w2=count(r"['\"]([^'\"\n]{0,24}(?:문의하기|신청 상담|상담하기|채널 열기|채널로 문의|카톡 문의|카카오 문의|1:1 문의)[^'\"\n]{0,6})['\"]",group=1)
out['A2_상담문의_문자열']=[(k,v,sorted(w2[k])[:4]) for k,v in c2.most_common(40)]
# B kakao url variants
c,w=count(r'pf\.kakao\.com/[A-Za-z0-9_]+(?:/chat|/friend)?')
out['B_카카오주소']=[(k,v,len(w[k])) for k,v in c.most_common()]
# C forbidden words
for name,pat in [('고치기류',r'고치기|고쳐 쓰기|고치면|고칠 수|고쳐요'),('나도 만들기',r'나도 (?:무료로 )?만들기'),('한 판',r'한 ?판'),('준비 중',r'준비 ?중'),('사장님',r'사장님'),('브라우저',r'브라우저'),('무료로 먼저',r'무료로 먼저'),('보내기 단추',r'>\s*[^<]{0,10}보내기\s*<'),('묶음',r'묶음')]:
    c,w=count(pat)
    tot=sum(c.values());pages=set().union(*w.values()) if w else set()
    out['C_'+name]=(tot,len(pages),sorted(pages)[:12])
# D parts versions
for part in ['frame','intro','back','icons','products','peek','pay-one','fold','bar']:
    c,w=count(r'(?:lf|card)/'+re.escape(part)+r'\.js(?:\?v=([0-9.]+))?',group=0)
    out['D_'+part]=[(k,v) for k,v in c.most_common()]
# E navy-ish colors
c,w=count(r'#(?:1[0-9A-Fa-f]|2[0-9A-Fa-f])[0-9A-Fa-f]{1}[0-9A-Fa-f]{1}[4-9A-Fa-f][0-9A-Fa-f]\b')
out['E_진한파랑계열']=c.most_common(15)
# F home label
c,w=count(r'(사랑흐름 홈|사랑흐름 메인|홈으로|처음으로|메인으로)')
out['F_홈말']=c.most_common()
# G arrows in buttons
c,w=count(r'(만들기|보기|구매하기|상담)\s*(›|>|→|▶|&gt;|&rsaquo;)')
out['G_화살표']=[((a),n) for a,n in c.most_common(20)]
# H old entrance links
c,w=count(r'(uriyagi\.kr/\?plaza=1|/poster/make\.html(?!#)|/card/home\.html|/use/\?|/use/#|/nori/buy/|/home/\b|/room/about/)')
out['H_입구링크']=[(k,v,len(w[k])) for k,v in c.most_common()]
json.dump(out,open('/tmp/cons/out.json','w'),ensure_ascii=False,indent=1)
