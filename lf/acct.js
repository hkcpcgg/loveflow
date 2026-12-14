/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/acct.js · v1 · 261212 · [운영-1212-04 · 카카오 로그인 하나 안 v1.0 · 대표 OK 12:35 · 상품 공사] 「내 카카오에 잇기」 공통 부품
   · LFAcct.box(자리, { what:'카드' | '홍보 페이지', back }) — 잇기 상자(동의 한 줄 · 「잇기」 · 「다음에」) · 이미 이었으면 「카카오에 이어져 있어요」
   · LFAcct.order(주문번호) — 결제 끝 화면에서 부름 · 로그인한 손님이면 주문번호 ↔ 회원번호(마음 카드 서버가 결제 서버에 「승인」을 물어본 뒤)
   · LFAcct.get() — { ak, nick } 또는 null · LFAcct.mine(cb) — 내 카드 · 내 홍보 페이지 · 내 주문 · 내 자서전
   · 로그인은 카카오 앱 「사랑흐름」(1483391 · 우리 이야기 · 자서전과 같은 앱) · 돌아오는 화면 /lf/kakao-link.html
   · 휴대폰에는 「계정 열쇠」(lfAcct · 회원번호 + 끝나는 날 + 서명)만 · 이름 · 전화 · 이메일은 받지 않음
   · 우리 이야기 lf/kakao.js 가 나오면 로그인 부분만 그것으로 바꿈(이 부품 이름 · 꼴은 그대로)
   [원칙] 백틱 금지 · 문자열 연결(+)만
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA_LK0cdpGfvrreP-FaS3837qQ5O4R194R42PYzC7/exec';   /* 마음 카드 서버 22 */
  var REST = 'fe792945db813c2a38cacfbe273cba8d';   /* 카카오 앱 「사랑흐름」 REST 키 · lf/device.html 과 같음 */
  var BACK = 'https://' + (location.host === 'loveflow.ai.kr' ? 'loveflow.ai.kr' : 'www.loveflow.ai.kr') + '/lf/kakao-link.html';
  var AK = 'lfAcct', ST = 'lfAcctGo', OQ = 'lfAcctOrders';

  function ls(k, v) { try { if (v === undefined) { return localStorage.getItem(k) || ''; } if (v === null) { localStorage.removeItem(k); } else { localStorage.setItem(k, v); } } catch (e) { return ''; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function post(body, cb) {
    fetch(API, { method: 'POST', body: JSON.stringify(body) }).then(function (r) { return r.json(); })
      .then(function (d) { cb(d || { ok: false }); }, function () { cb({ ok: false, code: 'net' }); });
  }
  function get() {
    var a = null; try { a = JSON.parse(ls(AK) || 'null'); } catch (e) { a = null; }
    if (!a || !a.ak) { return null; }
    var m = /\.(\d{9,11})\./.exec(a.ak); if (m && Number(m[1]) * 1000 < Date.now()) { ls(AK, null); return null; }
    return a;
  }
  function items() {   /* 이 휴대폰의 카드 · 홍보 페이지 열쇠 */
    var out = [], c = {}, p = {};
    try { c = JSON.parse(ls('lfCardKeys') || '{}') || {}; } catch (e) { c = {}; }
    try { p = JSON.parse(ls('lfPosterKeys') || '{}') || {}; } catch (e2) { p = {}; }
    Object.keys(c).forEach(function (id) { var k = c[id]; if (k && typeof k === 'object') { k = k.k; } if (k) { out.push({ p: 'card', id: id, k: String(k) }); } });
    Object.keys(p).forEach(function (id) { var k = p[id]; if (k && typeof k === 'object') { k = k.k; } if (k) { out.push({ p: 'poster', id: id, k: String(k) }); } });
    return out;
  }
  function login(way, back) {   /* 카카오로 나가기 — 돌아오면 /lf/kakao-link.html 이 잇고 back 으로 돌려보냄 */
    ls(ST, JSON.stringify({ way: way || '로그인', back: back || (location.pathname + location.search), at: Date.now() }));
    location.href = 'https://kauth.kakao.com/oauth/authorize?client_id=' + REST + '&redirect_uri=' + encodeURIComponent(BACK) + '&response_type=code&scope=profile_nickname&state=lfacct';
  }
  function link(way, cb) {
    var a = get(); if (!a) { cb({ ok: false, code: 'login' }); return; }
    var it = items(); if (!it.length) { cb({ ok: true, n: 0, skip: 0 }); return; }
    post({ a: 'acctlink', ak: a.ak, way: way || '로그인', items: it }, cb);
  }
  function order(oid) {   /* 결제 끝 — 로그인 안 했으면 기억만(나중에 로그인하면 이음) */
    oid = String(oid || ''); if (!/^LF-[A-Z]{2,8}-[A-Z0-9]{12}$/.test(oid)) { return; }
    var q = []; try { q = JSON.parse(ls(OQ) || '[]') || []; } catch (e) { q = []; }
    if (q.indexOf(oid) < 0) { q.push(oid); ls(OQ, JSON.stringify(q.slice(-30))); }
    flush();
  }
  function flush() {
    var a = get(); if (!a) { return; }
    var q = []; try { q = JSON.parse(ls(OQ) || '[]') || []; } catch (e) { q = []; }
    q.forEach(function (oid) { post({ a: 'acctorder', ak: a.ak, orderId: oid }, function (d) {
      if (d && (d.ok || d.code === 'notpaid' || d.code === 'bad')) { var r = []; try { r = JSON.parse(ls(OQ) || '[]') || []; } catch (e) { r = []; } ls(OQ, JSON.stringify(r.filter(function (x) { return x !== oid; }))); }
    }); });
  }
  function mine(cb) { var a = get(); if (!a) { cb({ ok: false, code: 'login' }); return; } post({ a: 'mine', ak: a.ak }, cb); }
  function off(cb) { var a = get(); if (!a) { cb({ ok: true, n: 0 }); return; } post({ a: 'acctoff', ak: a.ak }, function (d) { if (d && d.ok) { ls(AK, null); } cb(d); }); }

  var CSS = '.lfak{margin:14px 0;border:1.5px solid #D6E0EC;background:#F3F7FB;border-radius:16px;padding:14px 16px;color:#1D2433;font-size:14.5px;line-height:1.65}'
    + '.lfak b.t{display:block;font-size:15.5px;margin:0 0 4px;color:#1E4A76}.lfak p{margin:0 0 10px}'
    + '.lfak .row{display:flex;gap:8px}.lfak button{flex:1;min-height:46px;border-radius:12px;font:inherit;font-weight:800;font-size:15px;cursor:pointer}'
    + '.lfak .yes{border:0;background:#1E4A76;color:#fff}.lfak .no{border:1.5px solid #D8D2C6;background:#fff;color:#1D2433}'
    + '.lfak .s{font-size:12.5px;color:#667085;margin:8px 0 0}';
  function css() { if (document.getElementById('lfakCss')) { return; } var s = document.createElement('style'); s.id = 'lfakCss'; s.textContent = CSS; document.head.appendChild(s); }

  function box(el, o) {
    if (typeof el === 'string') { el = document.getElementById(el); } if (!el) { return; }
    o = o || {}; css();
    var what = o.what || '카드', way = o.way || (what === '홍보 페이지' ? '홍보 페이지 목록' : '카드 목록'), a = get();
    if (ls('lfAcctLater') && !a && Date.now() - Number(ls('lfAcctLater')) < 7 * 86400000) { el.innerHTML = ''; return; }   /* 「다음에」 누르면 이레 동안 안 보임 */
    if (a) {
      el.innerHTML = '<div class="lfak"><b class="t">카카오에 이어져 있어요' + (a.nick ? ' · ' + esc(a.nick) + ' 님' : '') + '</b><p>이 휴대폰에서 만든 ' + esc(what) + '는 다른 휴대폰에서도 카카오로 볼 수 있어요.</p></div>';
      link(way, function () { });   /* 새로 만든 장도 조용히 이어 둠 */
      return;
    }
    el.innerHTML = '<div class="lfak"><b class="t">내 카카오에 잇기</b><p>이 휴대폰에서 만든 ' + esc(what) + '를 내 카카오에 잇습니다 · 다른 휴대폰에서도 카카오로 볼 수 있어요</p>'
      + '<div class="row"><button type="button" class="yes">잇기</button><button type="button" class="no">다음에</button></div>'
      + '<p class="s">카카오로 나가요 · 돌아오면 이 화면으로 와요 · 이름 · 전화번호는 받지 않아요</p></div>';
    el.querySelector('.yes').onclick = function () { login(way, o.back); };
    el.querySelector('.no').onclick = function () { ls('lfAcctLater', String(Date.now())); el.innerHTML = ''; };
  }

  flush();
  window.LFAcct = { flush: flush, get: get, box: box, login: login, link: link, order: order, mine: mine, off: off, items: items, _post: post, _keys: { AK: AK, ST: ST } };
})();
