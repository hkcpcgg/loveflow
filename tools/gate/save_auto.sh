#!/bin/bash
# ★ 현재 버전 ▶ tools/gate/save_auto.sh · v0.1 시험판 · 261227 · [0번 총괄창] 자동 작업이 만든 낱장만 auto-pages 가지에 담음 · main 에는 쓰지 않음
#   쓰는 법(저장소 폴더 안에서): save_auto.sh start <규칙 json> → 낱장 만드는 프로그램 → save_auto.sh save <규칙 json> "<한 줄 설명>"
#   start: 일터를 「main + 지금 자동 낱장」 꼴로 맞춤 / save: 규칙에 맞는 자동 낱장만 골라 담고 올림 · 바뀐 것 없으면 아무것도 안 함
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -euo pipefail; shopt -s inherit_errexit
B=auto-pages; HERE=$(cd "$(dirname "$0")" && pwd); W=$1; R=$2
list() { python3 -I - "$HERE" "$R" "$1" <<'P'
import sys; sys.path.insert(0, sys.argv[1]); sys.dont_write_bytecode = True
import json, os, re, subprocess
import compose as c
R = json.load(open(sys.argv[2], encoding='utf-8')); rs = [(re.compile(r['path']), r) for r in R['allow']]
def rule(p): return next((r for x, r in rs if x.fullmatch(p)), None)
def made(p, b):
    r = rule(p); return bool(r) and (r.get('own') or not r.get('mark') or any(b.startswith(k.encode()) for k in r['mark']))
if sys.argv[3] == 'main':   # main 에 남아 있는 자동 낱장
    T = c.tree('.', 'HEAD'); T = {p: v for p, v in T.items() if rule(p)}; B = c.blobs('.', [v[2] for v in T.values()]) if T else {}
    out = [p for p, v in T.items() if made(p, B[v[2]])]
else:                       # 지금 폴더에 있는 자동 낱장
    fs = subprocess.run(['git', 'ls-files', '-z', '-co'], stdout=subprocess.PIPE, check=True).stdout.decode().split('\0')
    out = [p for p in sorted(set(fs)) if p and rule(p) and os.path.isfile(p) and not os.path.islink(p) and made(p, open(p, 'rb').read())]
sys.stdout.write(''.join(p + '\0' for p in out))
P
}
if [ "$W" = start ]; then
  if git fetch -q origin "+refs/heads/$B:refs/remotes/origin/$B" 2>/dev/null; then
    list main | xargs -0 -r rm -f --
    git archive "origin/$B" | tar -x
  else echo "첫 번째: 지금 main 의 자동 낱장으로 시작"; fi
else
  L=$(mktemp); list here > "$L"
  I=$(mktemp -u); GIT_INDEX_FILE=$I git update-index -z --add --stdin < "$L"; T=$(GIT_INDEX_FILE=$I git write-tree); rm -f "$I"
  OLD=$(git rev-parse -q --verify "refs/remotes/origin/$B" || true)
  if [ -n "$OLD" ] && [ "$(git rev-parse "$OLD^{tree}")" = "$T" ]; then echo "바뀐 낱장 없음"; exit 0; fi
  C=$(git commit-tree "$T" ${OLD:+-p "$OLD"} -m "${3:-자동 낱장}"); git push -q origin "$C:refs/heads/$B"; echo "담음 · $(tr -cd '\0' < "$L" | wc -c)장 · $C"
fi
