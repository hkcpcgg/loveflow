/* ★loveflow lf/admin.js v1.3 · 261215 14:45 · 총괄 · 채우기 셋 앞에 왜 넣는지 한 줄 + 셋 안 한 줄씩(대표 14:13) · (v1.2) 12:40 · 그때-1215-05 ⑤ 넷: 빈 기본 정보 칸 뺌 · 위 띠 제목이 있는 화면에서만 본문 위치 줄 감춤 · admins:null 이면 관리자 초대 줄 없음 · 창 안 단추 모양을 화면 것과 겹치지 않게 굳힘 · [무손] v1.1 전부 · (이전) v1.1 · 261214 20:45 · 위 띠 두 줄(frame.js v56 LFX_crumb) · v1.0 · 261214 · 총괄 · 관리자 화면 공통 틀 (대표 17:24 OK · GPT 회신 261214_1730 차례)
 * 차례: 지금 위치 + 무료·유료 › 기본 정보 › 활동 현황 숫자 › 접힌 줄(사람 · 알리는 일 · 상품별 관리 · 이용·결제 · 관리자 초대 · 다른 상품 잇기) 하나씩 펼침
 * 쓰는 법(방은 값만 넘김 · 틀 · 글 · 색은 손대지 않음):
 *   <div id="lfAdmin"></div>
 *   <script src="https://www.loveflow.ai.kr/lf/admin.js?v=1.0"></script>
 *   LFAdmin.mount('#lfAdmin', {
 *     product:'우리 이야기방',                 // 상품 원장 이름
 *     paid:false, until:'2027.12.14',          // 유료면 paid:true + 끝나는 날
 *     info:{상호:'',대표자:'',전화:'',주소:''},  // 기본 정보(명함과 한 벌)
 *     linked:['디지털 명함','모바일 홈페이지'],   // 실제로 이어진 상품만(저장 전 안내에 씀)
 *     nums:[[128,'회원 수'],[864,'열어 본 수']], numsNote:'최근 30일 · 열린 횟수 기준',  // 세는 길이 있는 숫자만
 *     people:['회원','128명',['명부 보기','회원 초대']],   // 명부 없는 상품은 null → 줄 숨김
 *     notice:['공지 · 글 · 사진','',['공지 올리기','글 올리기']],
 *     manage:['방 설정'],
 *     admins:1, linkable:'모바일 홈 소식 칸',
 *     act:name=>{},                            // 단추를 누르면 이름이 옴(그 상품 화면으로 보냄)
 *     save:(field,value)=>Promise,             // 기본 정보 한 칸 저장(서버) · 로그인 뒤에만 부름
 *     loggedIn:()=>bool, login:()=>{},          // 로그인 전이면 저장 앞에서 카카오 한 번(적은 값은 sessionStorage 에 둠)
 *     fill:kind=>{}                            // 「명함으로 한 번에 채우기」 셋 중 고른 것('scan' 명함 사진 · 'mine' 내 명함) · lf/biz.js 를 엶 · 「직접 적기」는 부품이 한 칸씩(없으면 줄 숨김)
 *   });
 * 위 · 아래 띠와 맨 아래 두 줄은 frame.js 가 그림(이 부품은 본문만). 견본: /lab/admin-frame/
 */
(function(){
var CSS='.lfa{--navy:#1E4A76;--ink:#2E3A46;--sub:#4A525C;--line:#DDE2E8;--here:#7A3520;color:var(--ink)}'+
'.lfa .hd{display:flex;justify-content:space-between;align-items:center;gap:8px;margin:8px 16px 0;font-size:15px;color:var(--here)}'+
'.lfa .chip{font-size:12px;font-weight:700;border-radius:999px;padding:2px 8px;background:#E3EFE7;color:#14593A;white-space:nowrap}.lfa .chip.pay{background:#FFF1BF;color:#5C4300}'+
'.lfa .box{margin:6px 12px 0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:9px 14px}'+
'.lfa .t{display:flex;justify-content:space-between;align-items:center;font-size:13px;color:var(--sub);font-weight:700}'+
'.lfa .t button{border:0;background:none;font:inherit;font-weight:700;color:var(--navy);cursor:pointer;min-height:32px}'+
'.lfa .info{margin-top:4px;font-size:15px}.lfa .info span{color:var(--sub);font-size:13.5px}'+
'.lfa .nums{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px;margin-top:6px;text-align:center}'+
'.lfa .nums b{display:block;font-size:26px;line-height:1.15;color:var(--navy)}.lfa .nums span{font-size:12.5px;color:var(--sub)}'+
'.lfa .s{margin-top:4px;font-size:11.5px;color:#8A94A0;text-align:center}'+
'.lfa .fold{margin:6px 12px 0;background:#fff;border:1px solid var(--line);border-radius:14px;overflow:hidden}'+
'.lfa .fold>div{border-top:1px solid #EEF1F4}.lfa .fold>div:first-child{border-top:0}'+
'.lfa .h{display:flex;align-items:center;gap:8px;width:100%;padding:6px 14px;min-height:46px;border:0;background:none;font:inherit;font-size:15.5px;color:var(--ink);cursor:pointer;text-align:left}'+
'.lfa .h span{flex:1}.lfa .h i{font-style:normal;font-size:13.5px;color:var(--sub)}.lfa .h em{font-style:normal;color:var(--sub);transition:.2s}'+
'.lfa .on .h em{transform:rotate(90deg)}.lfa .b{display:none;padding:0 14px 12px}.lfa .on .b{display:block}'+
'.lfa .b button{margin:4px 6px 0 0;border:1.5px solid var(--navy);background:#fff;color:var(--navy);border-radius:12px;padding:9px 12px;font:inherit;font-size:14.5px;font-weight:700;cursor:pointer}'+
'.lfa .b button.p{background:var(--navy);color:#fff}.lfa .b p{font-size:13px;color:var(--sub);margin-top:6px}'+
'.lfa-bg{position:fixed;inset:0;background:rgba(20,28,38,.45);opacity:0;visibility:hidden;transition:.2s;z-index:90}.lfa-bg.on{opacity:1;visibility:visible}'+
'.lfa-sh{position:fixed;left:50%;bottom:0;width:100%;max-width:480px;max-height:90vh;overflow:auto;transform:translate(-50%,105%);visibility:hidden;transition:.25s;background:#fff;border-radius:20px 20px 0 0;padding:16px 16px 20px;z-index:91;color:#2E3A46}'+
'.lfa-sh.on{transform:translate(-50%,0);visibility:visible}'+
'body .lfa-sh .bk{border:0;background:none;font:inherit;font-size:14px;color:#1E4A76;cursor:pointer;min-height:32px}'+
'body .lfa-sh .here{margin:2px 0 6px;font-size:13px;color:#7A3520}body .lfa-sh h3{font-size:19px;margin-bottom:6px}body .lfa-sh p{font-size:14.5px;color:#4A525C}'+
'body .lfa-sh .rows{margin-top:8px;border:1px solid #DDE2E8;border-radius:14px}'+
'body .lfa-sh .rows button{display:flex;justify-content:space-between;width:100%;padding:12px 14px;border:0;border-top:1px solid #EEF1F4;background:none;font:inherit;font-size:15px;color:#2E3A46;cursor:pointer;text-align:left}'+
'body .lfa-sh .rows button:first-child{border-top:0}body .lfa-sh .rows i{font-style:normal;color:#1E4A76;font-size:13.5px;white-space:nowrap}.lfa-sh .rows small{display:block;font-size:12.5px;color:#4A525C}'+
'.lfa-sh input{width:100%;font:inherit;font-size:18px;border:1.5px solid #1E4A76;border-radius:12px;padding:12px;margin-top:10px}'+
'body .lfa-sh .go{display:block;width:100%;margin-top:12px;border:0;border-radius:14px;padding:14px;background:#1E4A76;color:#fff;font:inherit;font-weight:800;font-size:16.5px;cursor:pointer}'+
'body .lfa-sh .go.w{background:#fff;color:#1E4A76;border:1.5px solid #1E4A76}body .lfa-sh .go.kk{background:#FEE500;color:#191919}'+
'body .lfa-sh .two{display:grid;grid-template-columns:1fr 2fr;gap:8px}'+
'body .lfa-sh .link{margin-top:8px;padding:10px 12px;border-radius:12px;background:#FBF1E6;font-size:14px;color:#7A3520}'+
'@media (prefers-reduced-motion:reduce){.lfa *,.lfa-sh,.lfa-bg{transition:none!important}}';
function esc(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
var KEY='lfAdminDraft';
function mount(sel,o){
  var root=typeof sel==='string'?document.querySelector(sel):sel;if(!root)return;
  if(!document.getElementById('lfaCss')){var st=document.createElement('style');st.id='lfaCss';st.textContent=CSS;document.head.appendChild(st)}
  var bg=document.querySelector('.lfa-bg'),sh=document.querySelector('.lfa-sh');
  if(!bg){bg=document.createElement('div');bg.className='lfa-bg';document.body.appendChild(bg)}
  if(!sh){sh=document.createElement('div');sh.className='lfa-sh';document.body.appendChild(sh)}
  if(root._lfa){root.removeEventListener('click',root._lfa)}
  var V=o.info||{},P=o.product||'',ACT=o.act||function(){};
  function open(h){sh.innerHTML=h;bg.classList.add('on');sh.classList.add('on')}
  function shut(){bg.classList.remove('on');sh.classList.remove('on')}
  bg.onclick=shut;
  function W(t,back){return '<button class="bk" data-k="'+(back||'shut')+'">‹ '+(back?'앞 화면':esc(P)+' 관리')+'</button><div class="here">'+esc(P)+' 관리 › <b>'+esc(t)+'</b></div>'}
  function btns(a,first){return (a||[]).map(function(x,i){return '<button type="button" class="'+(i===0&&first?'p':'')+'" data-a="'+esc(x)+'">'+esc(x)+'</button>'}).join('')}
  function draw(){
    var R=[];
    if(o.people)R.push([o.people[0],o.people[1],btns(o.people[2],1)]);
    if(o.notice)R.push([o.notice[0],o.notice[1],btns(o.notice[2],1)]);
    if(o.manage&&o.manage.length)R.push(['상품별 관리','',btns(o.manage,1)]);
    R.push(['이용 · 결제',o.paid?'~ '+o.until:'무료',btns(o.paid?['결제 내역 보기','이용 연장']:['유료 이용 알아보기'],0)]);
    if(o.admins!==null)R.push(['관리자 초대',(o.admins||1)+'명',btns(['관리자 초대'],0)]);
    R.push(['다른 상품 잇기','',btns(['다른 상품 잇기'],0)+(o.linkable?'<p>잇기 좋은 상품: '+esc(o.linkable)+'</p>':'')]);
    var info=Object.keys(V).filter(function(k){return V[k]!=null&&String(V[k]).trim()!==''}),first=info[0];
    root.innerHTML='<div class="lfa">'+
     '<div class="hd"><span class="lfa-loc">내 서비스 › <b>'+esc(P)+' 관리</b></span><span class="chip'+(o.paid?' pay':'')+'">'+(o.paid?'유료 · ~ '+esc(o.until):'무료 · 이용 중')+'</span></div>'+
     '<div class="box"><div class="t">기본 정보<button type="button" data-k="info">기본 정보 수정 ›</button></div><div class="info">'+esc(V[first])+'<br><span>'+info.slice(1).map(function(k){return esc(V[k])}).join(' · ')+'</span></div></div>'+
     ((o.nums&&o.nums.length)?'<div class="box"><div class="t">활동 현황'+(o.stats?'<button type="button" data-k="stats">상세 통계 보기 ›</button>':'')+'</div><div class="nums">'+o.nums.map(function(n){return '<div><b>'+esc(n[0])+'</b><span>'+esc(n[1])+'</span></div>'}).join('')+'</div>'+(o.numsNote?'<div class="s">'+esc(o.numsNote)+'</div>':'')+'</div>':'')+
     '<div class="fold">'+R.map(function(r){return '<div><button type="button" class="h"><span>'+esc(r[0])+'</span><i>'+esc(r[1])+'</i><em>›</em></button><div class="b">'+r[2]+'</div></div>'}).join('')+'</div></div>';
  }
  function info(){var ks=Object.keys(V);open(W('기본 정보')+'<h3>기본 정보</h3><p>바꿀 줄만 누르세요.</p><div class="rows">'+ks.map(function(k){return '<button data-one="'+esc(k)+'"><span><small>'+esc(k)+'</small>'+esc(V[k])+'</span><i>'+esc(k)+' 수정 ›</i></button>'}).join('')+'</div>'+(o.fill?'<button class="go w" data-k="fill">명함으로 한 번에 채우기</button>':''))}
  function fillPick(){open(W('기본 정보 › 한 번에 채우기','info')+'<h3>무엇으로 채울까요?</h3><p style="margin:0 0 10px;font-size:14.5px;line-height:1.5">상호 · 전화 · 주소를 넣으면 전화 · 내비 단추가 저절로 생겨요. 편한 것 하나만 누르세요.</p><div class="rows"><button data-fill="scan"><span>📷 명함으로 입력하기<small>종이 명함을 찍으면 글자를 읽어 채워 드려요 · 인쇄소 시안 파일이 가장 선명해요</small></span><i>›</i></button><button data-fill="mine"><span>📇 내 명함에서 불러오기<small>만들어 둔 디지털 명함 정보를 불러 드려요</small></span><i>›</i></button><button data-fill="type"><span>⌨️ 직접 적기<small>명함이 없어도 돼요</small></span><i>›</i></button></div>')}
  function one(k){open(W('기본 정보 › '+k+' 수정','info')+'<h3>'+esc(k)+'</h3><input id="lfaV" value="'+esc(V[k])+'"><button class="go" data-ask="'+esc(k)+'">다음</button>')}
  function ask(k,v){open(W('기본 정보 › '+k+' 수정','info')+'<h3>이대로 저장할까요?</h3><p>'+esc(k)+': <b>'+esc(v)+'</b></p>'+((o.linked&&o.linked.length)?'<div class="link">이 정보는 연결된 사랑흐름 상품에 함께 반영됩니다.<br>지금 연결된 상품: '+o.linked.map(esc).join(' · ')+'</div>':'')+'<div class="two"><button class="go w" data-k="info">취소</button><button class="go" data-save="'+esc(k)+'">저장</button></div>');sh.dataset.v=v}
  function save(k){var v=sh.dataset.v;
    if(o.loggedIn&&!o.loggedIn()){try{sessionStorage.setItem(KEY,JSON.stringify({k:k,v:v}))}catch(e){}
      open(W('기본 정보')+'<h3>카카오로 한 번 확인해요</h3><p>적은 것은 그대로 있어요.</p><button class="go kk" data-k="login">카카오 로그인</button>');return}
    open(W('기본 정보')+'<h3>저장하고 있어요</h3><p>잠시만 기다려 주세요.</p>');
    Promise.resolve(o.save?o.save(k,v):true).then(function(){V[k]=v;try{sessionStorage.removeItem(KEY)}catch(e){}draw();
      open(W('기본 정보')+'<h3>✅ 저장했어요</h3><button class="go" data-k="info">기본 정보로</button><button class="go w" data-k="shut">관리 화면으로</button>')
    },function(){open(W('기본 정보')+'<h3>저장하지 못했어요</h3><p>적은 내용은 그대로 있어요. 인터넷 연결을 확인한 뒤 다시 해 주세요.</p><button class="go" data-save="'+esc(k)+'">다시 저장</button>')});
  }
  root._lfa=function(e){
    var h=e.target.closest('.h');if(h){var d=h.parentNode,on=d.classList.contains('on');root.querySelectorAll('.fold>div').forEach(function(x){x.classList.remove('on')});if(!on)d.classList.add('on');return}
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.k==='info')return info();if(b.dataset.k==='stats')return o.stats&&o.stats();
    if(b.dataset.a)ACT(b.dataset.a);
  };root.addEventListener('click',root._lfa);
  sh.onclick=function(e){var b=e.target.closest('button');if(!b)return;
    var k=b.dataset.k;if(k==='shut')return shut();if(k==='info')return info();if(k==='fill')return fillPick();if(b.dataset.fill){if(b.dataset.fill==='type')return one(Object.keys(V)[0]);return o.fill&&o.fill(b.dataset.fill)}if(k==='login')return o.login&&o.login();
    if(b.dataset.one)return one(b.dataset.one);if(b.dataset.ask)return ask(b.dataset.ask,sh.querySelector('#lfaV').value);if(b.dataset.save)return save(b.dataset.save);
  };
  draw();
  /* v1.1 · 경로는 위 띠 안 두 줄(대표 19:23) — 공통 틀(frame.js v56)이 있으면 위 띠에 「내 서비스 › ○○ 관리」를 올리고 본문 위치 줄은 감춤 */
  (function tc(n){if(typeof window.LFX_crumb==='function'){window.LFX_crumb('내 서비스',P+' 관리');var tp=document.querySelector('.lfx-top'),lc=root.querySelector('.lfa-loc');if(lc&&tp&&tp.offsetHeight&&tp.textContent.indexOf(P+' 관리')>=0)lc.style.display='none';return}if(n<30)setTimeout(function(){tc(n+1)},100)})(0)
  /* 카카오에 다녀온 뒤: 적어 둔 값이 있고 로그인됐으면 바로 저장 */
  try{var d=JSON.parse(sessionStorage.getItem(KEY)||'null');if(d&&(!o.loggedIn||o.loggedIn())){sh.dataset.v=d.v;save(d.k)}}catch(e){}
  return {info:info,redraw:function(n){for(var x in n)o[x]=n[x];V=o.info||V;draw()},close:shut};
}
window.LFAdmin={mount:mount,v:'1.1'};
})();
