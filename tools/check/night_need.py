#!/usr/bin/env python3
# ★ 현재 버전 ▶ tools/check/night_need.py · v1.0 · 261229 · 0번 총괄창 · 공정 13번
# 밤 점검을 지금 돌려야 하나: 이 밤(한국 3시 41분부터 다음 날 3시 41분까지)에 점검 결과(std21)가 이미 있으면 skip, 없으면 run
# 쓰는 법: gh api '.../actions/artifacts?name=std21&per_page=20' | python3 night_need.py [지금 시각 ISO]
# 읽지 못하면 run(거르는 것보다 한 번 더 도는 쪽)
import sys, json
from datetime import datetime, timedelta, timezone

def t(s):
    return datetime.fromisoformat(s.replace('Z', '+00:00'))

def night_start(now):
    s = now.astimezone(timezone.utc).replace(hour=18, minute=41, second=0, microsecond=0)
    return s if s <= now else s - timedelta(days=1)

def need(text, now):
    try:
        arts = json.loads(text)['artifacts']
        done = [a for a in arts if a['name'] == 'std21' and t(a['created_at']) >= night_start(now)]
    except Exception as e:
        return 'run', '앞 결과를 읽지 못함(%s) › 돌림' % type(e).__name__
    if done:
        return 'skip', '이 밤에 이미 돌았음 · %s' % done[0]['created_at']
    return 'run', '이 밤에 아직 안 돌았음 › 돌림'

if __name__ == '__main__':
    now = t(sys.argv[1]) if len(sys.argv) > 1 else datetime.now(timezone.utc)
    r, why = need(sys.stdin.read(), now)
    print(why, file=sys.stderr)
    print(r)
