/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/nanum.js · v0.1 · 261206 · 공통 부품 P30 · 총괄
   [대표 12월 6일 16시 43분 ~ 18시 5분 · 계획서 261206_1730] 크리스마스 마음 나눔
   + 나눔 주소(/card/nanum/?from=fb 등)로 들어온 분만: 휴대폰 기억 lf_nanum { ch, t }
   + 만들기 화면 맨 위 한 줄 「🎄 크리스마스 마음 나눔 · 카드 한 장이면 받는 분은 몇 분이든」(남은 수는 보이지 않음 · 대표 17시 46분)
   + 결제 상자 자리(payBox)에 「🎄 나눔으로 완성하기」 › 마음 카드 서버 18 a=nanum › 유료 카드 › 보내기 상자(done.js) 그대로
   + 마감 · 다 참 · 이미 받은 휴대폰이면 안내 한 줄 뒤 원래 결제 상자
   + 보내기 상자 아래 의견 단추 셋(넷씩) › a=nfb › 응모 번호 › 카카오 채널 친구 추가
   + make.html 은 <script src="/lf/nanum.js?v=1"> 한 줄만(make-edit.js 뒤) · 화면 함수는 이름만 빌려 씀(payBox · drawSent · SENT · kpv · toast · cheer)
   [원칙] 백틱 금지 · 문자열 연결(+)만
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var API = 'https://script.google.com/macros/s/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA_LK0cdpGfvrreP-FaS3837qQ5O4R194R42PYzC7/exec';
  var KEY = 'lf_nanum', DVK = 'lf_nanum_dv', NOK = 'lf_nanum_no', PAID = 'lfPaidIds';
  var CHAN = 'https://pf.kakao.com/_ExndxfX/friend';
  var END_TXT = '12월 10일(목) 밤 12시';
  var Q = [
    ['카드 만들기는 어떠셨나요?', ['아주 쉬웠어요', '쉬운 편이었어요', '조금 어려웠어요', '도움이 필요했어요']],
    ['받은 분 반응은 어땠나요?', ['무척 좋아했어요', '고맙다고 했어요', '특별한 반응은 없었어요', '아직 보내지 않았어요']],
    ['다음에도 보내고 싶으세요?', ['꼭 다시 보내고 싶어요', '특별한 날에 보내고 싶어요', '아직 잘 모르겠어요', '지금은 생각이 없어요']]];

  function ls(k, v) { try { if (v === undefined) { return localStorage.getItem(k); } localStorage.setItem(k, v); } catch (e) { return null; } }
  function mine() { var o = null; try { o = JSON.parse(ls(KEY) || 'null'); } catch (e) { o = null; } if (!o || !o.t || Date.now() - o.t > 20 * 86400000) { return null; } return o; }
  var N = mine();
  if (!N) { return; }   /* 나눔 주소로 들어온 분만 · 그 밖에는 아무것도 바꾸지 않음 */
  function dv() { var d = ls(DVK); if (!d) { d = 'D'; var c = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; for (var i = 0; i < 20; i++) { d += c.charAt(Math.floor(Math.random() * c.length)); } ls(DVK, d); } return d; }
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function say(m) { try { if (window.toast) { window.toast(m); return; } } catch (e) { } }
  function jsonp(q, cb) {
    var n = 'lfN' + Math.floor(Math.random() * 1e9), s = document.createElement('script'), done = false;
    var tm = setTimeout(function () { if (!done) { done = true; cb(null); } }, 9000);
    window[n] = function (d) { if (done) { return; } done = true; clearTimeout(tm); try { delete window[n]; } catch (e) { window[n] = undefined; } cb(d); };
    s.src = API + '?' + q + '&cb=' + n; s.onerror = function () { if (!done) { done = true; clearTimeout(tm); cb(null); } };
    document.head.appendChild(s);
  }
  function post(body, cb) {
    fetch(API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body) })
      .then(function (r) { return r.json(); }).then(cb)['catch'](function () { cb(null); });
  }

  /* ── 모양 ── */
  var css = '.lfn-top{margin:10px auto 4px;max-width:560px;padding:10px 14px;border-radius:14px;background:linear-gradient(135deg,#123a2a,#1E4A76);color:#fff;text-align:center;font-size:14px;line-height:1.5}'
    + '.lfn-top b{color:#F3D98B}'
    + '.lfn-box{margin:14px 0;padding:18px 16px;border-radius:18px;background:#fff;border:2px solid #C9A96E;text-align:center;box-shadow:0 6px 18px rgba(30,74,118,.12)}'
    + '.lfn-box h3{margin:0 0 6px;font-size:19px;color:#1E4A76}'
    + '.lfn-box .big{margin:8px 0 12px;font-size:17px;font-weight:800;color:#C8202F;line-height:1.45}'
    + '.lfn-box button.go{width:100%;padding:15px;border:0;border-radius:14px;background:#C8202F;color:#fff;font-size:17px;font-weight:800;cursor:pointer}'
    + '.lfn-box button.go[disabled]{opacity:.6}'
    + '.lfn-box small{display:block;margin-top:9px;color:#5f6b78;font-size:12.5px}'
    + '.lfn-fb{margin:16px 0 6px;padding:16px 14px;border-radius:18px;background:#F6F3EE;border:1px solid #E6DDCF}'
    + '.lfn-fb h4{margin:0 0 4px;font-size:16px;color:#1E4A76;text-align:center}'
    + '.lfn-fb .sub{margin:0 0 12px;font-size:13px;color:#5f6b78;text-align:center}'
    + '.lfn-q{margin:0 0 12px}.lfn-q p{margin:0 0 6px;font-weight:800;font-size:14.5px;color:#22303f}'
    + '.lfn-q .bs{display:grid;grid-template-columns:1fr 1fr;gap:6px}'
    + '.lfn-q .bs button{padding:11px 6px;border-radius:12px;border:1px solid #d9cfbf;background:#fff;font-size:13.5px;color:#22303f;cursor:pointer}'
    + '.lfn-q .bs button.on{background:#1E4A76;border-color:#1E4A76;color:#fff;font-weight:800}'
    + '.lfn-no{text-align:center;padding:8px 0 2px}.lfn-no .n{display:inline-block;margin:6px 0 8px;padding:8px 18px;border-radius:12px;background:#fff;border:2px dashed #C9A96E;font-size:24px;font-weight:900;letter-spacing:3px;color:#C8202F}'
    + '.lfn-no p{margin:4px 0;font-size:13.5px;color:#22303f;line-height:1.55}'
    + '.lfn-no .r2{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}'
    + '.lfn-no .r2 a,.lfn-no .r2 button{display:block;padding:12px 6px;border-radius:12px;border:0;font-size:14px;font-weight:800;text-decoration:none;cursor:pointer}'
    + '.lfn-no .cp{background:#1E4A76;color:#fff}.lfn-no .kk{background:#FEE500;color:#191919}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ── 나눔이 열려 있나(남은 수는 묻지 않음) ── */
  var OPEN = null, waiters = [];
  function whenOpen(f) { if (OPEN !== null) { f(OPEN); } else { waiters.push(f); } }
  jsonp('a=nopen', function (d) { OPEN = !!(d && d.ok && d.open); var w = waiters; waiters = []; w.forEach(function (f) { f(OPEN); }); if (OPEN) { top(); } });

  function top() {
    if (document.getElementById('lfnTop')) { return; }
    var w = document.querySelector('.wrap'); if (!w) { return; }
    var d = document.createElement('div'); d.className = 'lfn-top'; d.id = 'lfnTop';
    d.innerHTML = '🎄 <b>크리스마스 마음 나눔</b> · 다 만드시면 나눔으로 완성돼요<br>카드 한 장이면 <b>받는 분은 몇 분이든</b> 보낼 수 있어요';
    w.insertBefore(d, w.firstChild);
  }

  /* ── 결제 상자 자리 ── */
  var origBox = window.payBox, origDraw = window.drawSent, closed = false;
  function nanumBox() {
    var box = document.getElementById('payOne'); if (!box || !window.SENT || !SENT.length) { return; }
    try { if (window.kpv) { kpv(); var c2 = document.querySelector('#kpv .cap2'); if (c2) { c2.innerHTML = '☝️ 받는 분 화면을 보여 드리는 그림이에요.<br>아래 「나눔으로 완성하기」를 누르면 이 모양으로 보낼 수 있어요.'; } } } catch (eK) { }
    box.innerHTML = '<div class="lfn-box"><h3>🎄 크리스마스 마음 나눔</h3>'
      + '<div class="big">카드 한 장이면, 받는 분은 몇 분이든<br>제한 없이 보낼 수 있어요</div>'
      + '<button type="button" class="go" id="lfnGo">🎄 나눔으로 완성하기</button>'
      + '<small>' + END_TXT + '까지 · 휴대폰 하나에 한 장 · 회원가입 없이</small></div>';
    document.getElementById('lfnGo').onclick = function () {
      var b = this; if (b.disabled) { return; } b.disabled = true; b.textContent = '나눔으로 완성하는 중이에요…';
      var s = SENT[0];
      post({ a: 'nanum', id: s.c, k: s.k, ch: N.ch, dv: dv() }, function (d) {
        if (d && d.ok) {
          var o = {}; try { o = JSON.parse(ls(PAID) || '{}'); } catch (e) { o = {}; }
          SENT.forEach(function (x) { o[x.c] = '나눔'; }); ls(PAID, JSON.stringify(o));
          try { var kv = document.getElementById('kpv'); if (kv) { kv.innerHTML = ''; } } catch (eV) { }
          try { if (window.cheer) { cheer(); } } catch (eC) { }
          try { if (window.gtag) { gtag('event', 'lf_nanum', { from: N.ch }); } } catch (eG) { }
          window.drawSent(); return;
        }
        if (d && (d.code === 'full' || d.code === 'over' || d.code === 'dv')) { closed = true; say(d.msg); if (origBox) { box.innerHTML = ''; origBox(); } return; }
        b.disabled = false; b.textContent = '🎄 나눔으로 완성하기';
        say((d && d.msg) || '연결이 잠시 끊겼어요. 한 번 더 눌러 주세요.');
      });
    };
  }
  window.payBox = function () {
    var a = arguments, self = this;
    if (closed || window.DEMO || !window.SENT || SENT.length !== 1) { return origBox && origBox.apply(self, a); }
    whenOpen(function (open) { if (open) { nanumBox(); } else if (origBox) { origBox.apply(self, a); } });
  };

  /* ── 보내기 상자 아래 의견 단추 ── */
  function isNanum() { try { var o = JSON.parse(ls(PAID) || '{}'); return window.SENT && SENT.length && o[SENT[0].c] === '나눔'; } catch (e) { return false; } }
  function fbPanel() {
    var L = document.getElementById('sendList'); if (!L || document.getElementById('lfnFb') || !isNanum()) { return; }
    var s = SENT[0], pick = [0, 0, 0], sent = false, had = ls(NOK + '_' + s.c);
    var d = document.createElement('div'); d.className = 'lfn-fb'; d.id = 'lfnFb';
    function noHtml(no) {
      return '<div class="lfn-no"><h4>🎁 응모됐어요</h4><div class="n">' + esc(no) + '</div>'
        + '<p>나눔이 끝나면 <b>열 분</b>을 추첨해 <b>사랑흐름 디지털 명함</b>을 드려요.</p>'
        + '<p>당첨 번호는 사랑흐름 카카오 채널에 올려요. 당첨되시면 이 번호를 채널 채팅으로 보내 주세요.</p>'
        + '<div class="r2"><button type="button" class="cp" id="lfnCp">📋 응모 번호 복사</button><a class="kk" href="' + CHAN + '" target="_blank" rel="noopener">💬 카카오 채널 친구 추가</a></div></div>';
    }
    function wireNo(no) { var c = document.getElementById('lfnCp'); if (c) { c.onclick = function () { var ok = function () { say('응모 번호를 복사했어요'); }; if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(no).then(ok, function () { say(no); }); } else { say(no); } }; } }
    if (had) { d.innerHTML = noHtml(had); L.appendChild(d); wireNo(had); return; }
    d.innerHTML = '<h4>💬 의견 세 가지만 눌러 주세요</h4><p class="sub">누르시면 추첨 응모가 돼요 · 열 분께 사랑흐름 디지털 명함을 드려요</p>'
      + Q.map(function (q, i) { return '<div class="lfn-q"><p>' + esc(q[0]) + '</p><div class="bs">' + q[1].map(function (t, j) { return '<button type="button" data-q="' + i + '" data-v="' + (j + 1) + '">' + esc(t) + '</button>'; }).join('') + '</div></div>'; }).join('');
    L.appendChild(d);
    [].forEach.call(d.querySelectorAll('button[data-q]'), function (b) {
      b.onclick = function () {
        if (sent) { return; }
        var i = +b.getAttribute('data-q'); pick[i] = +b.getAttribute('data-v');
        [].forEach.call(d.querySelectorAll('button[data-q="' + i + '"]'), function (x) { x.classList.toggle('on', x === b); });
        if (pick[0] && pick[1] && pick[2]) {
          sent = true; say('응모하는 중이에요…');
          post({ a: 'nfb', id: s.c, k: s.k, q1: pick[0], q2: pick[1], q3: pick[2] }, function (r) {
            if (r && r.ok) { ls(NOK + '_' + s.c, r.no); d.innerHTML = noHtml(r.no); wireNo(r.no); d.scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
            sent = false; say('연결이 잠시 끊겼어요. 마지막 단추를 한 번 더 눌러 주세요.');
          });
        }
      };
    });
  }
  window.drawSent = function () { var r = origDraw && origDraw.apply(this, arguments); try { fbPanel(); } catch (e) { } return r; };
})();
