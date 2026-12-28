#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/test_publish.sh · v0.1 · 261228 · 쓰는 법: bash tools/gate/test_publish.sh (loveflow 안에서) · 복사본에서 「방 미리보기 › 담기 › 합치기」를 진짜 방 목록으로 돌려 봄 · 실제 저장소 안 건드림
set -uo pipefail; R=$(cd "$(dirname "$0")/../.." && pwd); T=$(mktemp -d); ok=0; ng=0
say() { if [ "$2" = 0 ]; then ok=$((ok+1)); echo "된다    · $1"; else ng=$((ng+1)); echo "안 된다 · $1"; fi; }
git clone -q --bare "$R" $T/o.git; git -C $T/o.git update-ref refs/heads/main "$(git -C "$R" rev-parse HEAD)"; git -C $T/o.git update-ref -d refs/heads/auto-pages 2>/dev/null; M0=$(git -C $T/o.git rev-parse main)
job() { rm -rf $T/w; git clone -q -b main $T/o.git $T/w; cd $T/w; git config user.name a; git config user.email a@a; bash tools/gate/save_auto.sh start tools/gate/rules.json; python3 tools/rooms.py; e=$?; eval "${1:-:}"; bash tools/gate/save_auto.sh save tools/gate/rules.json 시험 r > $T/log 2>&1; r=$?; cat $T/log; cd /; [ $e = 0 ] && return $r; return $e; }
pub() { rm -rf $T/site; (cd $T/w && git fetch -q origin '+refs/heads/*:refs/remotes/origin/*' && python3 -I tools/gate/compose.py . origin/main origin/auto-pages tools/gate/rules.json $T/site history); }
job; say "진짜 방 목록으로 짓고 처음 담음" $?; pub; say "합치기가 됨" $?
mkdir $T/ref; git -C $T/o.git archive main | tar -x -C $T/ref; rm -rf $T/ref/.github; diff -rq $T/ref $T/site > $T/d; echo "main 과 다른 파일 $(wc -l < $T/d)"; ! grep -vE "(/r(/|: )|/r/C-)" $T/d; say "방 미리보기(r) 말고는 main 과 다른 파일 0" $?
job; grep -q "바뀐 낱장 없음" $T/log; say "바뀐 것이 없으면 안 담음" $?
job 'rm -rf "$(ls -d r/C-* | head -1)"; ls -d r/C-* | wc -l > '$T/n; pub; [ "$(ls -d $T/site/r/C-* | wc -l)" = "$(cat $T/n)" ]; say "닫은 방이 바로 사라짐" $?
job 'echo x > index.html; echo x > lf/pay-one.js; echo x > r/rogue.html'; pub; cmp -s $T/site/index.html $T/ref/index.html && cmp -s $T/site/lf/pay-one.js $T/ref/lf/pay-one.js && [ ! -e $T/site/r/rogue.html ]; say "자동 작업이 첫 화면 · 결제 부품을 바꿔도 안 나감" $?
[ "$(git -C $T/o.git rev-parse main)" = "$M0" ]; say "main 은 한 번도 안 바뀜" $?
echo "된다 $ok · 안 된다 $ng"; rm -rf $T; [ $ng = 0 ]
