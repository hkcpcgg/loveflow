#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/gate/wide.py · v0.1 시험판 · 261229 · 0번 총괄창 · [대표 12/29 16:35 「검수 끝난 거를 포괄적 개념에서 한 번 더 확인하고 승인을 내는 장치 · 시스템으로」] 고친 것이 닿는 길을 프로그램이 모두 찾아 적음 › 넓은 검토 창이 길마다 답을 적음 › 빈 길이 있으면 자물쇠(intake.py)가 멈춤
#   까닭: 12/28 「이름 꼭 적기」는 새로 만들기 화면(make-one.js)만 고치고, 카드 수정 · 사업용이 쓰는 make-wiz.js 를 빠뜨린 채 검수를 통과해 올라감
#   쓰는 법: python3 tools/gate/wide.py <앞 판> <고친 판>        길 목록을 찍음(답을 적을 칸이 빈 json)
#            python3 tools/gate/wide.py <앞 판> <고친 판> 답.json   빈 길이 있으면 1 로 끝남(자물쇠를 켜기 앞에 손으로 올릴 때)
#   못 잡는 것: 프로그램이 못 읽는 길(서버가 만드는 주소 · 말을 이어 붙여 만든 주소) · 답을 거짓으로 적는 것
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
import json, os, posixpath, re, subprocess, sys
SKIP = re.compile(r'^(tools/|backup/|\.github/|r/|hq|std/|index_|.*(_v\d|_old|-v\d)[^/]*\.html$)')   # 손님이 안 보는 자리 · 옛 판
REF = re.compile(r'''["'`(=]\s*((?:https?://(?:www\.)?loveflow\.ai\.kr)?/?[A-Za-z0-9_./-]*)((?:\?[^"'`)\s<>#]*)?)''')
KEY = re.compile(r'''(?:\.get\(\s*|\bq\(\s*|\bqs\(\s*|\bparam\(\s*)["']([A-Za-z_]{1,16})["']|\[\?&\]\)?\(?([A-Za-z_]{1,16})=''')
MANY = 12


def git(repo, *a):
    r = subprocess.run(['git', '-C', repo, '-c', 'core.quotePath=false', *a], capture_output=True)
    if r.returncode: raise RuntimeError(r.stderr.decode('utf-8', 'replace')[-200:])
    return r.stdout


def texts(repo, tree):   # 그 판의 화면과 프로그램 글을 한 번에 읽음(실행하지 않음)
    names, want = set(), []
    for x in git(repo, 'ls-tree', '-r', '-z', tree).split(b'\0'):
        if x:
            h, p = x.split(b'\t', 1); p = p.decode('utf-8', 'replace'); names.add(p)
            if p.endswith(('.html', '.js')) and not SKIP.match(p): want.append((p, h.split()[2]))
    out = subprocess.run(['git', '-C', repo, 'cat-file', '--batch'], input=b'\n'.join(h for _, h in want) + b'\n', capture_output=True).stdout
    T, k = {}, 0
    for p, _ in want:
        e = out.index(b'\n', k); n = int(out[k:e].split()[2]); T[p] = out[e + 1:e + 1 + n].decode('utf-8', 'replace'); k = e + n + 2
    return names, T


def refs(p, t, names):   # 이 글이 부르는 파일과 그때 붙인 주소 꼬리
    for m in REF.finditer(t):
        u, q = re.sub(r'^https?://(www\.)?loveflow\.ai\.kr/?', '/', m[1]), m[2]
        if len(u) < 2 or not ('/' in u or '.' in u): continue
        for c in ([u[1:]] if u[0] == '/' else [posixpath.normpath(posixpath.join(posixpath.dirname(p), u)), u]):
            f = next((x for x in (c, c.rstrip('/') + '/index.html', c + '.html') if x in names), None)
            if f: yield f, re.findall(r'[?&]([A-Za-z_]{1,16})=', q); break


def ways(repo, base, head):   # {길: 까닭}
    names, T = texts(repo, head); names0 = {p.decode('utf-8', 'replace') for p in git(repo, 'ls-tree', '-r', '-z', '--name-only', base).split(b'\0')}
    ch = {p.decode('utf-8', 'replace') for p in git(repo, 'diff-tree', '-r', '-z', '--name-only', '--no-renames', base, head).split(b'\0') if p}
    use, by, tail = {}, {}, {}
    for p, t in T.items():
        for f, ks in refs(p, t, names | names0):
            use.setdefault(p, set()).add(f); by.setdefault(f, set()).add(p)
            for k in ks: tail.setdefault(f, set()).add(k)
    W = {}
    for f in sorted(x for x in ch if not SKIP.match(x)):
        pages, seen, go = set(), {f}, [f]
        if f.endswith('.html'): pages.add(f)
        else:
            while go:   # 이 파일을 부르는 화면까지 거슬러 올라감(프로그램이 프로그램을 부르는 것 포함)
                for p in by.get(go.pop(), ()):
                    if p.endswith('.html'): pages.add(p)
                    elif p not in seen: seen.add(p); go.append(p)
        if len(pages) > MANY:
            for d in sorted({p.split('/')[0] if '/' in p else '첫 화면 자리' for p in pages}):
                n = sum(1 for p in pages if (p.split('/')[0] if '/' in p else '첫 화면 자리') == d); W.setdefault('묶음 ' + d, '%s 를 쓰는 화면 %d개' % (f, n))
            continue
        for p in pages:
            W.setdefault('화면 ' + p, f + (' 를 고침' if f == p else ' 를 씀'))
            for s in use.get(p, ()):   # 같은 화면이 부르는 같은 폴더의 다른 프로그램 = 같은 일을 하는 다른 길일 수 있음
                if f.endswith('.js') and s.endswith('.js') and s != f and s not in ch and posixpath.dirname(s) == posixpath.dirname(f) != 'lf':   # lf/ 는 여러 화면이 함께 쓰는 부품이라 짝이 아님
                    W.setdefault('안 고친 짝 ' + s, '%s 와 같은 화면(%s)이 씀' % (f, p))
            ks = set(tail.get(p, ()))
            for s in [p] + [s for s in use.get(p, ()) if s.endswith('.js') and posixpath.dirname(s) == posixpath.dirname(p)]:
                ks |= {a or b for a, b in KEY.findall(T.get(s, ''))}
            for k in ks - {'v', 'from', 'utm_source', 'utm_medium', 'utm_campaign', 't', 'ts', 'lf_go'}: W.setdefault('들어오는 길 %s?%s=' % (p, k), '이 꼬리로 열리는 화면')
    if ch and not W: W['그 밖'] = '손님 화면에 닿는 길을 못 찾음 · 정말 안 닿는지 볼 것'
    return W


def missing(W, ans):   # 답이 빈 길 · 흠이 있다고 적은 길
    bad = []
    for w in sorted(W):
        a = ans.get(w) if isinstance(ans, dict) else None
        if not isinstance(a, dict) or a.get('result') not in ('ok', 'none') or len(str(a.get('saw', '')).strip()) < 8: bad.append(w)
    return bad


if __name__ == '__main__':
    W = ways('.', sys.argv[1], sys.argv[2])
    if len(sys.argv) > 3:
        m = missing(W, json.load(open(sys.argv[3], encoding='utf-8')).get('ways')); print('안 본 길 %d개 · 모두 %d개' % (len(m), len(W)), *m, sep='\n'); sys.exit(bool(m))
    print(json.dumps({'by': '', 'no': '', 'list': '', 'ways': {w: {'why': y, 'result': '', 'saw': ''} for w, y in sorted(W.items())}}, ensure_ascii=False, indent=1))
