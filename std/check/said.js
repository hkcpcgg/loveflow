/* ★ 현재 버전 ▶ std/check/said.js · v2 · 270101 · 0번 총괄창 · [대표 1/1 00:19 「한 달 동안 지적받았던 내용들 … 시스템으로 막아버릴 수 있는 방안을 제시하고 보고해」]
   지적 시험: 대표 지적 가운데 기계가 가릴 수 있는 것을 손님 화면마다 대 봄. 줄마다 지적 번호가 붙음
   쓰는 법  node std/check/said.js          새로 생긴 것이 하나라도 있으면 틀림(올리기가 잠김)
            node std/check/said.js list     지금 남아 있는 것 모두 보기
            node std/check/said.js save     고쳐서 없어진 것을 옛 목록에서 지움(더하지는 못함)
   옛 목록 std/said-old.json = 이 시험을 짓기 앞부터 있던 것. 줄기만 하고 늘지 못함(본판의 목록과 견줌)
   새 지적이 오면: 아래 W 나 화면 시험에 한 줄 › 「틀림」을 먼저 봄 › 고친 뒤 「통과」
   못 보는 것: 예쁜지 · 말이 어울리는지 · 실제 휴대폰 · 누른 뒤에 나오는 화면
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const NOFONT=new Set();
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),cp=require('child_process'),ST2=require('../../tools/check/2_step.js');
const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..'),L='https://www.loveflow.ai.kr',MODE=process.argv[2]||'',OLD=path.join(ROOT,'std/said-old.json');
/* 말: [지적 번호, 찾을 말, 바꿀 말, 이 화면에서만(없으면 모두)] */
const W=[
 ['80·155·200',/홍길동|아무개|가상 ?식당|가상 ?가게|테스트/,'보통 이름(김민수 · 이정희 · 복요리 맛집 다복)'],
 ['11',/농부넷/,'사랑흐름'],
 ['74',/미니 ?홈페이지|보급형|최고급/,'모바일 홈페이지 · 국민명함'],
 ['사전 1-2',/전단지/,'모바일 홍보 페이지'],
 ['28',/카드 한 장(?!씩)|카드 한 통/,'「한 장 · 한 통」을 뺌'],
 ['30',/한 해가 저무|저무는 한 해/,'새해가 오는 말'],
 ['49',/선물권을 나눠 ?드/,'선물로 드립니다'],
 ['104',/손가락으로 (쓰|써|이름|서명)/,'손글씨'],
 ['25',/댓글로 (알려|남겨)/,'되는 길만 안내'],
 ['35·55',/언제 열어 ?(봤|보)|미열람/,'지켜보는 느낌의 말을 뺌'],
 ['15',/(그림|봉투|인사말|디자인) ?\d{2,} ?(장|가지|종|개)/,'몇 개인지 안 적음'],
 ['129',/찍으면 (바로 )?열(립|려)/,'보는 분이 할 일로'],
 ['137',/오늘 할 일|가장 급한 일/,'누르고 싶은 말'],
 ['143',/연 결산/,'회계연도 결산'],
 ['139',/비웁니다/,'직책 변경 · 임기 만료'],
 ['159',/(명함|카드|화면) 하나로/,'「하나로」를 뺌'],
 ['166',/사탕 (하나|한 개)/,'푸짐한 선물'],
 ['1/2 14:10',/보험 ?설계사/,'금융 컨설턴트'],
 ['204',/\d+ ?분(께|에게)/,'○명에게'],
 ['224',/급하지 않/,'뺌'],
 ['124',/준비 ?중|곧 (열립니다|만나)|출시 예정/,'되는 것만 보임. 안 되는 것은 화면에서 뺌'],
 ['41',/무료|선물권|15일까지/,'메인에는 무료 글자 0',/^\/$/],
 ['130',/20(26|27)년/,'광고로 온 소개 화면에 해를 안 적음',/^\/(card\/season|poster\/home)/]];
const DATE=[['39','크리스마스 카드',Date.parse('2026-12-26T00:00:00+09:00'),Date.parse('2027-10-01T00:00:00+09:00')],['39','새해 카드',Date.parse('2027-02-15T00:00:00+09:00'),Date.parse('2027-11-15T00:00:00+09:00')]];
/* 손님이 보는 화면만. 만드는 재료 · 본부 · 손님 방은 뺌 */
const SKIP=/(^|\/)(\.git|node_modules|tools|tpl|src|lab|draft|design|old|proto|hq|settle|kit|og|r|s|std|_[^/]*)(\/|$)|showcase|reenter|_old|test|404/i;
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp'};
const pages=[];(function walk(d){for(const f of fs.readdirSync(path.join(ROOT,d),{withFileTypes:true})){const r=(d?d+'/':'')+f.name;if(SKIP.test(r))continue;if(f.isDirectory())walk(r);else if(f.name.endsWith('.html'))pages.push('/'+r.replace(/(^|\/)index\.html$/,'$1'))}})('');
/* 꼬리 없이 열면 새해 화면으로 넘어가 건너뛰던 곳(6번 마케창이 찾음 · 마케-0101-02) */
pages.push('/card/make.html?one=1&art=pn45','/card/make.html?one=1&art=pn45&ev=gift26','/card/gift/?from=pass&f=%ED%99%A9&t=%EA%B9%80%EB%AF%BC%EC%88%98','/card/gift/?from=pass&open=1&go=send','/card/home.html?old=1','/card/photo/?old=1','/card/christmas/?old=1');
const LOOK=(mk)=>{const o=[],vis=e=>{const r=e.getBoundingClientRect(),c=getComputedStyle(e);return r.width>1&&r.height>1&&c.visibility!=='hidden'&&+c.opacity>.05};const own=e=>[...e.childNodes].filter(n=>n.nodeType===3).map(n=>n.textContent).join(' ').replace(/\s+/g,' ').trim();
 if(document.documentElement.scrollWidth>362)o.push(['163','옆으로 넘침',document.documentElement.scrollWidth+'px']);
 const all=[...document.body.querySelectorAll('*')].filter(vis);
 for(const e of all){const t=own(e);if(!t)continue;const m=getComputedStyle(e).color.match(/[\d.]+/g).map(Number);if(m[0]>150&&m[1]<75&&m[2]<90&&/^[가-힣 ]{2,14}(님|님께|에게|께|드림|올림)$/.test(t))o.push(['125·222','사람 이름이 빨간 글씨',t]);
  if(/https?:\/\/\S{40,}/.test(t))o.push(['129·232','긴 주소가 글에 보임',t.slice(0,50)])}
 for(const a of all.filter(e=>e.tagName==='A')){const h=a.getAttribute('href');if((h===''||h==='#')&&!a.onclick&&!a.id&&!a.className&&![...a.attributes].some(x=>/^(on|data-|role)/.test(x.name)))o.push(['70','눌러도 갈 곳이 없는 버튼',(a.innerText||'').trim().slice(0,24)])}
 /* ★ v2 · 270101 · 지적 두 번째 묶음 */
 const rgb=x=>(x.match(/[\d.]+/g)||[]).map(Number),B=all.filter(e=>e.matches('button,a,[role=button]')&&(e.innerText||'').trim()),pic={};
 for(const e of all)if(e.tagName==='IMG'&&e.getBoundingClientRect().width>90){if((e.currentSrc||e.src).startsWith('data:'))continue;const n=decodeURIComponent((e.currentSrc||e.src).split('?')[0].split('/').slice(-2).join('/')).slice(-60),c=getComputedStyle(e);pic[n]=(pic[n]||0)+1;
  if(/(1[4-9]|[2-9]\d)px/.test(c.boxShadow))o.push(['79·160','사진에 번지는 그림자',n]);if(parseFloat(c.borderTopWidth)>=3)o.push(['79·160','사진에 굵은 테두리',n])}
 for(const n in pic)if(pic[n]>1)o.push(['89','한 화면에 같은 사진을 두 번',n]);
 for(const b of B){const t=b.innerText.trim().replace(/\s+/g,' '),c=rgb(getComputedStyle(b).backgroundColor);
  if(/결제|구매|[\d,]{4,}원/.test(t)&&(c[3]===undefined||c[3]>.5)&&c[0]>170&&c[1]<80&&c[2]<90)o.push(['113','결제 버튼이 빨강',t.slice(0,24)]);
  if(/^[^가-힣]*(더하기|빼기|참석 고치기|참석 받기|고치기)$|적은 파일|(홈페이지|명함|여행 ?지도|메뉴) 보기$/.test(t))o.push(['71·133·205·211·214','버튼 이름을 쉬운 말로',t.slice(0,24)]);
  const tn=[...b.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(getComputedStyle(b).display!=='inline'&&tn.length===1&&b.children.length===0&&t.length<15){const g=document.createRange();g.selectNodeContents(b);let ln=0,bt=-1e9;[...g.getClientRects()].filter(r=>r.width>0).sort((x,y)=>(x.top+x.bottom)-(y.top+y.bottom)).forEach(r=>{const m=(r.top+r.bottom)/2;if(m>bt){ln++;bt=r.bottom}else bt=Math.max(bt,r.bottom)});/* 줄 = 앞 줄의 아래끝보다 가운데가 더 아래인 것. 그림 글자와 한글의 글꼴 높이가 달라도 한 줄(1/1 운영-0101-40) */const cs=getComputedStyle(b),cv=(window.__cv=window.__cv||document.createElement('canvas').getContext('2d'));cv.font=cs.font;const wide=cv.measureText('가나다라마바사아').width/8/parseFloat(cs.fontSize)>0.97;/* 시험 컴퓨터의 한글 글꼴이 손님 휴대폰 것(0.86 ~ 0.92)보다 넓으면 줄이 갈리는지 못 가림 › 틀림으로 안 적고 「못 봄」(GitHub · 1/1 운영-0101-40) */if(ln>1&&wide)o.push(['못봄','',t]);if(ln>1&&!wide)o.push(['20','짧은 버튼 글이 두 줄로 갈림',t])}}
 /* ★ v3 · 270101 · 지적 세 번째 묶음 */
 const top=e=>e.getBoundingClientRect().top+scrollY,H=all.find(e=>/^H[12]$/.test(e.tagName)&&(e.innerText||'').trim().length>3);
 if(!mk&&H){const g=all.find(e=>e.tagName==='IMG'&&e.getBoundingClientRect().width>200&&e.getBoundingClientRect().height>160),w=B.find(b=>b.getBoundingClientRect().width>240&&!b.closest('header,nav')&&getComputedStyle(b).position!=='fixed');
  if(g&&top(g)<top(H)-20)o.push(['82','제목보다 그림이 먼저 나옴',H.innerText.trim().replace(/\s+/g,' ').slice(0,24)]);if(w&&top(w)<top(H)-20)o.push(['82','제목보다 버튼이 먼저 나옴',w.innerText.trim().replace(/\s+/g,' ').slice(0,24)])}
 if(location.pathname!=='/'&&![...document.querySelectorAll('a[href],button,[onclick]')].some(e=>/^(\/|\/index\.html|https:\/\/www\.loveflow\.ai\.kr\/?)$/.test(e.getAttribute('href')||'')||/뒤로|홈|처음으로|닫기|←|‹/.test((e.innerText||'')+(e.getAttribute('aria-label')||''))))o.push(['90','뒤로 가거나 홈으로 가는 버튼이 없음','']);
 if(mk){const on=document.querySelector('.oS.on'),k=on&&on.dataset.s;if(k&&k!=='send'&&![...on.querySelectorAll('.oNx')].some(vis))o.push(['149','하던 칸 안에 「다음」이 없음',k]);if(k!=='env'&&k!=='send'){const w=document.body.innerText.match(/[\d,]{4,}원/);if(w)o.push(['84','끝 칸 앞에 값이 보임',w[0]])}
  for(const q of document.querySelectorAll('canvas'))if(vis(q)&&q.getBoundingClientRect().height>40){let z=q,f=false;while(z&&z!==document.body){if(getComputedStyle(z).position==='fixed')f=true;z=z.parentElement}if(!f)o.push(['229','서명 칸이 밀리는 화면 안에 있음','서명'])}}
 return{o,text:document.body.innerText.replace(/[ \t]+/g,' '),title:document.title,noindex:!!document.querySelector('meta[name=robots][content*=noindex]'),og:document.querySelectorAll('meta[property="og:image"]').length}};
(async()=>{const b=await chromium.launch(),F=[],E=[],SKIPPED=[];const Q=pages.slice();
const add=(u,no,what,saw,to)=>F.some(x=>x.u===u&&x.no===no&&x.what===what&&x.saw===saw)||F.push({k:u+' | '+no+' | '+what+' | '+saw,u,no,what,saw,to});
const one=async u=>{const c=await b.newContext({viewport:{width:360,height:740},isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'Asia/Seoul',locale:'ko-KR'});await c.route('**/*',r=>{const x=new URL(r.request().url());if(x.hostname!=='www.loveflow.ai.kr')return r.abort();let f=decodeURIComponent(x.pathname);if(f.endsWith('/'))f+='index.html';const p=path.join(ROOT,f);if(!fs.existsSync(p)||fs.statSync(p).isDirectory())return r.fulfill({status:404,body:''});return r.fulfill({body:fs.readFileSync(p),contentType:TY[path.extname(p)]||'application/octet-stream'})});
 const p=await c.newPage();try{await p.goto(L+u,{waitUntil:'domcontentloaded',timeout:20000});await p.waitForTimeout(2200);
  if(decodeURIComponent(new URL(p.url()).pathname)!==u.split('?')[0]){SKIPPED.push(u);await c.close();return}   /* 다른 화면으로 넘겨 주는 옛 주소 · 그 화면에서 봄 */
  const seen=new Set();
  const mk=/^\/card\/make\.html\?one=1/.test(u);
  for(const st of mk?['','sig','sign','env']:['']){if(st){let ok=false;try{
    if(st==='sig'){await p.locator('.oS.on button:visible',{hasText:'가족'}).first().click({timeout:4000});await p.waitForTimeout(600);await p.locator('.oS.on input[type=text]:visible').first().fill('이정희',{timeout:4000});await p.waitForTimeout(400);await ST2.go(p,'sig');ok=await ST2.at(p)==='sig'}
    if(st==='sign'){await p.locator('.oS.on button:visible',{hasText:'서명하기'}).first().click({timeout:4000});await p.waitForTimeout(900);ok=await p.evaluate(()=>[...document.querySelectorAll('canvas')].some(c=>c.getBoundingClientRect().height>40))}
    if(st==='env'){await p.goBack({timeout:4000}).catch(()=>{});await p.waitForTimeout(900);await p.fill('#from','김민수',{timeout:4000});await p.waitForTimeout(300);await ST2.go(p,'env');ok=await ST2.at(p)==='env'}
   }catch(x){ok=false}
   if(!ok){add(u,'149','카드 만들기에서 다음 칸으로 못 감',st);break}}
  const r=await p.evaluate(LOOK,mk);r.o=r.o.filter(x=>x[0]!=='못봄'||(NOFONT.add(x[2]),0));
  for(const [no,what,saw] of r.o){const k=no+what+saw;if(!seen.has(k)){seen.add(k);add(u,no,what,saw)}}
  for(const [no,re,to,only] of W){if(only&&!only.test(u))continue;const g=new RegExp(re.source,'g');const s=new Set((r.text.match(g)||[]));for(const x of s)add(u,no,'쓰지 않기로 한 말',x.replace(/\s+/g,' '),to)}
  for(const [no,w,a,z] of DATE)if(Date.now()>=a&&Date.now()<z&&r.text.includes(w)&&u==='/')add(u,no,'철 지난 말',w);
  if(!st&&!r.noindex&&r.og!==1)add(u,'233','링크를 보낼 때 붙는 그림이 하나가 아님',r.og+'개');
  }
 }catch(e){E.push(u+' '+e.message.split('\n')[0].slice(0,80))}await c.close()};
await Promise.all([1,2,3,4,5,6].map(async()=>{while(Q.length)await one(Q.shift())}));await b.close();
/* 107: 손님이 내려받는 그림과 영상 이름에 「사랑흐름」 */
(function walk(d){for(const f of fs.readdirSync(path.join(ROOT,d),{withFileTypes:true})){const q=(d?d+'/':'')+f.name;if(SKIP.test(q.replace(/^lf\//,'')))continue;if(f.isDirectory())walk(q);else if(/\.(html|js)$/.test(f.name))for(const m of fs.readFileSync(path.join(ROOT,q),'utf8').matchAll(/download ?= ?(['"])([^'"\n]{3,80})\1?[^;>\n]{0,60}?\.(png|jpg|mp4)/g))if(!/사랑흐름/.test(m[0]))add('/'+q,'107','내려받는 파일 이름에 「사랑흐름」이 없음',m[2])}})('');
F.sort((x,y)=>x.k<y.k?-1:1);const read=t=>{try{return JSON.parse(t)}catch(e){return null}};
let old=read(fs.existsSync(OLD)?fs.readFileSync(OLD,'utf8'):'');if(MODE==='first'&&!old){fs.writeFileSync(OLD,JSON.stringify(F.map(x=>x.k),null,1)+'\n');old=F.map(x=>x.k)}
const OLD2=path.join(ROOT,'std/said-old2.json');let old2=read(fs.existsSync(OLD2)?fs.readFileSync(OLD2,'utf8'):'');
if(MODE==='first2'&&!old2){old2=F.map(x=>x.k).filter(k=>!(old||[]).includes(k));fs.writeFileSync(OLD2,JSON.stringify(old2,null,1)+'\n')}
const OLD3=path.join(ROOT,'std/said-old3.json');let old3=read(fs.existsSync(OLD3)?fs.readFileSync(OLD3,'utf8'):'');
if(MODE==='first3'&&!old3){old3=F.map(x=>x.k).filter(k=>!(old||[]).concat(old2||[]).includes(k));fs.writeFileSync(OLD3,JSON.stringify(old3,null,1)+'\n')}
const old1=old||[];old2=old2||[];old3=old3||[];old=old1.concat(old2,old3);const now=new Set(F.map(x=>x.k)),O=new Set(old);let bad=0;
for(const [f,cur] of [['std/said-old.json',old1],['std/said-old2.json',old2],['std/said-old3.json',old3]]){const g=cp.spawnSync('git',['show','origin/main:'+f],{cwd:ROOT,encoding:'utf8'}),base=g.status===0?read(g.stdout):null;if(!base)continue;const B=new Set(base),up=cur.filter(x=>!B.has(x));if(up.length){bad++;console.log('✗ 틀림 | 옛 목록을 늘림 '+up.length+'건 · 목록은 줄기만 함 | '+up[0])}}
for(const x of F)if(!O.has(x.k)){bad++;console.log('✗ 틀림 | 지적 '+x.no+' | '+x.what+' 「'+x.saw+'」 | '+x.u+(x.to?' | 바꿀 말: '+x.to:''))}
if(NOFONT.size)console.log('못 봄 | 지적 20 | 시험 컴퓨터의 한글 글꼴이 넓어 줄이 갈리는지 못 가린 버튼 '+NOFONT.size+'개 | '+[...NOFONT].slice(0,6).join(' · '));
if(E.length){bad++;console.log('✗ 틀림 | 못 연 화면 '+E.length+' | '+E[0])}
if(MODE==='list')F.forEach(x=>console.log(x.k));
if(MODE==='save'){fs.writeFileSync(OLD,JSON.stringify(old1.filter(x=>now.has(x)),null,1)+'\n');fs.writeFileSync(OLD2,JSON.stringify(old2.filter(x=>now.has(x)),null,1)+'\n');fs.writeFileSync(OLD3,JSON.stringify(old3.filter(x=>now.has(x)),null,1)+'\n')}
console.log('안 본 화면 '+SKIPPED.length+'(다른 화면으로 넘어감) | '+SKIPPED.sort().join(' '));console.log('지적 시험 | 화면 '+(pages.length-SKIPPED.length)+' | 옛것 남음 '+old.filter(x=>now.has(x)).length+' | 고쳐서 없어짐 '+old.filter(x=>!now.has(x)).length+' | 새로 틀림 '+bad);process.exit(bad?1:0)})().catch(e=>{console.log('✗ Error '+e.message.split('\n')[0]);process.exit(1)});
