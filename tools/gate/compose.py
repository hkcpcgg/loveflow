#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/compose.py · v0.1 시험판 · 261227 · [0번 총괄창] 사람이 고친 것(main · 대표 OK)과 자동 작업이 만든 낱장(auto-pages 가지)을 내보내기 직전에 합침
#   까닭: main 을 잠가도 새 명함 미리보기 · 닫은 방 지우기가 멈추지 않게 · 자동 작업은 main 에 쓰지 않음(설계1호 1-4)
#   사용: compose.py <저장소 폴더> <main 판> <자동 판> <규칙 json> <내보낼 폴더>     (어긋나면 1 로 끝나고 폴더를 만들지 않음 → 사이트는 앞 판 그대로)
#   막는 것: 규칙에 없는 자리 · 사람이 지은 파일 덮기 · 표시 줄 없는 화면 · 처음 보는 명령(스크립트 · 창틀 · 보내는 칸 · 다른 곳으로 넘기기) · 그림이 아닌 그림 · 너무 큰 파일 · 갑자기 너무 많이 줄어듦
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
import hashlib, io, json, os, re, shutil, subprocess, sys, tarfile
from html.parser import HTMLParser

def git(repo, *a, inp=None): return subprocess.run(['git', '-C', repo, *a], input=inp, stdout=subprocess.PIPE, check=True).stdout
def tree(repo, ref):
    out = {}
    for ln in git(repo, 'ls-tree', '-r', '-z', ref).split(b'\0'):
        if ln:
            h, p = ln.split(b'\t', 1); mode, typ, sha = h.decode().split(); out[p.decode('utf-8')] = (mode, typ, sha)
    return out
def blobs(repo, shas):
    shas = sorted(set(shas)); raw = io.BytesIO(git(repo, 'cat-file', '--batch', inp=('\n'.join(shas) + '\n').encode())); d = {}
    for s in shas:
        h = raw.readline().split(); n = int(h[2]); d[s] = raw.read(n); raw.read(1)
    return d
NUM = lambda x: re.sub(r'(?<=/g/)\d{4,6}', 'N', re.sub(r'C-\d{1,6}', 'C-N', x))
class Look(HTMLParser):   # 화면이 「하는 일」만 모음: 스크립트 · 붙은 명령(on…) · 창틀 · 보내는 칸 · 기준 주소 · 넘기기 · 밖의 꾸밈 파일 (번호는 뺌)
    TAGS = {'script', 'iframe', 'frame', 'object', 'embed', 'base', 'form', 'applet', 'portal'}
    def __init__(self): super().__init__(convert_charrefs=True); self.s = set(); self.js = None
    def add(self, *x): self.s.add(hashlib.sha256(NUM('|'.join(x)).encode()).hexdigest())
    def handle_starttag(self, tag, at):
        d = {k: (v or '') for k, v in at}; full = ' '.join('%s=%s' % (k, v) for k, v in sorted(d.items()))
        for k, v in d.items():
            if k.startswith('on') or '/on' in k or k == 'srcdoc': self.add('명령', tag, k, v)
            if re.sub(r'[\s\x00-\x1f]', '', v).lower().startswith(('javascript:', 'vbscript:', 'data:text/html')): self.add('주소', tag, k, v)
            if k == 'formaction': self.add('보냄', v)
        if tag in self.TAGS and not (tag == 'script' and 'ld+json' in d.get('type', '')): self.add(tag, full)
        if tag == 'meta' and d.get('http-equiv'): self.add('meta', full)
        if tag == 'link' and not re.fullmatch(r'(icon|canonical|apple-touch-icon|shortcut icon|alternate|manifest)', d.get('rel', '').lower()): self.add('link', full)
        if tag == 'script': self.js = [] if 'ld+json' not in d.get('type', '') else None
    handle_startendtag = handle_starttag
    def handle_data(self, x):
        if self.js is not None: self.js.append(x)
    def handle_endtag(self, tag):
        if tag == 'script' and self.js is not None:
            t = ''.join(self.js); self.js = None
            m = re.fullmatch(r'\s*window\.(CARD_SEED|CARD_DATA|HOME_NO)\s*=\s*(.*?);?\s*', t, re.S)   # 손님 자료만 담은 줄 — 자료(JSON) 하나일 때만 이름으로 봄 · 뒤에 명령이 붙으면 안 됨
            if m:
                try: json.loads(m[2]); t = '자료:' + m[1]
                except ValueError: pass
            self.add('글', t)
def scripts(t):
    k = Look(); k.feed(t); k.close()
    if k.js is not None: k.s.add('닫히지 않은 스크립트')
    return k.s

def main(repo, mref, aref, rules, out):
    R = json.load(open(rules, encoding='utf-8')); M = tree(repo, mref); A = tree(repo, aref); bad = []
    allow = [(re.compile(r['path']), r) for r in R['allow']]
    rule = lambda p: next((r for x, r in allow if x.fullmatch(p)), None)
    B = blobs(repo, [v[2] for v in A.values()] + [v[2] for p, v in M.items() if rule(p)])
    def auto_made(p, v):   # main 에 있는 것이 자동으로 지은 낱장인가
        r = rule(p)
        return bool(r) and (r.get('own') or not r.get('mark') or any(B[v[2]].decode('utf-8', 'replace').startswith(k) for k in r['mark']))
    known = set()
    for f in R['script_from']:
        if f in M: known |= scripts(git(repo, 'cat-file', 'blob', M[f][2]).decode('utf-8', 'replace'))
    if R.get('script_from_main_auto'):   # 지금 main 에 있는(대표 OK 받은) 자동 낱장의 스크립트는 아는 것으로 봄
        for p, v in M.items():
            if p.endswith('.html') and auto_made(p, v): known |= scripts(B[v[2]].decode('utf-8', 'replace'))
    for p, (mode, typ, sha) in A.items():
        r = rule(p); b = B[sha]
        if not r: bad.append((p, '규칙에 없는 자리')); continue
        if mode != '100644' or typ != 'blob': bad.append((p, '보통 파일이 아님')); continue
        if p in M and not auto_made(p, M[p]): bad.append((p, '사람이 지은 파일을 덮음')); continue
        if len(b) > r.get('max', 400000): bad.append((p, '너무 큼 %d' % len(b))); continue
        if p.endswith('.png') and b[:8] != b'\x89PNG\r\n\x1a\n': bad.append((p, '그림이 아님')); continue
        if p.endswith('.html'):
            try: t = b.decode('utf-8')
            except UnicodeDecodeError: bad.append((p, '글자가 깨짐')); continue
            if r.get('mark') and not any(t.startswith(k) for k in r['mark']): bad.append((p, '표시 줄 없음')); continue
            if scripts(t) - known: bad.append((p, '처음 보는 명령(스크립트 · 창틀 · 보내기 · 넘기기)')); continue
    old = [p for p, v in M.items() if auto_made(p, v)]
    if len(A) < max(1, len(old) * R.get('min_keep', 0.5)): bad.append(('(모두)', '자동 낱장이 갑자기 줄어듦 %d → %d' % (len(old), len(A))))
    if bad:
        print('멈춤 · 내보내지 않음 · 어긋남', len(bad))
        for p, w in bad[:20]: print(' ', p, '·', w)
        return 1
    if os.path.exists(out): print('멈춤 · 폴더가 이미 있음'); return 1
    os.makedirs(out); tarfile.open(fileobj=io.BytesIO(git(repo, 'archive', mref))).extractall(out, filter='data')
    gone = [p for p in old if p not in A]
    for p in gone: os.remove(os.path.join(out, p))
    for p, v in A.items():
        q = os.path.join(out, p); os.makedirs(os.path.dirname(q), exist_ok=True); open(q, 'wb').write(B[v[2]])
    for d in ('.github',): shutil.rmtree(os.path.join(out, d), ignore_errors=True)
    print('합침 · 사람 것 %d · 자동 %d · 지운 자동 낱장 %d' % (len(M) - len(old), len(A), len(gone))); return 0
if __name__ == '__main__': sys.exit(main(*sys.argv[1:6]))
