#!/usr/bin/env bash
# 올리는 문(GitHub)과 비슷한 조건으로 시험을 돌림 · 270101 · 0번 총괄창 · 시험을 고치거나 새로 지으면 검수에 넘기기 앞에 꼭 이것으로 한 번
#   까닭: 1월 1일에 0번이 지은 시험이 GitHub 에서만 틀려 요청 둘(15번 · 17번)이 멈춤. ① 영상(mp4)을 못 트는 브라우저 ② 한글 글꼴이 다름
#   쓰는 법: bash std/check/as-github.sh [시험 이름들]     보기: bash std/check/as-github.sh routes name-must kakao-gift
#   못 흉내 내는 것: 브라우저 판(1.48.2)
set -uo pipefail
R="$(cd "$(dirname "$0")/../.." && pwd)"; T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
mkdir -p "$T/f" "$T/w"; fc-list : file | cut -d: -f1 | grep -iE 'NotoColorEmoji|Liberation|unifont|wqy|ipag' | sort -u | while read -r f; do cp "$f" "$T/f/"; done
ls "$T/f" | grep -qiE 'unifont|wqy' || { echo "✗ 흉내 낼 글꼴(unifont · wqy)이 이 컴퓨터에 없음 · 못 봄"; exit 2; }
printf '<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>%s/f</dir><cachedir>%s/c</cachedir></fontconfig>' "$T" "$T" > "$T/fonts.conf"
cp -r "$R/." "$T/w/"; find "$T/w" -name '*.mp4' -not -path '*/.git/*' | while read -r f; do printf x > "$f"; done
bad=0; for t in "${@:-routes}"; do
  env -i PATH="$PATH" HOME="$HOME" LANG=C.UTF-8 FONTCONFIG_FILE="$T/fonts.conf" NODE_PATH="${NODE_PATH:-}" ${PLAYWRIGHT_BROWSERS_PATH:+PLAYWRIGHT_BROWSERS_PATH="$PLAYWRIGHT_BROWSERS_PATH"} ${HTTPS_PROXY:+HTTPS_PROXY="$HTTPS_PROXY" https_proxy="$HTTPS_PROXY"} LF_ROOT="$T/w" timeout 420 node "$T/w/std/check/$t.js" > "$T/log" 2>&1; c=$?
  echo "$t · 끝 값 $c"; grep -E '✗|Error|못 봄' "$T/log" | head -8; [ $c = 0 ] || bad=1
done; exit $bad
