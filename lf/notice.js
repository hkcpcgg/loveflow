/* 사랑흐름 공통 부품 · 선물 알림 보내기 (lf/notice.js)
 * v0.1 · 2026-12-13 · 총괄 · 글 셋 = 판매 · 마케팅 마케-1213-04 ③ · 대표 결정 261213 09:39 (가)(나) · 표준 v2.1 6장
 *   선물한 분 · 보낸 분이 받는 분께 「선물이 도착했어요」 알림을 직접 보냄. 사랑흐름은 열어 봤는지 확인하지 않음.
 *   새로 짓지 않음: 카카오톡 보내기 = 공통 틀(frame.js)이 쓰는 카카오 SDK · 앱 키 그대로 · 문자 = 휴대폰 문자 앱 · 그 밖 = 휴대폰 기본 공유 창 · 복사
 * 쓰는 법(각 방):
 *   <script src="https://www.loveflow.ai.kr/lf/notice.js?v=1" defer></script>
 *   LFNotice.open({ url: '받는 분이 열 주소', from: '보내는 분 이름', to: '받는 분 이름(없어도 됨)', what: '선물' })
 *   what 예: 선물 · 마음 카드 · 마음 여행지도 · 편지 · 명함
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  if (window.LFNotice) { return; }
  var KEY = '0c7493c2a8668712a43ccb9cf17387c8';
  function esc(t) { return String(t == null ? '' : t).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function msgs(o) {
    var f = o.from || '', t = o.to || '', w = o.what || '선물';
    return [
      (f ? f + '님이 ' : '') + '마음을 담아 ' + w + '을(를) 보냈어요. 아래를 눌러 열어 보세요.',
      (t ? t + '님, ' : '') + '작은 ' + w + ' 하나 보내요. 시간 날 때 천천히 열어 보세요.' + (f ? ' ' + f + ' 드림' : '')
    ].map(function (s) { return s.replace(/이\(가\)/, /[가-힣]$/.test(w) && (w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? '이' : '가').replace(/을\(를\)/, /[가-힣]$/.test(w) && (w.charCodeAt(w.length - 1) - 0xAC00) % 28 ? '을' : '를'); });
  }
  function css() {
    if (document.getElementById('lfnCss')) { return; }
    var s = document.createElement('style'); s.id = 'lfnCss';
    s.textContent = '.lfn-dim{position:fixed;inset:0;background:rgba(14,26,40,.45);z-index:9998;opacity:0;transition:opacity .2s}.lfn-dim.on{opacity:1}'
      + '.lfn{position:fixed;left:0;right:0;bottom:0;z-index:9999;background:#fff;border-radius:18px 18px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom));max-height:86vh;overflow:auto;transform:translateY(100%);transition:transform .22s;font:15px/1.55 "Noto Sans KR",-apple-system,sans-serif;color:#222}.lfn.on{transform:none}'
      + '.lfn h3{margin:0 0 4px;font-size:17px;color:#1E4A76}.lfn .s{margin:0 0 12px;font-size:13px;color:#6B7580}'
      + '.lfn label{display:block;border:1.5px solid #E4DED3;border-radius:12px;padding:11px 12px 11px 38px;margin:0 0 8px;position:relative;cursor:pointer;word-break:keep-all}.lfn label input{position:absolute;left:12px;top:14px}.lfn label.on{border-color:#1E4A76;background:#F4F7FB}'
      + '.lfn textarea{width:100%;box-sizing:border-box;min-height:70px;border:1px solid #D8D0C2;border-radius:10px;padding:9px;font:inherit;font-size:14.5px;margin-top:6px;display:none}.lfn label.on textarea{display:block}'
      + '.lfn .bt{display:flex;flex-direction:column;gap:8px;margin-top:12px}.lfn .bt button{padding:14px;border-radius:12px;font:inherit;font-weight:800;font-size:15.5px;border:0;cursor:pointer}'
      + '.lfn .kk{background:#FEE500;color:#191919}.lfn .sm{background:#1E4A76;color:#fff}.lfn .cp{background:#fff;color:#1E4A76;border:1.5px solid #1E4A76!important}.lfn .x{position:absolute;right:12px;top:10px;border:0;background:none;font-size:22px;color:#8A94A0;cursor:pointer}'
      + '.lfn .n{margin:10px 0 0;font-size:12px;color:#8A94A0;text-align:center}';
    document.head.appendChild(s);
  }
  function kakao(text, url, done) {
    function send() { try { if (!Kakao.isInitialized()) { Kakao.init(KEY); } Kakao.Share.sendDefault({ objectType: 'text', text: text, link: { mobileWebUrl: url, webUrl: url }, buttonTitle: '열어 보기' }); done(true); } catch (e) { done(false); } }
    if (window.Kakao && window.Kakao.Share) { send(); return; }
    var s = document.createElement('script'), ok = 0; s.src = 'https://t1.kakaocdn.net/kakao_js_sdk/2.7.4/kakao.min.js';
    s.onload = function () { if (ok) { return; } ok = 1; if (window.Kakao && window.Kakao.Share) { send(); } else { done(false); } };
    s.onerror = function () { if (!ok) { ok = 1; done(false); } }; setTimeout(function () { if (!ok) { ok = 1; done(false); } }, 5000);
    document.head.appendChild(s);
  }
  function copy(t) { try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(t); return true; } } catch (e) { } try { var a = document.createElement('textarea'); a.value = t; document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); return true; } catch (e2) { return false; } }
  function open(o) {
    o = o || {}; var url = o.url || location.href, M = msgs(o); css();
    var d = document.createElement('div'); d.className = 'lfn-dim';
    var b = document.createElement('div'); b.className = 'lfn'; b.setAttribute('role', 'dialog');
    b.innerHTML = '<button class="x" aria-label="닫기">×</button><h3>' + esc(o.what || '선물') + ' 알림 보내기</h3><p class="s">받는 분께 보낼 글을 골라 주세요. 글 아래에 주소가 함께 가요.</p>'
      + M.map(function (m, i) { return '<label' + (i ? '' : ' class="on"') + '><input type="radio" name="lfn" value="' + i + '"' + (i ? '' : ' checked') + '>' + esc(m) + '</label>'; }).join('')
      + '<label><input type="radio" name="lfn" value="w">직접 쓰기<textarea placeholder="받는 분께 한마디 적어 주세요"></textarea></label>'
      + '<div class="bt"><button class="kk">카카오톡으로 보내기</button><button class="sm">문자로 보내기</button><button class="cp">글과 주소 복사</button></div>'
      + '<p class="n">받는 분이 열어 봤는지는 사랑흐름이 따로 확인하지 않아요.</p>';
    document.body.appendChild(d); document.body.appendChild(b);
    requestAnimationFrame(function () { d.classList.add('on'); b.classList.add('on'); });
    function txt() { var v = (b.querySelector('input[name=lfn]:checked') || {}).value; if (v === 'w') { return (b.querySelector('textarea').value || '').trim() || M[0]; } return M[+v || 0]; }
    [].forEach.call(b.querySelectorAll('input[name=lfn]'), function (r) { r.onchange = function () { [].forEach.call(b.querySelectorAll('label'), function (l) { l.classList.toggle('on', l.contains(r) && r.checked); }); if (r.value === 'w') { b.querySelector('textarea').focus(); } }; });
    function close() { b.classList.remove('on'); d.classList.remove('on'); setTimeout(function () { b.remove(); d.remove(); }, 230); }
    b.querySelector('.x').onclick = close; d.onclick = close;
    b.querySelector('.kk').onclick = function () { var t = txt(); kakao(t, url, function (ok) { if (!ok) { if (navigator.share) { navigator.share({ text: t, url: url })['catch'](function () { }); } else { copy(t + '\n' + url); alert('글과 주소를 복사했어요. 카카오톡에 붙여 넣어 보내 주세요.'); } } }); };
    b.querySelector('.sm').onclick = function () { var t = txt() + '\n' + url, ios = /iPhone|iPad|iPod/i.test(navigator.userAgent); location.href = 'sms:' + (ios ? '&' : '?') + 'body=' + encodeURIComponent(t); };
    b.querySelector('.cp').onclick = function () { if (copy(txt() + '\n' + url)) { this.textContent = '복사했어요'; } };
  }
  window.LFNotice = { open: open, msgs: msgs, ver: '0.1' };
})();
