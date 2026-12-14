# 총괄 점검기 (261212 · 총괄)

새 창에서 쓰는 법: `cp tools/check/srv2.py /tmp/ && mkdir -p /tmp/audit /tmp/cons && cp tools/check/audit_*.py /tmp/audit/ (이름에서 audit_ 뺌) && cp tools/check/{scan,rooms,side,mine3}.py /tmp/cons/`

- srv2.py — 로컬 서버(loveflow 8765 · uriyagi 8766) · `setsid nohup python3 /tmp/srv2.py <저장소> <포트> &`
- audit_run.py → /tmp/audit/run.py — 단추 점검기(누르면 무엇이 바뀌는지 · 화면 밖 변화) · route() 가 실주소를 로컬 파일로 바꿈
- audit_walk.py → /tmp/audit/walk.py — 일곱 입구 11자리 걷기
- scan.py · rooms.py — 말 · 색 · 틀 일관성 전수 점검 · 방별 고칠 곳 수(15:30 점검에 씀)
- side.py — 입구 나란히 사진
- mine3.py — 나의 사랑흐름 카카오 흉내 시험(서버 응답을 흉내 냄)

Playwright 필요: `pip install playwright --break-system-packages && playwright install chromium`
- vert.py — 글이 세로로 눕는 곳 · 가로 넘침 전수 점검(두 저장소 html 전부 · 휴대폰 UA · `P=0 T=2 O=/tmp/cons/v0.json python3 vert.py` 두 개 나란히 · 약 10분) · 넓이 320으로 바꿔 한 번 더(작은 폰 · 큰 글자 대신)
  한계: 로그인 · 서버 자료로 그려지는 화면(내 명함 관리 로그인 뒤 등)은 서버를 못 불러 빠짐 → 각 방이 실폰으로

- std21.py — 표준 v2.1 전수(261213): 실주소로 열고 로컬 파일로 돌려줌(틀이 실제 주소로 가름) · 화면 오류 · 「여권」 단독 · 고객 결과물 두 줄 · `python3 tools/check/std21.py <loveflow> <uriyagi> /tmp/std21.json` · 약 4분(셋 나란히) · 295화면
- phone.py — 휴대폰 화면 그대로 찍기(261214 · 크롬 창이 360 폭으로 안 줄어드는 문제 대신): `python3 tools/check/phone.py <loveflow> <uriyagi> <출력 폴더> [--kakao] [--wide=412] [--full] [--click="단추 글자"] <주소…>` · 실주소로 열고 두 저장소 파일로 돌려줌 · 서버 자료는 비어 보일 수 있음
