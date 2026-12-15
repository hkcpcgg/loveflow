/* 사랑흐름 공통 부품 · 완성 뒤 「보내기」 상자 (lf/done.js)
 * ★ 현재 버전 ▶ lf/done.js · v0.7 · 2026-12-15 · 상품 공사 · [대표 18:09 · 총괄-1215-53 ②] 카드일 때만 「선물권도 함께 보내 보세요」 칸(card/gift-share.js) · [무손] 그 밖 v0.6 전부
 * (이전) lf/done.js · v0.6 · 2026-12-15 01:40 · 총괄 · 상품-1215-06 ② · ⑧ ⑴ PC 에서는 문자 단추 뺌(휴대폰만) · 실수 23 「한 장」 걷음 · [무손] v0.5 전부
 * (이전) lf/done.js · v0.5 · 2026-12-05 · [대표 13:47 「최대한 깔끔하게 · 치렁치렁하면 스팸으로 안다」] 복사는 주소 한 줄만 · 안내 「카카오톡은 노란 단추로 = 카드 한 장 · 문자 · 메일 · 밴드는 주소 복사 뒤 붙여 넣기」
 * (이전) lf/done.js · v0.4 · 2026-12-05 · [대표 10:50 「카카오톡 · 문자 · 메일에 붙여 보내세요 · 주소 복사하기 있는 거지?」] 세 단추 아래 안내 한 줄 「카카오톡 · 문자 · 메일 · 밴드 어디든 붙여 넣어 보내세요」 + 주소 칸을 「주소 복사하기」 상자로(누르면 복사 · 어떤 상품이든 같음)
 * (이전) lf/done.js · v0.3 · 2026-12-03 14:05 · [대표 13시 54분 「만든 사람은 내 카드 보고 싶잖아」] mine:'주소' 를 주면 「내가 만든 ○○ 모두 보기 ›」(그 기기에서 만든 것 모음) · 그 밖 v0.2 그대로
 * (이전) lf/done.js · v0.2 · 2026-12-03 13:40 · noView:true 면 「내 ○○ 보기」를 감춤(그 카드 화면 안에 넣을 때 · 같은 곳 가는 단추 하나만) · 그 밖 v0.1 그대로
 * (이전) lf/done.js · v0.1 · 2026-12-03 · 상품 공사(④카드) 지음 · 대표님 12시 37분 · 12시 44분
 *   「카드가 완성됐어요. 마음을 전할 분들에게 보내드리세요 · 카카오톡 · 문자 · 링크 안내」
 *   「만든 사람은 어디서 확인해? 두 가지 경로」 「공통 부품으로 만들어 7개 상품에 똑같이 들어가게 · 총괄께 드려 승인 뒤 일괄로」
 *
 * 차례(바꾸지 않음):
 *   ① 큰 말: 「○○이(가) 완성됐어요」  ② 작은 말: 「마음을 전할 분들에게 보내드리세요」
 *   ③ 보내기 단추 셋: 카카오톡 · 문자 · 링크 복사 (한 줄 · 같은 크기)
 *   ④ 주소 한 줄(눌러도 복사)
 *   ⑤ 만든 분 확인: 「내 ○○ 보기(받는 분이 보는 화면 그대로)」 · 「다른 기기로 옮기기 ›」
 *   ⑥ 아래 한 줄: 다음 상품 권하기(있을 때만)
 *   값 · 결제 말은 넣지 않음
 *
 * 쓰는 법 — 각 방은 데이터만 채움:
 *   <div id="lfDone"></div>
 *   <script src="/lf/done.js?v=1"></script>
 *   <script>LFDone.mount('lfDone',{
 *     what:'카드',                         // 상품 이름(「카드가 완성됐어요」 · 「내 카드 보기」)
 *     url:'https://www.loveflow.ai.kr/card/?c=…',
 *     msg:'다복 손님 여러분, 마음 카드가 도착했어요.',  // 문자 · 복사 때 주소 앞에 붙는 말
 *     kakao:function(url){ … },            // 각 방 카톡 보내기(없으면 단추가 「복사 뒤 카톡 열기」 안내)
 *     move:'/card/move.html',              // 다른 기기로 옮기기(없으면 숨김)
 *     mine:'/card/mine.html',              // 내가 만든 ○○ 모두 보기(없으면 숨김) · noView:true 면 「내 ○○ 보기」 감춤
 *     next:{text:'새해 · 설 인사도 같은 곳에서 만들 수 있어요',label:'다른 것도 만들기 ›',href:'/use/'},
 *     color:'#C8202F', onSend:function(way){ … } })</script>
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function josa(w, a, b) { var c = (w || '').charCodeAt((w || '').length - 1); if (c < 0xAC00 || c > 0xD7A3) return w + a; return w + (((c - 0xAC00) % 28) ? a : b); }
  function toast(t) {
    var d = document.getElementById('lfdToast'); if (!d) { d = document.createElement('div'); d.id = 'lfdToast'; document.body.appendChild(d); }
    d.textContent = t; d.className = 'on'; clearTimeout(d._t); d._t = setTimeout(function () { d.className = ''; }, 2200);
  }
  var MOB = /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent);
  function smsHref(t) { return (/iPhone|iPad|iPod/.test(navigator.userAgent) ? 'sms:&body=' : 'sms:?body=') + encodeURIComponent(t); }
  function copy(t, ok) {
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, function () { toast(t); });
    else { try { var x = document.createElement('textarea'); x.value = t; document.body.appendChild(x); x.select(); document.execCommand('copy'); x.remove(); ok(); } catch (e) { toast(t); } }
  }
  function css(c) {
    if (document.getElementById('lfdCss')) return;
    var s = document.createElement('style'); s.id = 'lfdCss';
    s.textContent = ''
      + '.lfd{--dc:' + c + ';border:1.5px solid #E6C17A;background:#FFFBF0;border-radius:16px;padding:18px 14px 14px;margin:6px 0 10px;text-align:center;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#2E3A46}'
      + '.lfd .ok{font-size:30px;line-height:1}'
      + '.lfd h3{font-family:"Gowun Batang",serif;font-size:20px;margin:8px 0 4px;color:#1E2A3A;word-break:keep-all}'
      + '.lfd .sub{font-size:14.5px;color:#55606B;margin:0 0 14px;word-break:keep-all}'
      + '.lfd .ways{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}'
      + '.lfd .ways a,.lfd .ways button{display:flex;flex-direction:column;align-items:center;gap:4px;border:0;border-radius:14px;padding:12px 4px;font:inherit;font-weight:800;font-size:14px;text-decoration:none;cursor:pointer;background:#F1EDE5;color:#1E2A3A}'
      + '.lfd .ways i{font-style:normal;font-size:22px;line-height:1}'
      + '.lfd .ways .k{background:#FEE500;color:#191919}.lfd .ways .m{background:#E4F2E6;color:#1F5A2B}.lfd .ways .l{background:#E8EEF6;color:#1E4A76}'
      + '.lfd .how{margin:12px 0 0;font-size:13.5px;line-height:1.6;color:#3A4450;word-break:keep-all}.lfd .how b{color:#1D2433}'
      + '.lfd .u{margin:10px 0 0;display:flex;align-items:center;gap:8px;border:1.5px dashed #C9C2B4;border-radius:12px;padding:10px 12px;background:#FBF9F4;cursor:pointer;text-align:left}.lfd .u span{flex:1;min-width:0;font-size:12px;color:#6A737D;word-break:break-all}.lfd .u b{flex:none;font-size:13px;color:#1E4A76;white-space:nowrap}'
      + '.lfd .mine{margin-top:14px;padding-top:12px;border-top:1px dashed #E2D3B0}'
      + '.lfd .mine .lb{font-size:12.5px;color:#8A8F96;margin:0 0 8px}'
      + '.lfd .mine a.v{display:block;border-radius:12px;padding:12px;background:#fff;border:1.5px solid var(--dc);color:var(--dc);font-weight:800;font-size:14.5px;text-decoration:none}'
      + '.lfd .mine small{display:block;font-weight:500;font-size:12px;color:#8A8F96;margin-top:2px}'
      + '.lfd .mine a.mv{display:inline-block;margin-top:10px;font-size:13px;color:#1E4A76;font-weight:700;text-decoration:none}'
      + '.lfdn{margin-top:14px;font-size:13.5px;color:#55606B;text-align:center}.lfdn a{color:#1E4A76;font-weight:800}'
      + '#lfdToast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(30,42,58,.92);color:#fff;padding:10px 16px;border-radius:20px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none;z-index:99999}#lfdToast.on{opacity:1}';
    document.head.appendChild(s);
  }
  function mount(id, o) {
    o = o || {}; var el = typeof id === 'string' ? document.getElementById(id) : id; if (!el) return;
    var what = o.what || '카드', url = o.url || '', txt = url;   /* v0.5 복사는 주소 한 줄만(붙여 넣으면 카톡이 미리 보기 카드를 붙여 줌 · 글 말풍선 + 주소 + 카드 셋이 치렁치렁 → 스팸처럼 보임 · 대표 12/5 13:47) · 문자는 smsHref 가 따로 인사 + 주소 */
    css(o.color || '#C8202F');
    el.innerHTML = '<div class="lfd">'
      + '<div class="ok">🎉</div>'
      + '<h3>' + esc(josa(what, '이', '가')) + ' 완성됐어요</h3>'
      + '<p class="sub">마음을 전할 분들에게 보내드리세요</p>'
      + '<div class="ways">'
      + '<button type="button" class="k" data-w="kko"><i>💬</i>카카오톡</button>'
      + (MOB ? '<a class="m" data-w="sms" href="' + esc(smsHref(txt)) + '"><i>✉️</i>문자</a>' : '')   /* ★v0.6 PC 에는 문자 앱이 없어 앱 고르기 창만 뜸 → 휴대폰에서만 */
      + '<button type="button" class="l" data-w="copy"><i>🔗</i>링크 복사</button>'
      + '</div>'
      + '<p class="how"><b>💬 카카오톡은 노란 단추로</b> 보내면 카드로 깔끔하게 가요<br>문자 · 메일 · 밴드는 <b>📋 주소 복사</b> 뒤 붙여 넣기</p>'
      + '<div class="u" data-w="copy"><span>' + esc(url) + '</span><b>📋 주소 복사하기</b></div>'
      + '<div class="mine"><p class="lb">' + (o.noView ? '만드신 분께만 보여요' : '만드신 분 확인용') + '</p>'
      + (o.noView ? '' : '<a class="v" href="' + esc(url) + '" target="_blank" rel="noopener">내 ' + esc(what) + ' 보기<small>받는 분이 보는 화면 그대로예요</small></a>')
      + (o.mine ? '<a class="mv" href="' + esc(o.mine) + '" style="display:block">내가 만든 ' + esc(what) + ' 모두 보기 ›</a>' : '')
      + (o.move ? '<a class="mv" href="' + esc(o.move) + '">다른 기기로 옮기기 ›</a>' : '')
      + '</div></div>'
      + (o.next ? '<p class="lfdn">' + esc(o.next.text || '') + '<br><a href="' + esc(o.next.href) + '">' + esc(o.next.label || '다른 것도 만들기 ›') + '</a></p>' : '');
    /* ★ 261215 대표 18:09 · 총괄-1215-53 ② 카드일 때만 「선물권도 함께 보내 보세요」 칸(card/gift-share.js · 12월 25일 밤 12시 뒤 저절로 안 보임) */
    if (what === '카드') {
      var gput = function () { if (window.LFGift && LFGift.on() && !el.querySelector('.lfg-box')) { el.appendChild(LFGift.box('done')); } };
      if (window.LFGift) { gput(); } else { var gs = document.createElement('script'); gs.src = '/card/gift-share.js?v=1'; gs.onload = gput; document.head.appendChild(gs); }
    }
    Array.prototype.forEach.call(el.querySelectorAll('[data-w]'), function (b) {
      b.addEventListener('click', function () {
        var w = b.getAttribute('data-w');
        if (w === 'copy') copy(txt, function () { toast('주소를 복사했어요. 붙여 넣으면 카드 미리 보기가 함께 나와요'); });
        if (w === 'kko') {
          if (typeof o.kakao === 'function') { try { o.kakao(url); } catch (e) { toast('카카오톡을 열지 못했어요. 링크 복사로 보내 주세요'); } }
          else copy(txt, function () { toast('링크를 복사했어요. 카카오톡 대화방에 붙여 넣어 보내세요'); });
        }
        try { o.onSend && o.onSend(w); } catch (e) { }
      });
    });
  }
  window.LFDone = { mount: mount, smsHref: smsHref };
})();
