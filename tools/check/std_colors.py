# 사랑흐름 표준 색 읽기 · 5운영 · 261224 · 총괄-1223-03 — 점검기들이 같은 사전을 읽음
# std/dictionary.md 「## 2. 색」부터 「## 3.」 앞까지(2-1 포함)의 #RRGGBB 를 모두 표준으로 봄 · 검정은 글자 기본이라 더함
import os, re, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
def _text():
    p = os.path.join(HERE, '..', '..', 'std', 'dictionary.md')
    if os.path.exists(p): return open(p, encoding='utf-8').read()
    return urllib.request.urlopen('https://www.loveflow.ai.kr/std/dictionary.md', timeout=20).read().decode('utf-8')
def palette():
    s = _text(); a = s.find('## 2. 색'); b = s.find('## 3.', a)
    return {c.upper() for c in re.findall(r'#[0-9A-Fa-f]{6}\b', s[a:b])} | {'#000000'}
