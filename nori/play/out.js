/* ★ 현재 버전 ▶ nori/play/out.js · v1.1 · 270101 · 3번 놀이창 · [총괄-0101-05 ⑤] 골목 놀이에서 놀이판으로 나가는 길
   「‹ 놀이판」과 끝 화면의 「놀이판으로」 = 놀이 자리를 놀이판으로 바꿔 놓고 감 → 놀이판에서 「‹」나 휴대폰 뒤로를 눌러도 하던 놀이로 다시 안 돌아옴
   이 놀이가 창의 첫 화면이면(대화방 링크로 바로 엶) 그것을 놀이판에 알림 → 놀이판의 「‹」가 메인으로 감(앞 화면이 없어 먹통이 되던 것 · gift.js 가 받음)
   가게 번호(?c=)가 있으면 그 가게 놀이판으로 · 놀이판 안(놀이 창)에서 열린 것은 card.js 가 맡아 여기서는 아무것도 안 함
   시험: node std/check/nori-back.js */
(function () {
  if (window.NORI_A || location.protocol === 'about:') { return; }
  var c = (location.search.match(/[?&]c=([^&#]+)/) || [])[1], to = '/nori/' + (c ? '?c=' + c : '');
  var first = false; try { first = history.length === 1 || !!(history.state && history.state.noriFirst); if (first) { history.replaceState({ noriFirst: 1 }, ''); } } catch (x) { }
  [].forEach.call(document.querySelectorAll('a[href="/nori/"]'), function (a) {
    a.href = to;
    a.addEventListener('click', function (e) { if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) { return; } e.preventDefault(); try { if (first) { sessionStorage.setItem('nori-first', '1'); } } catch (x) { } location.replace(to); });
  });
})();
