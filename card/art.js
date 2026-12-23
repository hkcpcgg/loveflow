/* ★ 현재 버전 ▶ card/art.js · v6.6 · 261223 · 상품 공사 · 새해 그림 서른 더함 pn48~77(갈래 1 · 2 남은 것 · 갈래 10 옛 장터 · 갈래 8 민화 넷 · 갈래 9 복 물건 · 글씨 넣은 판) · [무손] 그 밖 v6.5
   (이전) card/art.js · v6.5 · 261219 · 상품 공사 · 새해 그림 셋 더함 pn45~47(해돋이) · [무손] 그 밖 v6.4
   (이전) card/art.js · v6.4 · 261219 · 상품 공사 · 새해 그림 여덟 더함 pn37~44(갈래 5 설날 집안) · [무손] 그 밖 v6.3
   (이전) card/art.js · v6.3 · 261219 · 상품 공사 · 새해 그림 열하나 더함 pn26~pn36(갈래 4 시골 겨울 풍경 · 글씨 넣은 판) · pn12~25 둘째 줄 글씨 또렷하게 · 그림 꼬리 ?v=3 · [무손] 그 밖 v6.2
   (이전) card/art.js · v6.2 · 261219 · 상품 공사 · [대표 15:31 ~ 16:14] pn12~25 그림에 글씨를 넣은 판으로 바꿈(2027 · 새해 복 많이 받으세요 · 丁未年 · 붉은 양의 해 · 정미(丁未)년 양띠 해 · 단기 4360년 · 붉은 福 여섯 · 오른쪽 아래 흐린 사랑흐름) · 그림 꼬리 ?v=2
   (이전) card/art.js · v6.1 · 261219 · 상품 공사 · 새해 그림 열넷 더함 pn12~pn25(card/img/ny/ny_12~25 · 900×1350 · thumb 240×360 · 대표 첨부 GPT 8 · 재민이 6) · [무손] 그 밖 v6
   (이전) card/art.js · v6 · 261202 · [대표 9시 46분 「올려주세요」] 새해 · 연하장 GPT 그림 열하나 더함(대표님 첨부 13장 중 같은 그림 하나 · 붉은 동그라미 해가 든 까치 그림 하나는 대표님 판단 기다려 뺌) · card/img/ny/ny_01~11(900×1350 · thumb 240×360) · 이름 pn01~pn11 · ny:1 = 새해 그림(만들기 목록 맨 아래에 차례대로 · 크리스마스 줄무늬 테두리 없이) · 그림 77장. [무손] 그 밖 v5 전부.
   (이전) card/art.js · v5 · 261202 · [대표 9시 20분 「사진 추가해서 올리세요」] GPT 그림 열하나 더함(대표님이 첨부한 12장 중 같은 그림 하나 뺌 · 모던 · 동양풍 · 아이 · 어르신 · xmas_b13~b23 · 900×1350 · thumb 240×360) — 이름 pb13~pb23 · 그림 66장. [무손] 그 밖 v4 전부.
   (이전) card/art.js · v4 · 261202 · [대표 12월 2일 8시 35분 · 9시 「배경 · 분위기 중심 · 글자 없이 · 사람 없이」] GPT 그림 열둘 더함(대표님이 GPT 이사께 받아 첨부 · 한 장씩 그린 원본 1024×1536 › 900×1350 · card/img/xmas/xmas_b01~b12 · 고르기 목록 thumb 240×360) — 이름 pb01~pb12 · 봉투 남색 · 어제 a01~a20 · m01~m10 그대로. [무손] 그 밖 v3 전부.
   (이전) card/art.js · v3 · 261201 · [④크리스마스 카드 · 소통 236 · 240] 그림 서른 더함(GPT 그림 a01~a20 · 사랑흐름 모던형 m01~m10 · card/img/xmas/) — 이름 pa01~pa20 · pm01~pm10 · art() 가 그림 파일(세로)을 그대로 보여 줌 · 고르기 목록은 thumb. [무손] 그 밖 v2 전부(열세 그림 · 이름 · 모양).
   (이전) card/art.js · v2 · 261123 · [대표 261123 13:44 「일장기 · 근하신년 같은 일본 표현 쓰지 말 것」] 옛 연하장(謹賀新年 · 붉은 동그라미) 걷고 복주머니로. (이전 v1) 마음 카드 그림 열셋과 그리는 함수(시험판 3.1판 그대로 옮김) · 만들기(make.html)와 받은 카드(index.html)가 같이 씀. */
var ART=[
 {k:'xtree',n:'반짝이는 트리',bg:'linear-gradient(170deg,#B3121F,#E0323F)',a:'#FFD45C',e:['#9E1420','#B81A27','#86101B'],snow:1},
 {k:'xsanta',n:'산타 모자와 선물',bg:'linear-gradient(170deg,#FFFFFF,#F3E9E4)',a:'#C8202F',e:['#A3141F','#BE1B28','#8A111A']},
 {k:'xdeer',n:'눈밭의 꽃사슴',bg:'linear-gradient(180deg,#0F2A4A,#1F4E7A)',a:'#E8B04A',e:['#18375C','#21466F','#12294A'],snow:1},
 {k:'xwreath',n:'빨간 리본 리스',bg:'linear-gradient(170deg,#FBF6EE,#F1E6D6)',a:'#C8202F',e:['#1E5B3A','#246B45','#174A2F']},
 {k:'xsnowman',n:'눈사람과 목도리',bg:'linear-gradient(180deg,#1B3A6B,#3E6FB0)',a:'#E23A3A',e:['#213F70','#2A4C83','#18305A'],snow:1},
 {k:'village',n:'눈 내린 골목',bg:'linear-gradient(180deg,#14213D,#3C5A8F)',a:'#C9A96E',e:['#24365A','#2E4570','#1C2C4A'],snow:1},
 {k:'gyul',n:'귤 바구니',bg:'linear-gradient(170deg,#1F2A22,#3A4A33)',a:'#F0A33A',e:['#283526','#334431','#1D271C']},
 {k:'bung',n:'붕어빵 봉지',bg:'linear-gradient(170deg,#2B1F18,#523A2A)',a:'#E2A85A',e:['#3A2A20','#4A3527','#281C15'],snow:1},
 {k:'yeon',n:'연탄과 털장갑',bg:'linear-gradient(170deg,#1C1C22,#34343F)',a:'#D85A4A',e:['#26262E','#30303A','#1A1A20'],snow:1},
 {k:'crayon',n:'크레파스 트리',bg:'linear-gradient(170deg,#F6F1E6,#EAE2D2)',a:'#2F7D4F',e:['#5E5546','#6C6252','#4C4538']},
 {k:'bok',n:'복주머니',bg:'linear-gradient(170deg,#FBF3E4,#F1E2C6)',a:'#C8202F',e:['#8E1B24','#A8222C','#7A161E']},
 {k:'candle',n:'촛불 두 개',bg:'linear-gradient(160deg,#2A1730,#6B3352)',a:'#E6C17A',e:['#3A1F35','#4D2A45','#2D1729']},
 {k:'sunrise',n:'새해 해돋이',bg:'linear-gradient(175deg,#132235,#22405F 55%,#C98B5E)',a:'#F4D3A6',e:['#1F3550','#284364','#16273C']}];
/* 그림 */
function artX(k,a){var o='';
 if(k==='xtree')o='<g><path d="M150 30l-46 64h22l-38 52h26l-36 46h144l-36-46h26l-38-52h22z" fill="#1F7A43"/><path d="M150 30l-46 64h22l-38 52h26l-36 46h144l-36-46h26l-38-52h22z" fill="none" stroke="#0F5A2E" stroke-width="2"/><rect x="140" y="192" width="20" height="10" fill="#7A4A22"/>'
  +'<path d="M150 14l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="'+a+'" class="tw"/>'
  +'<g><circle cx="134" cy="84" r="5" fill="#fff" class="tw"/><circle cx="166" cy="96" r="5" fill="'+a+'" class="tw2"/><circle cx="124" cy="128" r="5.5" fill="#E8F2FF" class="tw2"/><circle cx="156" cy="138" r="5.5" fill="'+a+'" class="tw"/><circle cx="182" cy="150" r="5" fill="#fff" class="tw"/><circle cx="112" cy="170" r="6" fill="'+a+'" class="tw2"/><circle cx="148" cy="174" r="6" fill="#fff" class="tw"/><circle cx="190" cy="178" r="5" fill="#E8F2FF" class="tw2"/></g>'
  +'<path d="M118 112q32 14 66-6M106 158q44 18 92-6" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="2 5" stroke-linecap="round"/>'
  +'<rect x="70" y="178" width="34" height="24" rx="2" fill="#fff"/><rect x="84" y="178" width="6" height="24" fill="#C8202F"/><rect x="196" y="182" width="30" height="20" rx="2" fill="'+a+'"/><rect x="208" y="182" width="6" height="20" fill="#fff"/></g>';
 if(k==='xsanta')o='<g><path d="M70 150c10-60 70-100 140-70 30 14 40 40 36 52-30-6-50-30-70-34-24-4-60 20-106 52z" fill="#C8202F"/><rect x="60" y="140" width="170" height="30" rx="15" fill="#fff" stroke="#EADBD5"/><circle cx="252" cy="138" r="17" fill="#fff" stroke="#EADBD5"/>'
  +'<rect x="92" y="172" width="54" height="30" rx="3" fill="#1F7A43"/><rect x="114" y="172" width="10" height="30" fill="'+a+'"/><rect x="156" y="164" width="44" height="38" rx="3" fill="'+a+'"/><rect x="173" y="164" width="10" height="38" fill="#fff"/><path d="M178 164c-10-12-22-4-10 2M178 164c10-12 22-4 10 2" fill="none" stroke="#fff" stroke-width="3"/></g>'
  +'<g fill="'+a+'" opacity=".5"><circle cx="40" cy="40" r="3" class="tw"/><circle cx="270" cy="60" r="3" class="tw2"/><circle cx="30" cy="110" r="2.5" class="tw2"/></g>';
 if(k==='xdeer')o='<circle cx="245" cy="45" r="16" fill="#F6E7B8"/><path d="M0 200v-26c60-14 120-14 180-4s90 6 120 0v30z" fill="#EAF2FB"/>'
  +'<g><ellipse cx="150" cy="140" rx="46" ry="24" fill="#B9773E"/><rect x="118" y="152" width="8" height="34" fill="#9A5F2E"/><rect x="134" y="154" width="8" height="34" fill="#9A5F2E"/><rect x="160" y="154" width="8" height="34" fill="#9A5F2E"/><rect x="176" y="152" width="8" height="34" fill="#9A5F2E"/>'
  +'<path d="M186 130l14-34 16 4-8 34z" fill="#B9773E"/><ellipse cx="214" cy="96" rx="16" ry="12" fill="#B9773E"/><circle cx="228" cy="98" r="4" fill="#3A2416"/><circle cx="214" cy="92" r="2" fill="#2A1A10"/>'
  +'<path d="M206 86c-6-14-2-24 6-30M206 72l-8-6M210 62l6-8M220 86c4-14 12-22 22-24M232 70l8 2M228 76l2-10" fill="none" stroke="#6B4423" stroke-width="3.5" stroke-linecap="round"/>'
  +'<g fill="#F3E3CF"><circle cx="136" cy="134" r="3"/><circle cx="152" cy="128" r="3"/><circle cx="166" cy="138" r="3"/><circle cx="144" cy="146" r="2.5"/></g><path d="M196 112q8 8 18 2" stroke="#C8202F" stroke-width="5" fill="none"/><circle cx="205" cy="118" r="4" fill="'+a+'" class="tw"/></g>';
 if(k==='xwreath')o='<g><circle cx="150" cy="104" r="62" fill="none" stroke="#1F7A43" stroke-width="26"/><circle cx="150" cy="104" r="62" fill="none" stroke="#2E9A58" stroke-width="10" stroke-dasharray="6 10"/>'
  +'<g fill="#C8202F"><circle cx="110" cy="62" r="6"/><circle cx="196" cy="76" r="6"/><circle cx="96" cy="128" r="6"/><circle cx="204" cy="136" r="6"/><circle cx="150" cy="166" r="6"/></g>'
  +'<g fill="'+a+'"><path d="M150 150l-34 22 8-30z"/><path d="M150 150l34 22-8-30z"/><path d="M146 150l-14 46 14-8 4 10 6-48z"/><circle cx="150" cy="150" r="10"/></g>'
  +'<g fill="#E8B04A"><circle cx="128" cy="48" r="4" class="tw"/><circle cx="172" cy="48" r="4" class="tw2"/><circle cx="90" cy="96" r="4" class="tw2"/><circle cx="210" cy="104" r="4" class="tw"/></g></g>';
 if(k==='xsnowman')o='<path d="M0 200v-22c80-10 200-10 300 0v22z" fill="#F4F8FF"/><g><circle cx="150" cy="160" r="38" fill="#fff"/><circle cx="150" cy="100" r="28" fill="#fff"/>'
  +'<rect x="128" y="62" width="44" height="8" rx="2" fill="#1D2433"/><rect x="134" y="34" width="32" height="30" rx="3" fill="#1D2433"/><rect x="134" y="54" width="32" height="6" fill="#C8202F"/>'
  +'<circle cx="140" cy="96" r="3" fill="#1D2433"/><circle cx="160" cy="96" r="3" fill="#1D2433"/><path d="M150 102l16 4-16 3z" fill="#F08A24"/>'
  +'<path d="M122 122q28 12 56 0v10q-28 10-56 0z" fill="'+a+'"/><rect x="160" y="128" width="12" height="30" rx="3" fill="'+a+'"/><path d="M160 158h12" stroke="#fff" stroke-width="3"/>'
  +'<g fill="#1D2433"><circle cx="150" cy="148" r="3"/><circle cx="150" cy="164" r="3"/><circle cx="150" cy="180" r="3"/></g>'
  +'<path d="M114 150l-30-20M186 150l30-22" stroke="#6B4423" stroke-width="4" stroke-linecap="round"/></g>';
 return o}
function art(k,a){if(k.charAt(0)==='x')return '<svg viewBox="0 0 300 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">'+artX(k,a)+'</svg>';var W='<svg viewBox="0 0 300 200" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">',o='',st='<g fill="'+a+'" opacity=".85"><circle cx="40" cy="30" r="1.4"/><circle cx="250" cy="22" r="1.2"/><circle cx="200" cy="48" r="1"/><circle cx="90" cy="18" r="1"/></g>';
 if(k==='village')o=st+'<circle cx="240" cy="40" r="14" fill="'+a+'"/><g fill="#0E1830"><path d="M0 200V150l30-22 30 22v50z"/><path d="M50 200v-62l40-30 40 30v62z"/><path d="M120 200v-48l28-20 28 20v48z"/><path d="M170 200v-70l45-32 45 32v70z"/><path d="M250 200v-44l25-18 25 18v44z"/></g><g fill="'+a+'"><rect x="80" y="160" width="10" height="12"/><rect x="205" y="150" width="10" height="12"/></g><path d="M0 196h300v4H0z" fill="#fff" opacity=".85"/>';
 if(k==='gyul')o='<path d="M70 150h160l-16 40H86z" fill="#8B6A3E"/><path d="M70 150h160" stroke="#6E5230" stroke-width="6"/><g fill="'+a+'"><circle cx="110" cy="138" r="20"/><circle cx="150" cy="130" r="22"/><circle cx="190" cy="138" r="20"/><circle cx="130" cy="112" r="17"/><circle cx="172" cy="110" r="17"/></g><g fill="#3E7A3A"><path d="M150 108c6-8 16-8 20-4-6 6-14 6-20 4z"/><path d="M130 95c5-6 12-6 15-3-5 5-11 5-15 3z"/></g>';
 if(k==='bung')o='<path d="M95 70h110l-10 120H105z" fill="#D8C7A8"/><path d="M95 70h110" stroke="#BFA97F" stroke-width="5"/><g fill="'+a+'"><path d="M118 98c18-14 46-14 62 0-16 14-44 14-62 0z"/><path d="M118 130c18-14 46-14 62 0-16 14-44 14-62 0z"/></g><g fill="#B57A30"><circle cx="170" cy="96" r="2.5"/><circle cx="170" cy="128" r="2.5"/></g><g fill="none" stroke="#F6E3CF" stroke-width="2.5" stroke-linecap="round" opacity=".75"><path d="M135 60c-6-10 6-14 0-24"/><path d="M160 60c-6-10 6-14 0-24"/></g>';
 if(k==='yeon')o='<g fill="#2A2A2A" stroke="#555" stroke-width="2"><rect x="70" y="110" width="56" height="70" rx="6"/><rect x="132" y="110" width="56" height="70" rx="6"/></g><g fill="#555"><circle cx="86" cy="130" r="4"/><circle cx="110" cy="130" r="4"/><circle cx="98" cy="150" r="4"/><circle cx="148" cy="130" r="4"/><circle cx="172" cy="130" r="4"/><circle cx="160" cy="150" r="4"/></g><g fill="'+a+'"><path d="M205 100c0-18 30-18 30 0v40h-30z"/><rect x="200" y="138" width="40" height="12" rx="4" fill="#F3E7CF"/><path d="M200 112c-12-4-14 14-2 16" /></g>';
 if(k==='crayon')o='<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M150 40l-40 60h22l-34 46h28l-30 40h108l-30-40h28l-34-46h22z" stroke="'+a+'" stroke-width="6"/><path d="M150 186v10" stroke="#8B5A2B" stroke-width="10"/><path d="M150 28l5 10 11 1-8 7 3 11-11-6-10 6 3-11-8-7 11-1z" stroke="#E0A800" stroke-width="4" fill="#F5C842"/></g><g fill="#D2453B"><circle cx="135" cy="110" r="5"/><circle cx="168" cy="140" r="5"/></g><g fill="#2F6FB5"><circle cx="160" cy="98" r="5"/><circle cx="128" cy="160" r="5"/></g>';
 if(k==='bok')o='<g fill="'+a+'" opacity=".35"><circle cx="50" cy="40" r="3" class="tw"/><circle cx="250" cy="34" r="3" class="tw2"/><circle cx="262" cy="150" r="2.5" class="tw"/><circle cx="38" cy="150" r="2.5" class="tw2"/></g><path d="M150 70c-40 0-72 34-72 74 0 34 26 50 72 50s72-16 72-50c0-40-32-74-72-74z" fill="'+a+'"/><path d="M118 70c8-14 56-14 64 0l-8 10h-48z" fill="#E8B04A"/><path d="M112 82h76" stroke="#E8B04A" stroke-width="6" stroke-linecap="round"/><path d="M150 84c-10 12-24 16-34 12M150 84c10 12 24 16 34 12" fill="none" stroke="#E8B04A" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="140" r="24" fill="none" stroke="#F6D98A" stroke-width="3"/><text x="150" y="151" text-anchor="middle" font-size="30" font-weight="700" fill="#F6D98A" font-family="serif">복</text><g fill="#F6D98A" opacity=".55"><circle cx="104" cy="170" r="3"/><circle cx="196" cy="170" r="3"/><circle cx="150" cy="182" r="3"/></g>';
 if(k==='candle')o=st+'<rect x="118" y="100" width="22" height="80" rx="3" fill="#F3E6D8"/><rect x="160" y="88" width="22" height="92" rx="3" fill="#F3E6D8"/><path d="M129 98c-7-10 0-20 0-26 0 6 7 16 0 26z" fill="'+a+'"/><path d="M171 86c-7-10 0-20 0-26 0 6 7 16 0 26z" fill="'+a+'"/><circle cx="129" cy="82" r="22" fill="'+a+'" opacity=".15"/><circle cx="171" cy="70" r="22" fill="'+a+'" opacity=".15"/>';
 if(k==='sunrise')o='<circle cx="150" cy="170" r="46" fill="'+a+'"/><g stroke="'+a+'" stroke-width="2" opacity=".6"><path d="M150 108v-20M110 124l-12-14M190 124l12-14"/></g><g fill="#132235"><path d="M0 200v-26l40-18 40 18v26z"/><path d="M200 200v-34l50-22 50 22v34z"/></g>';
 return W+o+'</svg>'}
function snow(){var h='<div class="snow">';for(var i=0;i<14;i++)h+='<i style="left:'+(Math.random()*100)+'%;animation-duration:'+(5+Math.random()*6)+'s;animation-delay:'+(-Math.random()*8)+'s"></i>';return h+'</div>'}
/* ★v3 그림 파일 서른 — 세로 그림이라 카드 머리에 통째로 보임 */
var ARTI=[
 {k:'pa01',n:'눈 덮인 한옥',img:'/card/img/xmas/xmas_a01.jpg',th:'/card/img/xmas/thumb/xmas_a01_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa02',n:'눈 오는 창가',img:'/card/img/xmas/xmas_a02.jpg',th:'/card/img/xmas/thumb/xmas_a02_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa03',n:'눈 덮인 소나무',img:'/card/img/xmas/xmas_a03.jpg',th:'/card/img/xmas/thumb/xmas_a03_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa04',n:'리본 화환',img:'/card/img/xmas/xmas_a04.jpg',th:'/card/img/xmas/thumb/xmas_a04_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa05',n:'장갑과 코코아',img:'/card/img/xmas/xmas_a05.jpg',th:'/card/img/xmas/thumb/xmas_a05_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa06',n:'조각보 트리',img:'/card/img/xmas/xmas_a06.jpg',th:'/card/img/xmas/thumb/xmas_a06_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa07',n:'눈 가지 위 새',img:'/card/img/xmas/xmas_a07.jpg',th:'/card/img/xmas/thumb/xmas_a07_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa08',n:'빨간 목도리 눈사람',img:'/card/img/xmas/xmas_a08.jpg',th:'/card/img/xmas/thumb/xmas_a08_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa09',n:'눈 덮인 초가',img:'/card/img/xmas/xmas_a09.jpg',th:'/card/img/xmas/thumb/xmas_a09_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa10',n:'쌓인 선물',img:'/card/img/xmas/xmas_a10.jpg',th:'/card/img/xmas/thumb/xmas_a10_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa11',n:'눈 오는 역',img:'/card/img/xmas/xmas_a11.jpg',th:'/card/img/xmas/thumb/xmas_a11_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa12',n:'크레파스 썰매',img:'/card/img/xmas/xmas_a12.jpg',th:'/card/img/xmas/thumb/xmas_a12_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa13',n:'금빛 장식',img:'/card/img/xmas/xmas_a13.jpg',th:'/card/img/xmas/thumb/xmas_a13_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa14',n:'눈 속 동백',img:'/card/img/xmas/xmas_a14.jpg',th:'/card/img/xmas/thumb/xmas_a14_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa15',n:'거리의 큰 트리',img:'/card/img/xmas/xmas_a15.jpg',th:'/card/img/xmas/thumb/xmas_a15_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa16',n:'장독대와 트리',img:'/card/img/xmas/xmas_a16.jpg',th:'/card/img/xmas/thumb/xmas_a16_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa17',n:'색유리 촛불',img:'/card/img/xmas/xmas_a17.jpg',th:'/card/img/xmas/thumb/xmas_a17_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa18',n:'트리가 있는 마을',img:'/card/img/xmas/xmas_a18.jpg',th:'/card/img/xmas/thumb/xmas_a18_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa19',n:'보름달과 사슴',img:'/card/img/xmas/xmas_a19.jpg',th:'/card/img/xmas/thumb/xmas_a19_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pa20',n:'뜨개 무늬',img:'/card/img/xmas/xmas_a20.jpg',th:'/card/img/xmas/thumb/xmas_a20_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pm01',n:'빨간 눈사람',img:'/card/img/xmas/xmas_m01.jpg',th:'/card/img/xmas/thumb/xmas_m01_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm02',n:'초록 트리',img:'/card/img/xmas/xmas_m02.jpg',th:'/card/img/xmas/thumb/xmas_m02_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm03',n:'줄무늬',img:'/card/img/xmas/xmas_m03.jpg',th:'/card/img/xmas/thumb/xmas_m03_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm04',n:'눈송이',img:'/card/img/xmas/xmas_m04.jpg',th:'/card/img/xmas/thumb/xmas_m04_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm05',n:'아치 창',img:'/card/img/xmas/xmas_m05.jpg',th:'/card/img/xmas/thumb/xmas_m05_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm06',n:'선물 상자',img:'/card/img/xmas/xmas_m06.jpg',th:'/card/img/xmas/thumb/xmas_m06_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm07',n:'별똥별',img:'/card/img/xmas/xmas_m07.jpg',th:'/card/img/xmas/thumb/xmas_m07_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm08',n:'도형 모음',img:'/card/img/xmas/xmas_m08.jpg',th:'/card/img/xmas/thumb/xmas_m08_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm09',n:'연두 화환',img:'/card/img/xmas/xmas_m09.jpg',th:'/card/img/xmas/thumb/xmas_m09_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pm10',n:'겨울 산',img:'/card/img/xmas/xmas_m10.jpg',th:'/card/img/xmas/thumb/xmas_m10_t.jpg',bg:'#F4EFE6',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},   /* v4 아래 열둘 더함 */
 {k:'pb01',n:'금빛 별',img:'/card/img/xmas/xmas_b01.jpg',th:'/card/img/xmas/thumb/xmas_b01_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb02',n:'눈 위의 별',img:'/card/img/xmas/xmas_b02.jpg',th:'/card/img/xmas/thumb/xmas_b02_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb03',n:'숲속 사슴',img:'/card/img/xmas/xmas_b03.jpg',th:'/card/img/xmas/thumb/xmas_b03_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb04',n:'금빛 리본',img:'/card/img/xmas/xmas_b04.jpg',th:'/card/img/xmas/thumb/xmas_b04_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb05',n:'벽난로',img:'/card/img/xmas/xmas_b05.jpg',th:'/card/img/xmas/thumb/xmas_b05_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb06',n:'눈 내리는 마을',img:'/card/img/xmas/xmas_b06.jpg',th:'/card/img/xmas/thumb/xmas_b06_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb07',n:'트리와 선물',img:'/card/img/xmas/xmas_b07.jpg',th:'/card/img/xmas/thumb/xmas_b07_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb08',n:'눈사람',img:'/card/img/xmas/xmas_b08.jpg',th:'/card/img/xmas/thumb/xmas_b08_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb09',n:'유리 장식',img:'/card/img/xmas/xmas_b09.jpg',th:'/card/img/xmas/thumb/xmas_b09_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb10',n:'장식 공',img:'/card/img/xmas/xmas_b10.jpg',th:'/card/img/xmas/thumb/xmas_b10_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb11',n:'남색 선물',img:'/card/img/xmas/xmas_b11.jpg',th:'/card/img/xmas/thumb/xmas_b11_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb12',n:'창가 촛불',img:'/card/img/xmas/xmas_b12.jpg',th:'/card/img/xmas/thumb/xmas_b12_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},   /* v5 아래 열하나 더함 */
 {k:'pb13',n:'썰매 탄 펭귄',img:'/card/img/xmas/xmas_b13.jpg',th:'/card/img/xmas/thumb/xmas_b13_t.jpg',bg:'#BFD3EE',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb14',n:'노을 진 기와집',img:'/card/img/xmas/xmas_b14.jpg',th:'/card/img/xmas/thumb/xmas_b14_t.jpg',bg:'#F4E3D0',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb15',n:'곰과 토끼 인형',img:'/card/img/xmas/xmas_b15.jpg',th:'/card/img/xmas/thumb/xmas_b15_t.jpg',bg:'#D6E3F4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb16',n:'한옥 마당 트리',img:'/card/img/xmas/xmas_b16.jpg',th:'/card/img/xmas/thumb/xmas_b16_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb17',n:'눈 덮인 소나무',img:'/card/img/xmas/xmas_b17.jpg',th:'/card/img/xmas/thumb/xmas_b17_t.jpg',bg:'#F1EDE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb18',n:'파스텔 눈집',img:'/card/img/xmas/xmas_b18.jpg',th:'/card/img/xmas/thumb/xmas_b18_t.jpg',bg:'#E9E4F4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb19',n:'리본과 두 방울',img:'/card/img/xmas/xmas_b19.jpg',th:'/card/img/xmas/thumb/xmas_b19_t.jpg',bg:'#FBF6EE',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb20',n:'리본과 방울',img:'/card/img/xmas/xmas_b20.jpg',th:'/card/img/xmas/thumb/xmas_b20_t.jpg',bg:'#FBF3E6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb21',n:'초록 금빛 장식',img:'/card/img/xmas/xmas_b21.jpg',th:'/card/img/xmas/thumb/xmas_b21_t.jpg',bg:'#0F4A2A',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},
 {k:'pb22',n:'종이 트리',img:'/card/img/xmas/xmas_b22.jpg',th:'/card/img/xmas/thumb/xmas_b22_t.jpg',bg:'#F6EEDC',a:'#C8202F',e:['#9E1420','#B81A27','#86101B']},
 {k:'pb23',n:'금빛 선 트리',img:'/card/img/xmas/xmas_b23.jpg',th:'/card/img/xmas/thumb/xmas_b23_t.jpg',bg:'#14213D',a:'#C8202F',e:['#1B2C47','#24365A','#14213D']},   /* v6 새해 · 연하장 열하나(ny:1 · 목록 맨 아래 · 줄무늬 테두리 없음) */
 {k:'pn01',n:'윷과 복주머니',img:'/card/img/ny/ny_01.jpg',th:'/card/img/ny/thumb/ny_01_t.jpg',bg:'#F6E8D6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn02',n:'양 호랑이와 복주머니',img:'/card/img/ny/ny_02.jpg',th:'/card/img/ny/thumb/ny_02_t.jpg',bg:'#F6E8D6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn03',n:'양 호랑이와 윷판',img:'/card/img/ny/ny_03.jpg',th:'/card/img/ny/thumb/ny_03_t.jpg',bg:'#F6E8D6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn04',n:'양 호랑이 나란히',img:'/card/img/ny/ny_04.jpg',th:'/card/img/ny/thumb/ny_04_t.jpg',bg:'#F6E8D6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn05',n:'새해 연날리기',img:'/card/img/ny/ny_05.jpg',th:'/card/img/ny/thumb/ny_05_t.jpg',bg:'#2F6FD0',a:'#C8202F',e:['#1B2C47','#24365A','#14213D'],ny:1},
 {k:'pn06',n:'떡국 한 상',img:'/card/img/ny/ny_06.jpg',th:'/card/img/ny/thumb/ny_06_t.jpg',bg:'#F1E3CF',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn07',n:'학과 소나무',img:'/card/img/ny/ny_07.jpg',th:'/card/img/ny/thumb/ny_07_t.jpg',bg:'#DCE8F4',a:'#C8202F',e:['#1B2C47','#24365A','#14213D'],ny:1},
 {k:'pn08',n:'눈 속 홍매화',img:'/card/img/ny/ny_08.jpg',th:'/card/img/ny/thumb/ny_08_t.jpg',bg:'#F1E6DA',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn09',n:'들꽃 언덕 아기 양',img:'/card/img/ny/ny_09.jpg',th:'/card/img/ny/thumb/ny_09_t.jpg',bg:'#F8D7B0',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn10',n:'비단 복주머니',img:'/card/img/ny/ny_10.jpg',th:'/card/img/ny/thumb/ny_10_t.jpg',bg:'#E9A040',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
 {k:'pn11',n:'동해 해돋이',img:'/card/img/ny/ny_11.jpg',th:'/card/img/ny/thumb/ny_11_t.jpg',bg:'#F4A060',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
   /* v6.1 261219 2상품 신년 인사 창 · 대표 첨부 GPT 8 · 재민이 6(설 놀이 · 옛날 아이들) · 이름은 대표 OK 전 안 */
{k:'pn12',n:'방패연 날리기',img:'/card/img/ny/ny_12.jpg?v=3',th:'/card/img/ny/thumb/ny_12_t.jpg?v=3',bg:'#A0C7F2',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn13',n:'멍석 위 윷놀이',img:'/card/img/ny/ny_13.jpg?v=3',th:'/card/img/ny/thumb/ny_13_t.jpg?v=3',bg:'#A2CAF6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn14',n:'얼음판 팽이치기',img:'/card/img/ny/ny_14.jpg?v=3',th:'/card/img/ny/thumb/ny_14_t.jpg?v=3',bg:'#9CC5F6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn15',n:'귀마개 썰매',img:'/card/img/ny/ny_15.jpg?v=3',th:'/card/img/ny/thumb/ny_15_t.jpg?v=3',bg:'#B6D5F6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn16',n:'마당 제기차기',img:'/card/img/ny/ny_16.jpg?v=3',th:'/card/img/ny/thumb/ny_16_t.jpg?v=3',bg:'#9DC8F6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn17',n:'널뛰기',img:'/card/img/ny/ny_17.jpg?v=3',th:'/card/img/ny/thumb/ny_17_t.jpg?v=3',bg:'#94C5F7',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn18',n:'딱지치기',img:'/card/img/ny/ny_18.jpg?v=3',th:'/card/img/ny/thumb/ny_18_t.jpg?v=3',bg:'#A7C8EE',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn19',n:'구슬치기',img:'/card/img/ny/ny_19.jpg?v=3',th:'/card/img/ny/thumb/ny_19_t.jpg?v=3',bg:'#A5CFF8',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn20',n:'새해 인사 남매',img:'/card/img/ny/ny_20.jpg?v=3',th:'/card/img/ny/thumb/ny_20_t.jpg?v=3',bg:'#ECEEE4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn21',n:'군고구마',img:'/card/img/ny/ny_21.jpg?v=3',th:'/card/img/ny/thumb/ny_21_t.jpg?v=3',bg:'#DFE7E1',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn22',n:'복주머니',img:'/card/img/ny/ny_22.jpg?v=3',th:'/card/img/ny/thumb/ny_22_t.jpg?v=3',bg:'#BCB9B1',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn23',n:'눈사람과 2027',img:'/card/img/ny/ny_23.jpg?v=3',th:'/card/img/ny/thumb/ny_23_t.jpg?v=3',bg:'#E2EBE7',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn24',n:'눈싸움',img:'/card/img/ny/ny_24.jpg?v=3',th:'/card/img/ny/thumb/ny_24_t.jpg?v=3',bg:'#E3EBE7',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn25',n:'아기 양 새해 인사',img:'/card/img/ny/ny_25.jpg?v=3',th:'/card/img/ny/thumb/ny_25_t.jpg?v=3',bg:'#E3EBE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
   /* v6.3 261219 2상품 · 대표 17:41 첨부 열하나(갈래 4 시골 겨울 풍경 · 글씨 넣은 판) */
{k:'pn26',n:'초가 마당 눈사람',img:'/card/img/ny/ny_26.jpg?v=3',th:'/card/img/ny/thumb/ny_26_t.jpg?v=3',bg:'#A6C9F4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn27',n:'처마 고드름',img:'/card/img/ny/ny_27.jpg?v=3',th:'/card/img/ny/thumb/ny_27_t.jpg?v=3',bg:'#8BBEF5',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn28',n:'장독대와 2027',img:'/card/img/ny/ny_28.jpg?v=3',th:'/card/img/ny/thumb/ny_28_t.jpg?v=3',bg:'#9FC6F4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn29',n:'돌담길 남매',img:'/card/img/ny/ny_29.jpg?v=3',th:'/card/img/ny/thumb/ny_29_t.jpg?v=3',bg:'#99C1F0',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn30',n:'싸리문 앞',img:'/card/img/ny/ny_30.jpg?v=3',th:'/card/img/ny/thumb/ny_30_t.jpg?v=3',bg:'#9BC2F1',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn31',n:'논두렁 마을',img:'/card/img/ny/ny_31.jpg?v=3',th:'/card/img/ny/thumb/ny_31_t.jpg?v=3',bg:'#9ABBE6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn32',n:'느티나무 썰매',img:'/card/img/ny/ny_32.jpg?v=3',th:'/card/img/ny/thumb/ny_32_t.jpg?v=3',bg:'#B0C1DD',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn33',n:'우물가 두레박',img:'/card/img/ny/ny_33.jpg?v=3',th:'/card/img/ny/thumb/ny_33_t.jpg?v=3',bg:'#92C0F0',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn34',n:'우물가 남매',img:'/card/img/ny/ny_34.jpg?v=3',th:'/card/img/ny/thumb/ny_34_t.jpg?v=3',bg:'#92BBED',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn35',n:'장승 고갯길',img:'/card/img/ny/ny_35.jpg?v=3',th:'/card/img/ny/thumb/ny_35_t.jpg?v=3',bg:'#A6C8EE',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn36',n:'청사초롱 밤',img:'/card/img/ny/ny_36.jpg?v=3',th:'/card/img/ny/thumb/ny_36_t.jpg?v=3',bg:'#2F5BA3',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
   /* v6.4 261219 2상품 · 대표 18:11 첨부 여덟(갈래 5 설날 집안 · 글씨 넣은 판 · 정사각 한 장 뺌) */
{k:'pn37',n:'가마솥 떡국',img:'/card/img/ny/ny_37.jpg?v=3',th:'/card/img/ny/thumb/ny_37_t.jpg?v=3',bg:'#CBDCF4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn38',n:'가래떡 2027',img:'/card/img/ny/ny_38.jpg?v=3',th:'/card/img/ny/thumb/ny_38_t.jpg?v=3',bg:'#CDDFF8',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn39',n:'복조리',img:'/card/img/ny/ny_39.jpg?v=3',th:'/card/img/ny/thumb/ny_39_t.jpg?v=3',bg:'#DFE4F1',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn40',n:'아궁이 불',img:'/card/img/ny/ny_40.jpg?v=3',th:'/card/img/ny/thumb/ny_40_t.jpg?v=3',bg:'#BB825C',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn41',n:'화로 군밤',img:'/card/img/ny/ny_41.jpg?v=3',th:'/card/img/ny/thumb/ny_41_t.jpg?v=3',bg:'#CDC3C3',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn42',n:'절구 찧기',img:'/card/img/ny/ny_42.jpg?v=3',th:'/card/img/ny/thumb/ny_42_t.jpg?v=3',bg:'#C8C3CF',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn43',n:'소반 한과',img:'/card/img/ny/ny_43.jpg?v=3',th:'/card/img/ny/thumb/ny_43_t.jpg?v=3',bg:'#D9BDB2',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn44',n:'만두 빚기',img:'/card/img/ny/ny_44.jpg?v=3',th:'/card/img/ny/thumb/ny_44_t.jpg?v=3',bg:'#D1A78E',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
   /* v6.5 261219 2상품 · 대표 18:15 첨부 셋(갈래 6 새해 하늘 · 해돋이) */
{k:'pn45',n:'바닷가 해돋이',img:'/card/img/ny/ny_45.jpg?v=3',th:'/card/img/ny/thumb/ny_45_t.jpg?v=3',bg:'#CFD7ED',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn46',n:'2027 연 해돋이',img:'/card/img/ny/ny_46.jpg?v=4',th:'/card/img/ny/thumb/ny_46_t.jpg?v=4',bg:'#BACEF7',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn47',n:'설산 해돋이',img:'/card/img/ny/ny_47.jpg?v=3',th:'/card/img/ny/thumb/ny_47_t.jpg?v=3',bg:'#C6C7E2',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn48',n:'투호 2027',img:'/card/img/ny/ny_48.jpg?v=3',th:'/card/img/ny/thumb/ny_48_t.jpg?v=3',bg:'#CBBCB7',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn49',n:'연 들고 새해 인사',img:'/card/img/ny/ny_49.jpg?v=3',th:'/card/img/ny/thumb/ny_49_t.jpg?v=3',bg:'#C6BBC0',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn50',n:'남매 큰절',img:'/card/img/ny/ny_50.jpg?v=3',th:'/card/img/ny/thumb/ny_50_t.jpg?v=3',bg:'#C7B7B2',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn51',n:'장독대 앞 아이',img:'/card/img/ny/ny_51.jpg?v=3',th:'/card/img/ny/thumb/ny_51_t.jpg?v=3',bg:'#CDB3B0',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn52',n:'강아지 안은 까까머리',img:'/card/img/ny/ny_52.jpg?v=3',th:'/card/img/ny/thumb/ny_52_t.jpg?v=3',bg:'#C9BCC1',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn53',n:'처마 고드름 아이',img:'/card/img/ny/ny_53.jpg?v=3',th:'/card/img/ny/thumb/ny_53_t.jpg?v=3',bg:'#C3B5B8',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn54',n:'설 장터 나들이',img:'/card/img/ny/ny_54.jpg?v=3',th:'/card/img/ny/thumb/ny_54_t.jpg?v=3',bg:'#CDABA6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn55',n:'엿장수',img:'/card/img/ny/ny_55.jpg?v=3',th:'/card/img/ny/thumb/ny_55_t.jpg?v=3',bg:'#C5A79A',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn56',n:'뻥튀기',img:'/card/img/ny/ny_56.jpg?v=3',th:'/card/img/ny/thumb/ny_56_t.jpg?v=3',bg:'#BFA59B',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn57',n:'군고구마',img:'/card/img/ny/ny_57.jpg?v=3',th:'/card/img/ny/thumb/ny_57_t.jpg?v=3',bg:'#C1A196',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn58',n:'시골 정류장',img:'/card/img/ny/ny_58.jpg?v=3',th:'/card/img/ny/thumb/ny_58_t.jpg?v=3',bg:'#C3A7A7',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn59',n:'소달구지',img:'/card/img/ny/ny_59.jpg?v=3',th:'/card/img/ny/thumb/ny_59_t.jpg?v=3',bg:'#CAAB9F',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn60',n:'물레방아 썰매',img:'/card/img/ny/ny_60.jpg?v=3',th:'/card/img/ny/thumb/ny_60_t.jpg?v=3',bg:'#C4AFB2',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn61',n:'디딜방아 참새',img:'/card/img/ny/ny_61.jpg?v=3',th:'/card/img/ny/thumb/ny_61_t.jpg?v=3',bg:'#CDAFA4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn62',n:'짚더미 놀이',img:'/card/img/ny/ny_62.jpg?v=3',th:'/card/img/ny/thumb/ny_62_t.jpg?v=3',bg:'#D1AA8F',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn63',n:'귤 2027',img:'/card/img/ny/ny_63.jpg?v=3',th:'/card/img/ny/thumb/ny_63_t.jpg?v=3',bg:'#C7967A',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn64',n:'민화 모란',img:'/card/img/ny/ny_64.jpg?v=3',th:'/card/img/ny/thumb/ny_64_t.jpg?v=3',bg:'#C08B71',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn65',n:'민화 연꽃 원앙',img:'/card/img/ny/ny_65.jpg?v=3',th:'/card/img/ny/thumb/ny_65_t.jpg?v=3',bg:'#B5A189',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn66',n:'보자기 선물',img:'/card/img/ny/ny_66.jpg?v=3',th:'/card/img/ny/thumb/ny_66_t.jpg?v=3',bg:'#D6CEC4',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn67',n:'오색 노리개',img:'/card/img/ny/ny_67.jpg?v=3',th:'/card/img/ny/thumb/ny_67_t.jpg?v=3',bg:'#CFC1B6',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn68',n:'단청 풍경',img:'/card/img/ny/ny_68.jpg?v=3',th:'/card/img/ny/thumb/ny_68_t.jpg?v=3',bg:'#C2C1B9',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn69',n:'복주머니 2027',img:'/card/img/ny/ny_69.jpg?v=3',th:'/card/img/ny/thumb/ny_69_t.jpg?v=3',bg:'#C6B6A9',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn70',n:'나전칠기 함',img:'/card/img/ny/ny_70.jpg?v=3',th:'/card/img/ny/thumb/ny_70_t.jpg?v=3',bg:'#C7BDB3',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn71',n:'청사초롱',img:'/card/img/ny/ny_71.jpg?v=3',th:'/card/img/ny/thumb/ny_71_t.jpg?v=3',bg:'#CDC3B8',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn72',n:'창살 불빛',img:'/card/img/ny/ny_72.jpg?v=3',th:'/card/img/ny/thumb/ny_72_t.jpg?v=3',bg:'#C2B7A8',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn73',n:'구름무늬 비단',img:'/card/img/ny/ny_73.jpg?v=3',th:'/card/img/ny/thumb/ny_73_t.jpg?v=3',bg:'#B3ADA5',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn74',n:'엽전 꾸러미',img:'/card/img/ny/ny_74.jpg?v=3',th:'/card/img/ny/thumb/ny_74_t.jpg?v=3',bg:'#CEC3B5',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn75',n:'처마 곶감',img:'/card/img/ny/ny_75.jpg?v=3',th:'/card/img/ny/thumb/ny_75_t.jpg?v=3',bg:'#BBAE9F',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn76',n:'민화 소나무 까치',img:'/card/img/ny/ny_76.jpg?v=3',th:'/card/img/ny/thumb/ny_76_t.jpg?v=3',bg:'#B39E82',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1},
{k:'pn77',n:'민화 십장생',img:'/card/img/ny/ny_77.jpg?v=3',th:'/card/img/ny/thumb/ny_77_t.jpg?v=3',bg:'#ADA284',a:'#C8202F',e:['#9E1420','#B81A27','#86101B'],ny:1}];
ART=ART.concat(ARTI);
function artImg(k){for(var i=0;i<ARTI.length;i++){if(ARTI[i].k===k)return ARTI[i]}return null}
var artV2=art;
art=function(k,a){var I=artImg(k);if(I)return '<img class="artimg" alt="" src="'+I.img+'" style="display:block;width:100%;height:auto">';return artV2(k,a)};
