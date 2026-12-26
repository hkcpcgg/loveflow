#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/propose.sh · v1 · 261226 · [0번 총괄창 · 대표 12/26 23:33 ok] 자동 작업이 만든 파일을 main 에 바로 올리지 않고 변경안(bot/ 가지)으로만 냄
#   사용: propose.sh <이름> <폴더>   예) propose.sh rooms r
#   하는 일: 폴더 안이 main 과 다르면 bot/<이름>-<내용지문>-<main지문> 가지 하나를 냄 · 폴더 밖이 바뀌어 있으면 멈춤 · main 에는 쓰지 않음 · 덮어쓰기(force) 없음
#   나가는 값(GITHUB_OUTPUT): branch=가지 이름(바뀐 것 없으면 빈칸)
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -euo pipefail
NAME="$1"; DIR="${2%/}"; OUT="${GITHUB_OUTPUT:-/dev/null}"
[[ "$NAME" =~ ^[a-z0-9-]+$ ]] || { echo "이름이 틀림: $NAME"; exit 1; }
git add -A
BAD="$(git -c core.quotepath=off diff --cached --name-only -- . ":(exclude)$DIR/**")"
if [ -n "$BAD" ]; then echo "멈춤 · $DIR 밖의 파일이 바뀜:"; echo "$BAD"; exit 1; fi
if git diff --cached --quiet; then echo "바뀐 것 없음"; echo "branch=" >> "$OUT"; exit 0; fi
NEW="$(git rev-parse "$(git write-tree):$DIR" 2>/dev/null || echo 0000000000)"
OLD="$(git rev-parse "HEAD:$DIR" 2>/dev/null || echo 0000000000)"
B="bot/$NAME-${NEW:0:10}-${OLD:0:10}"
echo "branch=$B" >> "$OUT"
if git ls-remote --exit-code --heads origin "refs/heads/$B" >/dev/null 2>&1; then echo "이미 낸 변경안: $B"; exit 0; fi
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
git commit -qm "변경안 · $NAME · 자동으로 만든 파일 · 대표 OK 전"
git push -q origin "HEAD:refs/heads/$B"
echo "변경안 냄: $B"
