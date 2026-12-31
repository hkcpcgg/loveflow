/* 2번 상품창 · 카드 만들기 4번 「전화 주소」 칸 v1 · 2026-12-30(대표 12/30 17:24 · 18:24) · 가짜 글자 읽기 서버 · 가짜 명함(C-1001)
   쓰는 법: NODE_PATH=$(npm root -g) node tools/check/2_biz.js --server=<loveflow-server> --uri=<uriyagi · card/parts.js v3> --base=http://localhost:포트 [--shots=폴더] */
const fs=require('fs'),{chromium}=require('playwright'),A=k=>(process.argv.find(a=>a.startsWith('--'+k+'='))||'').slice(k.length+3),U=A('uri'),B=A('base'),SH=A('shots'),ST2=require('./2_step.js');
const BZ={id:'C-1001',name:'햇살식당',owner:'박영수',tel:'031-111-2222',addr:'경기도 파주시 햇살로 1',book:'',card:'uriyagi.kr/card/C-1001/'};
let ok=0,no=0,ocr=[],mode='ok';const T=(n,c,x)=>{c?ok++:no++;console.log((c?'된다   ':'안 된다 ')+n+(c?'':' → '+JSON.stringify(x)))};
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==','base64');
(async()=>{const b=await chromium.launch(),ER=[];
const ctx=async(w,h,store)=>{const c=await b.newContext({viewport:{width:w,height:h},isMobile:w<700,hasTouch:w<700,serviceWorkers:'block',locale:'ko-KR'});if(store)await c.addInitScript(x=>localStorage.setItem('lfBiz',x),JSON.stringify(store));
await c.route('**/*',async r=>{const q=r.request(),u=new URL(q.url());if(u.hostname==='localhost')return r.continue();
 if(u.hostname==='uriyagi.kr'){const f=U+u.pathname;return fs.existsSync(f)&&fs.statSync(f).isFile()?r.fulfill({body:fs.readFileSync(f),headers:{'access-control-allow-origin':'*'},contentType:f.endsWith('.js')?'application/javascript; charset=utf-8':undefined}):r.fulfill({status:404,body:''})}
 if(u.hostname==='script.google.com'&&q.method()==='POST'){let o={};try{o=JSON.parse(q.postData())}catch(e){}const J=x=>r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify(x)});
  if(o.action==='recCardOcr'){ocr.push(o);return J(mode==='ok'?{status:'ok',read:1,fields:{co:'복요리 맛집 다복',name:'최은영',tel:'031-948-2714',addr:'경기 파주시 탄현면 매봉길 17-13'}}:{status:'err',msg:'글자를 읽지 못했어요.'})}
  if(o.action==='recBizFind')return J({status:'ok',items:[{id:BZ.id,name:BZ.name,owner:BZ.owner}]});if(o.action==='recBizPick')return J({status:'ok',biz:BZ})}
 return r.abort()});return c};
const go=async c=>{const p=await c.newPage();p.on('pageerror',e=>ER.push(e.message));await p.goto(B+'/card/make.html?ev=gift26&one=1',{waitUntil:'domcontentloaded'});await p.waitForTimeout(3500);await ST2.next(p);await p.fill('.oS.on input[type=text]:visible','어머니께').catch(()=>{});await ST2.go(p,'from');await p.fill('#from','김민수');await ST2.go(p,'biz');await p.waitForTimeout(600);return p};
const F=p=>p.evaluate(()=>['name','tel','addr'].map(k=>(document.querySelector('#lfBiz input[data-k='+k+']')||{}).value)),pick=async(p,n)=>{const w=p.waitForEvent('filechooser');await p.click('.oSht [data-f='+n+']');const f=await w;await f.setFiles({name:'a.png',mimeType:'image/png',buffer:PNG})},shot=(p,n)=>SH?p.screenshot({path:SH+'/'+n+'.png'}):0;
const wide=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
for(const [w,h] of [[360,740],[320,640],[1280,860]]){const c=await ctx(w,h),p=await go(c),t=w+' ';
 const y=await p.evaluate(()=>['#lfBiz input[data-k=name]','#lfBiz input[data-k=tel]','#lfBiz input[data-k=addr]','.oFill','.oMore','.oS.on .oNx'].map(s=>{const e=document.querySelector(s),r=e&&e.getBoundingClientRect();return r&&r.height?Math.round(r.top):-1}));
 T(t+'1 차례: 상호 › 전화 › 주소 › 명함 버튼 › 버튼 더하기 › 카드 완성하기',y.every((v,i)=>v!==-1&&(!i||v>y[i-1])),y);
 T(t+'2 옛 명함 버튼과 옛 말이 안 보임',!/명함으로 입력하기|더 넣기/.test(await p.innerText('body')));
 await p.evaluate(()=>document.querySelector('.oMore').scrollIntoView({block:'end'}));await shot(p,w+'_1칸');
 await p.click('.oFill');await p.waitForTimeout(300);await shot(p,w+'_2고르기');
 const r=await p.evaluate(()=>{const e=[...document.querySelectorAll('.oSht .t button')].map(x=>x.getBoundingClientRect());return {n:e.length,row:new Set(e.map(x=>Math.round(x.top))).size,h:Math.min(...e.map(x=>x.height)),t:document.querySelector('.oSht p').innerText}});
 T(t+'3 한 줄에 셋 · 안내 두 문장과 개인정보 안내',r.n===3&&r.row===1&&r.h>=44&&/보관하지 않아요\. 내 가게 명함만 넣어 주세요\. 개인정보 안내/.test(r.t),r);T(t+'4 옆으로 안 넘침',await wide(p)<=0,await wide(p));
 if(w===360){
  await p.goBack().catch(()=>{});await p.waitForTimeout(500);T('5 뒤로 가기는 고르는 창만 닫음',!(await p.locator('.oSht').count())&&await p.isVisible('.oFill'));
  await p.click('.oFill');await p.click('.oSht .x');T('6 ✕ 로 닫힘',!(await p.locator('.oSht').count()));
  await p.click('.oFill');T('7 사진 찍기는 카메라로',await p.getAttribute('.oSht input >> nth=0','capture')==='environment'&&await p.getAttribute('.oSht input >> nth=1','capture')===null);
  await pick(p,'pic');await p.waitForTimeout(1500);await shot(p,'360_3읽은글자');T('8 고른 사진을 바로 읽음 · 동의 창 없음 · 안내 봤다는 표시',ocr.length===1&&ocr[0].agree==='1'&&await p.isVisible('.ups [data-a=ok]'),[ocr.length]);
  await p.click('.ups [data-a=ok]');await p.waitForTimeout(600);await p.evaluate(()=>document.querySelector('.oMore').scrollIntoView({block:'end'}));await shot(p,'360_4채워짐');const f=await F(p);T('9 세 칸이 채워짐',f.join()==='복요리 맛집 다복,031-948-2714,경기 파주시 탄현면 매봉길 17-13',f);
  T('10 카드에 전화와 길 찾기가 들어감',await p.evaluate(()=>ST.att.indexOf('tel')>=0&&ST.att.indexOf('map')>=0&&ST.av.tel==='031-948-2714'));T('11 「그대로 쓸까요?」가 겹쳐 뜨지 않음',!(await p.isVisible('#lfBiz .mem').catch(()=>false)));T('12 사진에서 읽은 것은 명함 번호 안 심음',await p.evaluate(()=>LFBizNo())==='');
  await p.click('.oMore');await p.waitForTimeout(300);await p.evaluate(()=>document.querySelector('#att').scrollIntoView({block:'center'}));const at=()=>p.evaluate(()=>[...document.querySelectorAll('#att .h')].filter(e=>e.offsetHeight).sort((a,b)=>{a=a.getBoundingClientRect();b=b.getBoundingClientRect();return a.top-b.top||a.left-b.left}).map(e=>e.innerText.trim()).join()),a=await at();T('13 버튼 더하기 셋',a==='예약하기,카톡 문의,내 명함',a);await p.evaluate(()=>{ST.att.push('link');drawAtt()});const a2=await at();T('13-1 앞서 홈페이지 링크를 넣은 카드에는 그 버튼도 보임',a2.split(',').length===4,a2);await p.evaluate(()=>{ST.att.splice(ST.att.indexOf('link'),1);drawAtt()});
  await p.click('#att .attc[data-k=book] .h');await p.waitForTimeout(300);await shot(p,'360_5버튼더하기');await p.fill('#att [data-f=book]:visible','naver.me/abcd');T('14 예약 주소가 카드에 들어감',await p.evaluate(()=>buttonsOut({}).some(x=>x.label==='예약하기'&&/naver\.me\/abcd/.test(x.value))));T('15 옆으로 안 넘침',await wide(p)<=0);
  await p.click('.oFill');await p.click('.oSht [data-f=my]');await p.waitForTimeout(500);await shot(p,'360_6내명함');T('16 내 사랑흐름 명함: 찾는 칸만 보임',await p.isVisible('#lfbLk .qn')&&!(await p.isVisible('.oFill')));await p.fill('#lfbLk .qn','햇살식당');await p.fill('#lfbLk .qo','박영수');await p.click('#lfbLk [data-a=find]');await p.waitForTimeout(500);await p.fill('#lfbLk .t4','2222');await p.click('#lfbLk [data-a=pick]');await p.waitForTimeout(800);await shot(p,'360_7명함불러옴');T('17 불러와 채워짐',(await F(p))[1]==='031-111-2222',await F(p));T('18 명함 번호 심음',await p.evaluate(()=>LFBizNo())==='c-1001',await p.evaluate(()=>LFBizNo()));
  await p.click('.oFill');await p.click('.oSht [data-f=my]');await p.waitForTimeout(400);T('19 불러온 뒤에도 다시 찾기 열림',await p.isVisible('#lfbLk .qn'));await p.click('#lfbLk [data-a=back]');await p.waitForTimeout(300);T('20 닫으면 채운 것 그대로 · 번호도 그대로',(await F(p))[1]==='031-111-2222'&&await p.evaluate(()=>LFBizNo())==='c-1001',await F(p));
  mode='no';await p.click('.oFill');await pick(p,'cam');await p.waitForTimeout(1500);T('21 못 읽으면 알려 주고 직접 적게 함',/읽지 못했어요/.test(await p.innerText('.ups')));mode='ok';
 }await c.close()}
{const c=await ctx(360,740,{name:'민들레 꽃집',tel:'02-123-4567',addr:'서울시 은행로 1'}),p=await go(c);await p.waitForTimeout(400);const f=await F(p);T('22 이 휴대폰에 넣어 둔 정보가 미리 채워짐',f.join()==='민들레 꽃집,02-123-4567,서울시 은행로 1',f);await c.close()}
T('23 화면 오류 0',!ER.length,ER);console.log('된다 '+ok+' 안 된다 '+no);await b.close();process.exit(no?1:0)})();
