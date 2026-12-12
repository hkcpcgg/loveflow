# 그때 그 놀이 손님 화면 → www.loveflow.ai.kr/nori/ (사랑흐름-총괄-002 결정 ②) · 261122
import os, json
from PIL import Image, ImageDraw
API='https://script.google.com/macros/s/AKfycbzufDLToOhtkx8_i_bfgyIi-v8QSr0MCnTaPFaeUTVo7x0_VL-Qmohq-ED6VlFDb9p8/exec'
OUT='loveflow/nori'
os.makedirs(OUT,exist_ok=True)
h=open('그때그놀이-017_다복손님용놀이입구_261121.html',encoding='utf-8').read()
head='''<!-- ★ 현재 버전 ▶ nori/index.html · v3.30 · 261212 · 설계도 v3(총괄-1212-46 · 49): 손님 놀이판 K 꼴(「함께하는 곳」 · 「사랑흐름 서비스 고르기」 걷고 맨 아래 「우리 가게에도 놀이 열기 ›」 하나) · 다복(기본 가게) 이야기방 = 다복 방(우리-1212-18 C-0300) · 놀이 전체 보기에서 #g=번호로 그 놀이 바로 · 그 전 v3.29 · 261212 · 총괄-1212-21 기본 정보 한 벌: 상호는 가게 명함에서(서버 v12 nameFrom card · 관리자 창 상호 읽기만 · 「명함에서 수정 ›」) · 그 전 v3.28 · 261212 · 카카오 로그인 하나(운영-1212-05 · 대표 OK 12:35): 관리자 창 「카카오로 들어가기」 · 사업장 칸 「내 카카오에 잇기」(나의 사랑흐름 열쇠 lf_mine_mk) · 서버 v12 짝 · 관리자 번호 길 그대로 · 그 전 v3.27 · 261212 · 총괄-1212-14: 놀이 안 「한 판」 말도 걷음(겨루기 끝! · 다시 겨루기! · 묵찌빠 내 점수) · 그 전 v3.26 · 261212 · 총괄 표준 사전 v1(825번): 「한 판」 걷기 · 카카오 말 「그때 그 놀이 신청 상담 ›」 · 주석 속 옛 말 · 그 전 v3.25 · 261212 · 총괄 손님 길 표준 v1.1: /nori/#admin 이면 관리자 창 바로 열림(자리 8 수정 · 관리) · 돌아가는 길 lf/back.js 한 줄 · 그 전 v3.24 · 261211 · 탁구 채 노랑 · 주황 흰 테두리 · 블록 맞추기를 「돌담 쌓기」(위에서 내려오는 돌 · 가로 6칸 · 세 칸 이하 돌)로 · 칠교 쉬운 시작(넷 미리 · 흐린 선) · 대표 22시 4분 「1 · 2 · 3 올려」 · 그 전 v3.23 · 261211 · 족구 미리 찍기(내 공이 상대 쪽으로 날아가는 동안 다음 찰 자리를 찍어 둠 · 대표 16시 6분 「올려」) · 그 전 v3.22 · 261210 · 족구 닿기 판(받기 주사위 없앰 · 받는 쪽이 공 닿을 자리까지 가는 때와 남은 때를 견줘 받음 · 먼 구석 · 줄 가까이일수록 놓침 · 다복은 파랑에게서 먼 곳을 노림 · 가끔 강타 · 놀이 빠르기 ×1.2) · 대표 「좋아 재밌어 올려」 19:49 · 이전 v3.21 · 261209 · 족구 내가 선수 · 내가 감독 고르기(감독은 자리 바꿈 · 우리 선수가 감독이 찍은 곳으로 참 · 파랑 머리 위 「나」 「우리 선수」) · 족구 사장님 20% 두 번 더 · 대표 「같이 올려」 20:47 · 이전 v3.20 · 261209 · 배드민턴(혼자서 바로 맨 끝 · 놀이 35가지 · 내 뒤에서 보는 공원 코트 · 상대 땅에 떨어질 자리를 찍으면 그 ✕ 에 정확히 · 깊게 높이 · 그물 뒤 살짝 · 스매시 · BOSS.badminton) · 족구 노트북 크기(F = min(W, H) 꼴 · 저쪽 코트 · 머리 잘림 없음) · 대표 「올려 ok」 19:30 · 이전 v3.19 · 261208 · 족구(혼자서 바로 맨 끝 · 놀이 34가지 · 내 뒤에서 보는 족구장 · 상대 땅에 떨어질 자리를 찍으면 그 ✕ 에 정확히 · 편 응원 친구 · BOSS.jokgu) · 대표 「올려」 22:02 · 이전 v3.18 · 261208 · 줄넘기(혼자서 바로 맨 끝 · 놀이 33가지 · 나와 사장님이 나란히 같이 뛰어 먼저 걸리면 짐 · 발뒤꿈치 뒤에서 시작 · 초록 · 띵 · 지금! · 다섯 단계 · 세어 주는 친구 · BOSS.rope) · 대표 「올려」 15:05 · 이전 v3.17 · 261207 · 승부차기(혼자서 바로 맨 끝 · 놀이 32가지 · 동전 던지기 · 한 사람씩 번갈아 · 뒤로 당겼다 놓아 차기 · BOSS.pk) · 활쏘기 당기기(아래로 당긴 만큼 시위 · 좌우로 당기면 반대쪽 · 당긴 세기가 높낮이) · 대표 「활쏘기 지금이 더 재밌어 · 축구도 이대로 좋아 · 오케이」 16:00 · 이전 v3.16 · 261206 · 탁구(혼자서 바로 맨 끝 · 놀이 31가지 · 5점 먼저 낸 쪽이 바로 이김 · BOSS.pong · 대표 「수정해서 올리세요」 20:49) · 총괄 20e581d 글귀(사업장 · 운영자 · 참여자)를 원본에 옮김 · 이전 v3.15 · 261202 · 색 c2(대표 OK 21:35 · 금색 면 걷고 남색 · 누런 면 · 황갈색 글씨는 옅은 남색 · 회색 · 놀이판 그림 그대로 · 빌드 끝에 mkc2.py ... in) · 이전 v3.14 · 261202 · 명함에서 온 손님(?from=card) 첫 화면 맨 위 「‹ 명함으로 돌아가기」 · 결과 화면 맨 아래 「○○ 가게 명함 보기 ›」(명함 이어진 가게만 · 총괄 444번 · 대표 「올려」 21:17) · 이전 v3.13 · 261202 · 첫 화면 바닥 위 사랑흐름 서비스 띠(data-lf-svc=nori · 대표 「띠 올려」 16:33) · 「사장님과 놀이 한 판」(대표 16:33) · 이전 v3.12 · 261129 — 대표 승인 18:38(「그럼 올리시고」) · 서버 v9 붙음 23:21: 이야기방 남기는 곳은 서버 info.room(화면에 링크 없음) · 무료 하루 한 건(선물 받기 · 이야기방 · limitSheet) · 상담하기는 카카오톡 채널 · ☰ 사용법(/nori/guide/) · 첫 화면 「가게 소개 ›」(명함 이어진 가게만) · 관리자 창 「지금 무료 · 유료」 · 남은 날 · 끝남 안내 · 우리 가게 숫자(지난 7일) · 번호 열 번 틀리면 잠시 막힘 안내 · 날카로운 소리 낮춤(전체 0.5 · 3200Hz 위 거름) · 읽어 주기 0.7 · (이전 v3.11 · 261126 — 대표 승인 21:56(「올려」): 블록 맞추기(8×8 · 조각 셋 끌어 놓기 · 줄 지움 · 1분 · BOSS.blk) · 칠교놀이(일곱 조각 · 90도 돌리기 · 뒤집기 · 모양 6가지 · 빨리 맞추기 · BOSS.chil) · 판 크기 바뀌면 다시 그림 · 놀이 30가지 · (이전 v3.10 · 261126 — 대표 승인 21:14(「올려봐 · 벽돌 깨기도」): 벽돌깨기(혼자서 바로 맨 끝 · 오락실 놀이 · 받침대 끌기 · 공 셋 · 1분 · BOSS.brick) · 이야기방 남기기 주소는 C-0300 초대 링크 그대로(사랑흐름-총괄-053 이 052 거둠) · 놀이 28가지 · (이전 v3.9 · 261126 — 대표 승인 20:03(「올려보세요」): 서버 v7 짝(들어온 길 from · 처음/다시 · 며칠 만 · 공유 · 사진 저장 · 이야기방 누름 셈 · ?from=share 열림 · 멈춤 stop/한도 full 이면 다시 안 보냄 · 「선물은 잠시 쉬어요」 · plan) · 사랑흐름-총괄-050 고침(결과 카드 「사랑흐름 둘러보기」 걷음 · 쿠폰 「이야기방에 남겼어요」 · 관리자 0000 안내 시험판만) · v6 서버와도 맞음 · (이전 v3.8.1 · 261126 — 사랑흐름 총괄 47번(대표 지시 16:59 「링크 걸고」): 서비스 이용 입구 한 줄 둘 — 첫 화면 「함께하는 곳」 아래 /use/#p · 관리자 창 「매장」 칸 맨 아래 /use/#b · 교육용 감춤 · (이전 v3.8 · 261125 — 대표 승인 21:42(「작업 진행 오케이」): 굴렁쇠 · 공 굴리기(혼자서 바로 맨 끝 둘 · 학교 놀이) · 흙 운동장 그림 칸 넷 섞기 묶음 · (이전 v3.7 · 261125 — 대표 승인 19:55: 관리자 창 「가게들」(대표 번호 · 기본 주소에서만 · 가게 내려받기 · 가게 파일 올리기 · 서버 v5 · 사랑흐름-총괄-035 꼴) · 서버 빈 선물 칸은 기본값 · (이전 v3.6 · 261125 — 대표 승인 19:29(「다음 단계 진행」): 고무줄놀이(혼자서 바로 · 박자 줄 · 여섯 단 · BOSS.gomu) · 가게 번호 주소 /nori/?c=번호(서버 v3 · v4 모두 맞음) · 관리자 창 「매장」 우리 가게 QR(포스터 사진 저장 · 주소 복사) · 빌드 탈 고침 · (이전 v3.5 · 261125 — 대표 승인 17:44: 운동회 달리기 · 박 터뜨리기(오재미) · 「그때 이야기」 켬(사랑흐름-놀이-005 바꿈) · 결과 사진 저장(006) · 한 화면 점검 24가지(작은 폰 375×553) · 함께하는 곳 사랑흐름 먼저 · (이전 v3.4 · 261125 — 교육용 주소 /nori/?edu=1 (선물 띠 · 선물 문구 · 내 선물함 · 선물 받기 감춤 · 판 기록 안 남김 · 사랑흐름-총괄-019) · (이전 v3.3 · 261125 대표 승인 15:43 — 「진짜 때리기」 텅텅(두 번 튀며 옆으로 번짐) · (이전 v3.2 · 261125 — 「푸짐한 선물」 띠 색 v0.2(대표 결정 14:47) · 번데기 돌림판 천천히 멈춤 · 외침 말(4단 성공! · 시간 다 됐어요 · 판 완료) · 「그때 이야기」는 손님 화면에서 끔(NORI_STORY_OFF · GPT 검토 · 대표 결정 뒤 켬) · (이전 v3.1 · 261124 대표 승인 21:48 — 통합 표준 v0.2 말 · 화면 틀 색(가 안 · 놀이판 안 색 그대로) · 결과 카드 「카드 저장」「공유하기」 · 진행 중 나가기 확인 창 · 누르는 곳 48 · 윷놀이(말 둘 · 넷 · 빽도 고르기) · 번데기 돌림판 · 놀이 22종(준비 중 다방구) · (이전 v3.0 · 261123 대표 승인 21:40(전부) — 첫 화면 칸 섞기 · 사장님 세기 설정표(중상급) · 수건돌리기 · 사방치기 · 팔씨름 고침 · 새 혼자 놀이 셋(제기차기 · 공기놀이 · 무궁화꽃) · 판 기록 · 놀이 18종 · (이전 v2.1: 팔씨름 · 엿치기 더함 · 디자인 A · 벌칙 · 결과 카드) (v1 261122) · [놀이] 그때 그 놀이 손님 화면 — 사랑흐름-총괄-002 결정 ② www.loveflow.ai.kr/nori/ · Apps Script 는 뒤(기록 · 번호 확인)만 · 카톡 바깥 브라우저 · 홈 화면에 추가 = /lf/frame.js(틀은 그리지 않음) · 푸터 = /lf-foot.js · 테두리 · 음영 없음 -->
<link rel="manifest" href="/nori/manifest.webmanifest">
<link rel="apple-touch-icon" href="/nori/icon-192.png">
<meta name="apple-mobile-web-app-title" content="그때 그 놀이">
<meta name="theme-color" content="#FFC93C">
<meta property="og:title" content="그때 그 놀이">
<meta property="og:description" content="옛날 놀이로 겨뤄 봐요! 복요리 맛집 다복에서 준비한 푸짐한 선물 받아가세요">
<meta property="og:image" content="https://www.loveflow.ai.kr/nori/icon-512.png">
<script>/* 「그때 이야기」 손님 화면 켬 — v3.5 대표 승인 261125 17:44 · v3.6 261125 19:29 · v3.7 19:55 · v3.8 21:42 */window.NORI_API="'''+API+'''";window.NORI_URL="https://www.loveflow.ai.kr/nori/";window.LFFrame=1;try{localStorage.setItem('lf_home_x','1');}catch(e){}</script>
<script src="/lf/frame.js"></script>
'''
assert h.count('<head>')==1
h=h.replace('<meta name="robots" content="noindex">\n','').replace('<meta name="robots" content="noindex">','')  # 원본 시험판 검색 제외 줄은 손님 화면에서 뺌(총괄 335번 ④)
h=h.replace('<head>','<head>\n'+head,1)
h=h.replace('<script src="https://www.loveflow.ai.kr/lf-foot.js" defer></script>','<script src="/lf-foot.js" defer></script>')
h=h.replace('<script src="https://www.loveflow.ai.kr/lf/svc-strip.js" defer></script>','<script src="/lf/svc-strip.js" defer></script>')  # 서비스 띠(대표 「띠 올려」 12월 2일 16시 33분)
# 표준 사전 v1(825번): 점검기가 주석 속 옛 말도 세므로 주석 안의 「한 판」 · 「사장님」만 바꿈(보이는 말은 src 에서 고침)
import re as _re
def _cm(m): return m.group(0).replace('한 판','한번').replace('사장님','운영자').replace('상담하기','신청 상담').replace('「문의하기」','「카카오톡으로 문의하기」')
h=_re.sub(r'<!--[\s\S]*?-->|/\*[\s\S]*?\*/',_cm,h)
open(OUT+'/index.html','w',encoding='utf-8').write(h)
man={"name":"그때 그 놀이","short_name":"그때 그 놀이","start_url":"/nori/","scope":"/nori/","display":"standalone","background_color":"#FFF8E6","theme_color":"#FFC93C","lang":"ko",
     "icons":[{"src":"/nori/icon-192.png","sizes":"192x192","type":"image/png"},{"src":"/nori/icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]}
open(OUT+'/manifest.webmanifest','w',encoding='utf-8').write(json.dumps(man,ensure_ascii=False,indent=1))
for n in (192,512):
    im=Image.new('RGB',(n,n),'#16181D'); d=ImageDraw.Draw(im); m=n*0.14; box=[m,m,n-m,n-m]
    for i,c in enumerate(['#E1262D','#FFC21A','#2457D6','#2E9E4F']): d.pieslice(box,i*90-90,i*90,fill=c)
    r=n*0.07; d.ellipse([n/2-r,n/2-r,n/2+r,n/2+r],fill='#FFFFFF')
    im.save(OUT+'/icon-%d.png'%n)
open(OUT+'/README.md','w',encoding='utf-8').write('''# nori/ — 그때 그 놀이 손님 화면

- 주인: 「그때 그 놀이」 클로드 기술 이사 (사랑흐름-총괄-002 결정 ②). 이 폴더만 놀이 쪽이 고침 · 커밋 머리표 `[놀이]`.
- 주소: https://www.loveflow.ai.kr/nori/
- 뒤(기록 · 번호 확인): Apps Script 웹 앱(사랑흐름 계정) — `fetch` POST `{fn,args}` (put · give · list · setSettings · info). 관리자 · 직원 번호는 스크립트 속성에만.
- 쓰는 사랑흐름 공용 부품(고치지 않고 부르기만): `/lf/frame.js`(window.LFFrame=1 로 틀은 그리지 않음 · 카톡 바깥 브라우저 · LFHomeAdd) · `/lf-foot.js`(data-refund="0").
- 화면 목록 자동 갱신(screens.yml v2)에서 빠져 있음.
- 소스 원본: 「그때 그 놀이」 작업 공간(build017.py · home_layout.py · gift.js · nav.js · 놀이 틀 t0NN.html) — 여기 index.html 은 지어 낸 결과물.
''')
print('nori ok', len(h))
