#!/usr/bin/env python3
# 밤 점검 되돌리기 시험 · python3 tools/check/test_night_need.py
import json
from night_need import need, t
A = lambda *c: json.dumps({'artifacts': [{'name': 'std21', 'created_at': x} for x in c]})
T = [
 ('제때 돌 때 앞 밤 결과만 있음', A('2026-12-28T02:08:46Z'), '2026-12-28T18:41:00Z', 'run'),
 ('낮에 손으로 돌린 것은 오늘 밤 것이 아님', A('2026-12-28T14:46:19Z'), '2026-12-28T18:45:00Z', 'run'),
 ('첫째가 돌았으면 둘째는 쉼', A('2026-12-28T18:46:00Z'), '2026-12-28T20:45:00Z', 'skip'),
 ('첫째가 걸러졌으면 둘째가 돎', A('2026-12-28T14:46:19Z'), '2026-12-28T20:45:00Z', 'run'),
 ('일곱 시간 늦게 돈 뒤의 셋째는 쉼', A('2026-12-29T02:08:46Z'), '2026-12-29T03:10:00Z', 'skip'),
 ('자정을 넘긴 늦은 차례도 같은 밤으로 봄', A('2026-12-28T14:46:19Z'), '2026-12-29T02:04:00Z', 'run'),
 ('결과가 하나도 없음', A(), '2026-12-28T20:45:00Z', 'run'),
 ('답이 깨짐', 'not json', '2026-12-28T20:45:00Z', 'run'),
 ('권한 없음 답', '{"message":"Forbidden"}', '2026-12-28T20:45:00Z', 'run'),
]
bad = 0
for n, a, now, want in T:
    got = need(a, t(now))[0]
    ok = got == want; bad += not ok
    print('됨' if ok else '안 됨', '·', n, '·', got)
print('모두', len(T), '· 안 된 것', bad)
raise SystemExit(bad > 0)
