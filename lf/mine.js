/* ★ v0.3 · 261212 · 상품 공사 · [총괄 공통 지침 손님 길 표준 v1.1 3-4 ③ · 말 사전] 단추 「고쳐 쓰기」 › 「수정」 · [무손] 그 밖 v0.2 전부
   (이전) ★ v0.2 · 261205 · 상품 공사 · 결제 전 「확인하고 보내기」(결제 말 없음 · 대표 12/5 10:48) + &pay=1(만들기 화면이 처음부터가 아니라 마지막 화면 · 결제로 · 대표 12/5 10:30)
   사랑흐름 공통 부품 · 「내가 만든 ○○」 모음 (lf/mine.js)
 * ★ 현재 버전 ▶ lf/mine.js · v0.1 · 2026-12-03 · 상품 공사(④카드) 지음 · 대표님 13시 54분 · 13시 58분 · 13시 59분
 *   「만든 사람은 내 카드 보고 싶잖아 · 테스트로 여기저기 보냈을 수도」 「이어 쓰기 · 고쳐 쓰기도 있어야」
 *   「다른 상품에도 같은 현상 · 여기서 지어 총괄에 공통 부품으로 · 다른 데서 따로 짓지 않게 표준화」
 *
 * 차례(바꾸지 않음):
 *   ① 맨 위 「만들던 ○○ 이어 만들기 ›」 (만들다 만 것이 있을 때만 · 어디까지 했는지 한 줄)
 *   ② 이 기기에서 만든 ○○ — 새것이 위 · 한 장마다: 그림 · 이름 · 한 줄 · 상태(완성 · 결제 전 · 무료) · 받는 분이 열어 봤는지
 *      단추 셋: 「○○ 보기」 · 「보내기」(누르면 카카오톡 · 문자 · 링크 복사) · 「고쳐 쓰기」 / 결제 전이면 「보내기」 자리에 「결제하고 보내기」
 *   ③ 맨 아래 「새 ○○ 만들기」 · 「다른 기기로 옮기기」 · 다른 기기에서 만든 것은 옮기면 보인다는 한 줄
 *   로그인 없음 · 이 기기의 고침열쇠(localStorage)만 씀 · 값 · 결제 말은 넣지 않음
 *
 * 쓰는 법 — 각 방은 데이터만 채움(부품 안을 고치지 않음):
 *   <div id="lfMine"></div>
 *   <script src="/lf/mine.js?v=1"></script>
 *   <script>LFMine.mount('lfMine',{
 *     what:'카드',                                  // 상품 이름
 *     keys:'lfCardKeys',                            // 이 기기의 고침열쇠 { 번호: 열쇠 } 가 든 localStorage 이름
 *     load:function(id,key){ return Promise → { title, sub, img, state:'paid'|'unpaid'|'free', note, url, edit, msg, kakao:function(){} } 또는 null(숨김) },
 *     resume:function(cb){ cb(null) 또는 cb({ text:'19단계 중 11번째 화면까지', href:'/card/make.html' }) },
 *     make:'/card/make.html', move:'/card/move.html', color:'#C8202F' })</script>
 *   edit = 고쳐 쓰기 주소(주소 · 결제 그대로 다시 저장하는 화면) · 결제 전이면 같은 주소로 가서 끝에 결제
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function toast(t) { var d = document.getElementById('lfmToast'); if (!d) { d = document.createElement('div'); d.id = 'lfmToast'; document.body.appendChild(d); } d.textContent = t; d.className = 'on'; clearTimeout(d._t); d._t = setTimeout(function () { d.className = ''; }, 2400); }
  function smsHref(t) { return (/iPhone|iPad|iPod/.test(navigator.userAgent) ? 'sms:&body=' : 'sms:?body=') + encodeURIComponent(t); }
  function copy(t) { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t).then(function () { toast('링크를 복사했어요. 원하는 곳에 붙여 넣어 보내세요'); }, function () { toast(t); }); } else { toast(t); } }
  function css(c) {
    if (document.getElementById('lfmCss')) { return; }
    var s = document.createElement('style'); s.id = 'lfmCss';
    s.textContent = ''
      + '.lfm{--mc:' + c + ';max-width:520px;margin:0 auto;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#2E3A46}'
      + '.lfm .lead{text-align:center;font-size:14.5px;line-height:1.6;color:#55606B;word-break:keep-all;margin:0 0 12px}'
      + '.lfm .res{display:block;text-decoration:none;border:1.5px solid #E6C17A;background:#FFFBF0;border-radius:14px;padding:12px 14px;margin:0 0 14px;color:#1E2A3A}'
      + '.lfm .res b{display:block;font-size:15.5px}.lfm .res span{font-size:13px;color:#55606B}.lfm .res i{float:right;font-style:normal;font-weight:800;color:var(--mc)}'
      + '.lfm .cd{display:flex;gap:12px;background:#fff;border:1px solid #E8E2D6;border-radius:16px;padding:12px;margin:0 0 12px;box-shadow:0 2px 8px rgba(30,42,58,.06)}'
      + '.lfm .pic{flex:0 0 78px;height:104px;border-radius:10px;background:#EEE8DC center/cover no-repeat}'
      + '.lfm .tx{flex:1;min-width:0}.lfm .tt{font-weight:800;font-size:16px;color:#1E2A3A;word-break:keep-all}.lfm .sb{font-size:13px;color:#55606B;margin-top:2px}'
      + '.lfm .st{font-size:12.5px;margin-top:6px;line-height:1.5;color:#55606B}.lfm .st b{display:inline-block;border-radius:8px;padding:1px 7px;font-size:12px;margin-right:4px}'
      + '.lfm .b-paid{background:#E4F2E6;color:#1F5A2B}.lfm .b-unpaid{background:#FDECEC;color:#B3242C}.lfm .b-free{background:#EEF1F5;color:#55606B}'
      + '.lfm .acts,.lfm .sh{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;margin-top:10px}.lfm .sh{display:none;margin-top:6px}.lfm .sh.on{display:grid}'
      + '.lfm .acts a,.lfm .acts button,.lfm .sh a,.lfm .sh button{display:block;text-align:center;border:0;border-radius:10px;padding:9px 2px;font:700 13px "Noto Sans KR",sans-serif;text-decoration:none;cursor:pointer;background:#F1EDE5;color:#1E2A3A}'
      + '.lfm .acts .v{background:var(--mc);color:#fff}.lfm .sh .k{background:#FEE500;color:#191919}.lfm .sh .m{background:#E4F2E6;color:#1F5A2B}.lfm .sh .l{background:#E8EEF6;color:#1E4A76}'
      + '.lfm .ft{display:flex;gap:8px;margin-top:6px}.lfm .ft a{flex:1;display:block;text-align:center;border-radius:12px;padding:14px 6px;font:700 15px "Noto Sans KR",sans-serif;text-decoration:none}'
      + '.lfm .ft .a{background:#1E4A76;color:#fff}.lfm .ft .b{background:#fff;color:#1E4A76;border:1.5px solid #C9D6E4}'
      + '#lfmToast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(30,42,58,.92);color:#fff;padding:10px 16px;border-radius:20px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfmToast.on{opacity:1}';
    document.head.appendChild(s);
  }
  function mount(id, o) {
    o = o || {}; var el = typeof id === 'string' ? document.getElementById(id) : id; if (!el) { return; }
    var what = o.what || '카드'; css(o.color || '#C8202F');
    el.innerHTML = '<div class="lfm"><p class="lead">이 휴대폰에서 만든 ' + esc(what) + '예요. 새로 만든 것이 위에 있어요.</p><div class="rs"></div><div class="ls"><p class="lead">불러오고 있어요…</p></div>'
      + '<div class="ft">' + (o.make ? '<a class="a" href="' + esc(o.make) + '">새 ' + esc(what) + ' 만들기</a>' : '') + (o.move ? '<a class="b" href="' + esc(o.move) + '">다른 기기로 옮기기</a>' : '') + '</div>'
      + (o.move ? '<p class="lead" style="margin-top:10px;font-size:13px">다른 휴대폰에서 만든 ' + esc(what) + '는 「다른 기기로 옮기기」로 가져오면 여기에 보여요.</p>' : '') + '</div>';
    var rs = el.querySelector('.rs'), ls = el.querySelector('.ls');
    try { if (typeof o.resume === 'function') { o.resume(function (r) { if (r && r.href) { rs.innerHTML = '<a class="res" href="' + esc(r.href) + '"><i>이어 만들기 ›</i><b>만들던 ' + esc(what) + '가 있어요</b><span>' + esc(r.text || '') + '</span></a>'; } }); } } catch (e) { }
    var K = {}; try { K = JSON.parse(localStorage.getItem(o.keys || '') || '{}') || {}; } catch (e) { K = {}; }
    var ids = Object.keys(K).reverse().slice(0, 40);
    if (!ids.length) { ls.innerHTML = '<p class="lead">이 휴대폰에서 만든 ' + esc(what) + '가 아직 없어요.</p>'; return; }
    ls.innerHTML = '';
    ids.forEach(function (cid) {
      var row = document.createElement('div'); row.className = 'cd'; row.innerHTML = '<div class="pic"></div><div class="tx"><div class="tt">불러오는 중…</div></div>'; ls.appendChild(row);
      Promise.resolve().then(function () { return o.load(cid, K[cid]); }).then(function (d) {
        if (!d) { row.style.display = 'none'; return; }
        var FREEC = (what === '카드' && window.LFRoute && LFRoute.decide('card', 'xmas').free);   /* 총괄-1219-42 D-15 무료 기간엔 「결제 전」 대신 「보내기 전」 */
        var badge = d.state === 'unpaid' ? '<b class="b-unpaid">' + (FREEC || d.gift ? '보내기 전' : '결제 전')   /* 선물로 만든 카드는 결제 말을 안 씀(대표 12/31 18:53) */ + '</b>' : d.state === 'paid' ? '<b class="b-paid">완성</b>' : '<b class="b-free">무료</b>';
        var msg = d.msg || d.url;
        row.innerHTML = '<div class="pic"' + (d.img ? ' style="background-image:url(\'' + esc(d.img) + '\')"' : '') + '></div><div class="tx"><div class="tt">' + esc(d.title || what) + '</div><div class="sb">' + esc(d.sub || '') + '</div><div class="st">' + badge + esc(d.note || '') + '</div>'
          + '<div class="acts"><a class="v" href="' + esc(d.url) + '">' + esc(what) + ' 보기</a>'
          + (d.state === 'unpaid' ? '<a href="' + esc(d.edit ? d.edit + (d.edit.indexOf('?') >= 0 ? '&' : '?') + 'pay=1' : d.url) + '">확인하고 보내기</a>' : '<button type="button" data-w="send">보내기</button>')
          + (d.edit ? '<a href="' + esc(d.edit) + '">수정</a>' : '') + '</div>'
          + '<div class="sh"><button type="button" class="k" data-w="kko">카카오톡</button><a class="m" href="' + esc(smsHref(msg)) + '">문자</a><button type="button" class="l" data-w="copy">링크 복사</button></div></div>';
        row.addEventListener('click', function (e) {
          var b = e.target.closest && e.target.closest('[data-w]'); if (!b) { return; } var w = b.getAttribute('data-w');
          if (w === 'send') { row.querySelector('.sh').classList.toggle('on'); }
          if (w === 'copy') { copy(msg); }
          if (w === 'kko') { if (typeof d.kakao === 'function') { try { d.kakao(); } catch (x) { copy(msg); } } else { copy(msg); toast('링크를 복사했어요. 카카오톡 대화방에 붙여 넣어 보내세요'); } }
        });
      }, function () { row.querySelector('.tt').textContent = '불러오지 못했어요'; });
    });
  }
  window.LFMine = { mount: mount };
})();
