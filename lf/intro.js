/* 사랑흐름 공통 부품 · 상품 입구(소개) 표준 틀 (lf/intro.js)
 * v1.16 · 2026-12-15 12:10 · 총괄 · AI-1215-07 △ 접힘 칸 위 제목 한 줄 foldTitle(있을 때만) · [무손] v1.15 전부
 * v1.15 · 2026-12-15 11:20 · 총괄 · 크로스 점검 보고서 3-1 · 3-3 · 2-5(대표 10:58 OK) · 견본 도는 그림의 이름을 그림 위에 겹치지 않고 그림 아래 남색 띠로(그림 속 글과 엉킴 0) · 「견본 더 보기」 금색 → 남색 · 「이미 만드신 분」은 첫 장 한 줄만(끝 장 상자 걷음) · [무손] v1.14 전부
 * v1.14 · 2026-12-15 00:40 · 총괄 · 대표 00:26 「첫 화면에 텍스트 3줄 · 뭔지도 모르는데」 · 23:09 「타이틀 맨 위 · 그림이 눈을 끌고」 → (hideH1:true 면 이름 줄 생략 · 화면이 따로 이름을 단 곳) 제목이 두 줄 넘는 글(<br> · 16자 넘음)이면 맨 위 제목 = 상품 이름 한 줄(document.title 앞) · 그 글은 둘째 장(이런 게 돼요) 맨 위로 내림 · 일곱 입구 한 번에 · [무손] v1.13 전부
 * v1.13 · 2026-12-14 23:20 · 총괄 · 대표 23:09 「타이틀 맨 위 · 그림이 눈을 끌고 · 기능 · 설명은 아래」 · 사전 v1.3 4장 3 · 4 · 실수 목록 22 · 우리-1214-27 · 33 · AI-1214-22 → 맨 위 경로 줄(비즈니스 › ○○) · 「n / N · 이름」 · 「바로 ○○ 만들기 ›」 · 막대 걷음(경로는 위 띠 한 줄 frame.js) · 제목 바로 아래 큰 「○○ 전체 보기 ›」 단추 걷고 첫 장 맨 끝 작은 글 줄로(세 칸 원칙 길은 남김) · 아래 「‹ 이전 장 · 점 · 다음 장 ›」 그대로 · 각 방 고칠 것 없음
 * v1.12 · 2026-12-14 08:50 · 총괄 · 상품-1213-07 크로스 점검 · icons.js 를 사랑흐름 주소로 불러 uriyagi.kr 404 없앰 · [무손] v1.11 전부
 * v1.11 · 2026-12-13 19:35 · 총괄 · AI-1213-05 ① · 총괄-1213-20 ② 입구 첫 장 영상 위 한 줄: watchTop 영상 표지 글 = watch[0].title(있으면 그 글 · 빈 글 '' 이면 글 없음 · 없으면 예전처럼 「영상으로 보기」) · 글은 <b class="wtt"> · [무손] v1.10 전부
 * v1.10 · 2026-12-13 00:50 · 총괄 · 대표 23:32 「이미 쓰고 계신가요?」 말 쓰지 않음 → v1.9 미리보기 바꾸기를 끔(「이미 만드신 분」 그대로)
 * v1.9 · 2026-12-12 23:35 · 총괄 · 설계도 v3 화면 D 미리보기(?pv=1 켠 휴대폰만) · 「이미 만드신 분」 줄 · 상자 → 「이미 쓰고 계신가요? 내 서비스 ›」 한 줄 · 평소 화면은 v1.8 그대로
 * v1.8 · 2026-12-12 22:45 · 총괄 · 이사회 121차 결정 1 · 3 · 대표 22:36 「권고대로」 · 입구에서 「함께 쓰면 좋은 상품」 · 패키지 큰 상자 · 다복 명함 견본 뺌 → 만들기 화면 바닥 「여러 서비스를 함께 준비하신다면 · 사랑흐름 패키지 ›」 한 줄 · 「함께 쓰면 좋아요」 화면 없어짐(o.pair 는 받아도 안 그림)
 * v1.7 · 2026-12-12 21:05 · 총괄 · AI-1212-09 · 대표 20:54 「첫 화면에 영상 · 시간 글은 빼고」 · 새 칸 watchTop:true → watch[0] 을 ① 제목 아래(전체 보기 단추 다음) 큰 표지 + ▶ + 「영상으로 보기」 · ③ 화면에선 뺌(겹침 없음) · 재생 창에 표지(poster)
 * v1.6 · 2026-12-12 20:55 · 총괄 · 대표 20:43 「이미 만드신 분」 단추(첫 화면 줄 · 만들기 상자)도 ② 전체 보기로 · 단 원장 hallMine:true(② 맨 위 「내 ○○ ›」 확인됨) 상품만 · 아니면 지금처럼 ③
 * v1.5 · 2026-12-12 20:55 · 총괄 · 대표 20:31 · 20:33 「세 칸 원칙」(① 입구 ② 전체 보기 ③ 내 것 · 내 것은 전체 보기 안에서 찾아 들어감) → 입구 첫 단추 = 제목 바로 아래 「○○ 전체 보기 ›」(원장 hall · 없으면 안 붙임 · 생기면 원장만 고침)
 * v1.4 · 2026-12-12 20:40 · 총괄 · 대표 20:14 「이야기방 입구에서 이야기방으로 바로 들어갈 길이 없다」 → 원장 home 이 입구와 다른 상품(이야기방 = 마당 · 놀이 = 놀이판)은 첫 화면 견본 아래 「○○ 들어가기 ›」 큰 단추 · o.enter 로 바꿈
 * v1.3 · 2026-12-12 20:25 · 총괄 · 대표 20:14 사진(이야기방 입구) — 「‹ 사랑흐름으로 돌아가기」 알약이 위 「1 / 5」 줄을 가림 → 알약이 있으면 화면을 그만큼 내림 · 위 이름과 같은 제목(「이렇게 쓰여요」 두 번) 숨김
 * v1.2 · 2026-12-12 16:40 · 총괄 · 대표 16:36 「이대로 진행」 → 한 화면씩을 기본으로 켬(일곱 입구 · 각 방 고칠 것 없음 · 예전 꼴은 ?lfi=old)
 * v1.1 · 2026-12-12 16:10 · 총괄 · 대표 15:37 「짧은 건 한 화면에 둘 · 설득 순서는 그대로」 → 아홉 덩이를 여섯 화면으로: ① 이렇게 쓰여요 ② 이런 게 돼요 ③ 영상 · 보내는 법 ④ 알아 두기 ⑤ 준비물 + ○○ 만들기 ⑥ 함께 쓰면 좋아요 + 패키지
 * v1.0 · 2026-12-12 15:40 · 총괄 · 대표 15:19 「입구가 길고 어수선해 손님이 나감 · 한 화면에 하나씩」(상품-1212-18) · 같은 데이터를 화면 하나씩 넘기는 꼴(pages) 더함
 *   꼴 = 마음 카드 만들기 make-wiz(위 「2 / 6 · 이름」 + 막대 · 아래 「‹ 이전」 · 「다음 ›」) · 옆으로 밀어도 넘어감 · 위 「바로 ○○ 만들기 ›」 · 첫 화면에 「이미 만드신 분 · 내 ○○ 보기 ›」
 *   화면: ① 이렇게 쓰여요(제목 · 견본) ② 이런 게 돼요 ③ 영상으로 보기 ④ 보내는 법 ⑤ 알아 두기(상품 설명 · 자주 묻는 질문) ⑥ 준비물 ⑦ ○○ 만들기(이미 만드신 분) ⑧ 함께 쓰면 좋아요 ⑨ 사랑흐름 패키지 구매 · 빈 덩이는 건너뜀
 *   켜기: 주소에 ?lfi=pg (대표 미리 보기) · mount 데이터 pages:true · DEF_PG=true 면 모든 입구 · ?lfi=old 면 예전 꼴 · 각 방 고칠 것 없음
 * v0.9.1 · 2026-12-12 11:30 · 총괄 · 말 표준(대표 11:07): 설명 창 자동 카카오 단추 말 「카카오톡으로 문의하기 ›」
 * v0.9 · 2026-12-12 10:20 · 총괄 · 소통 813(AI 협업) work.loveflow.ai.kr 을 본 사이트로 보고 상대 주소를 만들던 것 → www · 뿌리 주소만 상대 · 소통 810(상품 공사) 「이미 만드신 분」 보기 · 관리 주소가 같으면 단추 하나 「내 ○○ 보기 · 수정 ›」 · 소통 812(판매 · 마케팅 · 대표 OK 09:41) 패키지 강점 ① ② ③ 말
 * v0.8.2 · 2026-12-12 10:20 · 총괄 · 실제 보기 이름 앞 ▶ 가 겹쳐 「▶ ▶」로 보이던 것(AI 협업 화면) — 이름에 ▶ 가 있으면 하나만
 * v0.8.1 · 2026-12-12 09:30 · 총괄 · 대표 08:59 「튕겨 나가면 돌아올 길」 · 공통 부품 lf/back.js 저절로 부름
 * v0.8 · 2026-12-12 09:00 · 총괄 · 대표 08:10 · 08:42 「체계 · 일관성 · 같은 자리 · 준비물 · 패키지 강점 · 관리 하나」 → 「사랑흐름 손님 길 표준 v1」 열한 자리를 이 부품 하나가 그림
 *   새 칸: faq:[{q,a}] 자주 묻는 질문(자리 5 · 누르면 창) · prep:['준비물',…] 또는 {items,note} 만들기 전에 준비하세요(자리 6 · 만들기 바로 위)
 *   pack: 자리 10 「사랑흐름 패키지 구매」 상자 — 늘 붙음(끄려면 pack:false) · 단추 → /use/pack/?from=(key)
 *   이미 만드신 분 상자 아래 「내가 만든 것 모두 · 나의 사랑흐름 ›」(/mine/) 한 줄
 *   key: 상품 열쇠(card · home · poster · mcard · room · nori · cwp) — 패키지 · 나의 사랑흐름이 어느 상품에서 왔는지 앎
 * v0.7.1 · 2026-12-12 07:00 · 총괄 · 대표님 06:29 「카카오 채널로 문의하라면서 단추가 없다」 · 올라오는 설명 창(sheet) 글에 카카오(톡) 채널 · 상담 · 문의 말이 있고 채널 주소가 없으면 맨 아래 「카카오톡 채널로 문의하기 ›」 단추를 저절로 붙임(각 방 고칠 것 없음)
 * v0.7 · 2026-12-12 06:30 · 총괄 · 대표님 12/11 21:08 · 12/12 06:08 「만든 사람이 고치고 · 자주 들어가 볼 자리가 크게 있어야 로열티 · 구석에 조그맣게 두면 못 찾음 · 어제 명함처럼 단추 둘 · 전수로 한꺼번에」
 *   ① mine 칸 = 작은 밑줄 글 → 색 입힌 상자 「이미 만드신 분」 + 큰 단추 둘(「내 ○○ 보기 ›」 · 「수정 · 관리 ›」) · 만들기 바로 아래 · 늘 보임(check 무시)
 *      mine:{label:'내가 만든 카드', href, what:'카드', view:href(없으면 href), manage:href(없으면 href), sub:'만든 카드를 보고 · 보내고 · 수정해요'}
 *   ② 차례 고침(총괄 803번 · 명함 입구와 같게): 제목 › 이런 게 돼요 › 견본 › 영상 › 보내는 법 › 접힘(상품 설명) › 「○○ 만들기」 › 이미 만드신 분 › 함께 쓰면 좋은 상품
 *      (접힘이 만들기 아래에 있어 「만들기 › 내가 만든 › 설명」으로 뒤섞이던 것)
 * v0.6 · 2026-12-12 06:20 · 총괄 · 대표님 12/11 21:03 「「이런 게 돼요」가 단추처럼 보이는데 눌러도 아무 일이 없다 · 몇 번 지적」 · 12/12 05:59 「아직도 있냐 · 총괄은 체크 안 하냐」
 *   can 칸에 d(설명) · img(그림) · ex(실물 예시) 를 받으면 그 칸이 진짜 단추가 됨: 짧고 굵은 제목 + 「자세히 ›」 · 누르면 아래에서 올라오는 설명 창(v0.4.3 sheet 그대로 · ✕ · 바깥 · 뒤로 = 닫기 · 보던 자리)
 *   can:[{ic,t,d:['초등학생도 아는 한 줄','둘째 줄'],img,ex:{href,name}|{src,name}}] · d 없는 칸은 예전 그대로(그림만) — 각 방은 데이터만 채움 · 꼴 = /card/gift/ v1.3 · 우리 이야기 card/can.js v1 (이 표준이 나왔으니 걷고 데이터로 옮김)
 * v0.5.1 · 2026-12-05 12:50 · 총괄 · 대표님 12/5 12:37 「장황하지 않게 · 펼쳐지는 게 아니라 누르면 올라와 보고 닫고」 · 접힘(fold) 칸을 제자리에서 펼치지 않고 이름 한 줄씩 · 누르면 아래에서 올라오는 창(✕ · 바깥 누름 · 뒤로 가기 = 닫기 · 보던 자리 그대로) · 데이터(fold:[{t,html}]) 그대로 · 각 방 고칠 것 없음
 * v0.5 · 2026-12-05 11:10 · 상품 공사 · 대표님 11시 3분 「주소 복사만 해서 보내면 된다는 걸 알려야 · 1 · 2 · 3 다 해」 → steps 칸: 만들기 단추 위 세 칸 띠(① ② ③ · 칸마다 눌러 감) + 그림 한 장(완성되면 나오는 상자) · 없으면 그대로
 *   steps:{title, items:[{ic,t,href|open}], img, cap, imgOpen}
 * v0.4.2 · 2026-12-03 18:05 · 대표님 18시 1분 「영상이 비슷한 게 둘 · 사랑흐름 홈 팝업으로 달아 놓은 것을 걸어 달라」 · watch 칸에 href(화면) 도 — 누르면 그 화면 위 창(LFPeek)에서 그 화면이 열림 · 닫기 = 그 자리 · src(영상) 는 그대로
 * v0.4.1 · 2026-12-03 17:40 · 대표님 17시 37분 「아래로 늘리지 말고 두 개를 나란히 · 핵심만 · 누르면 안내」 · 영상 칸(watch · howto)을 나란히 두 칸(그림 + ▶ + 짧은 한 줄 · short 칸 · 없으면 label)
 * v0.4 · 2026-12-03 17:30 · 대표님 17시 26분 실폰 「영상을 보고 나서 만들기 · 밑에서 오르락내리락 하며 일을 하라고? · 메인에 걸린 다복 예시를 먼저 보고 › 1분 영상 보고 › 그 밑에 만들기」 · 상품 공사 지음(총괄 확인 · 소통 대장)
 *        차례를 견본 › 실제 보기(more) › 영상들(watch · 새 칸) › 1분 만드는 법(howto) › 「○○ 만들기」 › 내가 만든 › 접힘 › 함께 쓰면 좋은 상품 으로 · 영상이 만들기 아래에 있던 것을 위로
 *        watch:[{img,label,sub,src}] — 누르면 그 화면 위 창에서 영상 재생(밖으로 안 나감 · 닫기 = 그 자리) · 각 방 데이터만 · ?v= 만 올리면 새 차례
 * v0.3.2 · 2026-12-03 16:05 · 소통 533번 가(대표님 15시 39분 「견본 보기를 누르면 밖으로 튕겨내지 말고 그 안에서 · 닫기를 누르면 그 자리」) · 견본 그림 · 「견본 더 보기」를 누르면 그 화면 위 창(lf/peek.js · 우리 이야기 부품)으로 열고 「‹ 닫기」로 그 자리 · 같은 사이트 주소만 · 만들기 주소(make · new · order · buy)는 창으로 열지 않고 그대로 감 · 견본마다 peek:false 면 창 안 씀
 * v0.3.1 · 2026-12-03 15:40 · 소통 530번 ②(대표님 15시 15분 실폰 「눌러도 활성화가 늦게 됨」) · 단추 · 견본 · 더 보기 · 내가 만든 · 함께 쓰면 좋은 상품을 누르는 즉시 「여는 중…」(색 바뀜 · 뒤로 오면 풀림) · 견본은 그림 전체가 단추(그대로) / 527번 ② 함께 쓰면 좋은 상품 넷까지 한 줄(줄 안 바뀜 · 작은 글)
 * v0.3 · 2026-12-03 14:20 · 대표님 14시 4분 「견본 도는 화면 밑에 ○○ 만들기 · 다른 갈래 · 내 ○○ 관리가 따라 올라와야 · 함께 쓰면 좋은 상품이 중간에 끼면 흐름이 깨짐 · 하던 상품을 마무리하고 나서」(소통 517번 ①)
 *        › 차례를 만들기 › 접힘 › 영상 › 함께 쓰면 좋은 상품(맨 끝)으로 · mine 칸(「내가 만든 ○○ ›」 만들기 아래 작은 글 · 514번 · 대표님 OK 14시 6분)
 *        · mine.check:true 면 그 화면이 실제로 있을 때만 보임(아직 안 올라온 화면으로 보내지 않음)
 *        · 함께 쓰면 좋은 상품 아이콘은 lf/icons.js 표대로(각 방이 넘긴 ic 보다 표가 먼저 · 517번 ②) · 각 방 고칠 것 없음(?v= 만 올리면 새 차례)
 * v0.2.1 · 2026-12-03 12:50 · 견본 주소 규칙 주석만 더함(동작 그대로 · ?v=2 그대로)
 * v0.2 · 2026-12-03 11:35 · 대표님 「강점을 먼저 설명하고 견본을 보게 · 견본 먼저 보고 바로 만들기로 흘러 들어가면 강점을 모른 채 들어감」 › 차례를 강점 › 견본 › 만들기로 바꿈
 * v0.1 · 2026-12-03 · 총괄 지음 · 대표님 12월 3일 11시 10분 · 11시 23분
 *   「견본을 먼저 풍성하게 보여 주고 → 그 속 기능 → 만들기로 · 일곱 상품 표준 틀 하나로 · 말로만 하지 말고 엔진을 장착시켜 줘라」
 *
 * 차례(바꾸지 않음):
 *   ① 제목(강점 한 줄) ② 이런 게 돼요(강점) ③ 견본 도는 창(「이렇게 쓰여요」 · 명함 방 card/my v21 꼴 · 옆으로 · 저절로 넘어감 · 손대면 멈춤 · 누르면 그 견본)
 *   ④ 견본 더 보기 ⑤ 「○○ 만들기」 단추 하나 + 그 아래 작은 글 「내가 만든 ○○ ›」(mine)
 *   ⑥ 접힘 칸(다른 갈래 · 내 ○○ 관리 등 · 누르면 펼침) ⑦ 1분 만드는 법 영상 ⑧ 맨 끝 「함께 쓰면 좋은 상품」(하던 상품을 마친 뒤)
 *   값은 넣지 않음(값은 만들기 안 · 결제 직전에만)
 *   견본 주소 규칙(261203 · 소통 486번): 견본마다 「그 견본 실물」 주소(누른 그림과 같은 것이 열림) · 실물이 없으면 그 견본을 골라 둔 만들기(예 /card/make.html?art=pa01) · 다른 견본 · 다른 상품으로 보내지 않음
 *
 * 쓰는 법 — 각 방은 데이터만 채움:
 *   <div id="lfIntro"></div>
 *   <script src="/lf/intro.js?v=1"></script>
 *   <script>LFIntro.mount('lfIntro',{ title:'…', samples:[{img,tag,name,href,fit}], more:{href}, can:[{ic,t}],
 *     pair:{text,items:[{ic,name,href}]}, howto:{img,sub,open:function(){…}}, make:{label,href,note}, mine:{label,href,check}, fold:[{t,html}], color:'#C8202F' })</script>
 * © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지.
 */
(function () {
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function css(c) {
    if (document.getElementById('lfiCss')) return;
    var s = document.createElement('style'); s.id = 'lfiCss';
    s.textContent = ''
      + '.lfi{--lc:' + c + ';max-width:520px;margin:0 auto;padding:10px 16px 28px;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#2E3A46}'
      + '.lfi .vr{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 14px}.lfi .vr.v1{grid-template-columns:1fr}'
      + '.lfi .vt{border:1px solid #E8E2D6;background:#fff;border-radius:14px;padding:8px;cursor:pointer;font:inherit;text-align:center;box-shadow:0 2px 8px rgba(30,42,58,.06)}'
      + '.lfi .vt i{display:block;position:relative;height:150px;border-radius:10px;background:#F3EEE4 center/contain no-repeat}'
      + '.lfi .vt u{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:44px;height:44px;line-height:44px;border-radius:50%;background:rgba(200,32,47,.92);color:#fff;text-decoration:none;font-size:18px;box-shadow:0 4px 10px rgba(0,0,0,.25)}'
      + '.lfi .vt b{display:block;margin-top:8px;font-size:14.5px;line-height:1.35;color:#1E2A3A;word-break:keep-all}'
      + '.lfi h1{font-family:"Gowun Batang",serif;font-size:23px;line-height:1.45;text-align:center;margin:8px 0 14px;word-break:keep-all;color:#1E2A3A}'
      + '.lfi .sw{position:relative}.lfi .swr{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;border-radius:18px;box-shadow:0 8px 20px rgba(30,74,118,.22);-webkit-overflow-scrolling:touch}.lfi .swr::-webkit-scrollbar{display:none}'
      + '.lfi .swr a{flex:0 0 100%;min-width:0;scroll-snap-align:start;position:relative;height:300px;background:#E8E2D6 center/cover no-repeat;display:block;color:#fff;text-decoration:none}'
      + '.lfi .swr a.ct{background-size:contain;background-color:#FFFCF7}'
      + '.lfi .swr a{padding-bottom:62px;box-sizing:border-box;background-origin:content-box;background-clip:content-box}'
      + '.lfi .swr span{position:absolute;left:0;right:0;bottom:0;height:62px;z-index:1;background:#1E4A76;padding:8px 92px 0 16px;box-sizing:border-box}.lfi .swr span i{font-style:normal;font-size:13px;color:#F3E3C0;font-weight:800}.lfi .swr span b{display:block;font-size:18px;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'
      + '.lfi .swr span em{position:absolute;right:14px;bottom:17px;font-style:normal;font-size:13px;font-weight:800;color:#fff;border:1px solid rgba(255,255,255,.7);border-radius:999px;padding:3px 10px}'
      + '.lfi .swd{position:absolute;left:0;right:0;bottom:72px;z-index:2;text-align:center;pointer-events:none}.lfi .swd i{display:inline-block;width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.5);margin:0 3px;transition:width .2s}.lfi .swd i.on{background:#fff;width:18px;border-radius:4px}'
      + '.lfi .swb{position:absolute;top:50%;transform:translateY(-50%);z-index:3;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.85);color:#1E4A76;font-size:20px;font-weight:800;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.2)}.lfi .swb.l{left:8px}.lfi .swb.r{right:8px}'
      + '.lfi .bx0{margin:0 0 18px}.lfi .sh{margin:0 0 8px;font-size:17px;color:#1E4A76;text-align:center}'
      + '.lfi .more{display:block;text-align:center;margin:10px 0 0;padding:13px;border-radius:14px;background:#1E4A76;color:#fff;font-weight:800;font-size:16px;text-decoration:none}'
      + '.lfi .bx{background:#FFFCF7;border:1px solid #E6DDCF;border-radius:16px;padding:14px 16px;margin:14px 0 0}.lfi .bx h2{margin:0 0 8px;font-size:17px;color:#1E4A76}'
      + '.lfi .cn{display:grid;grid-template-columns:1fr 1fr;gap:8px}.lfi .cn div{background:#fff;border:1px solid #EEE6D9;border-radius:12px;padding:10px;font-size:14px;line-height:1.45;word-break:keep-all}.lfi .cn b{display:block;font-size:22px;margin-bottom:2px}'
      + '.lfi .cn .cnb{display:block;width:100%;text-align:left;font:inherit;color:inherit;background:#fff;border:1.5px solid #D9CDB8;border-radius:12px;padding:10px 10px 9px;cursor:pointer;box-shadow:0 2px 6px rgba(30,42,58,.07);word-break:keep-all}.lfi .cn .cnb:active{transform:scale(.98);border-color:var(--lc)}'
      + '.lfi .cn .cnb b{display:block;font-size:22px;margin-bottom:3px}.lfi .cn .cnb strong{display:block;font-size:14.5px;line-height:1.4;color:#1E2A3A}.lfi .cn .cnb em{display:block;margin-top:6px;font-style:normal;font-size:13px;font-weight:800;color:var(--lc)}'
      + '.lfi-shb .ci{font-size:38px;line-height:1;text-align:center;margin:4px 0 8px}.lfi-shb p{margin:0 0 10px;font-size:16px;line-height:1.7}.lfi-shb .cim{display:block;width:100%;margin:6px 0 10px}.lfi-shb .cex{display:block;margin:12px 0 4px;padding:14px;border-radius:12px;background:#F1F5FA;color:#1E4A76;font-weight:800;font-size:15px;text-decoration:none;text-align:center;border:0;width:100%;font-family:inherit;cursor:pointer}'
      + '.lfi .mb{margin:18px 0 0;padding:16px 16px 14px;border-radius:16px;background:#EEF3F9;border:1px solid #D7E2EE}.lfi .mb>b{display:block;font-size:16.5px;color:#1E4A76}.lfi .mb p{margin:4px 0 12px;font-size:14.5px;line-height:1.5;color:#4A525C;word-break:keep-all}'
      + '.lfi .mb .mr{display:flex;gap:8px}.lfi .mb .mr a{flex:1;min-width:0;text-align:center;padding:14px 4px;border-radius:12px;font-weight:800;font-size:15.5px;text-decoration:none;word-break:keep-all;background:#fff;border:1.5px solid #1E4A76;color:#1E4A76}.lfi .mb .mr a.v{background:#1E4A76;color:#fff}'
      + '.lfi .pp{background:#FFF9EC;border-color:#EAD9B0}.lfi .pp ul{margin:6px 0 0;padding-left:20px}.lfi .pp li{margin:4px 0;font-size:15px;line-height:1.55;word-break:keep-all}.lfi .pp .pn{margin:8px 0 0;font-size:13.5px;color:#6B6257}'
      + '.lfi .fq h2,.lfi .pk h2{margin:0 0 8px}.lfi .mb .hub{display:block;margin-top:10px;text-align:center;font-size:14px;font-weight:800;color:#1E4A76}'
      + '.lfi .pk{background:linear-gradient(180deg,#F3F0FA,#fff);border-color:#D9D0EE}.lfi .pk ol{margin:6px 0 10px;padding-left:20px}.lfi .pk li{margin:6px 0;font-size:15px;line-height:1.55;word-break:keep-all}.lfi .pk li b{color:#2A1F5C}.lfi .pk .pkx{display:block;margin:4px 0 10px;font-size:14px;font-weight:800;color:#4B33B0}.lfi .pk .pkb{display:block;text-align:center;padding:15px;border-radius:12px;background:#4B33B0;color:#fff;font-weight:800;font-size:16.5px;text-decoration:none}'
      + '.lfi .pr p{margin:0 0 10px;font-size:14.5px;line-height:1.6;word-break:keep-all}.lfi .pr .pi{display:flex;gap:8px}.lfi .pr .pi a{flex:1;text-align:center;background:#fff;border:1px solid #E6DDCF;border-radius:12px;padding:10px 4px;font-size:13.5px;font-weight:800;color:#1E4A76;text-decoration:none}.lfi .pr .pi a b{display:block;font-size:22px}'
      + '.lfi .ht{display:flex;align-items:center;gap:14px;background:#fff;border:1px solid #E6DDCF;border-radius:16px;padding:12px;margin:14px 0 0;cursor:pointer;width:100%;text-align:left;font:inherit;color:inherit}.lfi .ht img{width:72px;height:128px;object-fit:cover;border-radius:12px;flex:none}.lfi .ht b{display:block;font-size:16.5px;color:#1E2B4A}.lfi .ht span{display:block;font-size:13.5px;color:#5b6470;margin-top:4px;line-height:1.5}'
      + '.lfi .st{margin:18px 0 0;background:#fff;border-radius:18px;padding:14px 12px 12px;box-shadow:0 2px 10px rgba(27,44,71,.05)}.lfi .st h2{margin:0 0 10px;font-size:16px;text-align:center}'
      + '.lfi .sr{display:flex;align-items:stretch;gap:2px}.lfi .sa{align-self:center;color:#B9AF9F;font-weight:800}.lfi .si{flex:1;min-width:0;display:flex;flex-direction:column;align-items:center;gap:3px;padding:10px 4px;border-radius:12px;background:#F7F4EE;text-decoration:none;color:#1D2433;position:relative;word-break:keep-all;text-align:center}'
      + '.lfi .si em{position:absolute;top:5px;left:7px;font-style:normal;font-size:11px;font-weight:800;color:var(--lc)}.lfi .si i{font-style:normal;font-size:22px}.lfi .si b{font-size:12.5px;line-height:1.35}'
      + '.lfi .sp{display:block;width:100%;margin:10px 0 0;padding:0;border:0;background:none;cursor:pointer}.lfi .sp img{display:block;width:100%;border-radius:12px;border:1px solid #EEE7DA}.lfi .sp small{display:block;margin-top:6px;font-size:12px;color:#6A737D}'
      + '.lfi .go{display:block;text-align:center;margin:16px 0 0;padding:16px;border-radius:14px;background:var(--lc);color:#fff;font-weight:800;font-size:17px;text-decoration:none;box-shadow:0 6px 14px rgba(0,0,0,.14)}'
      + '.lfi [hidden]{display:none!important}.lfi .mn{display:block;text-align:center;margin:10px 0 0;font-size:14px;font-weight:700;color:#1E4A76;text-decoration:underline;text-underline-offset:3px}'
      + '.lfi .pr .pi{flex-wrap:nowrap;gap:6px}.lfi .pr .pi a{min-width:0;padding:10px 2px;word-break:keep-all}.lfi .pr .pi.n4 a{font-size:12px}.lfi .pr .pi.n4 a b{font-size:20px}'
      + '.lfi a.ing{opacity:.72;pointer-events:none}.lfi .go.ing,.lfi .more.ing{filter:brightness(.88)}.lfi .swr a.ing::before{content:"여는 중…";position:absolute;inset:0;z-index:3;display:grid;place-items:center;background:rgba(20,32,48,.45);color:#fff;font-weight:800;font-size:17px}'
      + '.lfi .gn{text-align:center;font-size:13px;color:#667085;margin:8px 0 0}'
      + '.lfi details{background:#fff;border:1px solid #E6DDCF;border-radius:14px;margin:10px 0 0;padding:0 14px}.lfi summary{padding:13px 0;font-weight:800;font-size:15px;color:#1E4A76;cursor:pointer;list-style:none}.lfi summary::after{content:" ▾";color:#999}.lfi details[open] summary::after{content:" ▴"}.lfi details .fd{padding:0 0 12px;font-size:14px;line-height:1.7}'
      + '.lfi .fl{background:#fff;border:1px solid #E6DDCF;border-radius:14px;margin:12px 0 0;overflow:hidden}.lfi .flb{display:flex;justify-content:space-between;align-items:center;width:100%;background:none;border:0;border-top:1px solid #EFE8DC;padding:13px 14px;font:inherit;font-weight:800;font-size:15px;color:#1E4A76;cursor:pointer;text-align:left}.lfi .flb:first-child{border-top:0}.lfi .flb span{color:#9aa3ad;font-size:20px}'
      + '.lfi-sh{position:fixed;inset:0;z-index:4000;background:rgba(20,28,40,0);transition:background .2s}.lfi-sh.on{background:rgba(20,28,40,.45)}'
      + '.lfi-shp{position:absolute;left:0;right:0;bottom:0;max-width:560px;margin:0 auto;max-height:82vh;display:flex;flex-direction:column;background:#fff;border-radius:18px 18px 0 0;transform:translateY(102%);transition:transform .22s ease-out;font-family:-apple-system,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;color:#2E3A46}.lfi-sh.on .lfi-shp{transform:none}'
      + '.lfi-sht{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px 10px;border-bottom:1px solid #EFE8DC}.lfi-sht b{font-size:16.5px;color:#1E2A3A}.lfi-sht button{flex:none;border:0;background:#F1EBE0;width:34px;height:34px;border-radius:50%;font-size:15px;cursor:pointer}'
      + '.lfi-shb{overflow:auto;padding:12px 16px calc(20px + env(safe-area-inset-bottom));font-size:15px;line-height:1.75;word-break:keep-all}.lfi-shb img{max-width:100%;border-radius:10px}';
    document.head.appendChild(s);
  }
  function car(w) {
    var r = w.querySelector('.swr'), a = [].slice.call(r.children), d = w.querySelector('.swd'); if (!a.length) return;
    d.innerHTML = a.map(function () { return '<i></i>'; }).join(''); var dd = [].slice.call(d.children), n = 0, hold = 0;
    function go(k) { n = (k + a.length) % a.length; r.scrollTo({ left: n * r.clientWidth, behavior: 'smooth' }); }
    function mark() { n = Math.round(r.scrollLeft / Math.max(1, r.clientWidth)); dd.forEach(function (x, j) { x.classList.toggle('on', j === n); }); }
    r.addEventListener('scroll', mark, { passive: true }); mark();
    ['touchstart', 'pointerdown', 'wheel'].forEach(function (e) { r.addEventListener(e, function () { hold = Date.now(); }, { passive: true }); });
    w.querySelector('.swb.l').onclick = function () { hold = Date.now(); go(n - 1); };
    w.querySelector('.swb.r').onclick = function () { hold = Date.now(); go(n + 1); };
    if (!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches)) setInterval(function () { if (Date.now() - hold > 6000 && !document.hidden) go(n + 1); }, 3200);
  }
  function ic(p) { var t = window.LFIcon && LFIcon.of(p.key || p.name); return t || p.ic || ''; }
  function icons(el) {
    function fix() { [].forEach.call(el.querySelectorAll('.pr b[data-n]'), function (b) { var t = window.LFIcon && LFIcon.of(b.getAttribute('data-n')); if (t) b.textContent = t; }); }
    if (window.LFIcon) return fix();
    var sc = document.querySelector('script[data-lficons]'); if (!sc) { sc = document.createElement('script'); sc.src = 'https://www.loveflow.ai.kr/lf/icons.js?v=2'; sc.setAttribute('data-lficons', '1'); document.head.appendChild(sc); }
    sc.addEventListener('load', fix);
  }
  function isMake(u) { return /\/(make|new|order|buy|pay)(\.html|\/|$)|[?&]m=pay/.test(u || ''); }
  function peek(el, o) { if (o.peek === false) return;
    var go = function () { if (!window.LFPeek) return;
      el.addEventListener('click', function (e) { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; var a = e.target.closest && e.target.closest('.swr a[href], a.more[href]'); if (!a || !el.contains(a) || a.getAttribute('data-nopeek')) return;
        var h = a.getAttribute('href'), u; if (isMake(h)) return; try { u = new URL(h, location.href); } catch (x) { return; } if (u.origin !== location.origin) return;
        e.preventDefault(); e.stopImmediatePropagation(); a.classList.remove('ing');
        var b = a.querySelector('b'); LFPeek.open(u.pathname + u.search + u.hash, ((b ? b.textContent : (o.more && o.more.label) || '견본 더 보기') + ' · 견본').replace(/\s*›\s*/, ' ')); }, true); };
    if (window.LFPeek) return go();
    var sc = document.querySelector('script[data-lfpeek]'); if (!sc) { sc = document.createElement('script'); sc.src = 'https://www.loveflow.ai.kr/lf/peek.js?v=1'; sc.setAttribute('data-lfpeek', '1'); document.head.appendChild(sc); }
    sc.addEventListener('load', go); }
  /* v0.4 영상 창(그 화면 위 · 닫기 = 그 자리) */
  function play(src, t, img) {
    var d = document.createElement('div'); d.setAttribute('style', 'position:fixed;inset:0;z-index:99998;background:rgba(10,16,24,.92);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:14px');
    d.innerHTML = '<div style="color:#fff;font:800 15px sans-serif;margin:0 0 10px;text-align:center">' + esc(t || '') + '</div><video src="' + esc(src) + '"' + (img ? ' poster="' + esc(img) + '"' : '') + ' controls autoplay playsinline style="max-width:100%;max-height:78vh;border-radius:14px;background:#000"></video><button type="button" style="margin-top:14px;border:0;border-radius:22px;padding:11px 28px;font:800 15px sans-serif;background:#fff;color:#1E2A3A">닫기</button>';
    document.body.appendChild(d); var ov = document.documentElement.style.overflow; document.documentElement.style.overflow = 'hidden';
    function bye() { try { d.querySelector('video').pause(); } catch (e) { } d.remove(); document.documentElement.style.overflow = ov; }
    d.querySelector('button').onclick = bye; d.addEventListener('click', function (e) { if (e.target === d) bye(); });
  }
  /* ★v0.4.3 아래에서 올라오는 창 — 보고 닫고(✕ · 바깥 · 뒤로 가기) · 보던 자리 그대로 */
  function sheet(t, html) {
    var ov = document.documentElement.style.overflow, d = document.createElement('div'); d.className = 'lfi-sh';
    d.innerHTML = '<div class="lfi-shp" role="dialog" aria-label="' + esc(t) + '"><div class="lfi-sht"><b>' + esc(t) + '</b><button type="button" aria-label="닫기">✕</button></div><div class="lfi-shb">' + html + '</div></div>';
    if (/카카오(톡)?\s*(채널|상담)|채널로\s*(문의|상담|신청|말씀)/.test(html) && !/pf\.kakao/.test(html)) d.querySelector('.lfi-shb').insertAdjacentHTML('beforeend', '<a href="https://pf.kakao.com/_ExndxfX/chat" target="_blank" rel="noopener" style="display:block;margin:14px 0 4px;padding:14px;border-radius:12px;background:#FEE500;color:#191919;font-weight:800;text-align:center;text-decoration:none">카카오톡으로 문의하기 ›</a>');   /* ★v0.7.1 · v0.9.1 말 표준 */
    document.body.appendChild(d); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(function () { d.classList.add('on'); });
    var done = false;
    function bye(fromPop) { if (done) return; done = true; d.classList.remove('on'); setTimeout(function () { d.remove(); }, 220); document.documentElement.style.overflow = ov; window.removeEventListener('popstate', onPop); if (!fromPop) { try { history.back(); } catch (e) { } } }
    function onPop() { bye(true); }
    try { history.pushState({ lfish: 1 }, ''); } catch (e) { }
    window.addEventListener('popstate', onPop);
    d.querySelector('.lfi-sht button').onclick = function () { bye(false); };
    d.addEventListener('click', function (e) { if (e.target === d) bye(false); });
  }
  try { if (!window.LFBack && !document.getElementById('lfBackJs')) { var bj = document.createElement('script'); bj.id = 'lfBackJs'; bj.src = 'https://www.loveflow.ai.kr/lf/back.js?v=1'; bj.async = true; (document.head || document.documentElement).appendChild(bj); } } catch (e) {}   /* ★v0.8.1 돌아가는 길 */
  var LFB = /^(www\.)?loveflow\.ai\.kr$|^127\.0\.0\.1$|^localhost$/.test(location.hostname) ? '' : 'https://www.loveflow.ai.kr';
  /* ★v1.0 한 화면에 하나씩(대표 261212 15:19 「길고 어수선해 손님이 나감」) — 데이터는 그대로 · 같은 덩이를 화면 하나씩 · 꼴 = 마음 카드 만들기(card/make-wiz.js) 위 「2 / 6 · 이름」 + 막대 · 아래 「‹ 이전」 · 「다음 ›」 · 옆으로 밀어도 넘어감 */
  function pgOn(o) { var q = location.search; if (/[?&]lfi=old/.test(q)) return false; if (/[?&]lfi=pg/.test(q)) return true; return o.pages === true || window.LFI_PAGES === true || DEF_PG; }
  var DEF_PG = true;   /* ★v1.2 대표 16:36 OK — 일곱 입구 모두 한 화면씩(예전 꼴은 ?lfi=old) */
  function pages(h, cut, o) {
    var seg = {}, at = '<div class="lfi">'.length;
    cut.forEach(function (c) { seg[c[0]] = h.slice(at, c[1]); at = c[1]; });
    var mk = o.make ? String(o.make.label).replace(/\s*›\s*$/, '') : '만들기', mw = o.mine && o.mine.href ? (o.mine.what || (o.mine.label || '').replace(/^내가 만든\s*/, '') || '것') : '';
    var sv = seg.vids && seg.vids.replace(/<[^>]*>/g, '').trim(), ss = seg.vid && seg.vid.replace(/<[^>]*>/g, '').trim();
    var L = [   /* ★v1.1 설득 차례 그대로 · 짧은 덩이는 한 화면에 둘(대표 15:37 「짧으면 한 화면에 2개 · 순서는 흐트러지지 않게」) */
      ['이렇게 쓰여요', (seg.title || '') + (o.watchTop && o.watch && o.watch[0] ? '<button type="button" class="wtop wt" data-wi="0"><i style="background-image:url(\'' + esc(o.watch[0].img) + '\')"><u>▶</u></i>' + (o.watch[0].title === '' ? '' : '<b class="wtt">' + esc(o.watch[0].title || '영상으로 보기') + '</b>') + '</button>' : '') + (seg.samples || '') + (mw ? '<a class="pmn" href="' + esc(o.mine.view || o.mine.href) + '">이미 만드신 분 · 내 ' + esc(mw) + ' 보기 ›</a>' : '')],
      [o.canTitle || '이런 게 돼요', seg.can],
      [sv && ss ? '영상 · 보내는 법' : sv ? '영상으로 보기' : '보내는 법', (seg.vids || '') + (seg.vid || '')],
      ['알아 두기', seg.info],
      [mk, (seg.prep || '') + (seg.make || '') + (seg.pairs || '') + (seg.pair || '')]
    ].filter(function (x) { return x[1] && x[1].replace(/<[^>]*>/g, '').trim(); });
    if (L.length && L[0][1].indexOf('class="pmn"') >= 0) { L[L.length - 1][1] = L[L.length - 1][1].replace(/<div class="mb" id="lfiMine">[\s\S]*?<\/div><\/div>/, ''); }   /* ★v1.15 이미 만드신 분은 첫 장 한 줄만 */
    var N = L.length;
    var nm0 = (document.title || '').split(' · ')[0];
    return '<div class="lfi lfp">'   /* ★v1.13 위 경로 · n / N · 바로 만들기 · 막대 걷음 */
      + L.map(function (x, k) { return '<section class="pgs" data-pg="' + k + '" data-name="' + esc(x[0]) + '"' + (x[1].indexOf('class="go"') >= 0 ? ' data-mk="1"' : '') + (k ? ' hidden' : '') + '>' + x[1] + '</section>'; }).join('')
      + '<div class="pgw"><button type="button" class="pgp">‹ 이전 장</button><span class="pgd"></span><button type="button" class="pgx">다음 장 ›</button></div></div>';
  }
  function pgCss() {
    if (document.getElementById('lfiPgCss')) return;
    var s = document.createElement('style'); s.id = 'lfiPgCss';
    s.textContent = '.lfp .pgc{margin:0 0 6px;font-size:13px;color:#6B7580;word-break:keep-all}.lfp .pgc a{color:#6B7580;text-decoration:none}.lfp .pgc b{color:#1E4A76;font-weight:800}.lfp .pgt{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:2px 0 12px}.lfp .pgn{flex:1;min-width:0;font-size:15px;font-weight:800;color:#1E4A76;word-break:keep-all}.lfp .pgn em{font-style:normal;color:#8A94A0;font-weight:700;margin-right:6px}'
      + '.lfi p.ld{margin:2px 0 14px;font-size:17px;line-height:1.6;font-weight:700;color:#2E3A46;text-align:center;word-break:keep-all}'
      + '.lfp .pgj{flex:none;width:auto;white-space:nowrap;border:0;background:none;padding:4px 0;font:inherit;font-size:14px;font-weight:800;color:var(--lc);cursor:pointer;text-decoration:underline;text-underline-offset:3px}'
      + '.lfp .pgb{flex:0 0 100%;display:block;height:5px;border-radius:3px;background:#E8E2D6;overflow:hidden}.lfp .pgb u{display:block;height:100%;width:0;background:#1E4A76;transition:width .25s}'
      + '.lfp .pgs{min-height:52vh;animation:lfpIn .22s ease-out}.lfp .pgs>.bx:first-child,.lfp .pgs>.st:first-child,.lfp .pgs>.fl:first-child,.lfp .pgs>.vr:first-child,.lfp .pgs>.mb:first-child{margin-top:0}@keyframes lfpIn{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none}}'
      + '.lfp .wtop{display:block;width:100%;margin:4px 0 14px;padding:0;border:0;background:none;cursor:pointer}.lfp .wtop i{display:block;position:relative;width:100%;aspect-ratio:9/10;max-height:58vh;background:#0E1A28 center/cover no-repeat;border-radius:16px}.lfp .wtop u{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;line-height:64px;border-radius:50%;background:rgba(200,32,47,.92);color:#fff;font-size:26px;text-decoration:none;text-align:center}.lfp .wtop b{display:block;margin-top:8px;font-size:16px;color:#1E4A76}'
      + '.lfp .pmn{display:block;text-align:center;margin:14px 0 0;padding:12px;border-radius:12px;background:#EEF3F9;border:1px solid #D7E2EE;color:#1E4A76;font-weight:800;font-size:15px;text-decoration:none;word-break:keep-all}'
      + '.lfp .pgw{display:flex;align-items:center;gap:8px;margin:16px -16px 0;padding:8px 16px;position:sticky;bottom:var(--lfpb,0px);z-index:5;background:rgba(255,255,255,.97);border-top:1px solid #EEE7DA}.lfp .pgw button{flex:0 0 auto;width:auto;white-space:nowrap;padding:9px 14px;border-radius:20px;font:inherit;font-size:14.5px;font-weight:800;cursor:pointer;border:1.5px solid #1E4A76;background:#fff;color:#1E4A76}.lfp .pgw .pgx{background:#1E4A76;color:#fff}.lfp .pgw button[disabled]{visibility:hidden}.lfp .pgd{flex:1;display:flex;justify-content:center;align-items:center;gap:6px}.lfp .pgd i{display:block;width:7px;height:7px;border-radius:50%;background:#D8D0C2}.lfp .pgd i.on{width:18px;border-radius:4px;background:#1E4A76}';
    document.head.appendChild(s);
  }
  function pgWire(el, o) {
    pgCss();
    var S = [].slice.call(el.querySelectorAll('.pgs')), N = S.length, n = 0, nm = el.querySelector('.pgn'), bar = el.querySelector('.pgb u'), pv = el.querySelector('.pgp'), nx = el.querySelector('.pgx'), jp = el.querySelector('.pgj');
    var mi = -1; S.forEach(function (x, k) { if (x.getAttribute('data-mk')) mi = k; });
    function show(k, top) { n = Math.max(0, Math.min(N - 1, k)); S.forEach(function (x, j) { x.hidden = j !== n; });
      if (nm) { nm.innerHTML = '<em>' + (n + 1) + ' / ' + N + '</em>' + esc(S[n].getAttribute('data-name')); } if (bar) { bar.style.width = ((n + 1) / N * 100) + '%'; }
      pv.disabled = n === 0; nx.disabled = n === N - 1; var dd = el.querySelector('.pgd'); if (dd) { dd.innerHTML = S.map(function (x, j) { return '<i' + (j === n ? ' class="on"' : '') + '></i>'; }).join(''); } if (jp) jp.hidden = mi < 0 || n === mi;
      if (top) { var y = el.getBoundingClientRect().top + window.pageYOffset - 70; if (window.pageYOffset > y) window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' }); } }
    pv.onclick = function () { show(n - 1, 1); }; nx.onclick = function () { show(n + 1, 1); }; if (jp) jp.onclick = function () { show(mi, 1); };
    var x0 = null, y0 = 0;
    el.addEventListener('touchstart', function (e) { var t = e.target; x0 = (t.closest && t.closest('.swr,.pi,.sr')) ? null : e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', function (e) { if (x0 == null) return; var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(n + (dx < 0 ? 1 : -1), 1); }, { passive: true });
    function low() { var m = 0; [].forEach.call(document.body.querySelectorAll('*'), function (x) { if (x.closest('.lfi,.lfi-sh')) return; var cs = getComputedStyle(x); if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return; var r = x.getBoundingClientRect(); if (r.height > 0 && r.height < innerHeight * .3 && r.width > innerWidth * .6 && Math.abs(r.bottom - innerHeight) < 4) m = Math.max(m, r.height); }); el.querySelector('.lfp').style.setProperty('--lfpb', m + 'px'); }   /* 아래 고정 띠 위에 「이전 · 다음」이 늘 보이게 */
    low(); setTimeout(low, 800); setTimeout(low, 2500); setTimeout(low, 5000); setTimeout(low, 9000); addEventListener('resize', low);
    /* ★v1.13 위 「n / N · 이름」 줄이 없으니 장 제목(h2)은 그대로 보임 */   /* ★v1.3 위 「n / N · 이름」과 같은 제목이 또 나오던 것 숨김 */
    var box = el.querySelector('.lfp'); function bk() { box.style.marginTop = document.getElementById('lfBk') ? '52px' : ''; }   /* ★v1.3 「‹ ○○로 돌아가기」 알약이 위 「n / N」 줄을 가리던 것 → 알약이 있을 때 그만큼 내림 */
    bk(); try { new MutationObserver(bk).observe(document.body, { childList: true }); } catch (e) { }
    show(0, 0);
  }
  /* ★v1.4 「○○ 들어가기 ›」 — 대표 20:14 「이야기방 입구에서 우리 이야기방으로 바로 들어갈 수가 없다」 · 상품 원장(lf/products.js)의 home 이 입구와 다르면 첫 화면 견본 아래에 큰 단추 하나 · o.enter 로 바꿀 수 있음 */
  function enterBtn(el, o) {
    function pvMine() {   /* ★v1.11 261213 대표 11:12 OK · 넘기는 화면 아래 「‹ 이전 장 · 점 · 다음 장 ›」 작게(공통 아래 띠와 따로) · 끝 장은 다음 장 감춤(그 장 실행 단추가 끝) */
    /* ★v1.9 설계도 v3 화면 D 미리보기(?pv=1) · 「이미 만드신 분」 줄 · 상자 → 「이미 쓰고 계신가요? 내 서비스 ›」 한 줄(→ 나의 사랑흐름) */
      var on = false; try { on = localStorage.getItem('lf_pv') === '1'; } catch (e) { } if (!on) { return; }
      var u = 'https://www.loveflow.ai.kr/mine/';
      [].forEach.call(el.querySelectorAll('a.pmn'), function (b) { b.href = u; b.textContent = '이미 쓰고 계신가요? 내 서비스 ›'; });
      var mb = el.querySelector('#lfiMine'); if (mb) { mb.innerHTML = '<a class="pmn" href="' + u + '" style="display:block;text-align:center;padding:12px;border-radius:12px;background:#EEF3F9;color:#1E4A76;font-weight:800;text-decoration:none">이미 쓰고 계신가요? 내 서비스 ›</a>'; mb.style.background = 'none'; mb.style.border = '0'; mb.style.padding = '0'; }
    }
    function put() {
      var P = window.LFProd, x = null; if (P && o.key) { P.all.forEach(function (z) { if (z.k === o.key) { x = z; } }); }
      var href = (o.enter && o.enter.href) || (x && x.hall && x.hall !== x.entry ? x.hall : ''); if (!href || el.querySelector('.ent')) { return; }   /* ★v1.5 세 칸 원칙: 입구 첫 단추 = ② 전체 보기(원장 hall) */
      var a = document.createElement('a'); a.className = 'ent'; a.href = href; a.textContent = (o.enter && o.enter.label) || ((x ? x.n : '') + ' 전체 보기') + ' ›';
      if (!document.getElementById('lfiEntCss')) { var st = document.createElement('style'); st.id = 'lfiEntCss'; st.textContent = '.lfi a.ent{display:block;text-align:center;margin:14px 0 4px;padding:8px 4px;color:#1E4A76;font-weight:700;font-size:15px;text-decoration:underline;text-underline-offset:3px;word-break:keep-all}'; document.head.appendChild(st); }
      var s0 = el.querySelector('.pgs[data-pg="0"]') || el.querySelector('.lfi'), t = s0 && s0.querySelector('h1');
      if (s0) { s0.appendChild(a); }   /* ★v1.13 대표 23:09 「전체 보기가 왜 꼭대기에」 → 첫 장 맨 끝(견본 · 이미 만드신 분 아래) 작은 글 줄 */
      if (x && x.hallMine) {   /* ★v1.6 대표 20:43 「이미 만드신 분」도 ② 전체 보기로 · ② 맨 위 「내 ○○ ›」가 있다고 원장에 적힌(hallMine) 상품만 */
        [].forEach.call(el.querySelectorAll('a.pmn, #lfiMine a.v'), function (b) { b.href = href; });
        var mr = el.querySelector('#lfiMine .mr'); if (mr) { [].forEach.call(mr.querySelectorAll('a:not(.v)'), function (b) { b.parentNode.removeChild(b); }); var v = mr.querySelector('a.v'); if (v) { v.textContent = v.textContent.replace(/\s*›\s*$/, '').replace(/ · 수정$/, '') + ' · 수정 ›'; } }
      }
    }
    if (window.LFProd || (o.enter && o.enter.href)) { put(); return; }
    var sc = document.createElement('script'); sc.src = 'https://www.loveflow.ai.kr/lf/products.js?v=6'; sc.onload = put; document.head.appendChild(sc);
  }
  function mount(id, o) {
    var el = typeof id === 'string' ? document.getElementById(id) : id; if (!el || !o) return;
    css(o.color || '#1E4A76');
    var h = '<div class="lfi">', cut = [];
    var ld = '';   /* ★v1.14 긴 제목은 둘째 장으로 · 맨 위는 상품 이름 한 줄 */
    if (o.title) { var pl = String(o.title).replace(/<[^>]*>/g, '').trim(), nm1 = (document.title || '').split(' · ')[0].trim();
      if ((/<br/i.test(o.title) || pl.length > 16) && nm1 && nm1.length <= 16) { if (!o.hideH1) { h += '<h1>' + esc(nm1) + '</h1>'; } ld = String(o.title).replace(/<br\s*\/?>/gi, ' '); } else { h += '<h1>' + o.title + '</h1>'; } }
    cut.push(['title', h.length]);
    if (ld) h += '<p class="ld">' + ld + '</p>';
    if (o.can && o.can.length) h += '<div class="bx bx0"><h2>' + esc(o.canTitle || '이런 게 돼요') + '</h2><div class="cn">' + o.can.map(function (c, k) { return (c.d || c.ex || c.img) ? '<button type="button" class="cnb" data-ci="' + k + '"><b>' + c.ic + '</b><strong>' + esc(c.t) + '</strong><em>자세히 ›</em></button>' : '<div><b>' + c.ic + '</b>' + esc(c.t) + '</div>'; }).join('') + '</div></div>';
    cut.push(['can', h.length]);
    h += '<h2 class="sh">' + esc(o.sampleTitle || '이렇게 쓰여요') + '</h2>';
    h += '<div class="sw"><div class="swr">' + (o.samples || []).map(function (s) {
      return '<a' + (s.peek === false ? ' data-nopeek="1"' : '') + ' class="' + (s.fit === 'contain' ? 'ct' : '') + '" href="' + esc(s.href || '#') + '" style="background-image:url(\'' + esc(s.img) + '\')"><span>' + (s.tag ? '<i>' + esc(s.tag) + '</i>' : '') + '<b>' + esc(s.name) + '</b><em>보기 ›</em></span></a>';
    }).join('') + '</div><div class="swd"></div><button type="button" class="swb l" aria-label="앞 견본">‹</button><button type="button" class="swb r" aria-label="뒤 견본">›</button></div>';
    if (o.more && o.more.href) h += '<a class="more" href="' + esc(o.more.href) + '">' + esc(o.more.label || '견본 더 보기') + ' ›</a>';
    cut.push(['samples', h.length]);
    /* v0.4.1 영상 둘은 나란히(아래로 늘리지 않음 · 대표 17시 37분) · 그림 + 핵심 한 줄 · 누르면 안내 */
    var vids = (o.watch || []).map(function (v, k) { if (o.watchTop && k === 0) { return ''; } return '<button type="button" class="vt wt" data-wi="' + k + '"><i style="background-image:url(\'' + esc(v.img) + '\')"><u>▶</u></i><b>' + esc(v.short || v.label || '영상 보기') + '</b></button>'; });
    if (o.howto) vids.push('<button type="button" class="vt" id="lfiHow"><i style="background-image:url(\'' + esc(o.howto.img) + '\')"><u>▶</u></i><b>' + esc(o.howto.short || o.howto.label || '1분 만드는 법') + '</b></button>');
    if (vids.length) h += '<div class="vr' + (vids.length === 1 ? ' v1' : '') + '">' + vids.join('') + '</div>';
    cut.push(['vids', h.length]);
    if (o.steps && o.steps.items) {   /* v0.5 보내는 법 세 칸(대표 12/5 11:03) */
      h += '<div class="st"><h2>' + esc(o.steps.title || '이렇게 보내요') + '</h2><div class="sr">' + o.steps.items.map(function (x, k) {
        return (k ? '<span class="sa">›</span>' : '') + '<a class="si" data-si="' + k + '" href="' + esc(x.href || '#') + '"><em>' + (k + 1) + '</em><i>' + esc(x.ic || '') + '</i><b>' + esc(x.t) + '</b></a>';
      }).join('') + '</div>' + (o.steps.img ? '<button type="button" class="sp"><img src="' + esc(o.steps.img) + '" alt="' + esc(o.steps.cap || '') + '" loading="lazy"><small>' + esc(o.steps.cap || '') + '</small></button>' : '') + '</div>';
    }
    cut.push(['vid', h.length]);
    if ((o.fold || []).length) h += (o.foldTitle ? '<h2 class="sh">' + esc(o.foldTitle) + '</h2>' : '') + '<div class="fl">' + o.fold.map(function (f, k) { return '<button type="button" class="flb" data-fi="' + k + '">' + esc(f.t) + '<span>›</span></button>'; }).join('') + '</div>';   /* ★v0.4.3 누르면 올라오는 창 · ★v0.7 만들기 위로(설명 › 만들기) */
    if ((o.faq || []).length) h += '<div class="fq"><h2>자주 묻는 질문</h2><div class="fl" style="margin-top:0">' + o.faq.map(function (f, k) { return '<button type="button" class="flb" data-qi="' + k + '">' + esc(f.q) + '<span>›</span></button>'; }).join('') + '</div></div>';   /* ★v0.8 자리 5 */
    cut.push(['info', h.length]);
    var pr = o.prep ? (o.prep.items || o.prep) : null;
    if (pr && pr.length) h += '<div class="bx pp"><h2>만들기 전에 준비하세요</h2><ul>' + pr.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' + (o.prep.note ? '<p class="pn">' + esc(o.prep.note) + '</p>' : '') + '</div>';   /* ★v0.8 자리 6 */
    cut.push(['prep', h.length]);
    if (o.make) h += '<a class="go" href="' + esc(o.make.href) + '">' + esc(o.make.label) + '</a>' + (o.make.note ? '<p class="gn">' + esc(o.make.note) + '</p>' : '');
    if (o.mine && o.mine.href) { var mw = o.mine.what || (o.mine.label || '').replace(/^내가 만든\s*/, '') || '것';   /* ★v0.7 이미 만드신 분 상자 */
      h += '<div class="mb" id="lfiMine"><b>이미 만드신 분</b><p>' + esc(o.mine.sub || ('만든 ' + mw + '을(를) 보고 · 보내고 · 수정해요')) + '</p><div class="mr">' + ((o.mine.view || o.mine.href) === (o.mine.manage || o.mine.href) ? '<a class="v" href="' + esc(o.mine.href) + '">내 ' + esc(mw) + ' 보기 · 수정 ›</a>' : '<a class="v" href="' + esc(o.mine.view || o.mine.href) + '">내 ' + esc(mw) + ' 보기 ›</a><a href="' + esc(o.mine.manage || o.mine.href) + '">수정 · 관리 ›</a>') + '</div><a class="hub" href="' + LFB + '/mine/">내가 만든 것 모두 · 나의 사랑흐름 ›</a></div>'; }
    cut.push(['make', h.length]);
    /* ★v1.8 이사회 121차 결정 1 · 3 (대표 22:36 OK) · 「함께 쓰면 좋은 상품」 · 패키지 큰 상자 · 다복 명함 견본을 입구에서 뺌 → 바닥 패키지 한 줄만 */
    cut.push(['pairs', h.length]);
    if (o.pack !== false) h += '<a class="pk1" href="' + LFB + '/use/pack/' + (o.key ? '?from=' + encodeURIComponent(o.key) : '') + '" style="display:block;margin:18px 0 4px;padding:12px;border-radius:12px;background:#F4F1FA;color:#2A1F5C;font-size:14px;text-align:center;text-decoration:none;word-break:keep-all">여러 서비스를 함께 준비하신다면 · 사랑흐름 패키지 ›</a>';
    cut.push(['pair', h.length]);
    var PG = pgOn(o);
    el.innerHTML = PG ? pages(h, cut, o) : h + '</div>';
    car(el.querySelector('.sw'));
    if (PG) pgWire(el, o);
    enterBtn(el, o);
    icons(el);
    peek(el, o);
    el.addEventListener('click', function (e) { if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; var a = e.target.closest && e.target.closest('a[href]'); if (!a || !el.contains(a) || a.getAttribute('href').charAt(0) === '#') return;
      a.classList.add('ing'); if (a.classList.contains('go') || a.classList.contains('more')) { a.setAttribute('data-t', a.textContent); a.textContent = '여는 중…'; } });
    window.addEventListener('pageshow', function () { [].forEach.call(el.querySelectorAll('a.ing'), function (a) { a.classList.remove('ing'); if (a.getAttribute('data-t')) { a.textContent = a.getAttribute('data-t'); a.removeAttribute('data-t'); } }); });
    [].forEach.call(el.querySelectorAll('.wt[data-wi]'), function (b) { b.onclick = function () { var v = o.watch[+b.getAttribute('data-wi')]; if (!v) return; if (v.href) { if (window.LFPeek) { LFPeek.open(v.href, v.label || ''); } else { location.href = v.href; } return; } if (v.src) play(v.src, v.label, v.img); }; });
    [].forEach.call(el.querySelectorAll('.st .si'), function (a) { var x = o.steps.items[+a.getAttribute('data-si')]; if (x && x.open) a.onclick = function (e) { e.preventDefault(); x.open(); }; });
    var sp = el.querySelector('.st .sp'); if (sp) sp.onclick = function () { if (o.steps.imgOpen) o.steps.imgOpen(); };
    [].forEach.call(el.querySelectorAll('.flb[data-qi]'), function (b) { b.onclick = function () { var f = o.faq[+b.getAttribute('data-qi')]; if (f) sheet(f.q, f.html || ('<p>' + esc(f.a) + '</p>')); }; });
    [].forEach.call(el.querySelectorAll('.flb[data-fi]'), function (b) { b.onclick = function () { var f = o.fold[+b.getAttribute('data-fi')]; if (f) sheet(f.t, f.html); }; });
    /* ★v0.6 「이런 게 돼요」 칸 = 진짜 단추 · 누르면 설명 창 */
    [].forEach.call(el.querySelectorAll('.cnb[data-ci]'), function (b) { b.onclick = function () { var c = o.can[+b.getAttribute('data-ci')]; if (!c) return;
      var d = c.d ? (typeof c.d === 'string' ? [c.d] : c.d) : [], x = c.ex;
      var hh = '<div class="ci">' + c.ic + '</div>' + d.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') + (c.img ? '<img class="cim" src="' + esc(c.img) + '" alt="" loading="lazy">' : '')
        + (x && (x.href || x.src) ? '<button type="button" class="cex">▶ ' + esc(String(x.name || '실제로 보기').replace(/^\s*▶\s*/, '')) + '</button>' : '');
      sheet(c.t, hh);
      var eb = document.querySelector('.lfi-sh:last-child .cex'); if (eb) eb.onclick = function () {
        if (x.src) { play(x.src, x.name); return; }
        var u; try { u = new URL(x.href, location.href); } catch (e) { return; }
        if (u.origin === location.origin && window.LFPeek && LFPeek.open) LFPeek.open(u.pathname + u.search + u.hash, x.name || ''); else location.href = u.href; };
    }; });
    var hb = el.querySelector('#lfiHow'); if (hb && o.howto.open) hb.onclick = o.howto.open;
  }
  window.LFIntro = { mount: mount, sheet: sheet, ver: '1.5' };
})();
