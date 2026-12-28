#!/usr/bin/env bash
# ★ 현재 버전 ▶ tools/gate/test.sh · v1.1 · 261226 · [0번 총괄창] propose · rollback 이 막을 것을 막는지 가짜 저장소에서 봄(실제 저장소 안 건드림) · 돌리기: bash tools/gate/test.sh
G="$(cd "$(dirname "$0")" && pwd)"; W=$(mktemp -d); cd $W; ok=0; ng=0
t(){ if [ "$2" = "$3" ]; then ok=$((ok+1)); echo "된다    · $1"; else ng=$((ng+1)); echo "안 된다 · $1 (바람 $2 · 나옴 $3)"; fi; }
git init -q --bare o.git; git init -q -b main w; cd w; git remote add origin ../o.git
git config user.name t; git config user.email t@t
mkdir -p .github/workflows r/C-01 r/C-02 tools/gate 한글; echo wf1>.github/workflows/a.yml; echo 1>r/C-01/index.html; echo 닫을방>r/C-02/index.html; echo A>index.html; echo 가>한글/글.txt; cp $G/*.sh tools/gate/
git add -A; git commit -qm v1; V1=$(git rev-parse HEAD)
echo B>index.html; echo new>new.html; echo wf2>.github/workflows/a.yml; git add -A; git commit -qm v2; V2=$(git rev-parse HEAD)
git rm -rq r/C-02; echo C>index.html; rm 한글/글.txt; git add -A; git commit -qm v3; V3=$(git rev-parse HEAD)
git checkout -q -b side $V1; echo X>index.html; git commit -qam side; SD=$(git rev-parse HEAD); git checkout -q main
git push -q origin main side; git fetch -q
fresh(){ git checkout -q main; git reset -q --hard origin/main; git clean -fdq; }
P(){ GITHUB_OUTPUT=$W/out bash $G/propose.sh "$@" >$W/log 2>&1; echo $?; }
: >$W/out; t "바뀐 것 없으면 변경안 안 냄" "0 branch=" "$(P rooms r) $(tail -1 $W/out)"
echo 2>r/C-01/index.html; t "방 바뀌면 변경안 냄" 0 "$(P rooms r)"; B=$(tail -1 $W/out|cut -d= -f2); git fetch -q
t "변경안은 r 만 바꿈" "r/C-01/index.html" "$(git diff --name-only origin/main origin/$B)"
t "main 은 그대로" "$V3" "$(git -C ../o.git rev-parse main)"; fresh
echo 2>r/C-01/index.html; P rooms r >/dev/null; t "같은 변경안을 또 내지 않음" "이미 낸 변경안: $B" "$(cat $W/log)"; fresh
echo 3>r/C-01/index.html; echo bad>index.html; t "폴더 밖이 바뀌면 멈춤" 1 "$(P rooms r)"; fresh
echo 3>r/C-01/index.html; echo bad>몰래.html; t "새 파일을 몰래 넣어도 멈춤" 1 "$(P rooms r)"; fresh
echo bad>rogue; t "r 로 시작하는 다른 파일도 멈춤" 1 "$(P rooms r)"; fresh
git rm -rq r/C-01; t "방이 모두 지워져도 오류 없이 변경안" 0 "$(P rooms r)"; fresh
R(){ GITHUB_OUTPUT=$W/out bash $G/rollback.sh "$@" >$W/log 2>&1; echo $?; }
t "앞 판 되돌리기 변경안 냄" 0 "$(R $V1)"; RB=$(tail -1 $W/out|cut -d= -f2); git fetch -q
t "되돌린 화면이 앞 판과 같음" A "$(git show origin/$RB:index.html)"
t "지웠던 파일이 돌아옴" 가 "$(git show origin/$RB:한글/글.txt)"
t "뒤에 생긴 파일은 없어짐" 1 "$(git cat-file -e origin/$RB:new.html 2>/dev/null; [ $? -ne 0 ] && echo 1)"
t "자동 작업은 지금 것 그대로" wf2 "$(git show origin/$RB:.github/workflows/a.yml)"
t "닫은 방은 되살아나지 않음" 1 "$(git cat-file -e origin/$RB:r/C-02/index.html 2>/dev/null; [ $? -ne 0 ] && echo 1)"
t "되돌리기 뒤에도 main 은 그대로" "$V3" "$(git -C ../o.git rev-parse main)"
t "다시 견줌: 맞음" 0 "$(R --check origin/$RB)"
t "가지에만 있던 판은 거절" 1 "$(R $SD)"
t "지금 판은 거절" 1 "$(R $V3)"
t "없는 번호는 거절" 1 "$([ $(R deadbeefdeadbeef) -ne 0 ] && echo 1)"
t "명령을 섞은 글은 거절" 1 "$(R '$(touch x)')"
git checkout -q -b fake origin/$RB; echo 몰래>index.html; git commit -qa --amend --no-edit; t "변경안에 한 줄 몰래 넣으면 거절" 1 "$(R --check fake)"
git checkout -q -b fake2 origin/$RB; echo 덧>z; git add -A; git commit -qm "되돌리기

되돌릴 판: $V1"; t "변경안 위에 덧붙이면 거절" 1 "$(R --check fake2)"
# 변경안을 늘 하나만 열어 둠(가짜 gh)
mkdir -p $W/bin; cat > $W/bin/gh <<'G'
#!/usr/bin/env bash
case "$2" in list) cat "$PRS";; close) echo "close $3" >> "$LOG";; create) echo "create $6" >> "$LOG";; esac
G
chmod +x $W/bin/gh; export PRS=$W/prs LOG=$W/ghlog
G2(){ : >$LOG; PATH="$W/bin:$PATH" bash $G/pr.sh "$@" >$W/log 2>&1; echo "$? $(tr '\n' ',' <$LOG)"; }
printf '1 bot/rooms-a\n2 bot/rollback-b\n3 bot/roomsx-c\n4 top-1226\n' >$PRS
t "OK 전에 방을 닫으면 앞 변경안을 닫음" "0 close 1," "$(G2 rooms '' t b)"
t "바뀌면 앞의 것을 닫고 새로 냄" "0 close 1,create bot/rooms-z," "$(G2 rooms bot/rooms-z t b)"
t "같은 것이 열려 있으면 그대로" "0 " "$(G2 rooms bot/rooms-a t b)"
: >$PRS; t "열린 것이 없고 바뀐 것도 없으면 아무 일 없음" "0 " "$(G2 rooms '' t b)"
# 방이 열렸다가 OK 전에 닫힘: propose 가 빈칸을 냄
fresh; mkdir -p r/C-09; echo 9 >r/C-09/index.html; P rooms r >/dev/null; fresh; P rooms r >/dev/null; t "방을 도로 닫으면 가지 이름이 빈칸" "branch=" "$(tail -1 $W/out)"
# 판이 많은 저장소(2,500판) — 같은 판을 다섯 번씩 되풀이
cd $W; git init -q --bare big.git; git init -q -b main big; cd big; git remote add origin ../big.git
python3 - <<'Y' | git fast-import --quiet
import sys
for i in range(1,2501):
    d=f'v{i}\n'
    print(f'commit refs/heads/main\nmark :{i}\ncommitter t <t@t> {1700000000+i} +0900\ndata {len(d)}\n{d}'+(f'from :{i-1}\n' if i>1 else '')+f'M 100644 inline index.html\ndata {len(d)}\n{d}')
Y
git push -q origin main; git fetch -q; f=0
for n in 1 2 50 1200 2498; do for k in 1 2 3 4 5; do [ "$(R $(git rev-parse origin/main~$n))" = 0 ] || f=$((f+1)); done; done
t "판이 2,500개여도 앞 판을 거절하지 않음(25번)" 0 $f
B=$(tail -1 $W/out|cut -d= -f2); git fetch -q; t "그 되돌린 화면이 앞 판과 같음" v2 "$(git show origin/$B:index.html)"
t "그 변경안을 다시 견줌: 맞음" 0 "$(R --check origin/$B)"
echo "된다 $ok · 안 된다 $ng"; rm -rf $W; [ $ng = 0 ]
