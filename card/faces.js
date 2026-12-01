/* ★ 현재 버전 ▶ card/faces.js · v1 · 261201 · 사랑흐름 마음 카드 · 「내 얼굴 넣기」 크리스마스 그림 열둘 + 모던 둘(대표 16시 33분 · 16시 39분 · 17시 18분 OK 「시안 오늘대로 · 얼굴 테두리 없이 부드럽게」) · 시안 claude.ai/artifact/FcHYHufkoC2dbjdCMqev61 · 대표 16시 33분 「풍성하고 재밌게 · 산타 · 루돌프 코 · 눈사람 · 사슴 얼굴에 내 얼굴 · 금빛 선물 보따리 · 김이 모락모락 커피」
   모두 사랑흐름이 직접 그린 그림(SVG) · 움직임: 눈 내림 · 김 · 반짝 · 루돌프 코 깜빡 · 불꽃
   FACES[i].svg(얼굴 그림 주소 또는 '') → SVG 글 */
(function () {
  var N = 0;
  function F(cx, cy, r, img, id, ring) {   /* 얼굴 자리 — 동그랗게 잘라 넣음 */
    var c = '<radialGradient id="fg' + id + '"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="fc' + id + '" maskContentUnits="userSpaceOnUse"><circle cx="' + cx + '" cy="' + cy + '" r="' + r * 1.08 + '" fill="url(#fg' + id + ')"/></mask>';   /* 테두리 없이 가장자리를 부드럽게(대표 17시 18분) */
    var inner = img
      ? '<image href="' + img + '" x="' + (cx - r * 1.08) + '" y="' + (cy - r * 1.08) + '" width="' + (2.16 * r) + '" height="' + (2.16 * r) + '" preserveAspectRatio="xMidYMid slice" mask="url(#fc' + id + ')"/>'
      : '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#F6E3D3"/><circle cx="' + (cx - r * .32) + '" cy="' + (cy - r * .12) + '" r="' + r * .08 + '" fill="#5A3A2A"/><circle cx="' + (cx + r * .32) + '" cy="' + (cy - r * .12) + '" r="' + r * .08 + '" fill="#5A3A2A"/><path d="M' + (cx - r * .35) + ' ' + (cy + r * .25) + 'q' + r * .35 + ' ' + r * .3 + ' ' + r * .7 + ' 0" stroke="#B3242C" stroke-width="' + r * .08 + '" fill="none" stroke-linecap="round"/><text x="' + cx + '" y="' + (cy + r * .72) + '" text-anchor="middle" font-size="' + r * .22 + '" fill="#8A6A5A" font-family="sans-serif">내 얼굴</text>';
    return '<defs>' + c + '</defs>' + inner;   /* 테두리 걷음 */
  }
  function snow(n, w, h, big) {
    var s = '';
    for (var i = 0; i < n; i++) {
      var x = (i * 97 + 13) % w, r = big ? 1.5 + (i % 4) : 1 + (i % 3) * .8, d = 5 + (i % 7), dl = -((i * 1.7) % d);
      s += '<circle class="sn" cx="' + x + '" cy="-10" r="' + r + '" fill="#fff" opacity="' + (.6 + (i % 4) * .1) + '" style="animation-duration:' + d + 's;animation-delay:' + dl.toFixed(1) + 's"/>';
    }
    return '<g>' + s + '</g>';
  }
  function gift(x, y, w, h, c, rb, id) {   /* 선물 상자(입체 · 뚜껑 · 리본 · 큰 나비 매듭) · c = 'gold' 이면 금빛 */
    var fill = c === 'gold' ? 'url(#gd' + id + ')' : c, sh = 'rgba(0,0,0,.18)', lid = h * .2, bw = Math.max(w * .13, 4);
    var bx = x + w / 2, by = y - lid * .2, L = w * .34;
    return '<g><ellipse cx="' + (x + w / 2) + '" cy="' + (y + h + 2) + '" rx="' + w * .55 + '" ry="' + h * .07 + '" fill="rgba(0,0,0,.22)"/>'
      + '<rect x="' + x + '" y="' + (y + lid * .6) + '" width="' + w + '" height="' + (h - lid * .6) + '" rx="2" fill="' + fill + '"/><rect x="' + (x + w * .78) + '" y="' + (y + lid * .6) + '" width="' + w * .22 + '" height="' + (h - lid * .6) + '" fill="' + sh + '"/>'
      + '<rect x="' + (x - w * .05) + '" y="' + y + '" width="' + w * 1.1 + '" height="' + lid + '" rx="2" fill="' + fill + '"/><rect x="' + (x - w * .05) + '" y="' + (y + lid * .75) + '" width="' + w * 1.1 + '" height="' + lid * .25 + '" fill="' + sh + '"/>'
      + '<rect x="' + (bx - bw / 2) + '" y="' + y + '" width="' + bw + '" height="' + h + '" fill="' + rb + '"/>'
      + '<path d="M' + bx + ' ' + by + 'C' + (bx - L) + ' ' + (by - L * 1.1) + ' ' + (bx - L * 1.3) + ' ' + (by + L * .15) + ' ' + bx + ' ' + by + 'z" fill="' + rb + '"/><path d="M' + bx + ' ' + by + 'C' + (bx + L) + ' ' + (by - L * 1.1) + ' ' + (bx + L * 1.3) + ' ' + (by + L * .15) + ' ' + bx + ' ' + by + 'z" fill="' + rb + '"/>'
      + '<path d="M' + bx + ' ' + by + 'l-' + L * .5 + ' ' + L * .7 + 'M' + bx + ' ' + by + 'l' + L * .5 + ' ' + L * .7 + '" stroke="' + rb + '" stroke-width="' + bw * .6 + '" stroke-linecap="round"/><circle cx="' + bx + '" cy="' + by + '" r="' + bw * .55 + '" fill="' + rb + '"/>'
      + (c === 'gold' ? '<path class="tw" d="M' + (x + w * .22) + ' ' + (y + h * .45) + 'l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>' : '<circle cx="' + (x + w * .2) + '" cy="' + (y + h * .55) + '" r="' + w * .05 + '" fill="rgba(255,255,255,.5)"/><circle cx="' + (x + w * .62) + '" cy="' + (y + h * .8) + '" r="' + w * .05 + '" fill="rgba(255,255,255,.5)"/>') + '</g>';
  }
  function pile(x, y, s, id) {   /* 선물 더미 — 금빛 · 빨강 · 초록 · 흰 상자 여섯 */
    var G = [[0, 40, 62, 50, 'gold', '#C8202F'], [56, 46, 54, 44, '#C8202F', '#E6B84A'], [104, 36, 60, 54, 'gold', '#1F7A43'], [24, 2, 46, 40, '#1F7A43', '#E6B84A'], [74, 8, 42, 38, 'gold', '#fff'], [118, 4, 36, 32, '#fff', '#C8202F']];
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + G.map(function (g) { return gift(g[0], g[1], g[2], g[3], g[4], g[5], id); }).join('') + '</g>';
  }
  function golddef(id) { return '<defs><linearGradient id="gd' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".45" stop-color="#E6B84A"/><stop offset=".55" stop-color="#C9952B"/><stop offset="1" stop-color="#F5D27A"/></linearGradient></defs>'; }
  function hat(cx, cy, r) {   /* 산타 모자 — 얼굴 위 */
    return '<path d="M' + (cx - r * 1.05) + ' ' + (cy - r * .55) + 'Q' + (cx - r * .2) + ' ' + (cy - r * 2.3) + ' ' + (cx + r * 1.4) + ' ' + (cy - r * 1.55) + 'L' + (cx + r * 1.05) + ' ' + (cy - r * .55) + 'z" fill="#C8202F"/>'
      + '<rect x="' + (cx - r * 1.2) + '" y="' + (cy - r * .8) + '" width="' + r * 2.4 + '" height="' + r * .42 + '" rx="' + r * .21 + '" fill="#fff"/><circle cx="' + (cx + r * 1.45) + '" cy="' + (cy - r * 1.5) + '" r="' + r * .26 + '" fill="#fff"/>';
  }
  function beard(cx, cy, r) {
    return '<path d="M' + (cx - r * 1.05) + ' ' + (cy + r * .05) + 'Q' + (cx - r * 1.15) + ' ' + (cy + r * 1.9) + ' ' + cx + ' ' + (cy + r * 2.05) + 'Q' + (cx + r * 1.15) + ' ' + (cy + r * 1.9) + ' ' + (cx + r * 1.05) + ' ' + (cy + r * .05) + 'Q' + (cx + r * .7) + ' ' + (cy + r * 1.05) + ' ' + cx + ' ' + (cy + r * 1.05) + 'Q' + (cx - r * .7) + ' ' + (cy + r * 1.05) + ' ' + (cx - r * 1.05) + ' ' + (cy + r * .05) + 'z" fill="#fff"/>'
      + '<path d="M' + (cx - r * .42) + ' ' + (cy + r * .62) + 'q' + r * .42 + ' -' + r * .22 + ' ' + r * .84 + ' 0" stroke="#fff" stroke-width="' + r * .2 + '" fill="none" stroke-linecap="round"/>';
  }
  function nose(cx, cy, r) { return '<circle class="nose" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#E3172B"/><circle cx="' + (cx - r * .3) + '" cy="' + (cy - r * .3) + '" r="' + r * .28 + '" fill="#fff" opacity=".8"/>'; }
  function antlers(cx, cy, r) {
    var a = 'stroke="#7A4A22" stroke-width="' + r * .16 + '" stroke-linecap="round" fill="none"';
    return '<path d="M' + (cx - r * .55) + ' ' + (cy - r * .8) + 'q-' + r * .3 + ' -' + r * .8 + ' -' + r * .9 + ' -' + r * 1.2 + 'M' + (cx - r * 1.05) + ' ' + (cy - r * 1.55) + 'l-' + r * .45 + ' ' + r * .2 + 'M' + (cx - r * .95) + ' ' + (cy - r * 1.8) + 'l' + r * .05 + ' -' + r * .45 + '" ' + a + '/>'
      + '<path d="M' + (cx + r * .55) + ' ' + (cy - r * .8) + 'q' + r * .3 + ' -' + r * .8 + ' ' + r * .9 + ' -' + r * 1.2 + 'M' + (cx + r * 1.05) + ' ' + (cy - r * 1.55) + 'l' + r * .45 + ' ' + r * .2 + 'M' + (cx + r * .95) + ' ' + (cy - r * 1.8) + 'l-' + r * .05 + ' -' + r * .45 + '" ' + a + '/>'
      + '<ellipse cx="' + (cx - r * 1.05) + '" cy="' + (cy - r * .35) + '" rx="' + r * .38 + '" ry="' + r * .18 + '" transform="rotate(-25 ' + (cx - r * 1.05) + ' ' + (cy - r * .35) + ')" fill="#9A6234"/><ellipse cx="' + (cx + r * 1.05) + '" cy="' + (cy - r * .35) + '" rx="' + r * .38 + '" ry="' + r * .18 + '" transform="rotate(25 ' + (cx + r * 1.05) + ' ' + (cy - r * .35) + ')" fill="#9A6234"/>';
  }
  function deer(x, y, s) {   /* 웃는 사슴 한 마리(작게) */
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><ellipse cx="0" cy="30" rx="34" ry="18" fill="#A8693A"/><rect x="-24" y="38" width="6" height="26" fill="#8A5530"/><rect x="18" y="38" width="6" height="26" fill="#8A5530"/>'
      + '<path d="M26 22l10-22 12 4-6 22z" fill="#A8693A"/><circle cx="44" cy="-4" r="13" fill="#A8693A"/><path d="M38-14q-6-14-14-16M50-14q4-14 12-16" stroke="#6B4423" stroke-width="3" fill="none" stroke-linecap="round"/>'
      + '<circle cx="48" cy="-7" r="2" fill="#2A1A10"/><path d="M40 2q6 4 10 0" stroke="#2A1A10" stroke-width="1.6" fill="none"/><circle class="nose" cx="56" cy="-2" r="4.5" fill="#E3172B"/><path d="M20 26l14 0" stroke="#C8202F" stroke-width="4"/><circle cx="27" cy="31" r="3" fill="#E6B84A"/></g>';
  }
  function steam(x, y, h) {
    return '<g fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".85"><path class="st" d="M' + x + ' ' + y + 'c-10 -' + h * .25 + ' 10 -' + h * .5 + ' 0 -' + h * .75 + 's10 -' + h * .25 + ' 0 -' + h * .4 + '"/><path class="st st2" d="M' + (x + 22) + ' ' + y + 'c-10 -' + h * .25 + ' 10 -' + h * .5 + ' 0 -' + h * .75 + 's10 -' + h * .25 + ' 0 -' + h * .4 + '"/><path class="st st3" d="M' + (x - 22) + ' ' + y + 'c-10 -' + h * .25 + ' 10 -' + h * .5 + ' 0 -' + h * .7 + '"/></g>';
  }
  function tree(x, y, s, id) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 0l-40 56h18l-34 46h22l-30 40h128l-30-40h22l-34-46h18z" fill="#1F7A43"/><rect x="-8" y="142" width="16" height="16" fill="#7A4A22"/>'
      + '<g><circle class="tw" cx="-12" cy="44" r="5" fill="#E3172B"/><circle class="tw2" cx="14" cy="70" r="5" fill="url(#gd' + id + ')"/><circle class="tw" cx="-24" cy="100" r="5" fill="#fff"/><circle class="tw2" cx="20" cy="118" r="5" fill="#E3172B"/><circle class="tw" cx="-2" cy="128" r="5" fill="url(#gd' + id + ')"/></g></g>';
  }
  function bokeh(n, col) { var o = ''; for (var i = 0; i < n; i++) { o += '<circle class="' + (i % 2 ? 'tw' : 'tw2') + '" cx="' + ((i * 71 + 20) % 300) + '" cy="' + ((i * 47 + 30) % 260) + '" r="' + (8 + (i % 4) * 6) + '" fill="' + col + '" opacity="' + (.12 + (i % 3) * .06) + '"/>'; } return o; }
  function title(y, c1, c2) { return '<text x="150" y="' + y + '" text-anchor="middle" font-size="27" font-weight="800" font-style="italic" fill="' + c1 + '" font-family="Georgia,serif" stroke="#fff" stroke-width="1.2" paint-order="stroke">Merry Christmas</text><text x="150" y="' + (y + 24) + '" text-anchor="middle" font-size="17" font-weight="700" font-style="italic" fill="' + c2 + '" font-family="Georgia,serif">&amp; Happy New Year 2027</text>'; }
  function star(x, y, r, fill) { var p = ''; for (var i = 0; i < 10; i++) { var a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * .45 : r; p += (i ? 'L' : 'M') + (x + rr * Math.cos(a)).toFixed(1) + ' ' + (y + rr * Math.sin(a)).toFixed(1); } return '<path class="tw" d="' + p + 'z" fill="' + fill + '"/>'; }
  function wrap(bg, body) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 400" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">' + bg + body + '</svg>'; }

  var FACES = [
    { k: 'f-santa', n: '내가 산타', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#B3121F"/>' + golddef(id) + bokeh(14, '#FFE9A8') + '<circle cx="150" cy="420" r="230" fill="#8E0E18"/>',
      '<path d="M40 400q0-120 110-130q110 10 110 130z" fill="#C8202F"/><rect x="60" y="345" width="180" height="22" fill="#2A1A10"/><rect x="138" y="341" width="24" height="30" rx="3" fill="url(#gd' + id + ')"/>'
      + F(150, 200, 54, im, id) + beard(150, 246, 50) + hat(150, 200, 54)
      + pile(-12, 300, .62, id) + pile(200, 296, .62, id)
      + snow(26, 300, 400, 1) + title(46, '#FFE9A8', '#FFE9A8')); } },
    { k: 'f-rudolph', n: '내가 루돌프', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#14213D"/>' + golddef(id) + '<circle cx="250" cy="60" r="34" fill="#F6E7B8"/>',
      snow(30, 300, 400) + antlers(150, 210, 60) + F(150, 210, 60, im, id, '#A8693A') + nose(150, 228, 15)
      + '<path d="M90 300q60 40 120 0" stroke="#C8202F" stroke-width="14" fill="none" stroke-linecap="round"/><g fill="url(#gd' + id + ')"><circle class="tw" cx="110" cy="318" r="8"/><circle class="tw2" cx="150" cy="330" r="8"/><circle class="tw" cx="190" cy="318" r="8"/></g>'
      + deer(40, 340, .55) + deer(215, 345, .5) + '<path d="M0 380q150-40 300 0v20H0z" fill="#fff"/>'); } },
    { k: 'f-snowman', n: '내가 눈사람', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#2E5D9A"/>' + golddef(id),
      snow(34, 300, 400, 1) + '<path d="M0 340q150-40 300 0v60H0z" fill="#F4F8FF"/><circle cx="150" cy="310" r="72" fill="#fff"/><circle cx="150" cy="330" r="4" fill="#1D2433"/><circle cx="150" cy="300" r="4" fill="#1D2433"/>'
      + F(150, 185, 56, im, id, '#fff') + '<rect x="98" y="104" width="104" height="14" rx="4" fill="#1D2433"/><rect x="114" y="54" width="72" height="54" rx="4" fill="#1D2433"/><rect x="114" y="92" width="72" height="10" fill="#C8202F"/>'
      + '<path d="M92 236q58 22 116 0v16q-58 20-116 0z" fill="#C8202F"/><rect x="176" y="244" width="18" height="46" rx="4" fill="#C8202F"/><path d="M84 290l-44-34M216 290l44-36" stroke="#6B4423" stroke-width="6" stroke-linecap="round"/>'
      + '<path d="M150 192l34 8-34 8z" fill="#F08A24"/>' + pile(-8, 322, .52, id) + pile(214, 322, .52, id)); } },
    { k: 'f-gold', n: '금빛 선물 보따리', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#7A0F18"/>' + golddef(id) + bokeh(16, '#FFE9A8') + '<circle cx="150" cy="160" r="150" fill="#9E1420" opacity=".6"/>',
      F(150, 120, 46, im, id, '#FFE9A8') + '<path d="M104 92q46-40 92 0" stroke="#E3172B" stroke-width="10" fill="none"/><circle cx="150" cy="70" r="12" fill="#E3172B"/>'
      + '<path d="M60 380q-10-150 90-170q100 20 90 170z" fill="#C8202F"/><path d="M100 214q50-24 100 0l-6 14q-44-18-88 0z" fill="#E6B84A"/>'
      + pile(-14, 262, .95, id) + pile(152, 258, .95, id) + pile(60, 312, .95, id)
      + star(40, 60, 10, '#FFE9A8') + star(260, 46, 12, '#FFE9A8') + star(250, 190, 8, '#FFE9A8') + star(44, 200, 7, '#FFE9A8')); } },
    { k: 'f-coffee', n: '따뜻한 커피 한 잔', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#5A3A28"/>' + golddef(id) + '<rect y="300" width="300" height="100" fill="#3E2719"/>',
      steam(150, 150, 120) + '<path d="M60 170h180l-14 170q-4 30-34 30h-84q-30 0-34-30z" fill="#C8202F"/><path d="M240 200q46 0 46 44t-50 46" stroke="#C8202F" stroke-width="16" fill="none"/>'
      + '<ellipse cx="150" cy="172" rx="90" ry="14" fill="#6B3E22"/><ellipse cx="150" cy="170" rx="80" ry="9" fill="#8A5530"/>'
      + F(150, 262, 52, im, id, '#fff') + '<g fill="#fff">' + '<path d="M70 300l6 10 10-4-6 10 10 6-12 2 2 12-8-8-8 8 2-12-12-2 10-6-6-10 10 4z" opacity=".9"/></g>'
      + pile(-6, 338, .42, id) + pile(232, 338, .42, id) + snow(18, 300, 300) + '<text x="150" y="58" text-anchor="middle" font-size="22" font-weight="700" fill="#FFE9A8" font-family="serif">마음까지 따뜻하게</text>'); } },
    { k: 'f-sleigh', n: '썰매 타고 슝', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#0F1B33"/>' + golddef(id) + bokeh(12, '#9EC5FF') + '<circle cx="230" cy="90" r="56" fill="#F6E7B8"/>' + title(40, '#E3172B', '#FFE9A8'),
      snow(30, 300, 400) + '<g class="fly">' + deer(20, 150, .5) + deer(70, 160, .5)
      + '<path d="M130 230h120q20 0 24-24l4-10" stroke="url(#gd' + id + ')" stroke-width="6" fill="none"/><path d="M140 170h110l-10 56h-100z" fill="#C8202F"/>'
      + F(190, 150, 34, im, id, '#fff') + hat(190, 150, 34) + gift(150, 140, 26, 24, 'gold', '#1F7A43', id) + gift(228, 150, 24, 22, 'gold', '#C8202F', id) + '</g>'
      + '<path d="M0 330q80-30 150 0t150-10v80H0z" fill="#fff"/>' + tree(40, 250, .5, id) + tree(250, 270, .4, id) + pile(96, 322, .62, id)); } },
    { k: 'f-ornament', n: '트리 장식 속 내 얼굴', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#123524"/>' + golddef(id),
      '<path d="M150 20l-120 150h40l-60 90h40l-40 70h280l-40-70h40l-60-90h40z" fill="#1F7A43"/>' + star(150, 22, 22, 'url(#gd' + id + ')')
      + '<path d="M60 160q90 40 180 0M40 250q110 46 220 0" stroke="url(#gd' + id + ')" stroke-width="5" fill="none"/>'
      + '<circle cx="150" cy="215" r="64" fill="url(#gd' + id + ')"/><rect x="140" y="146" width="20" height="12" fill="#C9952B"/>' + F(150, 216, 54, im, id)
      + '<g><circle class="tw" cx="70" cy="200" r="10" fill="#E3172B"/><circle class="tw2" cx="232" cy="196" r="10" fill="#fff"/><circle class="tw" cx="90" cy="300" r="10" fill="#fff"/><circle class="tw2" cx="214" cy="298" r="10" fill="#E3172B"/></g>'
      + pile(-10, 314, .72, id) + pile(178, 314, .72, id) + snow(22, 300, 400)); } },
    { k: 'f-popup', n: '선물 상자에서 짠', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#FBEFD9"/>' + golddef(id),
      '<g class="pop">' + F(150, 150, 58, im, id, '#C8202F') + '<path d="M150 210v40" stroke="#C8202F" stroke-width="8"/><path d="M110 92l18-36 22 26 22-26 18 36z" fill="#1F7A43"/><circle cx="150" cy="52" r="8" fill="#E6B84A"/></g>'
      + gift(60, 250, 180, 130, 'gold', '#C8202F', id) + pile(-20, 332, .45, id) + pile(232, 334, .45, id) + '<path d="M54 250l-14-50 120 14z" fill="url(#gd' + id + ')" opacity=".9"/>'
      + '<g class="conf">' + [[30, 60, '#C8202F'], [260, 80, '#1F7A43'], [50, 180, '#E6B84A'], [250, 190, '#C8202F'], [90, 40, '#1F7A43'], [220, 30, '#E6B84A'], [30, 120, '#2F6FB5'], [270, 140, '#E3172B']].map(function (c, i) { return '<rect class="cf" x="' + c[0] + '" y="' + c[1] + '" width="10" height="6" rx="1" fill="' + c[2] + '" transform="rotate(' + (i * 37) + ' ' + c[0] + ' ' + c[1] + ')" style="animation-delay:' + (-i * .4) + 's"/>'; }).join('') + '</g>'
      + star(40, 260, 9, '#E6B84A') + star(262, 252, 10, '#E6B84A')); } },
    { k: 'f-elf', n: '내가 꼬마 요정', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#1F7A43"/>' + golddef(id) + '<path d="M0 0h300v400H0z" fill="url(#st' + id + ')"/><defs><pattern id="st' + id + '" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="20" height="40" fill="#fff" opacity=".07"/></pattern></defs>',
      '<path d="M70 400q0-110 80-120q80 10 80 120z" fill="#C8202F"/><path d="M110 300l40 30 40-30" stroke="url(#gd' + id + ')" stroke-width="8" fill="none"/>'
      + '<path d="M86 196l-36-26 10 46zM214 196l36-26-10 46z" fill="#F2C8A8"/>' + F(150, 200, 56, im, id)
      + '<path d="M92 160q20-90 120-110q-30 40-30 110z" fill="#1F9A50"/><rect x="88" y="152" width="124" height="20" rx="10" fill="#C8202F"/><circle class="tw" cx="212" cy="50" r="12" fill="url(#gd' + id + ')"/>'
      + '<g stroke-width="10" stroke-linecap="round"><path d="M30 380v-90q0-24 22-24t22 24" stroke="#fff" fill="none"/><path d="M30 380v-90q0-24 22-24t22 24" stroke="#E3172B" stroke-dasharray="10 10" fill="none"/></g>'
      + pile(176, 316, .7, id) + snow(22, 300, 400)); } },
    { k: 'f-fire', n: '벽난로 앞 우리 집', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#4A2618"/>' + golddef(id) + '<rect y="320" width="300" height="80" fill="#3A1C10"/>',
      '<rect x="80" y="40" width="140" height="150" rx="6" fill="url(#gd' + id + ')"/><rect x="92" y="52" width="116" height="126" fill="#F3E3C8"/>' + F(150, 115, 50, im, id)
      + '<rect x="30" y="210" width="240" height="20" fill="#8E5A3A"/><rect x="40" y="230" width="220" height="110" fill="#7A3E26"/><path d="M90 340v-60q0-30 60-30t60 30v60z" fill="#1A0E08"/>'
      + '<g class="fire"><path d="M120 340q-10-40 30-70q-6 30 20 40q20-24 8-50q40 30 24 80z" fill="#F08A24"/><path d="M134 340q-6-24 16-40q0 20 14 24q10-12 4-26q22 20 10 42z" fill="#FFD45C"/></g>'
      + [[60, 230, '#C8202F'], [120, 230, '#1F7A43'], [180, 230, '#fff'], [240, 230, '#C8202F']].map(function (s) { return '<path d="M' + s[0] + ' ' + s[1] + 'v36q0 10-12 10h-8q-8 0-8 8t10 8h18q14 0 14-14v-48z" fill="' + s[2] + '" stroke="#E6B84A" stroke-width="2"/>'; }).join('')
      + tree(270, 220, .45, id) + pile(-6, 330, .5, id) + pile(206, 334, .5, id)); } },
    { k: 'f-ginger', n: '내가 진저브레드', svg: function (im) { var id = ++N; return wrap('<rect width="300" height="400" fill="#F4E4CC"/>' + golddef(id) + '<g fill="#E8D0AE">' + [[30,40],[250,70],[60,300],[260,280],[150,30]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="14"/>';}).join('') + '</g>',
      '<path d="M150 150c-40 0-58 30-52 60l-48 6c-20 4-18 34 4 34l52-6-14 96c-4 24 24 30 32 8l26-60 26 60c8 22 36 16 32-8l-14-96 52 6c22 0 24-30 4-34l-48-6c6-30-12-60-52-60z" fill="#B8733A"/>'
      + '<path d="M64 232l40-4M196 228l40 4M118 360l10-62M182 360l-10-62" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" stroke-dasharray="1 9"/>'
      + '<g fill="#E3172B"><circle cx="150" cy="240" r="7"/><circle cx="150" cy="266" r="7"/></g><path d="M130 216l20 8 20-8-20 10z" fill="#1F7A43"/>'
      + F(150, 132, 52, im, id, '#B8733A') + '<path d="M98 132a52 52 0 0 1 104 0" stroke="#fff" stroke-width="5" stroke-dasharray="2 8" fill="none" stroke-linecap="round"/>'
      + pile(-14, 316, .6, id) + pile(196, 316, .6, id) + star(40, 120, 9, '#E6B84A') + star(262, 140, 9, '#E6B84A')); } },
    { k: 'f-wreath', n: '리스 속 내 얼굴', svg: function (im) { var id = ++N; var lv = ''; for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2, x = 150 + 92 * Math.cos(a), y = 170 + 92 * Math.sin(a); lv += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="20" ry="9" transform="rotate(' + (a * 180 / Math.PI + 60).toFixed(0) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + (i % 2 ? '#1F7A43' : '#2E9A58') + '"/>'; }
      return wrap('<rect width="300" height="400" fill="#FBF3E6"/>' + golddef(id),
      lv + '<g>' + [0, 3, 7, 11, 15, 19, 23].map(function (i) { var a = i / 28 * Math.PI * 2; return '<circle class="tw" cx="' + (150 + 96 * Math.cos(a)).toFixed(1) + '" cy="' + (170 + 96 * Math.sin(a)).toFixed(1) + '" r="7" fill="' + (i % 2 ? '#E3172B' : 'url(#gd' + id + ')') + '"/>'; }).join('') + '</g>'
      + F(150, 170, 66, im, id, '#fff') + '<path d="M150 262l-40 26 10-36zM150 262l40 26-10-36z" fill="#C8202F"/><path d="M146 262l-16 54 18-10 6 12 8-56z" fill="#C8202F"/><circle cx="150" cy="262" r="12" fill="#C8202F"/>'
      + '<circle class="tw" cx="128" cy="300" r="9" fill="url(#gd' + id + ')"/><circle class="tw2" cx="172" cy="300" r="9" fill="url(#gd' + id + ')"/>' + pile(-10, 322, .55, id) + pile(206, 322, .55, id) + snow(16, 300, 400)); } }
  ];
  var CSS = '.sn{animation:lffall linear infinite}@keyframes lffall{from{transform:translateY(-20px)}to{transform:translateY(430px)}}'
    + '.tw{animation:lftw 1.8s ease-in-out infinite}.tw2{animation:lftw 2.4s ease-in-out infinite reverse}@keyframes lftw{0%,100%{opacity:1}50%{opacity:.35}}'
    + '.nose{animation:lfnose 1.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes lfnose{0%,100%{transform:scale(1);filter:none}50%{transform:scale(1.18);filter:drop-shadow(0 0 6px #ff4a5a)}}'
    + '.st{animation:lfst 3s ease-in-out infinite;opacity:0}.st2{animation-delay:-1s}.st3{animation-delay:-2s}@keyframes lfst{0%{transform:translateY(10px);opacity:0}30%{opacity:.85}100%{transform:translateY(-40px);opacity:0}}'
    + '.fire{animation:lffire .5s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:bottom}@keyframes lffire{from{transform:scaleY(1)}to{transform:scaleY(1.12) skewX(2deg)}}'
    + '.pop{animation:lfpop 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:bottom}@keyframes lfpop{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}'
    + '.cf{animation:lfcf 3s linear infinite}@keyframes lfcf{from{transform:translateY(-10px) rotate(0)}to{transform:translateY(40px) rotate(180deg)}}'
    + '.fly{animation:lffly 4s ease-in-out infinite}@keyframes lffly{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}'
    + '@media (prefers-reduced-motion:reduce){.sn,.tw,.tw2,.nose,.st,.fire,.pop,.cf,.fly{animation:none}.st{opacity:.7}}';
  var s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s);
  window.FACES = FACES;
  /* 모던형 두 장(사랑흐름 직접 그림 · 평면 도형) */
  var MODS = [
    { k: 'mv-gift', n: '모던 · 금빛 선물', svg: function () { var id = ++N; return wrap('<rect width="300" height="400" fill="#14213D"/>' + golddef(id), pile(28, 180, 1.55, id) + star(60, 70, 14, '#E6B84A') + star(240, 110, 10, '#E6B84A') + '<circle cx="230" cy="60" r="4" fill="#fff"/><circle cx="90" cy="130" r="3" fill="#fff"/>'); } },
    { k: 'mv-bow', n: '모던 · 큰 리본', svg: function () { var id = ++N; return wrap('<rect width="300" height="400" fill="#F3EBDD"/>', '<rect x="135" y="0" width="30" height="400" fill="#C8202F"/><rect x="0" y="230" width="300" height="30" fill="#C8202F"/><path d="M150 230C70 140 40 230 150 236zM150 230C230 140 260 230 150 236z" fill="#A8182A"/><path d="M150 236l-60 90 30-6 10 30 26-110zM150 236l60 90-30-6-10 30-26-110z" fill="#B3242C"/><circle cx="150" cy="236" r="20" fill="#8E0E18"/>'); } }
  ];
  window.MODS = MODS;
})();
