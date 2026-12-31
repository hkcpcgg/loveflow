/* 사랑흐름 공통 부품 · 「내 사업장 정보」 첫 화면 (lf/biz.js)
 * ★ 현재 버전 ▶ lf/biz.js · v0.9 · 2026-12-30 · 0번 총괄창 · [총괄-1230-15 · 대표 12/30 16:18 「다 하나로 이어져야 되는데」] get() 이 명함 번호(no)도 넘김 — 내 명함에서 불러온 뒤 상호 · 대표자 · 전화 · 주소를 손으로 바꾸면 비움(그것만 다르게 하려는 뜻) · 앞서 기억해 둔 것은 고친 적이 있는지 몰라 비움 · 화면 모습은 안 바뀜
 *   (이전) lf/biz.js · v0.8 · 2026-12-25 · 총괄 · [상품-1225-05 ④] 명함 사진 창 「직접 적을게요」도 「직접 적기」와 같은 화면으로(O.onSelf) · 명함에서 읽은 홈페이지(web)를 onChange · get() 에 넘김(전에는 버림) · 그 밖 v0.7 그대로
 *   (이전) lf/biz.js · v0.7 · 2026-12-15 · 총괄 · 채우기 셋에 무엇을 해 주는지 한 줄씩(대표 12/15 14:13 「왜 하는 건지 설명」 · 우리-1215-10)
 *   (이전) lf/biz.js · v0.6 · 2026-12-14 · 상품 공사 · [표준 사전 v1.2 1-1 「기본 정보 채우기 셋」 · 3장 biz.js(→v0.6 상품 공사) · 총괄-1214-47 ②]
 *   v0.6: 첫 고르기 = 셋(📷 명함으로 입력하기 · 📇 내 명함에서 불러오기 · ✏️ 직접 적기) · 같은 모양 단추 셋 · 「직접 적기」는 늘 보임(O.onSelf 가 있으면 그것을 부름)
 *         · 칸 하나 더: 카톡 문의 링크(kakao · 있으면) + 「카톡 문의 링크 만드는 법 ›」 접힌 세 줄(총괄-1214-47 ① 글 그대로) · 칸 안내 「길 찾기」→「내비」 · 「고쳐 쓰기」→「수정 · 관리」(사전 1-4) · get() 에 kakao
 *         · 그 밖 v0.5 전부 그대로(조회 · 끝 4자리 · 카카오 길 · 명함 사진 UriParts.scan)
 *   (이전) lf/biz.js · v0.5 · 2026-12-06 · 상품 공사 · 우리 이야기 부탁(20시 25분 「카카오 로그인으로 불러오기」 가 · 나)
 *   v0.5: 카카오 길 받는 쪽만(KAKAO 는 그대로 false · 고를 창이 지어지면 켬) — ①작은 창 주소에 &back=지금 주소(# 뺌) · 작은 창이 보내는 글은 우리 이야기(https://uriyagi.kr)에서 온 것만 받음
 *         ②카톡 안처럼 작은 창의 opener 가 끊기면 우리 이야기가 원래 주소로 돌려보내며 끝에 #lfbiz=번호.표 → 부품이 읽고 주소에서 지운 뒤 recBizPick(no · tok)으로 채움(사업장 홍보 「네」로) · 표가 안 맞으면 조회 칸에 까닭 한 줄
 *         · 그 밖 v0.4(명함 사진 찍기 · 조회 · 끝 4자리) 전부 그대로
 *   (이전) lf/biz.js · v0.4 · 2026-12-06 · 총괄 · 소통 612 · 대표님 18시 18분 · 19시 49분 「명함 사진 찍어 정보 입력 · 부속 갖다 쓰고 여기서」
 *   v0.4: 조회 칸 맨 위 [📷 명함 사진 찍기 · 명함 사진 한 장이면 기본 정보 입력 끝 · 확인만 눌러 주세요] › 우리 이야기 card/parts.js v2 ⑥ UriParts.scan(동의 · 찍기 · 읽기 · 고치기 · 확인) › 상호 · 대표자 · 전화 · 주소 칸에 채움(그 밖 v0.3 그대로)
 *   (이전) lf/biz.js · v0.3 · 2026-12-05 · 상품 공사 · 소통 567 · 572번(AI 협업 부탁 · 총괄 배정)
 *   v0.3: mount 칸 둘 — ask:false = 「네 · 아니요」 질문 없이 on:true 로 조회 칸부터 · fields:false = 아래 여섯 칸 · 기억 줄 안 그림(조회 칸만 · 결과는 onChange(on, info)) · fields:['name','tel',…] = 그 칸만 · 둘 다 빠지면 v0.2 그대로
 *   (이전) lf/biz.js · v0.2 · 2026-12-04 · 상품 공사(④카드) · 소통 544 · 549 · 550 · 553번
 *   v0.2: 대표님 15시 33분 「내 디지털 · 모바일 상품 만든 게 있나 묻고 조회하기 단추」 → 「사랑흐름에서 만든 디지털 상품이 있으세요?」 + [🔎 내 디지털 상품 조회하기]
 *         · 부품이 우리 이야기 서버 recBizFind · recBizPick 을 스스로 부름(각 방은 find · pick 안 넘겨도 됨) · 끝 4자리는 화면 안 칸(창 띄우기 없음)
 *         · 총괄 549번 OK 말 · ★조회 단추는 처리방침 v3.3 · 우리 이야기 방침 올라간 뒤 LIVE=true(553번) · 그전엔 주소 뒤 ?bizlook=1 로만 보임
 *         · 카카오 길(uriyagi.kr/card/my/?pick=1 창)은 그 창이 지어지면 KAKAO=true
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
  var LIVE = true, KAKAO = false;   /* ★553번: 두 처리방침 올라간 뒤 LIVE=true — 12/4 17:10 켬(총괄 · 대표 OK 「올려 · LIVE 켜도 됨」 17:01 · 사랑흐름 v3.3 · 우리 이야기 제7조의2 올림과 함께) · pick 창 지어지면 KAKAO=true */
  var SRV = 'https://script.google.com/macros/s/AKfycbyxGWMrhY9Ffihk56ve-8s_S87fdkg_WEMpJO7q3FZRkdlBZWwkWo8m2Gs-fBbrhoVMOg/exec'; /* 우리 이야기 서버(card/parts.js 와 같음) */
  try { if (/[?&]bizlook=1/.test(location.search)) { LIVE = true; } if (/[?&]bizkakao=1/.test(location.search)) { KAKAO = true; } } catch (e) { }
  var KEY = 'lfBiz', F = [
    { k: 'name', n: '상호 · 단체 이름', ph: '예) 복요리 맛집 다복', need: 1 },
    { k: 'owner', n: '대표자', ph: '예) 유형숙' },
    { k: 'tel', n: '전화', ph: '예) 031-948-2714', type: 'tel', need: 1, hint: '전화 · 문자 단추가 저절로 생겨요' },
    { k: 'kakao', n: '카톡 문의 링크', ph: '있으면 붙여 넣기 · 예) open.kakao.com/o/…', opt: 1, help: 1 },
    { k: 'addr', n: '주소', ph: '예) 경기 파주시 탄현면 매봉길 17-13', hint: '내비 단추가 저절로 생겨요' },
    { k: 'book', n: '예약 · 신청 주소', ph: '있으면 붙여 넣기 · 예) 네이버 예약 주소', hint: '네이버 지도에서 내 사업장 › 예약 › 공유 › 링크 복사', opt: 1 },
    { k: 'card', n: '디지털 명함 주소', ph: '있으면 붙여 넣기 · 예) uriyagi.kr/card/C-1001', hint: '우리 이야기 디지털 명함 화면 › 공유 › 링크 복사', opt: 1 }
  ];
  var ST = { on: null, info: {}, look: 0 }, O = {}, EL = null;
  /* v0.6 총괄-1214-47 ① 글 그대로 · 접힌 한 줄(details) */
  var KHELP = '<details class="kh"><summary>카톡 문의 링크 만드는 법 ›</summary><p>카톡 채널이 없어도 돼요.<br>① 카카오톡 › 채팅 › 오른쪽 위 💬+ › 오픈채팅 › 1:1 채팅방 만들기<br>② 방 이름에 가게 이름을 넣고 완료<br>③ 만든 방의 링크를 복사해 여기에 붙여 넣어 주세요.<br>손님이 누르면 친구 추가 없이 바로 1:1 대화가 열려요. (카카오톡 채널이 있으면 채널 주소를 넣어도 돼요.)</p></details>';
  var UY = 'https://uriyagi.kr';   /* v0.5 카카오 길 · 고를 창이 있는 곳 */
  var RET = (function () {   /* v0.5 카톡 안 등 opener 가 끊겼을 때 우리 이야기가 돌려보내는 꼬리 #lfbiz=번호.표 */
    try {
      var m = /[#&]lfbiz=([^&]+)/.exec(location.hash || ''); if (!m) { return null; }
      var v = decodeURIComponent(m[1]), i = v.indexOf('.'); if (i < 1 || i === v.length - 1) { return null; }
      var h = location.hash.replace(/([#&])lfbiz=[^&]*&?/, '$1').replace(/[#&]$/, '');
      history.replaceState(null, '', location.pathname + location.search + (h && h !== '#' ? h : ''));
      return { no: v.slice(0, i), tok: v.slice(i + 1) };
    } catch (e) { return null; }
  })();
  function post(o, cb) {
    var done = 0, t = setTimeout(function () { if (!done) { done = 1; cb({ status: 'err' }); } }, 20000);
    fetch(SRV, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(o) })
      .then(function (r) { return r.json(); }).then(function (j) { if (!done) { done = 1; clearTimeout(t); cb(j || {}); } })
      .catch(function () { if (!done) { done = 1; clearTimeout(t); cb({ status: 'err' }); } });
  }
  function srvFind(q, cb) { post({ action: 'recBizFind', name: q.name, owner: q.owner }, function (j) { cb(j.status === 'ok' ? (j.items || []) : null, j); }); }
  function srvPick(no, tel4, tok, cb) {
    var o = { action: 'recBizPick', no: no }; if (tok) { o.tok = tok; } else { o.tel4 = tel4; }
    post(o, function (j) {
      if (j.status !== 'ok' || !j.biz) { cb(null, j); return; }
      var b = j.biz; cb({ name: b.name || '', owner: b.owner || '', tel: b.tel || '', addr: b.addr || '', book: b.book || '', card: b.card || '', logo: b.logo || '', photo: b.photo || '', cover: b.cover || '', no: b.id || no }, j);
    });
  }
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
      + ''
      + '.lfb .lfb-lk{background:#F2F6FB;border:1.5px solid #9DB6D3;border-radius:14px;padding:14px;margin:0 0 12px;word-break:keep-all}'
      + '.lfb .lfb-lk>b{display:block;font-size:15.5px;line-height:1.5}.lfb .lfb-lk>p{margin:4px 0 10px;font-size:13.5px;color:#4A5663;line-height:1.55}'
      + '.lfb .lfb-lk .go3{width:100%;border:0;border-radius:12px;padding:14px;background:#1E4A76;color:#fff;font:800 16px inherit;cursor:pointer}'
      + '.lfb .lfb-lk .kk{width:100%;border:0;border-radius:12px;padding:12px;background:#FEE500;color:#191919;font:800 15px inherit;margin-top:8px;cursor:pointer}'
      + '.lfb .lfb-lk .r2{display:flex;gap:8px;margin-top:10px}.lfb .lfb-lk .r2 button{flex:1;border:0;border-radius:12px;padding:12px;font:800 15px inherit;cursor:pointer}.lfb .lfb-lk .r2 .y{background:#1E4A76;color:#fff}.lfb .lfb-lk .r2 .n{background:#E4E7EB;color:#3A4450}'
      + '.lfb .lfb-lk .it{display:block;width:100%;text-align:left;border:1.5px solid #D9D2C5;background:#fff;border-radius:12px;padding:12px;margin-top:8px;font:700 15px inherit;cursor:pointer}.lfb .lfb-lk .it.on{border-color:#1E4A76;box-shadow:0 0 0 3px rgba(30,74,118,.15)}'
      + '.lfb .lfb-lk .ms{margin-top:10px;font-size:14px;line-height:1.55;color:#8A2A1F}.lfb .lfb-lk .ok{color:#1F6B33;font-weight:800}'
      + '.lfb .lfb-lk .sc{display:block;width:100%;border:0;border-radius:14px;padding:15px 10px;margin:0 0 12px;background:#C8202F;color:#fff;font:800 17px inherit;cursor:pointer;word-break:keep-all}.lfb .lfb-lk .sc small{display:block;font-weight:600;font-size:12.5px;opacity:.9;margin-top:3px}'
      + '.lfb .lfb-lk .c3{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid #D9D3C7;background:#fff;border-radius:14px;padding:13px 12px;margin:0 0 10px;font:inherit;cursor:pointer;color:#1E4A76}.lfb .lfb-lk .c3>span{width:38px;height:38px;border-radius:50%;background:#EEF3F8;display:flex;align-items:center;justify-content:center;font-size:19px;flex:none}.lfb .lfb-lk .c3 b{font-size:15.5px}.lfb .lfb-lk .c3 small{display:block;font-weight:400;color:#4A525C;font-size:12.5px;margin-top:2px}'
      + '.lfb .kh{margin:-4px 0 12px}.lfb .kh summary{font-size:13px;color:#1E4A76;font-weight:700;cursor:pointer;list-style:none}.lfb .kh p{margin:6px 0 0;font-size:13px;line-height:1.65;color:#4A525C;background:#F7F4EE;border-radius:10px;padding:10px 12px}'
      + '.lfb .lfb-lk .sk{display:block;margin:10px auto 0;border:0;background:none;color:#6A737D;font:700 13.5px inherit;text-decoration:underline;cursor:pointer}';
    document.head.appendChild(s);
  }
  function fire() { try { O.onChange && O.onChange(ST.on, ST.info); } catch (e) { } }
  function draw() {
    var i = ST.info, mem = load(), h = '<div class="lfb">';
    if (O.ask !== false) h += '<div class="q"><button type="button" data-on="1" class="' + (ST.on === true ? 'on' : '') + '">네, 같이 할게요<small>예약 · 전화 · 길 찾기 · 명함 단추</small></button>'
      + '<button type="button" data-on="0" class="' + (ST.on === false ? 'on' : '') + '">아니요<small>마음만 전할래요</small></button></div>';
    if (ST.on === true) {
      if (LIVE) { h += '<div class="lfb-lk" id="lfbLk">' + lookHtml() + '</div>'; }
      if (O.fields === false) { h += '</div>'; EL.innerHTML = h; wireLook(); return; }   /* v0.3 fields:false — 조회 칸만(567번) */
      if (has(mem) && JSON.stringify(mem) !== JSON.stringify(i)) { h += '<div class="mem"><span>📌 이 휴대폰에 기억된 정보 · <b>' + esc(mem.name || mem.tel) + '</b><br>그대로 쓸까요?</span><button type="button" class="use">그대로 쓰기</button></div>'; }
      h += '<div class="nt"><b>사업장 · 단체 정보</b>' + (LIVE ? '조회로 불러오거나 ' : '') + '아래에 한 번만 적어 주세요. 이 휴대폰이 기억해 다른 상품을 만들 때도 다시 묻지 않아요.</div>';
      F.forEach(function (f) {
        if (O.fields && O.fields.indexOf && O.fields.indexOf(f.k) < 0) { return; }   /* v0.3 fields:['name','tel'] — 보일 칸만 */
        h += '<label><span>' + esc(f.n) + (f.need ? '' : '<i>' + (f.opt ? '있으면' : '선택') + '</i>') + '</span><input data-k="' + f.k + '" type="' + (f.type || 'text') + '" placeholder="' + esc(f.ph) + '" value="' + esc(i[f.k] || '') + '">' + (f.hint ? '<em>' + esc(f.hint) + '</em>' : '') + '</label>' + (f.help ? KHELP : '');
      });
      h += '<p class="later">지금 없는 칸은 비워 두셔도 돼요. 나중에 「수정 · 관리」에서 채워도 주소는 그대로예요.</p>';
    }
    h += '</div>';
    EL.innerHTML = h;
    [].forEach.call(EL.querySelectorAll('.q button'), function (b) { b.onclick = function () { ST.on = b.getAttribute('data-on') === '1'; ST.look = 0; if (ST.on && !has(ST.info) && has(load())) { ST.info = load(); } draw(); fire(); }; });
    [].forEach.call(EL.querySelectorAll('input[data-k]'), function (x) { x.oninput = function () { ST.info[x.getAttribute('data-k')] = x.value.trim(); keep(); fire(); }; });
    var u = EL.querySelector('.mem .use'); if (u) { u.onclick = function () { ST.info = load() || {}; draw(); fire(); }; }
    wireLook();
  }
  /* ── 조회: 0 질문 · 1 상호+대표자 · 2 고르기+끝 4자리 · 3 불러옴 ── */
  var LK = { rows: [], sel: -1, msg: '' };
  function lookHtml() {
    var m = LK.msg ? '<div class="ms">' + LK.msg + '</div>' : '';
    if (ST.look === 3) { return '<b class="ok">✓ 정보를 불러왔어요</b><p>' + (O.fields === false ? '정보를 채워 드렸어요. 바꿀 것만 수정하시면 돼요.' : '아래 칸에 채워 두었어요. 바꿀 것만 수정하시면 돼요.') + '</p>'; }
    if (ST.look === 1) {
      return '<b>상호와 대표자 이름으로 찾기</b><p>둘 다 맞는 것만 보여 드려요(같은 이름 다른 분 걱정 없음).</p>'
        + '<label><span>상호 · 단체 이름</span><input class="qn" placeholder="예) 다복" value="' + esc(LK.n || ST.info.name || '') + '"></label>'
        + '<label><span>대표자</span><input class="qo" placeholder="예) 유형숙" value="' + esc(LK.o || ST.info.owner || '') + '"></label>'
        + '<div class="r2"><button type="button" class="y" data-a="find">찾기</button><button type="button" class="n" data-a="back">닫기</button></div>' + m;
    }
    if (ST.look === 2) {
      return '<b>내 것을 골라 주세요</b>' + LK.rows.map(function (r, k) { return '<button type="button" class="it' + (k === LK.sel ? ' on' : '') + '" data-i="' + k + '">' + (k === LK.sel ? '✓ ' : '') + esc(r.name) + ' · ' + esc(r.owner || '') + '<br><small style="color:#6A737D">디지털 명함 ' + esc(r.id) + '</small></button>'; }).join('')
        + (LK.sel >= 0 ? '<label style="margin-top:10px"><span>전화번호 끝 4자리를 넣어 주세요</span><input class="t4" inputmode="numeric" maxlength="4" placeholder="예) 2714"><em>명함에 적힌 전화 · 휴대폰 어느 쪽이든 돼요(본인 확인)</em></label><div class="r2"><button type="button" class="y" data-a="pick">확인</button><button type="button" class="n" data-a="b1">다시 찾기</button></div>' : '<div class="r2"><button type="button" class="n" data-a="b1">다시 찾기</button></div>') + m;
    }
    return '<button type="button" class="c3" data-a="scan"><span>📷</span><b>명함으로 입력하기<small>종이 명함 글자를 읽어 채워 드려요</small></b></button>'   /* ★v0.6 사전 1-1 기본 정보 채우기 셋 */
      + '<button type="button" class="c3" data-a="open"><span>📇</span><b>내 명함에서 불러오기<small>만들어 둔 디지털 명함 정보를 불러 드려요</small></b></button>'
      + (KAKAO ? '<button type="button" class="kk" data-a="kakao">💬 카카오 로그인으로 불러오기</button>' : '')
      + '<button type="button" class="c3" data-a="skip"><span>✏️</span><b>직접 적기<small>명함이 없어도 돼요</small></b></button>' + m;
  }
  function relook() { var w = EL.querySelector('#lfbLk'); if (w) { w.innerHTML = lookHtml(); wireLook(); } }
  function sn(i) { return ['name', 'owner', 'tel', 'addr'].map(function (k) { return String((i || {})[k] || ''); }).join('|'); }   /* v0.9 불러온 그대로인지 보는 글 */
  function filled(info) { info.sn = info.no ? sn(info) : ''; ST.info = info; keep(); ST.look = 3; LK.msg = ''; draw(); fire(); try { var w = EL.querySelector('#lfbLk'); w && w.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) { } }
  function why(j) {
    var r = j && j.reason;
    if (r === 'LOCK') { return '여러 번 맞지 않아 잠시 막아 두었어요. 1시간 뒤에 다시 해 주세요.'; }
    if (r === 'TOK') { return '확인 시간이 지났어요. 다시 골라 주세요.'; }
    if (j && j.left != null) { return '끝 4자리가 맞지 않아요. ' + j.left + '번 더 해 볼 수 있어요.'; }
    if (j && j.status === 'err') { return '지금 연결이 원활하지 않아요. 잠시 뒤 다시 해 주시거나 아래에 직접 적어 주세요.'; }
    return '끝 4자리가 맞지 않아요. 다시 확인해 주세요.';
  }
  function wireLook() {
    var w = EL && EL.querySelector('#lfbLk'); if (!w) { return; }
    [].forEach.call(w.querySelectorAll('.it'), function (b) { b.onclick = function () { LK.sel = +b.getAttribute('data-i'); LK.msg = ''; relook(); var t = w.querySelector('.t4'); t && t.focus(); }; });
    [].forEach.call(w.querySelectorAll('[data-a]'), function (b) {
      b.onclick = function () {
        var a = b.getAttribute('data-a');
        if (a === 'scan') { scanCard(); return; }   /* ★v0.4 명함 사진 · 우리 이야기 부속 UriParts.scan */
        if (a === 'open' || a === 'b1') { ST.look = 1; LK.msg = ''; relook(); return; }
        if (a === 'back' || a === 'skip') { ST.look = 0; LK.msg = ''; if (a === 'skip') { if (O.onSelf) { O.onSelf(); return; } w.style.display = 'none'; var f = EL.querySelector('input[data-k]'); f && f.focus(); } else { relook(); } return; }   /* v0.6 직접 적기 · onSelf 가 있으면 그 화면으로 */
        if (a === 'find') {
          LK.n = w.querySelector('.qn').value.trim(); LK.o = w.querySelector('.qo').value.trim();
          if (LK.n.length < 2 || !LK.o) { LK.msg = '상호(두 글자 이상)와 대표자 이름을 둘 다 적어 주세요.'; relook(); return; }
          b.disabled = true; b.textContent = '찾는 중…';
          (O.find || srvFind)({ name: LK.n, owner: LK.o }, function (rows, j) {
            if (!rows) { LK.msg = why(j || { status: 'err' }); relook(); return; }
            if (!rows.length) { LK.msg = (j && j.msg) || '맞는 정보를 찾지 못했어요. 상호와 대표자 이름을 명함에 적힌 그대로 넣었는지 확인해 주세요.'; relook(); return; }
            LK.rows = rows; LK.sel = rows.length === 1 ? 0 : -1; LK.msg = ''; ST.look = 2; relook();
          });
          return;
        }
        if (a === 'pick') {
          var t4 = (w.querySelector('.t4').value || '').replace(/\D/g, '');
          if (t4.length !== 4) { LK.msg = '숫자 4자리를 넣어 주세요.'; relook(); return; }
          b.disabled = true; b.textContent = '확인 중…';
          var r = LK.rows[LK.sel];
          (O.pick ? function (cb) { O.pick(r.id, t4, function (x) { cb(x, x ? null : {}); }); } : function (cb) { srvPick(r.id, t4, '', cb); })(function (info, j) { if (!info) { LK.msg = why(j); relook(); return; } filled(info); });
          return;
        }
        if (a === 'kakao') {
          var back = location.href.split('#')[0];
          var win = window.open(UY + '/card/my/?pick=1&back=' + encodeURIComponent(back), 'lfbPick', 'width=420,height=720');
          if (!win) { LK.msg = '창이 막혔어요. 「내 디지털 상품 조회하기」로 찾아 주세요.'; relook(); return; }
          var on = function (e) { if (e.origin !== UY) { return; } var d = e.data || {}; if (d.lf !== 'biz' || !d.no) { return; } window.removeEventListener('message', on); srvPick(d.no, '', d.tok, function (info, j) { if (!info) { LK.msg = why(j); relook(); return; } filled(info); }); };
          window.addEventListener('message', on);
        }
      };
    });
  }
  /* ★v0.4 명함 사진 찍기 — 우리 이야기 card/parts.js v2 ⑥ UriParts.scan 을 부르기만(동의 · 찍기 · 읽기 · 확인은 그 부속) */
  function withParts(cb) {
    if (window.UriParts && UriParts.scan) { cb(); return; }
    var s = document.createElement('script'); s.src = 'https://uriyagi.kr/card/parts.js?v=2';
    s.onload = function () { if (window.UriParts && UriParts.scan) { cb(); } else { LK.msg = '지금은 명함 사진 읽기를 열지 못했어요. 조회나 직접 입력으로 이어 주세요.'; relook(); } };
    s.onerror = function () { LK.msg = '지금은 명함 사진 읽기를 열지 못했어요. 조회나 직접 입력으로 이어 주세요.'; relook(); };
    document.head.appendChild(s);
  }
  function scanCard() {
    withParts(function () {
      UriParts.scan({ src: 'lfbiz', onDone: function (F) {
        var i = {}; for (var k in ST.info) { i[k] = ST.info[k]; }
        i.name = F.co || i.name || ''; i.owner = F.name || i.owner || ''; i.tel = F.tel || F.mobile || i.tel || ''; i.addr = F.addr || i.addr || '';
        i.web = F.web || (i.name === (ST.info.name || '') ? i.web : '') || '';   /* v0.8 다른 가게 명함이면 앞 가게 홈페이지를 남기지 않음 */
        i.no = '';   /* v0.9 사진에서 읽은 것은 번호를 모름 */ filled(i);
      }, onSelf: function () { if (O.onSelf) { O.onSelf(); return; } var f = EL.querySelector('input[data-k]'); f && f.focus(); } });
    });
  }
  function mount(id, o) {
    O = o || {}; EL = typeof id === 'string' ? document.getElementById(id) : id; if (!EL) { return; }
    css(); ST.on = O.ask === false ? true : ((O.on === true || O.on === false) ? O.on : null); ST.look = 0; ST.info = O.value && has(O.value) ? O.value : {};
    draw();
    if (RET) {   /* v0.5 카카오 길로 돌아옴 · 한 번만 */
      var r = RET; RET = null; ST.on = true; ST.look = 1; LK.msg = '카카오로 고르신 정보를 불러오는 중이에요…'; draw(); fire();
      srvPick(r.no, '', r.tok, function (info, j) { if (!info) { ST.look = 1; LK.msg = why(j); draw(); return; } filled(info); });
    }
  }
  function get() { var i = ST.info || {}; return { on: ST.on, name: i.name || '', owner: i.owner || '', tel: i.tel || '', kakao: i.kakao || '', addr: i.addr || '', book: i.book || '', card: i.card || '', web: i.web || '', logo: i.logo || '', photo: i.photo || '', cover: i.cover || '', no: i.no && i.sn && i.sn === sn(i) ? i.no : '', sn: i.sn || '' }; }
  function set(on, info) { ST.on = on; if (info) { ST.info = info; } if (EL) { draw(); } }
  window.LFBiz = { mount: mount, get: get, set: set, remembered: load, ver: '0.9' };
})();
