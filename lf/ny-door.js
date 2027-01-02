/* ★ 현재 버전 ▶ lf/ny-door.js · v2 · 270102 · 2번 상품창 · [대표 1/2 10:09 「ok」 · 총괄-0102-06 ⑨] 새해 화면으로 모으는 것을 설날(2월 7일) 밤 12시까지 · 무료는 1월 15일 밤 12시 그대로 · 그 뒤 선물권 봉투는 「기간이 끝났어요」를 그대로 보임
   (이전) lf/ny-door.js · v1 · 261231 · 0번 총괄창 · [대표 12/31 17:46 · 17:51 · 17:57 「경로 하나로」 · 마케-1231-34 · 35 · 36]
   새해 카드의 첫 화면은 하나(/newyear/). 이 줄을 화면 맨 앞에 꽂은 곳(카드 만들기 · 카드 홈 · 사진 카드 소개 · 크리스마스 소개 · 옛 카드 홈)은 새로 만들러 온 분을 그 화면으로 보냄.
   ① 2월 8일 0시(한국)부터는 저절로 멈춤 › 화면들이 전처럼 열림. 무료가 끝나는 날(FREE)은 lf/route.js 와 같아야 함 · 화면이 끝나는 날은 std/doors.json 의 until 과 같아야 함
   ② 아래 KEEP 에 있는 꼬리만 달고 온 분만 보냄. 모르는 꼬리가 하나라도 있으면(고쳐 쓰기 · 이어 만들기 · 결제하고 돌아옴 · 생일 감사 축하 · 그림을 고르고 옴 …) 그대로 둠
   ③ 꼬리(ev · from · sale · way)는 그대로 이어 줌. 카드 홈 등에서 from 만 달고 온 분이 새해 화면에서 무료로 바뀌지 않게 lf_door 에 적어 둠
   ⑤ 선물권 봉투 화면은 꽂는 줄에 data-ev="gift26" 을 적음 = 원래 무료 문이라 무료로 이어 줌. 보낸 분 · 받는 분 이름이 든 선물권(f · t)과 「나도 선물하기」(open · go)는 봉투 그대로
   ④ 옛 화면을 그대로 보려면 주소 뒤에 ?old=1 */
(function () {
  try {
    var FREE = Date.now() < Date.UTC(2027, 0, 15, 15), me = (document.currentScript && document.currentScript.getAttribute('data-ev')) || '';
    if (Date.now() >= Date.UTC(2027, 1, 7, 15) || (me && !FREE) || (location.hash && location.hash.length > 1)) { return; }
    var KEEP = /^(from|way|sale|ev|v|fbclid|gclid|igshid|igsh|srsltid|NaPm|utm_\w+|n_\w+)$/, q = new URLSearchParams(location.search), out = new URLSearchParams(), ok = true, again = false;
    try { again = sessionStorage.getItem('lfAskNo') === '1'; } catch (e) { }
    q.forEach(function (v, k) { if (KEEP.test(k)) { out.append(k, v); } else if (!((k === 'one' && v === '1') || (again && (k === 'my' || k === 'resume')))) { ok = false; } });
    if (!ok) { return; }
    var p = null; try { p = JSON.parse(localStorage.getItem('lfPayPend') || 'null'); } catch (e) { }
    if (p && p.kind === 'card' && (p.pk || p.confirmed) && /\/make\.html$/.test(location.pathname)) { return; }   /* 결제가 끝났는데 보내기 전인 분 */
    try { sessionStorage.setItem('lf_door', q.get('from') || '-'); } catch (e) { }
    document.documentElement.style.visibility = 'hidden';
    /* 받은 카드로 온 분(card · recv)도 원래 무료 › ev 를 달아야 카카오톡 안에서 바깥으로 안 튕김(lf/frame.js) */
    var ev = me || (FREE && /^(card|recv)$/.test(q.get('from') || '') ? 'gift26' : ''); if (ev && !out.get('ev')) { out.append('ev', ev); }
    window.LF_DOOR = true; var s = out.toString(); location.replace('/newyear/' + (s ? '?' + s : ''));
  } catch (e) { }
})();
