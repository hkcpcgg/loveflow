# 총괄 점검기 (261212 · 총괄)

새 창에서 쓰는 법: `cp tools/check/srv2.py /tmp/ && mkdir -p /tmp/audit /tmp/cons && cp tools/check/audit_*.py /tmp/audit/ (이름에서 audit_ 뺌) && cp tools/check/{scan,rooms,side,mine3}.py /tmp/cons/`

- srv2.py — 로컬 서버(loveflow 8765 · uriyagi 8766) · `setsid nohup python3 /tmp/srv2.py <저장소> <포트> &`
- audit_run.py → /tmp/audit/run.py — 단추 점검기(누르면 무엇이 바뀌는지 · 화면 밖 변화) · route() 가 실주소를 로컬 파일로 바꿈
- audit_walk.py → /tmp/audit/walk.py — 일곱 입구 11자리 걷기
- scan.py · rooms.py — 말 · 색 · 틀 일관성 전수 점검 · 방별 고칠 곳 수(15:30 점검에 씀)
- side.py — 입구 나란히 사진
- mine3.py — 나의 사랑흐름 카카오 흉내 시험(서버 응답을 흉내 냄)

Playwright 필요: `pip install playwright --break-system-packages && playwright install chromium`
