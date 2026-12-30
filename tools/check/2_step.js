/* 카드 만들기 칸 옮기기 v1 · 2번 상품창 · 2026-12-29 네 칸(대표 12/29 12:41 「ok」)
   점검기마다 따로 적지 않고 여기 하나만 씀 · 손님처럼 하던 칸의 「다음」을 누름 · 이미 한 칸으로 돌아갈 때는 그 줄의 「수정」을 누름
   옛 칸 이름도 받음: msg(인사말) = who 안 · biz(전화 주소) = env 안 */
const at = p => p.evaluate(() => (document.querySelector('.oS.on') || { dataset: {} }).dataset.s || '');
const noSig = async p => { const n = p.locator('.oSq .n'); if (await n.count()) { await n.click(); await p.waitForTimeout(1100); } };
async function next(p) { await p.click('.oS.on .oNx'); await p.waitForTimeout(1100); await noSig(p); }
async function go(p, k) {
  const biz = k === 'biz'; k = { msg: 'who', biz: 'env' }[k] || k;
  for (let i = 0; i < 5 && await at(p) !== k; i++) { const h = p.locator('#oR [data-s="' + k + '"] .oH'); if (k !== 'send' && await h.isVisible()) { await h.click(); await p.waitForTimeout(1100); } else { const a = await at(p); await next(p); if (await at(p) === a) { break; } } }
  if (biz) { await more(p, 1); }
}
async function more(p, i) { const b = p.locator('.oX button').nth(i); if (await b.getAttribute('aria-expanded') !== 'true') { await b.click(); await p.waitForTimeout(700); } }   /* 0 목소리 · 1 전화 주소 · 2 사업장 사진 */
/* 카드 수정하기(네 칸) — 손님처럼 「4. 확인하고 보내기」 줄을 누르고 「수정한 카드 저장하기」 · 누른 수를 돌려줌 */
async function save(p) { let n = 0; if (await at(p) !== 'env') { await go(p, 'env'); n++; } await p.click('.oS.on .oNx'); n++; await p.waitForTimeout(1200); await noSig(p); await p.waitForTimeout(4500); return n; }
module.exports = { at, next, go, more, save };
