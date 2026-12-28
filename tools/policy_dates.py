# 환불·교환 정책 v4 · 처리방침 v3.5 의 날짜 채우기 (2번 상품창 · 2026-12-28 · 대표 12/28 14:50 「알리고 7일 뒤 시행」)
# 쓰는 법: python3 tools/policy_dates.py 2026-12-29   (올리는 날 = 알리는 날 · 시행 = 7일 뒤) · 저장소 맨 위에서
import sys, datetime, re
d = datetime.date.fromisoformat(sys.argv[1]); f = lambda x: x.strftime('%Y.%m.%d')
s = open('trust.html', encoding='utf-8').read()
n = {k: s.count(k) for k in ('[알린날]', '[시행날]', '[시행전날]')}
if not all(n.values()): sys.exit('이미 채웠거나 자리가 없음: %s' % n)
for k, v in (('[알린날]', d), ('[시행날]', d + datetime.timedelta(7)), ('[시행전날]', d + datetime.timedelta(6))): s = s.replace(k, f(v))
open('trust.html', 'w', encoding='utf-8').write(s)
print('채움', n, '· 알림', f(d), '· 시행', f(d + datetime.timedelta(7)), '· 남은 자리', len(re.findall(r'\[(?:알린날|시행날|시행전날)\]', s)))
