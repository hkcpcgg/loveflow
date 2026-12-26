#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/pr.sh · v1 · 261226 · [5운영-1226-25] 자동 작업의 변경안(PR)을 늘 하나만 열어 둠
#   사용: pr.sh <이름> <가지 또는 빈칸> <제목> <글>
#   하는 일: bot/<이름>- 으로 열린 변경안 가운데 지금 것이 아닌 것을 모두 닫음 · 가지가 빈칸(바뀐 것 없음)이면 모두 닫기만 함(OK 전에 닫은 방이 올라가지 않게)
# © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
set -euo pipefail
NAME="$1"; B="${2:-}"
[[ "$NAME" =~ ^[a-z0-9-]+$ ]] || { echo "이름이 틀림: $NAME"; exit 1; }
LIST="$(gh pr list --state open --limit 200 --json number,headRefName -q '.[] | "\(.number) \(.headRefName)"')"
HAVE=
while read -r N H; do
  case "$H" in "bot/$NAME-"*) ;; *) continue ;; esac
  if [ -n "$B" ] && [ "$H" = "$B" ]; then HAVE=1; continue; fi
  gh pr close "$N" -c "지금 내용과 다름 · 닫음${B:+ · 새 변경안 $B}"
done <<< "$LIST"
if [ -z "$B" ]; then echo "낼 변경안 없음"; exit 0; fi
if [ -n "$HAVE" ]; then echo "이미 열려 있음"; exit 0; fi
gh pr create --base main --head "$B" --title "$3" --body "$4"
