/* ★ 현재 버전 ▶ card/list.js · v1.1 · 261231 · 2번 상품창 · [대표 12/31 9:56 ~ 10:37] 받는 분 명단 부품
   ① 받는 분 말(김민수 대표 › 김민수 대표님께 · 어머니께 · 딸 민지에게) = LFList.to  ② 명단 파일 읽기(엑셀 xlsx · CSV) = LFList.read › LFList.people
   파일은 이 휴대폰 안에서만 읽음 · 어디에도 보내지 않음 · 양식 = card/list-form.xlsx(이름 · 호칭 두 칸) · 쓰는 곳 card/send.html · card/ways.js */
(function(){
/* ── 받는 분 말: 김민수 대표 › 김민수 대표님께 · 어머니 › 어머니께 · 딸 민지 › 딸 민지에게 ──
   v1.1 운영-1231-03 ② 「엄마」가 「엄마 님께」로 나오던 것: 가족을 부르는 말에는 「님」을 안 붙임 · 손위는 「께」, 손아래와 부부 · 친구는 「에게」 · ③ 끝의 ~ ^^ ! 는 빼고 봄 */
var TI=' 대표이사 대표 사장 원장 부회장 회장 총무 이사 상무 전무 부장 차장 과장 팀장 실장 국장 소장 교수 선생 박사 변호사 회계사 고문 위원장 위원 간사 감사 대리 주임 점장 셰프 여사 의원 총장 목사 신부 장모 장인 ',
 PX='(큰|작은|막내|첫째|둘째|셋째|넷째|외|친|시|새|사촌|외사촌|증조|외증조|우리|울)*',
 FA=new RegExp('^'+PX+'(어머니|어머님|어무이|엄니|엄마|아버지|아부지|아빠|부모|할머니|할매|할아버지|할배|장인어른|이모|이모부|고모|고모부|삼촌|숙모|외숙모|당숙|백부|백모|숙부|언니|오빠|누나|누이|형|형부|매형|형수|처형|아주머니|아주버니|아저씨|사돈|어르신|당신)들?$'),
 KID=new RegExp('^'+PX+'(딸|따님|아들|아드님|자녀|손자|손녀|손주|동생|남동생|여동생|조카|며느리|사위|처제|처남|매제|제부|제수|올케|시누이|아가|아이|남편|아내|신랑|여보|자기|와이프|친구|단짝|가족|식구|동료)$'),
 MANY=/^(우리|내)?(딸|아들|자녀|손자|손녀|손주|동생|조카|친구|가족|식구|동료|아이|애|제자|학생|후배)들$/, GRP=/(님|어르신|회원|고객|손님|직원|선배|이웃|주민|동문|부모|교사|동창|동기|친척|단원|조합원|학부모|어른|형제|자매|부부)들$/,
 ONE=new RegExp('^[가-힣]{1,4}('+TI.trim().split(' ').filter(function(x){return !/^(장인|장모|신부|선생|고문)$/.test(x)}).join('|')+')$');   /* 박과장처럼 붙여 적은 것 */
function to(x){x=x.replace(/\s+/g,' ').trim().replace(/[\s~!^]+$/,'').replace(/(께|에게)[^가-힣A-Za-z0-9)]+$/,'$1');if(!x||/(께|에게|귀하)$/.test(x))return x;
 var a=x.split(' '),w=a[a.length-1];
 if(/(여러분|분들|님)$/.test(x)||w==='분'||/씨$/.test(w)||FA.test(w)||GRP.test(w))return x+'께';
 if(TI.indexOf(' '+w+' ')>=0||a.length===1&&ONE.test(w))return x+'님께';
 if(KID.test(w)||MANY.test(w)||(a.length>1&&KID.test(a[a.length-2])&&/^[가-힣]{1,4}$/.test(w)))return x+'에게';
 return x+' 님께'}
function okn(t){return t.length<=24&&/^[가-힣A-Za-z0-9 .·(),&\-]+(께|에게|귀하)$/.test(t)}   /* 받는 화면 card/index.html 의 규칙과 같음 · 다르면 이름이 안 나옴 */
async function unzip(buf){const d=new DataView(buf),u=new Uint8Array(buf),o={};let e=buf.byteLength-22;while(e>=0&&d.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw Error('zip');
 let p=d.getUint32(e+16,true);for(let n=d.getUint16(e+10,true);n--;){const m=d.getUint16(p+10,true),z=d.getUint32(p+20,true),l=d.getUint16(p+28,true),x=d.getUint16(p+30,true)+d.getUint16(p+32,true),h=d.getUint32(p+42,true),k=new TextDecoder().decode(u.subarray(p+46,p+46+l));o[k]={m,z,h};p+=46+l+x}
 return async k=>{const f=o[k];if(!f)return '';const s=f.h+30+d.getUint16(f.h+26,true)+d.getUint16(f.h+28,true),b=new Blob([u.subarray(s,s+f.z)]);return new Response(f.m?b.stream().pipeThrough(new DecompressionStream('deflate-raw')):b).text()}}
const X=t=>new DOMParser().parseFromString(t,'text/xml'),T=(n,t)=>[...n.getElementsByTagNameNS('*',t)],txt=n=>T(n,'t').filter(t=>t.parentNode.localName!=='rPh').map(t=>t.textContent).join('');
async function xlsx(buf){if(!window.DecompressionStream)throw Error('old');const g=await unzip(buf),wb=X(await g('xl/workbook.xml')),s0=T(wb,'sheet').find(s=>!s.getAttribute('state'))||T(wb,'sheet')[0],id=s0.getAttribute('r:id'),r=T(X(await g('xl/_rels/workbook.xml.rels')),'Relationship').find(r=>r.getAttribute('Id')===id).getAttribute('Target'),ss=await g('xl/sharedStrings.xml'),S=ss?T(X(ss),'si').map(txt):[];
 return T(X(await g(r[0]==='/'?r.slice(1):'xl/'+r)),'row').map(w=>{const a=[];T(w,'c').forEach((c,j)=>{const q=(c.getAttribute('r')||'').replace(/\d/g,''),i=q?[...q].reduce((v,x)=>v*26+x.charCodeAt(0)-64,0)-1:j,t=c.getAttribute('t'),v=T(c,'v')[0];a[i]=t==='inlineStr'?txt(c):v?(t==='s'?S[+v.textContent]:v.textContent):''});return Array.from(a,x=>String(x||'').trim())})}
function csv(b){let t;try{t=new TextDecoder('utf-8',{fatal:true}).decode(b)}catch(e){t=new TextDecoder('euc-kr').decode(b)}t=t.replace(/^\ufeff/,'');const D=t.split('\n')[0].includes('\t')?'\t':',',R=[];let r=[],c='',q=0;for(let i=0;i<t.length;i++){const x=t[i];if(q){if(x==='"'){if(t[i+1]==='"'){c+=x;i++}else q=0}else c+=x}else if(x==='"')q=1;else if(x===D){r.push(c.trim());c=''}else if(x==='\n'){r.push(c.trim());R.push(r);r=[];c=''}else if(x!=='\r')c+=x}if(c||r.length){r.push(c.trim());R.push(r)}return R}
async function read(f){const b=await f.arrayBuffer(),u=new Uint8Array(b);if(u[0]===80&&u[1]===75)return xlsx(b);if(u[0]===0xD0&&u[1]===0xCF)throw Error('xls');return csv(b)}
const HN=/^(이름|성명|성함|고객명|회원명|받는\s?분|받는\s?사람|수신인|name|full name)(\s*\(.*\))?$/i,HT=/^(호칭|직함|직책|직위|직급|title|job title|organization title|organization 1 - title)(\s*\(.*\))?$/i,HP=/^(휴대폰|핸드폰|휴대전화|전화|연락처|mobile|phone)/i,HF=/^(first name|given name)$/i,HL=/^(last name|family name)$/i;
/* 이름 칸을 찾음 · 못 찾으면 {ask:칸마다 견본} */
function people(R,pick){R=R.filter(r=>r.some(Boolean));if(!R.length)return {L:[]};let k=-1,n=-1,t=-1,p=-1,f=-1,l=-1;
 for(let i=0;i<Math.min(R.length,15);i++){const at=re=>R[i].findIndex(x=>re.test(x));n=at(HN);f=at(HF);l=at(HL);if(n>=0||f>=0){k=i;t=at(HT);p=at(HP);break}}
 if(k<0){const W=Math.max(...R.map(r=>r.length)),C=[...Array(W).keys()].filter(c=>R.some(r=>r[c]));if(C.length===1)n=C[0];else if(pick){n=pick.n;t=pick.t;if(t<0){const g=C.find(c=>{const v=c===n?[]:R.map(r=>r[c]).filter(Boolean);return v.length&&v.filter(x=>TI.includes(' '+x+' ')||/님$/.test(x)).length*2>=v.length});if(g!==undefined)t=g}}else return {ask:C.map(c=>({c,s:R.map(r=>r[c]).filter(Boolean).slice(0,3)}))}}
 const L=[];R.slice(k+1).forEach(r=>{let m=n>=0?r[n]:'';if(!m&&f>=0){const a=l>=0?r[l]||'':'',b=r[f]||'';m=/[A-Za-z]/.test(a+b)?(b+' '+a).trim():a+b}if(!m)return;const h=t>=0?r[t]||'':'';L.push(join(m,h,p>=0?r[p]:''))});return {L}}
/* 한 분: 글 안의 휴대폰 번호는 떼어 따로 둠 · n 이름 · h 호칭 · t 봉투에 적힐 말 · ok = 받는 화면에서 쓸 수 있는 이름 */
function one(l,p){p=tel(p||'');l=String(l).replace(/\+?\d[\d\-\s.]{7,}\d/,function(m){var d=tel(m);if(d){p=p||d;return ' '}return m}).replace(/^\s*\d+[.)]\s*/,'').replace(/[\t,]+/g,' ').replace(/\s+/g,' ').trim();
 var a=l.split(' '),w=a.length>1?a[a.length-1]:'',t=l?to(l):'',h=w&&(t===l+'님께'||/님$/.test(w))?w:'';return {x:l,n:h?a.slice(0,-1).join(' '):l,h:h,t:t,p:p,ok:!!t&&okn(t)}}
/* 이름 칸과 호칭 칸을 따로 적은 때(파일 · 수정): 처음 보는 호칭도 붙여 씀(김민수 반장 › 김민수 반장님께) */
function join(n,h,p){n=String(n||'').replace(/\s+/g,' ').trim();h=String(h||'').replace(/\s+/g,' ').trim();if(!n)return one('',p);if(!h||n.slice(-h.length)===h)return one(n,p);
 var r=one(n+' '+h,p);if(r.t===r.x+' 님께'&&h!=='님'){r.t=r.x+'님께';r.ok=okn(r.t)}r.n=n;r.h=h;return r}
/* 정렬: ga = 가나다순 · in = 올린 순서(o) */
function sort(L,how){L.forEach(function(r,i){if(r.o==null)r.o=i});return L.sort(function(a,b){return how==='ga'?(String(a.n||a.t).localeCompare(String(b.n||b.t),'ko')||a.o-b.o):a.o-b.o})}
function tel(m){var d=String(m).replace(/\D/g,'').replace(/^82/,'0');if(/^1\d{8,9}$/.test(d))d='0'+d;return /^01\d{8,9}$/.test(d)?d:''}   /* 엑셀이 맨 앞 0 을 지운 번호도 */
function lines(v){return String(v).split(/\r?\n/).map(function(x){return one(x)}).filter(function(r){return r.x})}
window.LFList={to:to,okn:okn,one:one,join:join,sort:sort,lines:lines,read:read,people:people};
})();
