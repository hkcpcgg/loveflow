# 표준 밖 색 모으기 · 5운영 · 261224 · 총괄-1223-03 — 방별 점검기 넷의 주소 목록을 그대로 써서 사전 밖 색을 모두(잘림 없이) 모음
import sys, json, re, importlib.util
sys.argv = [sys.argv[0]]
from playwright.sync_api import sync_playwright
def load(n):
    s = importlib.util.spec_from_file_location(n, n + '.py'); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
cc = load('card_check'); n3 = load('3_check'); p2 = load('2_check'); w4 = load('/home/claude/bk/d1224/cwp4/tools/check/4_check')
urls = [('1우리 명함', cc.BASE + f'/card/C-{n}/') for n in ['1001','1002','1003','1004','1005','1006','1007','1008','1009','1010','1014','1015','1016','1017','1018']]
urls += [('3놀이', n3.BASE + a) for a in n3.ADDRS]
for p in p2.PAGES: urls.append(('2상품 ' + str(p[0]), p[1] if p[1].startswith('http') else p2.LF + p[1]))
for p in w4.PAGES:
    u = p[1] if isinstance(p, (list, tuple)) else (p.get('path') or p.get('url') if isinstance(p, dict) else p)
    urls.append(('4협업', u if str(u).startswith('http') else w4.BASE + ('/' if not str(u).startswith('/') else '') + str(u)))
out = {}
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    ctx = b.new_context(viewport={'width': 390, 'height': 844}, user_agent='Mozilla/5.0 (iPhone)'); ctx.route('**/*', cc.guard)
    for room, u in urls:
        pg = ctx.new_page()
        try:
            pg.goto(u, wait_until='load', timeout=30000); pg.wait_for_timeout(2500)
            cols = pg.evaluate(cc.COLORS_JS)
            for c, n in cols.items():
                if c in cc.PALETTE: continue
                d = out.setdefault(c, {'n': 0, 'where': {}}); d['n'] += n; d['where'][room] = d['where'].get(room, 0) + 1
        except Exception as e: print('X', u, str(e)[:60], flush=True)
        pg.close()
    b.close()
json.dump({'urls': len(urls), 'colors': out}, open('colors_all.json', 'w'), ensure_ascii=False, indent=1)
print(len(urls), 'urls ·', len(out), 'colors')
for c, d in sorted(out.items(), key=lambda x: -x[1]['n']): print(c, d['n'], d['where'])
