/* 사랑흐름 공통 부품 · 「내 사업장 정보」 첫 화면 (lf/biz.js)
 * ★ 현재 버전 ▶ lf/biz.js · v0.1 · 2026-12-04 · 상품 공사(④카드) 지음 · 소통 544번
 *   대표님 12월 4일 9시 37분 ~ 10시 21분 「디지털 기능이 뒤에 몰려 숙제가 산더미 · 포기하라고 안내하는 꼴 · 첫 화면에서 해소하고 가야
 *   · 사업장 홍보도 같이 할 거면 사전 준비 · 명함 · 다른 디지털 상품 정보는 불러 기본값으로 · 동명이인은 상호 · 대표자로 본인 것만 · 일곱 상품 공통」
 *
 * 차례(바꾸지 않음):
 *   ① 「사업장 홍보도 같이 하실 건가요?」 — [네, 사업장 · 단체도 알릴래요] [아니요, 마음만 전할래요]
 *   ② 네 → 「사랑흐름 디지털 명함 · 모바일 홈이 있으면 정보를 불러 드려요」
 *        · 이 휴대폰에 기억된 가게 정보가 있으면 「그대로 쓸까요?」(다른 상품에서 넣은 것도)
 *        · o.find 가 있으면 [카카오로 내 정보 불러오기] · [상호 + 대표자로 찾기](둘 다 맞아야 · 전화 끝 4자리 확인) — 서버가 열리기 전엔 단추를 보이지 않음
 *   ③ 가게 정보 한 화면 — 상호 · 대표자 · 전화 · 주소 · 예약 주소(있으면) · 디지털 명함 주소(있으면)
 *        · 상호 · 전화 · 주소만 있으면 전화하기 · 내비게이션은 저절로 · 「지금 없어도 돼요 · 나중에 고쳐 쓰기」
 *   넣은 값은 이 휴대폰에 기억(localStorage lfBiz) → 다른 상품 첫 화면에서 다시 묻지 않고 채움
 *
 * 쓰는 법 — 각 방은 데이터만:
 *   <div id="lfBiz"></div>
 *   <script src="/lf/biz.js?v=1"></script>
 *   <script>LFBiz.mount('lfBiz',{ what:'카드', on:null|true|false, value:{…}, onChange:function(on, info){ … },
 *     find:function(q, cb){ … } /* (서버 열리면) q={kakao:true} 또는 {name,owner} → cb([{name,owner,tel4,id}]) *\/,
 *     pick:function(id, tel4, cb){ … } /* → cb(info) *\/ })</script>
 *   LFBiz.get() → { on, name, owner, tel, addr, book, card }
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  var KEY = 'lfBiz', F = [
    { k: 'name', n: '상호 · 단체 이름', ph: '예) 복요리 맛집 다복', need: 1 },
    { k: 'owner', n: '대표자', ph: '예) 유형숙' },
    { k: 'tel', n: '전화', ph: '예) 031-948-2714', type: 'tel', need: 1 },
    { k: 'addr', n: '주소', ph: '예) 경기 파주시 탄현면 매봉길 17-13', hint: '내비게이션 단추가 이 주소로 길을 안내해요' },
    { k: 'book', n: '예약 주소', ph: '있으면 붙여 넣기 · 예) 네이버 예약 주소', hint: '네이버 지도에서 내 사업장 › 예약 › 공유 › 링크 복사', opt: 1 },
    { k: 'card', n: '디지털 명함 주소', ph: '있으면 붙여 넣기 · 예) uriyagi.kr/card/C-1001', hint: '우리 이야기 디지털 명함 화면 › 공유 › 링크 복사', opt: 1 }
  ];
  var ST = { on: null, info: {} }, O = {}, EL = null;
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function keep() { try { localStorage.setItem(KEY, JSON.stringify(ST.info)); } catch (e) { } }
  function has(i) { return !!(i && (i.name || i.tel)); }
  function css() {
    if (document.getElementById('lfbCss')) { return; }
    var s = document.createElement('style'); s.id = 'lfbCss';
    s.textContent = ''
      + '.lfb{font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#1E2A3A}'
      + '.lfb .q{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:4px 0 14px}'
      + '.lfb .q button{border:2.5px solid #D9D2C5;background:#fff;border-radius:16px;padding:16px 8px;font:800 16px/1.35 inherit;color:#1E2A3A;cursor:pointer;word-break:keep-all;position:relative}'
      + '.lfb .q button small{display:block;font-weight:600;font-size:12.5px;color:#6A737D;margin-top:4px}'
      + '.lfb .q button.on{border-color:#C8202F;background:#FFF5F5;box-shadow:0 0 0 3px rgba(200,32,47,.15)}'
      + '.lfb .q button.on::after{content:"✓";position:absolute;top:-10px;right:-8px;width:28px;height:28px;line-height:28px;border-radius:50%;background:#C8202F;color:#fff;font-weight:900}'
      + '.lfb .nt{background:#FFFBF0;border:1.5px solid #E6C17A;border-radius:14px;padding:12px 14px;margin:0 0 12px;font-size:14px;line-height:1.6;word-break:keep-all}'
      + '.lfb .nt b{display:block;font-size:15px;margin-bottom:2px}'
      + '.lfb .mem{display:flex;align-items:center;gap:10px;justify-content:space-between;background:#EEF6EE;border:1.5px solid #9CC79F;border-radius:14px;padding:12px 14px;margin:0 0 12px;font-size:14px}'
      + '.lfb .mem button{border:0;border-radius:10px;padding:9px 14px;background:#1F6B33;color:#fff;font:800 14px inherit;white-space:nowrap}'
      + '.lfb .ld{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}.lfb .ld button{border:0;border-radius:12px;padding:12px 6px;font:800 14px inherit;cursor:pointer}.lfb .ld .k{background:#FEE500;color:#191919}.lfb .ld .f{background:#E8EEF6;color:#1E4A76}'
      + '.lfb label{display:block;margin:0 0 10px}.lfb label span{display:block;font:800 14px inherit;margin:0 0 4px}.lfb label span i{font-style:normal;font-weight:600;color:#8A8F96;font-size:12.5px;margin-left:4px}'
      + '.lfb input{width:100%;box-sizing:border-box;font:600 16px inherit;padding:12px;border:1.5px solid #D9D2C5;border-radius:12px;background:#fff}.lfb input:focus{outline:0;border-color:#1E4A76}'
      + '.lfb label em{display:block;font-style:normal;font-size:12.5px;color:#6A737D;margin-top:4px}'
      + '.lfb .later{font-size:13px;color:#55606B;text-align:center;margin:6px 0 0;word-break:keep-all}'
      + '.lfb .fd{display:none;background:#F7F4EE;border-radius:14px;padding:12px;margin:0 0 12px}.lfb .fd.on{display:block}.lfb .fd .r{display:flex;gap:8px;margin-top:8px}.lfb .fd .r button{flex:1;border:1.5px solid #D9D2C5;background:#fff;border-radius:10px;padding:10px;font:700 14px inherit;text-align:left}';
    document.head.appendChild(s);
  }
  function fire() { try { O.onChange && O.onChange(ST.on, ST.info); } catch (e) { } }
  function draw() {
    var i = ST.info, mem = load(), h = '<div class="lfb">';
    h += '<div class="q"><button type="button" data-on="1" class="' + (ST.on === true ? 'on' : '') + '">네, 사업장 · 단체도<br>알릴래요<small>예약 · 전화 · 내비게이션 · 명함 단추</small></button>'
      + '<button type="button" data-on="0" class="' + (ST.on === false ? 'on' : '') + '">아니요,<br>마음만 전할래요<small>가족 · 친구 · 지인께</small></button></div>';
    if (ST.on === true) {
      h += '<div class="nt"><b>📇 사랑흐름 디지털 명함 · 모바일 홈이 있으면 정보를 불러 드려요</b>상호 · 전화 · 주소 · 예약 · 명함 주소가 그대로 들어와요. 없으면 아래에 한 번만 적어 주세요. 이 휴대폰이 기억해 다른 상품을 만들 때도 다시 묻지 않아요.</div>';
      if (has(mem) && JSON.stringify(mem) !== JSON.stringify(i)) { h += '<div class="mem"><span>📌 기억된 사업장 정보 · <b>' + esc(mem.name || mem.tel) + '</b><br>그대로 쓸까요?</span><button type="button" class="use">그대로 쓰기</button></div>'; }
      if (typeof O.find === 'function') { h += '<div class="ld"><button type="button" class="k">💬 카카오로 내 정보 불러오기</button><button type="button" class="f">🔎 상호 + 대표자로 찾기</button></div><div class="fd"></div>'; }
      F.forEach(function (f) {
        h += '<label><span>' + esc(f.n) + (f.need ? '' : '<i>' + (f.opt ? '있으면' : '선택') + '</i>') + '</span><input data-k="' + f.k + '" type="' + (f.type || 'text') + '" placeholder="' + esc(f.ph) + '" value="' + esc(i[f.k] || '') + '">' + (f.hint ? '<em>' + esc(f.hint) + '</em>' : '') + '</label>';
      });
      h += '<p class="later">지금 없는 칸은 비워 두셔도 돼요. 나중에 「내가 만든 카드 › 고쳐 쓰기」로 채워도 주소는 그대로예요.</p>';
    }
    h += '</div>';
    EL.innerHTML = h;
    [].forEach.call(EL.querySelectorAll('.q button'), function (b) { b.onclick = function () { ST.on = b.getAttribute('data-on') === '1'; if (ST.on && !has(ST.info) && has(load())) { ST.info = load(); } draw(); fire(); }; });
    [].forEach.call(EL.querySelectorAll('input[data-k]'), function (x) { x.oninput = function () { ST.info[x.getAttribute('data-k')] = x.value.trim(); keep(); fire(); }; });
    var u = EL.querySelector('.mem .use'); if (u) { u.onclick = function () { ST.info = load() || {}; draw(); fire(); }; }
    var kb = EL.querySelector('.ld .k'), fb = EL.querySelector('.ld .f'), fd = EL.querySelector('.fd');
    function list(rows) {
      if (!rows || !rows.length) { fd.innerHTML = '맞는 정보를 찾지 못했어요. 상호와 대표자 이름을 그대로 적었는지 확인해 주세요.'; fd.classList.add('on'); return; }
      fd.innerHTML = '<b>내 것을 골라 주세요</b><div class="r">' + rows.map(function (r, k) { return '<button type="button" data-i="' + k + '">' + esc(r.name) + ' · ' + esc(r.owner || '') + '<br><small>전화 ****-' + esc(r.tel4 || '') + '</small></button>'; }).join('') + '</div>';
      fd.classList.add('on');
      [].forEach.call(fd.querySelectorAll('button'), function (b) { b.onclick = function () { var r = rows[+b.getAttribute('data-i')], t4 = r.kakao ? r.tel4 : prompt('전화번호 끝 4자리를 적어 주세요(본인 확인)'); if (!t4) { return; } O.pick(r.id, t4, function (info) { if (!info) { alert('본인 확인이 맞지 않아요. 전화 끝 4자리를 다시 확인해 주세요.'); return; } ST.info = info; keep(); draw(); fire(); }); }; });
    }
    if (kb) { kb.onclick = function () { O.find({ kakao: true }, list); }; }
    if (fb) { fb.onclick = function () { fd.innerHTML = '<label><span>상호</span><input class="qn" placeholder="예) 복요리 맛집 다복"></label><label><span>대표자</span><input class="qo" placeholder="예) 유형숙"></label><div class="r"><button type="button" class="go2">찾기</button></div>'; fd.classList.add('on'); fd.querySelector('.go2').onclick = function () { var n = fd.querySelector('.qn').value.trim(), w = fd.querySelector('.qo').value.trim(); if (!n || !w) { alert('상호와 대표자 이름을 둘 다 적어 주세요'); return; } O.find({ name: n, owner: w }, list); }; }; }
  }
  function mount(id, o) {
    O = o || {}; EL = typeof id === 'string' ? document.getElementById(id) : id; if (!EL) { return; }
    css(); ST.on = (O.on === true || O.on === false) ? O.on : null; ST.info = O.value && has(O.value) ? O.value : {};
    draw();
  }
  function get() { var i = ST.info || {}; return { on: ST.on, name: i.name || '', owner: i.owner || '', tel: i.tel || '', addr: i.addr || '', book: i.book || '', card: i.card || '' }; }
  function set(on, info) { ST.on = on; if (info) { ST.info = info; } if (EL) { draw(); } }
  window.LFBiz = { mount: mount, get: get, set: set, remembered: load };
})();
