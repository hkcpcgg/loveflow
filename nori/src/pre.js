/* 「그때 이야기」 (261125 · 대표 승인 · 사랑흐름-놀이-003) — 놀이마다 ① 시작 전 「그때는」(p 두세 줄 · s 그 시절 소리 · a 여쭙는 말) ③ 결과 카드 물음(q) · 자서전 이야기 번호(n: 1 어린 날 · 골목 / 2 곁의 사람)
   말투: 30대 중반 서비스업 여성 · 「~요」 · 「당신」 안 씀 · 널리 알려진 것만 쓰고 동네마다 달랐던 것은 여쭘 */
/* 손님 화면에서 「그때 이야기」를 잠시 끄는 스위치 (261125 · GPT 검토 · 대표 결정 전까지 손님 화면은 끔) — 바깥 화면의 NORI_STORY_OFF 를 놀이 안에서도 봄 */
window.noriStoryOff=function(){ try{ if(window.NORI_STORY_OFF) return true; if(window.parent&&window.parent!==window&&window.parent.NORI_STORY_OFF) return true; }catch(e){} return false; };
window.NORI_STORY={
 rp:{g:'가위바위보',i:'✌️',p:'누가 먼저 할지, 누가 술래를 할지<br>무엇이든 <b>가위바위보</b>로 정했지요.',s:'가위 · 바위 · 보!',a:'가위바위보로 정하던 일 중에 기억나는 게 있으세요?',q:'가위바위보로 순서를 정하던 동네 친구들, 기억나세요?',n:2},
 hj:{g:'구슬 홀짝',i:'🤲',p:'주먹 속 구슬이 몇 개인지 맞히는 놀이.<br>「홀!」 「짝!」 한마디에 구슬이 오갔지요.',s:'홀? 짝?',a:'모은 구슬은 어디에 두셨어요?',q:'모은 구슬을 숨겨 두던 곳은 집 어디였어요?',n:1},
 mj:{g:'묵찌빠',i:'👊',p:'가위바위보에서 이긴 쪽이 「묵! 찌! 빠!」로 몰아붙이고,<br>같은 걸 내면 이기는 놀이. 막는 쪽은 손이 떨렸지요.',s:'묵! 찌! 빠!',a:'묵찌빠 잘하는 친구가 꼭 한 명씩 있었지요?',q:'그 시절 제일 붙어 다니던 친구는 누구였어요?',n:2},
 br:{g:'쌀보리',i:'🤲',p:'두 손을 오므린 사람 앞에서 「보리, 보리…」 하다가<br>갑자기 <b>「쌀!」</b> 손이 확 오므라들면 웃음이 터졌지요.',s:'보리 · 보리 · 쌀!',a:'쌀보리는 어디서 하셨어요?',q:'쌀보리 하며 둘러앉던 방은 어떤 방이었어요?',n:1},
 aw:{g:'팔씨름',i:'💪',p:'책상 위에 팔꿈치를 대고 손을 맞잡으면<br>둘러선 친구들이 숨을 죽였지요.<br>반에서 팔씨름 일등은 모두가 알았어요.',s:'으라차차!',a:'팔씨름 일등은 누구였어요?',q:'팔씨름 하면 떠오르는, 힘이 세던 어른이 계셨나요?',n:2},
 yt:{g:'엿치기',i:'🍬',p:'엿장수 가위 소리가 들리면 아이들이 모였지요.<br>가락엿을 똑 부러뜨려 <b>구멍이 큰 쪽</b>이 이기는 놀이예요.',s:'철컥철컥 가위 소리',a:'엿은 무엇과 바꿔 드셨어요?',q:'엿장수 가위 소리가 들리던 골목은 어떤 모습이었어요?',n:1},
 dt:{g:'원판 다트',i:'🎯',p:'장터나 유원지에서 빙글 도는 원판에 화살을 던지면<br>맞힌 칸만큼 선물을 받았지요.',s:'탁!',a:'장터나 유원지에서 받은 선물, 기억나세요?',q:'장터나 유원지에 가던 날, 누구 손을 잡고 가셨어요?',n:2},
 th:{g:'투호',i:'🏺',p:'항아리에 화살을 던져 넣는 <b>투호</b>.<br>옛 궁궐에서도 즐기던 놀이가 지금은 명절 놀이로 남았지요.',s:'퐁!',a:'명절에 투호를 던져 보신 적 있으세요?',q:'명절에 모이던 그 집은 어떤 집이었어요?',n:1},
 pt:{g:'골프',i:'⛳',p:'골프는 몰라도, 흙바닥에 구멍을 파고<br>구슬이나 공을 굴려 넣는 놀이는 골목마다 있었지요.',s:'떼구르르',a:'공터나 골목에서 제일 오래 한 놀이는 뭐였어요?',q:'해 질 때까지 놀던 공터 옆에는 무엇이 있었어요?',n:1},
 bw:{g:'활쏘기',i:'🏹',p:'대나무를 휘어 실을 매고 수수깡 화살을 쏘던 활.<br>활 하나면 하루가 금방 갔지요.',s:'슝!',a:'활은 누가 만들어 주셨어요?',q:'장난감을 손수 만들어 주던 분이 계셨나요?',n:2},
 jg:{g:'제기차기',i:'🪶',p:'구멍 난 쇠붙이에 종이나 비닐을 꽂아<br><b>손수 만든 제기</b>.<br>설 무렵이면 골목마다 숫자 세는 소리가 들렸지요.',s:'하나 · 둘 · 셋…',a:'제기는 무엇으로 만드셨어요?',q:'제기를 차던 겨울, 집 앞 골목은 어떤 모습이었어요?',n:1},
 gg:{g:'공기놀이',i:'🪨',p:'작은 돌 다섯 알이면 하루가 금방 갔지요.<br>마루 한쪽이나 교실 뒤에 쪼그려 앉아<br><b>매끈한 돌 고르는 것부터</b>가 놀이였어요.',s:'한 알 · 두 알 · 세 알…',a:'공깃돌은 주로 어디서 고르셨어요?',q:'공기를 하던 마루가 있던 집, 어떤 집이었어요?',n:1},
 mg:{g:'무궁화 꽃이 피었습니다',i:'🌸',p:'술래가 벽에 얼굴을 대고 외치는 동안 살금살금,<br>돌아보는 순간 <b>얼음</b>이 되어야 했지요.',s:'무궁화 꽃이 피었습니다!',a:'술래를 자주 하셨어요, 아니면 잘 피하셨어요?',q:'술래잡기하던 골목에서 같이 놀던 친구들, 기억나세요?',n:2},
 ru:{g:'운동회 달리기',i:'🏃',p:'가을 운동회 날, 머리에 <b>청군 · 백군</b> 띠를 두르고<br>출발선에 서면 가슴이 콩닥콩닥했지요.<br>「탕!」 소리에 맞춰 있는 힘껏 달렸어요.',s:'청군 이겨라! 백군 이겨라!',a:'손목에 찍어 주던 등수 도장, 기억나세요?',q:'운동회 날, 운동장 가에서 응원해 주던 사람이 있었나요?',n:2},
 bk:{g:'박 터뜨리기',i:'🎊',p:'가을 운동회의 마지막 순서는 늘 <b>박 터뜨리기</b>였지요.<br>장대 끝에 매단 박을 향해 오재미를 던지고 또 던지면<br>박이 쩍 갈라지며 꽃종이와 글씨 띠가 쏟아졌어요.',s:'터져라! 터져라!',a:'박 속에서 내려오던 글씨 띠, 기억나세요?',q:'운동회 날 점심, 돗자리에 함께 앉았던 사람이 떠오르세요?',n:2},
 gr:{g:'굴렁쇠',i:'⭕',p:'쇠 테 하나와 끝을 구부린 막대 하나.<br>채로 살살 밀며 골목을 달리면 <b>또르르르</b> 소리가 따라왔지요.<br>넘어지지 않게 끝까지 굴리는 게 자랑이었어요.',s:'또르르르',a:'술통 테나 자전거 바퀴 테로 만들기도 했대요. 어떤 굴렁쇠였어요?',q:'굴렁쇠를 굴리며 달리던 골목, 지금은 어떻게 변했을까요?',n:2},
 gl:{g:'공 굴리기',i:'🔵',p:'운동회 날, 어른 키만 한 <b>청군 · 백군 큰 공</b>을 반 아이들이 함께 밀었지요.<br>공이 자꾸 옆으로 비껴 가서, 이쪽저쪽 붙어 바로잡느라 웃음이 터졌어요.<br>반환점을 돌아 다음 조에게 넘길 때 함성이 가장 컸지요.',s:'영차 영차',a:'흰 모자 · 파란 모자 뒤집어 쓰고 편을 갈랐지요. 어느 편이었어요?',q:'운동회 날 함께 공을 밀던 친구들, 지금 누가 떠오르세요?',n:2},
 bc:{g:'벽돌깨기',i:'🧱',p:'동전 하나 쥐고 들어가던 <b>오락실</b>, 문방구 앞 작은 오락기.<br>받침대를 좌우로 움직여 공을 받으면 벽돌이 하나씩 <b>톡톡</b> 깨졌지요.<br>마지막 한 개가 안 맞아서 애태우던 기억, 다들 있지요.',s:'톡! 톡! 톡!',a:'오락실 놀이 한 번에 얼마였는지 기억나세요?',q:'오락실에 같이 가던 친구, 지금 누가 떠오르세요?',n:1},
 tg:{g:'탁구',i:'🏓',p:'동네 <b>탁구장</b>, 초록 탁구대 위로 하얀 공이 <b>똑딱똑딱</b>.<br>한 시간에 얼마씩 내고 친구랑 땀 흘리며 치던 그 시절.<br>공이 모서리에 살짝 맞으면 서로 웃고 말던 기억, 있지요.',s:'똑! 딱! 똑! 딱!',a:'동네 탁구장 한 시간에 얼마였는지 기억나세요?',q:'탁구장에 같이 가던 친구, 지금 누가 떠오르세요?',n:1},
 pk:{g:'승부차기',i:'⚽',p:'학교 운동장, 동네 공터에서 공 하나로 해 지는 줄 모르던 시절.<br>편을 갈라 <b>승부차기</b>를 하면 다들 숨죽이고 지켜봤지요.<br>골키퍼가 몸을 날려 막으면 <b>와아!</b> 하던 소리, 기억나세요?',s:'뻥! 와아!',a:'골키퍼 할 사람 정할 때 어떻게 정했는지 기억나세요?',q:'그때 같이 공 차던 친구, 지금 누가 떠오르세요?',n:1},
 jr:{g:'줄넘기',i:'🪢',p:'학교 운동장에서 줄 하나 들고 <b>하나, 둘, 셋…</b> 세면서 넘던 그 시절.<br>옆에서 친구들이 큰 소리로 세어 주고, <b>쌩쌩이</b> 한 번 하면 다들 박수 쳤지요.<br>발에 걸려 넘어지면 처음부터 다시, 기억나세요?',s:'휙휙! 탁탁!',a:'줄넘기 가장 많이 넘은 게 몇 개였는지 기억나세요?',q:'옆에서 숫자 세어 주던 친구, 지금 누가 떠오르세요?',n:1},
 jk:{g:'족구',i:'⚽',p:'군대 연병장, 학교 운동장 한쪽에 줄 하나 걸어 놓고 하던 <b>족구</b>.<br>한 번 튀게 두고 <b>뻥!</b> 차 넘기면 「나이스!」 소리가 절로 났지요.<br>빈 곳 찾아 꽂아 넣던 그 맛, 기억나세요?',s:'뻥! 나이스!',a:'족구 할 때 내기는 뭐 걸고 했는지 기억나세요?',q:'그때 같은 편으로 족구 하던 사람, 지금 누가 떠오르세요?',n:1},
 bd:{g:'배드민턴',i:'🏸',p:'저녁 먹고 동네 공터, 약수터 가는 길에 줄 하나 없이도 치던 <b>배드민턴</b>.<br>바람 불면 셔틀콕이 엉뚱한 데로 날아가 깔깔 웃었지요.<br>높이 띄웠다 <b>탁!</b> 내리꽂던 그 맛, 기억나세요?',s:'탁! 스매시!',a:'배드민턴 칠 때 진 사람은 뭐 했는지 기억나세요?',q:'그때 같이 배드민턴 치던 사람, 지금 누가 떠오르세요?',n:1},
 cg:{g:'칠교놀이',i:'🔷',p:'네모 판 하나를 <b>일곱 조각</b>으로 나눠 집도 만들고 배도 만들고.<br>옛날 사랑방에서 손님을 기다리며 하던 놀이라 <b>지혜판</b>이라고도 불렀대요.<br>모양 하나 맞추면 어깨가 으쓱했지요.',s:'다 맞췄다!',a:'칠교판으로 무엇을 만들어 보셨어요?',q:'조각을 같이 맞추던 분, 누가 떠오르세요?',n:1},
 bm:{g:'돌담 쌓기',i:'🧱',p:'마을 어귀 돌담, 크고 작은 돌을 이리 돌리고 저리 맞춰<br>빈틈 없이 한 줄씩 쌓아 올리던 모습 기억나세요?<br>한 줄이 <b>꽉 차서 싹 사라질 때</b>의 시원함이 이 놀이의 재미예요.',s:'착! 들어맞았다',a:'빈틈이 보이면 꼭 채워야 직성이 풀리는 편이세요?',q:'돌담길을 같이 걷던 사람, 누가 떠오르세요?',n:1},
 gm:{g:'고무줄놀이',i:'🪢',p:'고무줄 하나면 골목이 놀이터가 됐지요.<br>두 친구가 줄을 잡고, 노래에 맞춰 발로 걸고 넘고.<br>발목에서 무릎, 허리, 머리까지 <b>한 단씩 올라갈수록</b> 숨이 찼어요.',s:'하나, 둘, 셋, 넷',a:'고무줄 끊고 달아나던 짓궂은 아이들도 있었지요.',q:'고무줄을 같이 잡아 주던 친구, 지금은 어디 살고 있을까요?',n:2},
 bn:{g:'번데기 돌림판',i:'🎡',p:'「번데기~」 소리가 들리면 아이들이 우르르 모였지요.<br>동전 한 닢 내고 판을 돌리면 <b>따르르륵…</b><br>멈춘 칸만큼 종이 고깔에 담아 주셨대요.',s:'따르르르륵',a:'판에 적힌 글씨는 동네마다 달랐다고 해요. 기억나시는 칸이 있으세요?',q:'번데기 아저씨가 오던 골목은 어떤 모습이었어요?',n:1},
 om:{g:'오목',i:'⚫',p:'바둑판과 바둑돌만 있으면 둘이 마주 앉아 한참을 두었지요.<br>바둑은 몰라도 오목은 누구나 했어요.',s:'탁!',a:'오목은 누구와 두셨어요?',q:'오목을 두며 마주 앉던 사람은 누구였어요?',n:2},
 ak:{g:'알까기',i:'⚪',p:'바둑판 위에서 손가락으로 알을 튕겨<br>상대 알을 밖으로 떨어뜨리는 놀이.<br>「딱!」 소리에 환호성이 났지요.',s:'딱!',a:'알까기 잘하는 비법이 있으셨어요?',q:'알까기 하던 그 방에는 누가 함께 있었어요?',n:2},
 tk:{g:'딱지치기',i:'🟥',p:'달력이나 공책 종이를 접어 만든 딱지를 내리쳐<br>뒤집으면 내 것이 되지요. 두꺼운 딱지 하나가 보물이었어요.',s:'팍!',a:'딱지는 무슨 종이로 접으셨어요?',q:'딱지를 치던 그 시절, 살던 동네는 어떤 곳이었어요?',n:1},
 rd:{g:'동그란 딱지',i:'⭐',p:'그림이 그려진 동그란 딱지를 문방구에서 사 모았지요.<br>별이나 숫자를 대 보고 센 쪽이 가져갔어요.',s:'짝!',a:'학교 앞 문방구, 어떤 곳이었어요?',q:'학교 앞 문방구 가는 길은 어떤 길이었어요?',n:1},
 mb:{g:'구슬치기',i:'🔵',p:'흙바닥에 금을 긋고 구슬을 튕겨 맞히면 내 구슬이 되지요.<br>손톱 밑이 까매지도록 놀았어요.',s:'딱!',a:'아끼던 구슬이 있으셨어요?',q:'그때 구슬을 같이 갖고 놀던 친구가 기억나세요?',n:2},
 yn:{g:'윷놀이',i:'🪵',p:'설날이면 멍석을 깔고 온 식구가 윷을 던졌지요.<br>「윷이야!」 「모야!」 소리에 집 안이 들썩였어요.',s:'윷이야! 모야!',a:'윷놀이 하면 누가 먼저 떠오르세요?',q:'설날 윷놀이 하던 집에는 누가 모여 계셨어요?',n:2},
 sb:{g:'사방치기',i:'🪨',p:'땅바닥에 금을 그어 칸을 만들고 돌을 던져<br>깨금발로 뛰던 놀이. 나뭇가지 하나면 충분했지요.',s:'콩 · 콩 · 콩',a:'사방치기 칸은 무엇으로 그리셨어요?',q:'사방치기 금을 긋던 마당은 어떤 집 마당이었어요?',n:1},
 sg:{g:'수건돌리기',i:'🧣',p:'둥글게 앉은 친구들 뒤를 술래가 돌며 수건을 몰래 내려놓지요.<br>뒤를 돌아볼까 말까, 가슴이 콩닥거렸어요.',s:'빙글빙글',a:'수건돌리기는 소풍이나 운동회에서 하셨어요?',q:'둥글게 둘러앉던 그 자리에 누가 있었어요?',n:2}
};

/* 그때 그 놀이 · 디자인 A 공통 (261122 v1) — 첫 화면과 놀이가 같이 씀
   NA.sndBtn(자리)  오른쪽 위 「🔈 소리」 → 소리 설정 창(효과음 · 말로 내기 · 모두 끄기 — 구령 소리는 261123 뺌)
   NA.pre({...})    시작 전 창 「무엇을 걸까요?」(벌칙 · 누구랑)
   NA.point(el,글) 반투명 손가락(선 없음) · NA.mic(말 알아듣기) · NA.toast · (구령 소리 NA.speak · NA.beat 는 261123 대표 결정으로 꺼 둠)
   ★첫째 원칙: 테두리 · 음영 없음 · 빨간 방사형 · 빨간 원 금지 */
window.NA=(function(){
  var d=document, $=function(id){ return d.getElementById(id); };
  var OPT={sfx:true,voice:false,mic:false};
  try{ var o=JSON.parse(localStorage.getItem('nori-opt')||'null'); if(o){ OPT.sfx=o.sfx!==false; OPT.voice=!!o.voice; OPT.mic=!!o.mic; } else if(window.SND&&SND.isOn){ OPT.sfx=SND.isOn(); } }catch(e){}
  OPT.voice=false; OPT.mic=false; /* 구령 소리 · 말로 내기 뺌 (대표 261123) — 효과음만. 🔈 단추가 바로 켜기 · 끄기 */
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
  function keep(){ try{ localStorage.setItem('nori-opt',JSON.stringify(OPT)); }catch(e){} try{ if(window.SND&&SND.set&&SND.isOn()!==OPT.sfx){ SND.set(OPT.sfx); } }catch(e){} }
  keep();
  var BETS={ttak:{i:'👉',n:'딱밤 3대',s:'이마에 딱!'},kkul:{i:'✊',n:'꿀밤 3대',s:'머리에 콩!'},indian:{i:'🙌',n:'인디언밥',s:'등짝 따다닥 밥!'},none:{i:'🎁',n:'선물만',s:'벌칙 없이'}};
  var css=d.createElement('style');
  css.textContent=''
   +'.na-snd{height:34px;border:0;border-radius:999px;background:rgba(255,255,255,.5);color:#1C1D21;display:flex;align-items:center;gap:3px;padding:0 10px 0 8px;cursor:pointer;font:inherit}'
   +'.na-snd svg{width:17px;height:17px;stroke:currentColor;fill:none;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.na-snd small{font:700 11.5px "Noto Sans KR",sans-serif;opacity:.6}.na-snd.off svg .w{display:none}.na-snd.off svg .x{display:inline}.na-snd svg .x{display:none}'
   +'.na-dim{position:fixed;inset:0;z-index:70;background:rgba(28,29,33,.3);display:none}.na-dim.on{display:block}'
   +'.na-sh{position:fixed;left:0;right:0;bottom:0;margin:0 auto;max-width:480px;max-height:92vh;overflow:auto;z-index:71;background:#fff;border-radius:24px 24px 0 0;padding:16px 14px calc(14px + env(safe-area-inset-bottom,0px));transform:translateY(105%);visibility:hidden;transition:transform .22s ease,visibility 0s .22s;font-family:"Noto Sans KR",system-ui,sans-serif;color:#1C1D21;box-sizing:border-box}'
   +'.na-sh.on{transform:none;visibility:visible;transition:transform .22s ease}.na-sh *{box-sizing:border-box}'
   +'.na-sh h3{margin:0 0 2px;text-align:center;font-size:17px;font-weight:900}.na-sh .sub{text-align:center;font-size:12px;color:#7A6E55;margin:0 0 12px}'
   +'.na-sh button{font-family:inherit;-webkit-tap-highlight-color:transparent}'
   +'.na-then{background:#F4EEE4;border-radius:16px;padding:10px 12px 9px;margin:0 0 10px;text-align:center;font-family:"Noto Sans KR",sans-serif}.na-then .k{font-size:12px;font-weight:900;color:#7A3520;margin-bottom:3px}.na-then p{margin:0;font-size:13.5px;line-height:1.6;color:#2E3A46;word-break:keep-all}.na-then p b{color:#7A3520}.na-then .s{margin-top:4px;font-weight:900;font-size:14px;color:#7A3520;letter-spacing:.04em}.na-then .a{margin-top:3px;font-size:12px;font-weight:700;color:#4A525C}@media (max-height:700px){.na-then{padding:7px 10px 6px;margin-bottom:6px}.na-then .k{margin-bottom:1px}.na-then p{font-size:12.5px;line-height:1.5}.na-then .s{margin-top:2px;font-size:13px}.na-then .a{display:none}.na-bets button small{display:none}}'
   +'.na-bets{display:grid;grid-template-columns:1fr 1fr;gap:8px}'
   +'.na-bets button{border:0;border-radius:14px;background:#F6F1E6;padding:10px 8px;text-align:center;font-weight:800;font-size:13.5px;color:#1C1D21;cursor:pointer}'
   +'.na-bets button i{display:block;font-style:normal;font-size:26px;line-height:1.2}.na-bets button small{display:block;font-size:11px;color:#7A6E55;font-weight:700}'
   +'.na-bets button.on{background:#2F64E0;color:#fff}.na-bets button.on small{color:#fff;opacity:.85}'
   +'.na-bets .real{grid-column:1/-1;background:#FFE9A6;display:flex;align-items:center;justify-content:center;gap:8px;position:relative;overflow:visible}.na-bets .real>span,.na-bets .real>small{display:inline-block;animation:naTok 2.4s ease-out infinite}.na-bets .real::before,.na-bets .real::after{content:"";position:absolute;inset:0;border-radius:inherit;background:rgba(201,169,110,.45);z-index:-1;opacity:0;pointer-events:none;animation:naRip 2.4s ease-out infinite}.na-bets .real::after{animation-delay:.3s}.na-bets .real i{display:inline;font-size:22px;transform-origin:70% 70%;animation:naFlick 2.4s ease-out infinite}.na-bets .real small{display:inline}'
   +'.na-bets .real.nope{animation:naNope .5s ease}'
   +'@keyframes naWob{0%,80%,100%{transform:rotate(0)}85%{transform:rotate(-4deg)}90%{transform:rotate(4deg)}95%{transform:rotate(-2deg)}}@keyframes naTok{0%,10%,22%,100%{transform:none}4%{transform:scale(1.06,.86)}16%{transform:scale(1.04,.9)}}@keyframes naRip{0%{opacity:0;transform:none}4%{opacity:.8;transform:none}40%{opacity:0;transform:scaleX(1.12) scaleY(1.22)}100%{opacity:0}}@keyframes naFlick{0%,10%,22%,100%{transform:none}3%{transform:rotate(-22deg) scale(1.15)}15%{transform:rotate(-14deg) scale(1.08)}}@keyframes naBoom{50%{transform:scale(1.3)}}'
   +'@keyframes naNope{0%,100%{transform:translateX(0)}20%{transform:translateX(-12px) rotate(-3deg)}40%{transform:translateX(10px) rotate(3deg)}60%{transform:translateX(-7px)}80%{transform:translateX(4px)}}'
   +'.na-who{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 0}'
   +'.na-who button{border:0;border-radius:12px;background:#F6F1E6;padding:11px 6px;font-weight:800;font-size:13px;color:#1C1D21;cursor:pointer;line-height:1.3}.na-who button small{display:block;font-size:10.5px;font-weight:700;color:#7A6E55}.na-who button.on{background:#2F64E0;color:#fff}.na-who button.on small{color:#fff;opacity:.85}'
   +'.na-go{display:flex;align-items:center;justify-content:center;border:0;width:100%;border-radius:14px;min-height:50px;background:#FFC21A;color:#1C1D21;font-weight:900;font-size:17px;cursor:pointer}'
   +'.na-go.soft{background:#F6F1E6;font-size:14.5px;font-weight:800;margin-top:10px}'
   +'.na-opts{display:flex;flex-direction:column;gap:6px}'
   +'.na-set{display:flex;align-items:center;gap:10px;padding:9px 10px;border:0;border-radius:14px;background:#F6F1E6;text-align:left;color:#1C1D21;cursor:pointer;width:100%}'
   +'.na-set .em{width:34px;height:34px;border-radius:11px;background:#fff;display:flex;align-items:center;justify-content:center;font-size:18px;flex:none}'
   +'.na-set .tx b{display:block;font-size:14px}.na-set .tx small{display:block;font-size:11.5px;color:#7A6E55;line-height:1.4}'
   +'.na-set .sw{margin-left:auto;width:44px;height:26px;border-radius:13px;background:#D9D4CA;position:relative;flex:none;transition:background .2s}.na-set .sw::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:left .2s}'
   +'.na-set.on .sw{background:#2F64E0}.na-set.on .sw::after{left:21px}'
   +'.na-ptr{position:fixed;z-index:65;pointer-events:none;display:none;flex-direction:column;align-items:center;gap:2px}.na-ptr.on{display:flex}.na-ptr.up{flex-direction:column-reverse}'
   +'.na-ptr .f{position:relative;width:40px;height:52px;animation:naTap .9s ease-in-out infinite}.na-ptr .f svg{display:block}.na-ptr.up .f{animation:naTapDn .9s ease-in-out infinite}'
   +'.na-ptr .f svg path{fill:rgba(60,56,48,.30);stroke:none}'
   +'.na-ptr .rip{position:absolute;left:8px;top:-4px;width:20px;height:20px;border-radius:50%;background:rgba(60,56,48,.18);animation:naRip .9s ease-out infinite}'
   +'.na-ptr b{background:#FFF1C7;color:#6A4D00;border-radius:999px;padding:4px 10px;font:800 12.5px "Noto Sans KR",sans-serif;white-space:nowrap}'
   +'@keyframes naTap{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}@keyframes naTapDn{0%,100%{transform:rotate(180deg) translateY(0)}50%{transform:rotate(180deg) translateY(-10px)}}@keyframes naRip{0%{transform:scale(.3);opacity:1}100%{transform:scale(1.6);opacity:0}}'
   +'.na-toast{position:fixed;left:50%;top:44%;transform:translate(-50%,-50%);background:rgba(28,29,33,.88);color:#fff;border-radius:14px;padding:12px 16px;font:800 14.5px/1.5 "Noto Sans KR",sans-serif;text-align:center;z-index:80;opacity:0;pointer-events:none;transition:opacity .2s;width:min(84vw,360px)}.na-toast.on{opacity:1}';
  d.head.appendChild(css);
  function el(h){ var t=d.createElement('div'); t.innerHTML=h; return t.firstChild; }
  var tt=null, tto=0;
  function toast(t){ if(!tt){ tt=el('<div class="na-toast" role="status" aria-live="polite"></div>'); d.body.appendChild(tt); } tt.innerHTML=t; tt.classList.add('on'); clearTimeout(tto); tto=setTimeout(function(){ tt.classList.remove('on'); },2300); }
  /* ── 창 둘(소리 · 시작 전) ── */
  var dim=null, cur=null, onClose=null;
  function sheet(h){ if(!dim){ dim=el('<div class="na-dim"></div>'); d.body.appendChild(dim); dim.addEventListener('click',function(){ close(true); }); } var s=el('<div class="na-sh" role="dialog">'+h+'</div>'); d.body.appendChild(s); return s; }
  function open(s,oc){ if(cur&&cur!==s){ cur.classList.remove('on'); } cur=s; onClose=oc||null; dim.classList.add('on'); s.classList.add('on'); }
  function close(byDim){ if(cur){ cur.classList.remove('on'); } cur=null; if(dim) dim.classList.remove('on'); var f=onClose; onClose=null; if(byDim&&f){ f(); } }
  /* 소리 설정 */
  var ss=null, btns=[];
  function muted(){ return !OPT.sfx; }
  function paint(){ if(ss){ [].forEach.call(ss.querySelectorAll('[data-o]'),function(b){ var k=b.getAttribute('data-o'); b.classList.toggle('on', k==='mute'?muted():!!OPT[k]); b.setAttribute('aria-pressed',b.classList.contains('on')?'true':'false'); }); }
    btns.forEach(function(b){ b.classList.toggle('off',muted()); }); }
  function soundSheet(){ if(!ss){ ss=sheet('<h3>소리</h3><p class="sub">식사 중이면 「모두 끄기」를 켜 주세요</p><div class="na-opts">'
      +'<button type="button" class="na-set" data-o="sfx"><span class="em">🔔</span><span class="tx"><b>효과음</b><small>딱! 짝! 콩! 소리</small></span><span class="sw"></span></button>'
      +'<button type="button" class="na-set" data-o="mic"><span class="em">🎤</span><span class="tx"><b>말로 내기</b><small>「보!」 하고 외쳐서 내요 (마이크)</small></span><span class="sw"></span></button>'
      +'<button type="button" class="na-set" data-o="mute"><span class="em">🤫</span><span class="tx"><b>모두 끄기</b><small>소리도 마이크도 모두 꺼요</small></span><span class="sw"></span></button>'
      +'</div><button type="button" class="na-go soft" data-x="1">닫기</button>');
      ss.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; if(b.getAttribute('data-x')){ close(); return; }
        var k=b.getAttribute('data-o'); if(!k) return;
        if(k==='mute'){ if(muted()){ OPT.sfx=true; } else { OPT.sfx=false; OPT.voice=false; OPT.mic=false; try{ speechSynthesis.cancel(); }catch(x){} } }
        else { OPT[k]=!OPT[k]; }
        if(k==='mic'&&OPT.mic&&!SR){ OPT.mic=false; toast('이 화면에서는 「말로 내기」를 쓸 수 없어요<br>크롬이나 사파리에서 열어 주세요'); }
        keep(); paint();
        if(k==='sfx'&&OPT.sfx&&window.SND){ SND.stone(.7); } if(k==='voice'&&OPT.voice){ beat(); speak('보'); }
        try{ window.dispatchEvent(new Event('na-opt')); }catch(x){} }); }
    paint(); open(ss); }
  function sndBtn(parent){ var b=el('<button type="button" class="na-snd" aria-label="소리 설정"><svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="w" d="M17 9a4 4 0 0 1 0 6"/><path class="x" d="M17 10l4 4M21 10l-4 4"/></svg><small>소리</small></button>');
    b.addEventListener('click',function(e){ e.stopPropagation(); OPT.sfx=!OPT.sfx; keep(); paint(); b.querySelector('small').textContent=OPT.sfx?'소리':'꺼짐'; if(OPT.sfx&&window.SND){ try{ SND.stone(.7); }catch(x){} } toast(OPT.sfx?'🔈 소리를 켰어요':'🔇 소리를 껐어요'); });
    parent.appendChild(b); btns.push(b); paint(); b.querySelector('small').textContent=OPT.sfx?'소리':'꺼짐';
    d.addEventListener('pointerdown',function(){ if(OPT.sfx&&window.SND){ try{ SND.set(true); }catch(x){} } },{once:true}); return b; }
  /* 시작 전: 무엇을 걸까요? */
  var ps=null, P=null, BET='ttak', WHO='cpu';
  try{ BET=localStorage.getItem('nori-bet')||'ttak'; if(!BETS[BET]) BET='ttak'; }catch(e){}
  function pre(o){ P=o||{}; window.__noriPlaying=false; if(!ps){ ps=sheet('<h3>무엇을 걸까요?</h3><p class="sub" id="naPreSub">진 쪽이 맞아요</p><div class="na-bets" id="naBets">'
      +['ttak','kkul','indian','none'].map(function(k){ var B=BETS[k]; return '<button type="button" data-b="'+k+'"><i>'+B.i+'</i>'+B.n+'<small>'+B.s+'</small></button>'; }).join('')
      +'<button type="button" data-b="real" class="real"><i>💥</i><span>진짜 때리기</span><small>현장에서 직접!</small></button></div>'
      +'<div class="na-who" id="naWho"><button type="button" data-w="cpu"><span class="pn"></span>과<small>프로그램이 대신 겨뤄요</small></button><button type="button" data-w="two">친구와 폰 하나로<small>번갈아 해요</small></button></div>'
      +'<button type="button" class="na-go" id="naGo">시작!</button>');
      ps.querySelector('#naBets').addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return;
        if(b.getAttribute('data-b')==='real'){ b.classList.remove('nope'); void b.offsetWidth; b.classList.add('nope'); try{ SND.thud(.7); }catch(x){} var sm=b.querySelector('small'); if(!sm._o) sm._o=sm.textContent; sm.textContent='화면에선 안 돼요 😆 운영자께 직접!'; clearTimeout(sm._t); sm._t=setTimeout(function(){ sm.textContent=sm._o; },2000); return; }
        BET=b.getAttribute('data-b'); try{ localStorage.setItem('nori-bet',BET); }catch(x){} paintPre(); try{ SND.clack(.35); }catch(x){} });
      ps.querySelector('#naWho').addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; WHO=b.getAttribute('data-w'); paintPre(); });
      ps.querySelector('#naGo').addEventListener('click',function(){ close(); window.__noriPlaying=true; var f=P.onGo; if(f) f(BET,WHO); }); }
    (function(){ var k=''; try{ k=window.__nhere?window.__nhere():''; }catch(x){} var T=!window.noriStoryOff()&&window.NORI_STORY&&window.NORI_STORY[k], box=ps.querySelector('#naThen');
      if(!box){ box=document.createElement('div'); box.className='na-then'; box.id='naThen'; var h=ps.querySelector('h3'); h.parentNode.insertBefore(box,h); }
      if(T){ box.innerHTML='<div class="k">'+T.i+' 그때는</div><p>'+T.p+'</p><div class="s">'+T.s+'</div><div class="a">'+T.a+'</div>'; box.style.display=''; } else { box.style.display='none'; } })();
    if(P.who===false){ WHO='cpu'; } else if(P.whoDefault){ WHO=P.whoDefault; }
    ps.querySelector('#naWho').style.display=P.who===false?'none':'';
    [].forEach.call(ps.querySelectorAll('.pn'),function(e){ e.textContent=P.opp||'다복 사장님'; });
    paintPre(); open(ps,P.onCancel); }
  function paintPre(){ [].forEach.call(ps.querySelectorAll('[data-b]'),function(b){ b.classList.toggle('on',b.getAttribute('data-b')===BET); });
    [].forEach.call(ps.querySelectorAll('[data-w]'),function(b){ b.classList.toggle('on',b.getAttribute('data-w')===WHO); });
    ps.querySelector('#naPreSub').textContent= (WHO==='two'?'진 친구가 맞아요':'진 쪽이 맞아요')+((function(){ try{ return window.NORI_NOGIFT||(window.parent&&window.parent!==window&&window.parent.NORI_NOGIFT); }catch(e){ return false; } })()?'':' · 놀이를 마치면 선물!'); }
  /* 반투명 손가락 */
  var pt=null;
  function point(e2,text,fx,fy){ if(!pt){ pt=el('<div class="na-ptr" aria-hidden="true"><span class="f"><svg viewBox="0 0 40 52" width="40" height="52"><path d="M14 8A3.5 3.5 0 0 1 21 8V21A3.5 3.5 0 0 1 28 21V24A3.5 3.5 0 0 1 35 24V33C35 42 29 49 21 49H19C14 49 11 47 8 43L3 35A3.3 3.3 0 0 1 8 31L14 35Z"/></svg><i class="rip"></i></span><b></b></div>'); d.body.appendChild(pt); }
    if(!e2){ pt.classList.remove('on'); return; } var r=e2.getBoundingClientRect(), H=innerHeight, Wd=innerWidth; if(!r.width){ pt.classList.remove('on'); return; }
    pt.querySelector('b').textContent=text||'여길 누르세요'; var low=r.top>H*.55; pt.classList.toggle('up',low); pt.classList.add('on');
    var w=pt.offsetWidth, hh=pt.offsetHeight; pt.style.left=Math.max(4,Math.min(Wd-w-4,r.left+r.width*(fx==null?.5:fx)-w/2))+'px';
    pt.style.top=(low?(r.top-hh+14):(r.top+r.height*(fy==null?.6:fy)))+'px'; }
  function unpoint(){ if(pt) pt.classList.remove('on'); }
  /* 구령: 기계음 · 가장 낮게 · 낮은 「솔」 박자 (나중에 사장님 녹음으로 바꿀 자리: NA.voiceFile) */
  var AC=null; function ac(){ try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)(); if(AC.state==='suspended') AC.resume(); }catch(e){} return AC; }
  function tone(f,dur,vol){ var c=ac(); if(!c) return; var t=c.currentTime, g=c.createGain(), o=c.createOscillator(); g.gain.setValueAtTime(vol||.5,t); g.gain.exponentialRampToValueAtTime(.001,t+dur); o.type='triangle'; o.frequency.setValueAtTime(f,t); o.frequency.exponentialRampToValueAtTime(f*.6,t+dur); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t+dur); }
  function beat(){ return; if(!OPT.voice) return; tone(196,.2,.55); tone(98,.22,.5); }
  function speak(t){ if(!OPT.voice||!window.speechSynthesis) return; try{ var u=new SpeechSynthesisUtterance(String(t).replace(/[!·]/g,'')); u.lang='ko-KR'; u.pitch=.2; u.rate=1.15; u.volume=.7; var v=speechSynthesis.getVoices().filter(function(x){ return /ko/i.test(x.lang); }); if(v.length) u.voice=v[0]; speechSynthesis.speak(u); }catch(e){} }
  function vib(p){ if(!OPT.sfx) return; try{ navigator.vibrate&&navigator.vibrate(p); }catch(e){} }
  /* 말 알아듣기: re 의 몇째 묶음이 맞았는지 → map */
  function mic(re,map,cb,interim){ if(!SR){ cb(null); return; } var rec, fin=false, to=0; function end(k){ if(fin) return; fin=true; clearTimeout(to); try{ rec.abort(); }catch(e){} cb(k); }
    try{ rec=new SR(); rec.lang='ko-KR'; rec.interimResults=true; rec.maxAlternatives=5; rec.continuous=false; }catch(e){ cb(null); return; }
    rec.onresult=function(ev){ var txt=''; for(var i=0;i<ev.results.length;i++){ for(var j=0;j<ev.results[i].length;j++){ txt+=' '+ev.results[i][j].transcript; } } if(interim) interim(ev.results[ev.results.length-1][0].transcript);
      re.lastIndex=0; var m, last=null; while((m=re.exec(txt))){ for(var g=1;g<m.length;g++){ if(m[g]){ last=g-1; break; } } } if(last!=null) end(map[last]); };
    rec.onerror=function(ev){ if(ev.error==='not-allowed'||ev.error==='service-not-allowed'){ toast('🎤 마이크가 막혀 있어요<br>주소창의 마이크 허락을 켜 주세요'); } end(null); };
    rec.onend=function(){ setTimeout(function(){ end(null); },300); };
    to=setTimeout(function(){ end(null); },4000); try{ rec.start(); }catch(e){ end(null); } }
  window.addEventListener('keydown',function(e){ if(e.key==='Escape'&&cur){ close(true); } });
  return {OPT:OPT, SR:SR, BETS:BETS, bet:function(){ return BET; }, who:function(){ return WHO; }, betName:function(k){ var B=BETS[k||BET]; return B?B.i+' '+B.n:''; },
    sndBtn:sndBtn, soundSheet:soundSheet, pre:pre, close:close, point:point, unpoint:unpoint, toast:toast, speak:speak, beat:beat, vib:vib, mic:mic, ac:ac,
    micOn:function(){ return !!(OPT.mic&&SR); }};
})();
/* 261125 한 화면 점검: 화면이 낮은 폰(브라우저 주소창 포함 약 620px 아래)에서 시작 전 창이 넘치지 않게 · 「시작!」은 늘 창 바닥에 붙음 */
(function(){ var st=document.createElement('style'); st.textContent=
  '.na-sh #naGo{position:sticky;bottom:0;z-index:2}'
 +'.na-sh #naGo::after{content:"";position:absolute;left:-14px;right:-14px;top:100%;height:40px;background:#fff;z-index:-1}'
 +'@media (max-height:620px){'
 +'.na-sh{padding-top:10px!important}'
 +'.na-sh h3{font-size:15.5px}.na-sh .sub{display:none}'
 +'.na-then{padding:6px 10px 5px!important;margin-bottom:6px!important}.na-then p{font-size:12px!important;line-height:1.45!important}.na-then .s{font-size:12.5px!important;margin-top:1px!important}.na-then .a{display:none!important}'
 +'.na-bets{gap:6px!important;margin-top:6px}'
 +'.na-bets button{display:flex!important;align-items:center;justify-content:center;gap:6px;padding:8px 6px!important;min-height:42px}'
 +'.na-bets button i{display:inline!important;font-size:19px!important;line-height:1!important}.na-bets button small{display:none!important}'
 +'.na-bets .real{min-height:40px}.na-bets .real small{display:inline!important}'
 +'.na-who{margin:6px 0!important;gap:6px!important}.na-who button{padding:7px 6px!important}'
 +'.na-go{min-height:46px!important}'
 +'}';
  document.head.appendChild(st); })();
