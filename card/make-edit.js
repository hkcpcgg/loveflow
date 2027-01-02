/* ★ 현재 버전 ▶ card/make-edit.js · v2.1 · 270102 · 2번 상품창 · [대표 1/2 17:15 「권고대로」 · 마케-0102-29 ⑥] 결제만 남은 카드(pay=1): 값이 4초 안에 안 오면 결제한 것처럼 열리던 것 막음 · [무손] 그 밖 v2.0 */
/* (이전) card/make-edit.js · v2.0 · 261230 · 2번 상품창 · 명함 번호가 든 카드는 수정해도 번호가 그대로(전화 · 주소를 손으로 바꾸면 뗌) · [무손] 그 밖 v1.9 */
/* (이전) card/make-edit.js · v1.9 · 261229 · 2번 상품창 · 수정도 네 칸 화면(make-one.js)으로 엶 · 결제만 남은 카드(pay=1)는 전과 같음 · [무손] 그 밖 v1.8 */
/* (이전) card/make-edit.js · v1.8 · 261229 · 2번 상품창 · 이름 없이 저장된 결제 전 카드는 이름 칸부터(운영-1229-03 ④) · [무손] 그 밖 v1.7 */
/* (이전) card/make-edit.js · v1.7 · 261228 · 2번 상품창 · 생일 · 축하 · 감사 카드를 수정해도 그대로 · [무손] 그 밖 v1.6 */
/* (이전) card/make-edit.js · v1.6 · 261227 · 2번 상품창 · 겨울 그림 열넷도 사진 카드처럼 새해 우표로 가림 · [무손] 그 밖 v1.5 전부. */
/* (이전) card/make-edit.js · v1.5 · 261227 · 2번 상품창 · 새해 우표가 붙은 사진 카드인지 적어 둠(phNy) — 수정 때 봉투가 저절로 안 바뀌게 · [무손] 그 밖 v1.4 전부. */
/* (이전) card/make-edit.js · v1.4 · 261225 · 상품 공사 · 「○○님께」의 존칭이 떨어지지 않음 · 「다음」만 눌러 넘겨도 인사말이 권하는 글로 바뀌지 않음 · 저장한 인사말 첫 줄을 바꾸지 않음(받는 분을 바꾸면 이름만 따라감). [무손] 그 밖 v1.3 전부.
/* (이전) card/make-edit.js · v1.3 · 261214 · [총괄-1214-03 ① · 그때-1213-06 크로스 점검] ?edit=번호&pay=1(「확인하고 보내기」) = 6/6 만들기 화면이 아니라 카드 미리보기(봉투 열림) + 바로 아래 결제 상자로. 결제가 끝난 카드면 보내기 상자. [무손] 그 밖 v1.2 전부.
/* (이전) ★ card/make-edit.js · v1.2 · 261205 · [대표 12/5 10:30] ?edit=번호&pay=1 = 결제만 남은 카드 → 마지막 화면으로 바로(처음부터 다시 넘기지 않음). [무손] 그 밖 v1.1 전부.
/* (이전) ★ 현재 버전 ▶ card/make-edit.js · v1.1 · 261204 · 단추가 있던 카드는 첫 화면 「사업장 홍보 · 네」 + 가게 정보로 채움 */
/* (이전) ★ 현재 버전 ▶ card/make-edit.js · v1 · 261203 · [대표 13시 58분 · 13시 59분 「고쳐 쓰기 · 이어 쓰기 · 공통 부품으로」] 이미 만든 카드 고쳐 쓰기.
   주소 /card/make.html?edit=카드번호 · 이 기기의 고침열쇠(lfCardKeys)로 서버에서 카드(a=get · pv=1)와 사진 · 목소리 · 얼굴 · 사업장 사진(a=media)을 받아
   만들기 화면을 그 카드 내용으로 채움(그림 · 봉투 꾸러미 · 받는 분 · 인사말 · 보내는 분 · 날짜 · 단추 · 손글씨 셋 · 사진).
   「💌 보내기」를 누르면 같은 주소로 다시 저장(saveOne prev = {c,k}) · 주소 · 결제 그대로 · 이미 「유료」면 결제 상자 없이 완성 상자.
   make.html 의 전역(ST · LIST · MX · KIDX 대신 ART · draftApply · paidAll · vidUrl · SENT · drawSent · toast · $)을 씀 · make-wiz.js 뒤에 부름.
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
(function () {
  var Q = new URLSearchParams(location.search), C = (Q.get('edit') || '').trim();
  if (!C) { return; }
  var K = ''; try { K = (JSON.parse(localStorage.getItem('lfCardKeys') || '{}'))[C] || ''; } catch (e) { K = ''; }
  function fail(t) { try { toast(t); } catch (e) { } try { history.replaceState(null, '', '/card/make.html'); } catch (e2) { } try { if (window.LFOne) { LFOne.fail(); } } catch (e3) { } }
  if (!K) { setTimeout(function () { fail('이 기기에서 만든 카드가 아니라 수정할 수 없어요. 「다른 기기로 옮기기」로 먼저 옮겨 주세요'); }, 600); return; }
  var EDPAID = false, EDV = '';
  /* 결제 · 영상: 이미 「유료」인 카드는 다시 결제하지 않음 · 화면에 영상 칸이 없어 영상 주소는 그대로 둠 */
  var _paid = window.paidAll; window.paidAll = paidAll = function () { if (EDPAID && SENT.length === 1 && SENT[0].c === C) { return true; } return _paid(); };
  /* 인사말 칸에 들어갈 때 권하는 글로 덮지 않음 · 손님이 주제 · 권하는 글 · 짧게/길게를 직접 누르면 그때부터 원래대로 */
  var EDLOCK = true, _em = window.enterMsg;
  window.enterMsg = enterMsg = function () { var v = $('msg').value; _em(); if (EDLOCK && v) { $('msg').value = v; } };
  document.addEventListener('click', function (e) { if (e.isTrusted && e.target.closest && e.target.closest('#moods,#gre,#seg,#more')) { EDLOCK = false; try { ST.opKeep = ST.opPre = null; } catch (eO) { } } }, true);
  var _vid = window.vidUrl; window.vidUrl = vidUrl = function () { return _vid() || EDV; };

  /* v1.4 「고객님께」를 수정하면 「고객께」로 존칭이 떨어지던 것 — 끝의 께 · 에게만 걷음(make-one 과 같게) */
  window.gName = gName = function () { return $('allName').value.trim().replace(/\s*(께|에게)[^가-힣A-Za-z0-9)]*$/, ''); };

  function api(p) { return fetch(CARD_API + '?' + Object.keys(p).map(function (k) { return k + '=' + encodeURIComponent(p[k]); }).join('&')).then(function (r) { return r.json(); }); }
  function media(m) { return api({ a: 'media', cid: C, m: m, k: K }).then(function (r) { return (r && r.ok && r.data) || ''; }, function () { return ''; }); }
  function artIdx(k) { for (var i = 0; i < ART.length; i++) { if (ART[i].k === k) { return i; } } return null; }
  function moodIdx(k) { for (var i = 0; i < MOOD.length; i++) { if (MOOD[i].k === k) { return i; } } return null; }
  function strip(u) { return String(u || '').replace(/^https?:\/\//i, ''); }
  function btnsBack(list, st) {
    (list || []).forEach(function (b) {
      var L = b.label || '', v = b.value || '';
      if (/선물/.test(L)) { return; }
      if (b.type === 'tel') { st.att.push('tel'); st.av.tel = v; return; }
      if (b.type === 'map') { var q = ''; try { var u = new URL(v); q = decodeURIComponent((u.pathname.split('/').pop() || '')) || u.searchParams.get('q') || u.searchParams.get('name') || ''; } catch (e) { } st.att.push('map'); st.av.place = q; st.av.shop = st.av.shop || q; return; }
      if (/예약/.test(L)) { st.att.push('book'); st.av.book = strip(v); return; }
      if (/명함/.test(L)) { st.att.push('card'); st.av.url = strip(v); var s = L.replace(/\s*명함 보기$/, ''); if (s && s !== '제') { st.av.shop = s; } return; }
      st.att.push('link'); st.av.label = L; st.av.url2 = strip(v);
    });
  }

  setTimeout(function () {
    try { toast('카드를 불러오는 중이에요…'); } catch (e) { }
    api({ a: 'get', cid: C, k: K, pv: '1' }).then(function (d) {
      if (!d || !d.ok || !d.card || !d.mine) { fail('카드를 불러오지 못했어요. 잠시 뒤에 다시 해 주세요'); return; }
      var c = d.card, h = d.hands || {}, has = d.has || {};
      EDPAID = d.grade === '유료' && !d.unpaid; EDV = c.video || '';
      Promise.all([has.photo ? media('photo') : '', has.voice ? media('voice') : '', has.face ? media('face') : '', has.cover ? media('cover') : '']).then(function (M) {
        var st = JSON.parse(JSON.stringify(ST));
        var to = String(c.to || '');
        st.rmode = 'group'; st.tone3 = /에게$/.test(to) ? '0' : (c.tone === '고객' ? 'b' : '1');
        st.cover = c.art === 'photo' ? 'photo' : artIdx(c.art);
        st.pack = c.pack && c.pack.env ? c.pack : null;
        st.phNy = !!((st.cover === 'photo' || (window.WNT && ART[st.cover] && WNT.indexOf(' ' + ART[st.cover].k + ' ') >= 0)) && st.pack && window.LFPack && LFPack.STAMP.some(function (x) { return x.ny && x.k === st.pack.stamp; }));   /* v1.5 */
        st.occ = window.OCC && OCC[c.mood] ? c.mood : ''; if (st.occ && (st.cover === 'photo' || (window.WNT && ART[st.cover] && WNT.indexOf(' ' + ART[st.cover].k + ' ') >= 0))) { st.phNy = nyPhoto(); }   /* 261228 생일 · 축하 · 감사: 값 · 무료 판정은 만든 때와 같은 갈래로 */
        st.chopTxt = (st.pack && window.LFPack && LFPack.txtOf && LFPack.txtOf(st.pack.chop)) ? st.pack.chop : null;   /* 직접 써넣은 직인 */
        st.shape = c.way || st.shape;
        var mi = moodIdx(c.mood); st.m = mi; st.mf = mi == null ? (c.mood || '') : '';
        if (st.m == null && !st.mf) { st.m = 0; }
        st.greInit = 1; st.edKeep = 1; st.whoI = null; st.mode = 'own'; st.picks = {}; st.att = []; st.av = {}; st.gift = '';
        st.msgFor = 'group||' + st.m + '|' + st.mf + '|' + st.tone2 + '|' + st.tone3;   /* 인사말 칸에 들어가도 권하는 글로 덮지 않음(make.html enterMsg 와 같은 열쇠) */
        var g0 = String(c.greeting || '').split('\n')[0]; st.opKeep = ''; st.opPre = null;   /* v1.4 첫 줄은 저장한 그대로 · 받는 분 이름을 바꾸면 이름만 따라감 */
        if (to && g0.slice(-to.length) === to) { st.opKeep = g0; st.opPre = g0.slice(0, -to.length); }
        btnsBack(c.buttons, st);
        st.hw = { to: h.to || '', line: h.end || '', sig: h.me || '' };
        st.bizOn = st.att.length > 0; st.bizInfo = st.bizOn ? { name: String(c.from || '').replace(/\s*드림$/, ''), tel: st.av.tel || '', addr: st.av.place || '', book: st.av.book || '', card: st.av.url || '' } : null;   /* v1.1 첫 화면 가게 정보(lf/biz.js) */
        if (c.pack && /^c-\d{4,6}$/.test(c.pack.biz || '')) { window.LFBiz0 = { no: c.pack.biz, tel: st.av.tel || '', addr: st.av.place || '' }; if (st.bizInfo) { var bi = st.bizInfo; bi.no = c.pack.biz.toUpperCase(); bi.owner = ''; bi.sn = [bi.name, '', bi.tel, bi.addr].join('|'); } }   /* v2.0 lf/biz.js v0.9 의 「불러온 그대로」 표 */
        var o = { v: 1, at: Date.now(), w: 0, ST: st, LIST: [], MX: { photo: M[0], voice: M[1], face: M[2], cover: M[3] },
          msg: c.greeting || '', from: String(c.from || '').replace(/\s*드림$/, ''), dt: c.date || '', all: to.replace(/\s*(께|에게)$/, '') };
        draftApply(o);
        try { paintV(); } catch (e) { }
        SENT = [{ nm: o.all, to: to, c: C, k: K, url: LF + '/card/?c=' + C }];
        if (window.LFOne) { LFOne.edit(to); toast('카드를 불러왔어요'); return; }   /* v1.9 네 칸 화면 */
        try { var sb = $('sendBtn'); if (sb) { sb.textContent = (/[?&]pay=1/.test(location.search) ? '💌 이 카드 보내기' : '💌 수정한 카드 저장하기 (주소 그대로)'); } } catch (e) { }
        var PAY1 = /[?&]pay=1/.test(location.search), NONAME = PAY1 && !!(window.LFWiz && LFWiz.name) && !$('from').value.trim();   /* v1.8 이름이 비면 결제 앞에 이름부터 */   /* v1.2 결제만 남은 카드(대표 12/5) — 처음부터 다시 넘기지 않고 마지막 「다 됐어요」 화면으로 */
        try { if (window.LFWiz) { if (NONAME) { LFWiz.name(); } else if (PAY1 && LFWiz.end) { LFWiz.end(); } else { LFWiz.go(0); } } } catch (e) { }
        try { var sb2 = $('sendBtn'); if (sb2 && window.MutationObserver) { new MutationObserver(function () { if (/카드 만들기/.test(sb2.textContent)) { sb2.textContent = (/[?&]pay=1/.test(location.search) ? '💌 이 카드 보내기' : '💌 수정한 카드 저장하기 (주소 그대로)'); } }).observe(sb2, { childList: true, characterData: true, subtree: true }); } } catch (e) { }
        try { history.replaceState(null, '', '/card/make.html?edit=' + encodeURIComponent(C) + (PAY1 ? '&pay=1' : '')); } catch (e) { }
        if (NONAME) { toast('보내는 분 이름을 적어 주세요'); }
        else if (PAY1) {   /* v1.3 카드 미리보기 + 결제 상자(전에는 6/6 만들기 화면에서 짜잔 · 봉투 · 만들기를 세 번 더 눌러야 했음) */
          var shown = false, toPay = function () { if (shown) { return; } shown = true; try { show(); } catch (e) { } setTimeout(function () { try { drawSent(); } catch (e) { } }, 1800); };
          try { if (window.LFPayOne && LFPayOne.price) { LFPayOne.price('card', function (n, na) { var was = PAYON; PAYON = n > 0 || !!na; if (shown && was !== PAYON) { try { drawSent(); } catch (e) { } } toPay(); }); setTimeout(function () { if (!shown) { PAYON = true; } toPay(); }, 4000); } else { PAYON = true; toPay(); } } catch (e) { PAYON = true; toPay(); }   /* 270102 2번 · 답이 4초 안에 안 오면 결제한 카드처럼 열리던 것 막음(대표 1/2 17:15) */
          toast('만들어 둔 카드예요. 바꿀 곳이 있으면 「수정」을 눌러 주세요');
        } else { toast('카드를 불러왔어요. 바꿀 곳만 수정하고 끝까지 넘겨 저장하세요'); }
      });
    }, function () { fail('카드를 불러오지 못했어요. 인터넷 연결을 확인해 주세요'); });
  }, 500);
})();
