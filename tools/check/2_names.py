# 2번 상품창 · 견본과 점검에 지은 이름(시험 · 가상 · 홍길동 …)이 남았는지 봄 v1 · 2026-12-30(대표 12/30 18:55 「그냥 자연인 이름 써」)
# 쓰는 법: python3 tools/check/2_names.py [파일이나 폴더 …]  · 안 주면 카드 · 홍보 페이지 화면과 2번 점검 도구
import re, sys, pathlib
NAME = re.compile(r"[가-힣]시험(?= 드림|님| 님|['\"])|(?:시험|테스트|가상|견본) ?(?:모임|꽃집|가게|식당|님|손님)(?=['\"<, ])|김가상|김견본|홍길동|아무개|(?:가상|견본|시험)로 \d")
def main(a):
    fs = []
    for x in a or ['card', 'poster', *map(str, pathlib.Path('tools/check').glob('2_*'))]:
        p = pathlib.Path(x); fs += [p] if p.is_file() else [q for q in p.rglob('*') if q.suffix in ('.js', '.html', '.py')]
    n = 0
    for f in fs:
        if f.name == '2_names.py': continue
        t = re.sub(r'/\*.*?\*/|<!--.*?-->', lambda m: '\n' * m.group().count('\n'), f.read_text(errors='ignore'), flags=re.S)   # 설명 글은 안 봄
        for i, l in enumerate(t.split('\n'), 1):
            for m in NAME.finditer(l): n += 1; print('안 된다 ', f, i, l[max(0, m.start() - 25):m.end() + 15].strip())
    print('지은 이름', n); return n
if __name__ == '__main__': sys.exit(1 if main(sys.argv[1:]) else 0)
