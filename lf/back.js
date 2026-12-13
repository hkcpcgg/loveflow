/* ═══════════════════════════════════════════════════════════════
   현재 버전 ▶ lf/back.js · v1.1 · 261212 20:50 · [총괄 · 대표 20:21 사진 둘] 알약이 견본 창(LFPeek) 「닫기」와 ☰ 메뉴 위를 덮어 위가 죽은 것 → 알약 층을 위 띠 · 메뉴 · 견본 창 아래(z 1400)로 · 6초 뒤 왼쪽 끝 작은 「‹」로 접힘
   (이전) lf/back.js · v1 · 261212 · [총괄 · 대표 08:59 「자세히 보기 · 결제 · 다른 곳으로 튕겨 나가면 어디서 왔는지 · 어디로 가야 하는지 모른다 · 나가면 나간다고 알리고 · 돌아갈 거냐 묻고 · 그 위치로 복원」]
   사랑흐름 공통 부품 · 「돌아가는 길」 — 손님 길 표준 v1 단추 규칙 넷째
   하는 일:
     ① 다른 상품 · 다른 사이트(loveflow ↔ uriyagi ↔ work)로 넘어가면, 넘어간 화면 위에 「‹ ○○로 돌아가기」 알약이 뜸
        처음 보던 곳을 기억함(여기저기 둘러봐도 처음 자리) · 누르면 그 화면 · 보던 높이로 돌아가고 「보던 자리예요」
        ✕ 를 누르거나 처음 자리로 돌아오면 사라짐 · 같은 상품 안(같은 첫 칸 주소)에서 움직일 때는 뜨지 않음
     ② 우리 사이트 밖(카카오 · 결제 · 지도 등)으로 나가면 「○○(으)로 나가요 · 뒤로 가기를 누르면 이 자리로 돌아와요」를 먼저 알리고 나감
        돌아오면 보던 높이로 맞추고 「보던 자리예요」
   쓰는 법: <script src="https://www.loveflow.ai.kr/lf/back.js?v=1" defer></script> 한 줄 (lf/frame.js · lf/intro.js 는 저절로 부름)
   주소 꼬리표: lfr(돌아갈 곳) · lfy(보던 높이) — 화면이 읽고 나면 주소에서 지움
   [원칙] 백틱 금지 · 문자열 연결(+)만 · 다른 부품 없이 혼자 돎 · 견본 창(iframe) 안에서는 돌지 않음
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
   ═══════════════════════════════════════════════════════════════ */
/* ★261213 새 띠(frame.js v53)가 위 띠 ‹ 뒤로를 맡음 · 이 알약은 옛 띠(lf_pv=0)일 때만 */
(function(){try{if(localStorage.getItem('lf_pv')!=='0'){window.LFBack=window.LFBack||{off:1};}}catch(e){}})();
(function () {
  if (window.LFBack) return;
  try { if (window.top !== window.self) return; } catch (e) { return; }
  var OUR = /(^|\.)(loveflow\.ai\.kr|uriyagi\.kr|cwp-dev\.pages\.dev)$/i, LOCAL = /^(127\.0\.0\.1|localhost)$/;
  var K = 'lfBack', YK = 'lfY:';
  var NAMES = [[/pf\.kakao|open\.kakao|kakao\.com/i, '카카오톡'], [/map\.naver|naver\.me/i, '네이버 지도'], [/naver\.com/i, '네이버'], [/toss|tosspayments/i, '결제 화면'], [/youtube|youtu\.be/i, '유튜브'], [/instagram/i, '인스타그램'], [/google\./i, '구글'], [/band\.us/i, '밴드']];
  function ro(w) { var c = (w || '').charCodeAt((w || '').length - 1); if (c >= 0xAC00 && c <= 0xD7A3) { var j = (c - 0xAC00) % 28; return w + (j === 0 || j === 8 ? '로' : '으로'); } return w + '(으)로'; }   /* 받침 따라 로 · 으로 */
  function ours(h) { return OUR.test(h) || LOCAL.test(h); }
  function enc(o) { try { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; } }
  function dec(s) { try { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(decodeURIComponent(escape(atob(s)))); } catch (e) { return null; } }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function sect(u) { return (u.host.replace(/^www\./, '') + '/' + (u.pathname.split('/')[1] || '')).replace(/\.html$/, ''); }
  function clean(href) { try { var u = new URL(href); u.searchParams.delete('lfr'); u.searchParams.delete('lfy'); return u.href; } catch (e) { return href; } }
  function name() {
    var b = document.body, t = (b && b.getAttribute('data-lf-title')) || document.title || '';
    t = t.split(' · ')[0].replace(/\s*[|–-]\s*사랑흐름.*$/, '').trim();
    return (t || '보던 화면').slice(0, 18);
  }
  function cur() { return { u: clean(location.href), t: name(), y: Math.round(window.scrollY || 0) }; }
  function get() { var v = ss(K); try { return v ? JSON.parse(v) : null; } catch (e) { return null; } }
  function css() {
    if (document.getElementById('lfBackCss')) return;
    var s = document.createElement('style'); s.id = 'lfBackCss';
    s.textContent = '.lfbk{position:fixed;left:50%;transform:translateX(-50%);top:calc(env(safe-area-inset-top,0px) + 80px);z-index:1400;display:flex;align-items:center;gap:2px;max-width:92vw;background:#1E4A76;color:#fff;border-radius:999px;box-shadow:0 6px 18px rgba(20,30,50,.28);font:800 14.5px/1.2 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif}'
      + '.lfbk.mn{left:0;transform:none;border-radius:0 999px 999px 0}.lfbk.mn a{font-size:0;padding:10px 16px 10px 12px}.lfbk.mn a::before{content:"‹";font-size:22px;line-height:1}.lfbk.mn button{display:none}'
      + '.lfbk a{color:#fff;text-decoration:none;padding:11px 6px 11px 16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.lfbk button{background:none;border:0;color:#cfe0f2;font:700 16px/1 inherit;padding:10px 14px 10px 8px;cursor:pointer}'
      + '.lfbt{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(env(safe-area-inset-bottom,0px) + 104px);z-index:2147483001;max-width:88vw;background:rgba(29,36,51,.94);color:#fff;border-radius:14px;padding:13px 16px;font:700 15px/1.5 -apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;text-align:center;word-break:keep-all;box-shadow:0 8px 22px rgba(0,0,0,.25);transition:opacity .3s}';
    (document.head || document.documentElement).appendChild(s);
  }
  function toast(msg, ms) {
    css(); var d = document.createElement('div'); d.className = 'lfbt'; d.setAttribute('role', 'status'); d.textContent = msg; document.body.appendChild(d);
    setTimeout(function () { d.style.opacity = '0'; setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 350); }, ms || 2600);
  }
  function goTo(o) {
    ss(K, null);
    try { var u = new URL(o.u); if (o.y) u.searchParams.set('lfy', String(o.y)); location.href = u.href; } catch (e) { location.href = o.u; }
  }
  function pill(o) {
    if (!o || !o.u || document.getElementById('lfBk')) return;
    css(); var d = document.createElement('div'); d.className = 'lfbk'; d.id = 'lfBk';
    d.innerHTML = '<a href="#" aria-label="처음 보던 화면으로 돌아가기"></a><button type="button" aria-label="돌아가기 알림 닫기">✕</button>';
    setTimeout(function () { d.classList.add('mn'); }, 6000);   /* ★v1.1 6초 뒤 왼쪽 끝 작은 「‹」로 접힘 — 화면 글을 가리지 않게(대표 20:21 놀이판 사진) */
    d.firstChild.textContent = '‹ ' + ro(o.t) + ' 돌아가기';
    d.firstChild.onclick = function (e) { e.preventDefault(); goTo(o); };
    d.lastChild.onclick = function () { ss(K, null); d.parentNode.removeChild(d); };
    document.body.appendChild(d);
  }
  /* ① 들어올 때 */
  var here; try { here = new URL(location.href); } catch (e) { return; }
  var r = here.searchParams.get('lfr'), y = here.searchParams.get('lfy');
  if (r) { var o = dec(r); if (o && o.u) ss(K, JSON.stringify(o)); }
  if (r || y) { try { history.replaceState(history.state, '', clean(location.href)); } catch (e) {} }
  function arrive() {
    var o = get();
    if (o) { try { var ou = new URL(o.u); if (ou.pathname === location.pathname && ou.host === location.host) { ss(K, null); o = null; } } catch (e) {} }
    if (y) { var n = +y || 0; var t = function () { window.scrollTo(0, n); }; t(); setTimeout(t, 400); setTimeout(t, 1200); toast('보던 자리예요'); }
    if (o) pill(o);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrive); else arrive();
  /* 밖에 나갔다 뒤로 가기로 돌아왔을 때(다시 불러온 경우) */
  window.addEventListener('pageshow', function (e) {
    var k = YK + location.pathname, v = ss(k); if (!v) return; ss(k, null);
    var nav = (performance.getEntriesByType && performance.getEntriesByType('navigation')[0]) || {};
    if (e.persisted || nav.type === 'back_forward') { if (!e.persisted) { var n = +v || 0; setTimeout(function () { window.scrollTo(0, n); }, 300); } toast('보던 자리예요'); }
  });
  /* ② 나갈 때 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null; if (!a || a.hasAttribute('download') || a.getAttribute('data-lfback') === 'off') return;
    var raw = a.getAttribute('href') || ''; if (!raw || raw.charAt(0) === '#' || /^(javascript|tel|sms|mailto|intent|kakaotalk):/i.test(raw)) return;
    var u; try { u = new URL(a.href, location.href); } catch (x) { return; }
    if (!/^https?:$/.test(u.protocol)) return;
    if (u.host === location.host && u.pathname === location.pathname && u.search === location.search) return;
    var blank = (a.getAttribute('target') || '') === '_blank';
    if (!ours(u.hostname)) {   /* 우리 사이트 밖 */
      var nm = '다른 화면'; for (var i = 0; i < NAMES.length; i++) if (NAMES[i][0].test(u.hostname)) { nm = NAMES[i][1]; break; }
      if (blank) { toast(ro(nm) + ' 새 창이 열려요. 다 보시고 이 창으로 돌아오면 그대로예요.', 3000); return; }
      ss(YK + location.pathname, String(Math.round(window.scrollY || 0)));
      e.preventDefault(); toast(ro(nm) + ' 나가요. 다 보시고 휴대폰 「뒤로」를 누르면 이 자리로 돌아와요.', 1600);
      setTimeout(function () { location.href = u.href; }, 1100); return;
    }
    if (blank) return;
    var from; try { from = new URL(location.href); } catch (x) { return; }
    if (sect(u) === sect(from) && !get()) return;   /* 같은 상품 안 */
    var o = get() || cur();
    if (u.host === location.host) { ss(K, JSON.stringify(o)); return; }   /* 같은 사이트 · 기억만 */
    u.searchParams.set('lfr', enc(o)); e.preventDefault(); location.href = u.href;   /* 다른 사이트 · 주소에 실어 보냄 */
  }, false);   /* 견본 창(peek)이 먼저 막은 링크는 건드리지 않음 */
  window.LFBack = { ver: '1', back: function () { var o = get(); if (o) goTo(o); }, has: function () { return !!get(); } };
})();
