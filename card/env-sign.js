/* ★ 현재 버전 ▶ card/env-sign.js · v0.2 · 261217 · 총괄 · 봉투 글 자리는 이제 공통 봉투 부품(uriyagi card/env.js v3.8 · CardEnv.front) 한 곳에서 그림 · 이 파일은 만들기 화면이 적는 대로 글만 넘기는 다리
   (이전) v0.1 · 261215 · 상품 공사 · [대표 18:28 · 18:41] 받는 분 왼쪽 가운데 · 보내는 분 이름과 서명 오른쪽 아래
   LFEnvSign(봉투 요소(.env), { to, name, sig })
   © 2026 사랑흐름 · LFRI™ */
window.LFEnvSign = function (e, o) { if (window.CardEnv && CardEnv.front) { CardEnv.front(e, { rcv: o.to || '', name: o.name || '', sig: o.sig || '' }); } };
