/* 2번 상품창 · 카드 선물권 길 걷기(대표 12/28 22:06)
   카카오톡 이름을 단 브라우저로 봉투 › 선물권 › 만들기 네 칸 › 보내기 › 받은 카드 › 내 카드 › 수정까지 걷고
   화면 사진과 화면 글(t.txt)을 남김. 맞고 틀림은 가리지 않음 › 사진과 글을 사람이 눈으로 하나씩 읽어야 점검임.
   이 폴더의 파일을 www.loveflow.ai.kr 자리에 끼워 봄 · 가짜 서버 · 실제 저장과 실제 카카오톡은 아님 */
const fs=require('fs'),{chromium}=require('playwright'),A=k=>(process.argv.find(a=>a.startsWith('--'+k+'='))||'').slice(k.length+3),SRV=A('server'),ROOT=require('path').resolve(__dirname,'../..'),O=A('out').replace(/\/?$/,'/');
if(!SRV||O==='/'){console.log('쓰는 법: NODE_PATH=$(npm root -g) node tools/check/2_walk.js --server=<loveflow-server 폴더> --out=<화면 담을 폴더>');process.exit(2)}fs.mkdirSync(O,{recursive:true});
const g=require(SRV+'/tools/gas.js').makeGas({props:{LF_EV_gift26_END:'2027-01-16T00:00:00+09:00'}});g.ctx.UrlFetchApp={fetch:()=>({getResponseCode:()=>200,getContentText:()=>'cb({"status":"ok","card":29900,"poster":0})'})};g.load([SRV+'/card/Code.gs']);
const GET=q=>{g.ctx.__e={parameter:q};return g.run('doGet(__e)').getContent()},POST=s=>{g.ctx.__e={postData:{contents:s}};return g.run('doPost(__e)').getContent()};
let n=0,T='';(async()=>{const b=await chromium.launch({args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'],proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY}:undefined});
const mk=async()=>{const c=await b.newContext({viewport:{width:360,height:740},userAgent:'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36;KAKAOTALK 2410930',isMobile:true,hasTouch:true,ignoreHTTPSErrors:true,serviceWorkers:'block',permissions:['microphone'],locale:'ko-KR',timezoneId:'Asia/Seoul'});
await c.route(/google-analytics|googletagmanager/,r=>r.abort());
await c.route(/^https:\/\/www\.loveflow\.ai\.kr\//,r=>{let f=ROOT+decodeURIComponent(new URL(r.request().url()).pathname);if(f.endsWith('/'))f+='index.html';if(!fs.existsSync(f)){console.log('404',f);return r.fulfill({status:404,body:''})}const x=f.split('.').pop();r.fulfill({body:fs.readFileSync(f),contentType:{html:'text/html; charset=utf-8',js:'application/javascript; charset=utf-8',css:'text/css',jpg:'image/jpeg',png:'image/png',mp4:'video/mp4',svg:'image/svg+xml',json:'application/json'}[x]||'application/octet-stream'})});
await c.route(/script\.google(usercontent)?\.com/,async rt=>{const q=rt.request(),u=new URL(q.url()),H={'access-control-allow-origin':'*'};if(/AKfycbxLIG/.test(u.pathname))return rt.fulfill({contentType:'application/javascript',headers:H,body:(u.searchParams.get('callback')||'cb')+'({"status":"ok","card":29900,"poster":0})'});if(!/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA/.test(u.pathname))return rt.abort();let o;try{o=q.method()==='POST'?POST(q.postData()):GET(Object.fromEntries(u.searchParams))}catch(e){o=JSON.stringify({ok:false,msg:e.message})}return rt.fulfill({contentType:/^\s*\{/.test(o)?'application/json':'application/javascript',headers:H,body:o})});return c};
const shot=async(p,nm,full)=>{n++;await p.waitForTimeout(700);const k=String(n).padStart(2,'0')+'_'+nm;await p.screenshot({path:O+k+'.png',fullPage:!!full});T+='\n### '+k+' '+p.url().replace('https://www.loveflow.ai.kr','')+'\n'+(await p.evaluate(()=>document.body.innerText)).replace(/\n{2,}/g,'\n').slice(0,1500)};
const c=await mk(),p=await c.newPage();p.on('pageerror',e=>console.log('오류',p.url(),e.message));const L='https://www.loveflow.ai.kr';
await p.goto(L+'/card/gift/open/ny/?from=kakao',{waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);await shot(p,'봉투');const bb=p.getByText('바로 보기').first();if(await bb.isVisible().catch(()=>0))await bb.click();await p.waitForTimeout(2500);await shot(p,'선물권',true);
const fx=p.locator('#fxB');if(await fx.count()){await fx.click();await shot(p,'선물권기능',true)}
await p.locator('#hwB').click();await p.waitForTimeout(3000);await shot(p,'영상창');await p.locator('.lfht .x').click();await p.waitForTimeout(800);
await p.getByText('한 분 한 분께').first().click();await p.waitForTimeout(900);await shot(p,'선물_한분',true);await p.getByText('여러분께 단체로').first().click();await p.waitForTimeout(900);await shot(p,'선물_단체',true);
await p.locator('#meGo').click();await p.waitForTimeout(5000);await shot(p,'1그림',true);
const H=async k=>{await p.click('#oR [data-s="'+k+'"] .oH');await p.waitForTimeout(1300)};
for(const t of ['귀여운','동양풍']){await p.click('#oR .oC button:has-text("'+t+'")');await shot(p,'1갈래_'+t)}await p.click('#oR .oC button:has-text("새해")');await p.locator('#oA button').nth(4).click();
await H('who');await shot(p,'2받는분',true);await p.fill('#allName','어머니께');await p.evaluate(()=>document.activeElement.blur());await shot(p,'2받는분과인사말',true);
await H('sig');await shot(p,'3이름',true);await p.fill('#from','황시험');await H('env');const ns=p.getByText('손글씨 없이 계속하기').first();if(await ns.isVisible().catch(()=>0)){await shot(p,'3손글씨창');await ns.click();await p.waitForTimeout(1300)}await shot(p,'4보내기앞');await shot(p,'4보내기앞_전체',true);
const X=async(i,nm)=>{await p.locator('.oX button').nth(i).click();await p.waitForTimeout(1000);await shot(p,nm,true)};
await X(0,'4목소리');await p.click('#recBtn');await p.waitForTimeout(2200);await p.click('#recBtn');await p.waitForTimeout(900);await shot(p,'4목소리녹음뒤',true);
await X(1,'4가게');const I=p.locator('#lfBiz input:visible');await I.nth(0).fill('다복');await I.nth(1).fill('031-000-0000');await I.nth(2).fill('경기 파주시 탄현면');await p.evaluate(()=>document.activeElement.blur());await shot(p,'4가게적음',true);await X(2,'4사진');
await p.locator('#oR [data-s=env] .oN').click();await p.waitForSelector('#lfevGo',{timeout:20000});await shot(p,'4상자',true);await p.click('#lfevGo');await p.waitForTimeout(6000);await shot(p,'4완성',true);
const C=await p.evaluate(()=>SENT[0].c);
const c2=await mk(),r=await c2.newPage();r.on('pageerror',e=>console.log('오류 받는',e.message));await r.goto(L+'/c/n/?'+C,{waitUntil:'domcontentloaded'});await r.waitForTimeout(6000);await shot(r,'받은봉투');const e=r.locator('.menv2, #env, .env').first();await e.click({timeout:4000}).catch(()=>r.mouse.click(180,360));await r.waitForTimeout(7000);await shot(r,'받은카드',true);
const m=r.locator('a:visible',{hasText:'카드 만들기'}).last();console.log('받은 분 단추',await m.getAttribute('href').catch(()=>'-'));if(await m.count()){await m.click();await r.waitForTimeout(4500);await shot(r,'받은분_만들기');}
await p.goto(L+'/card/mine.html',{waitUntil:'domcontentloaded'});await p.waitForTimeout(4500);await shot(p,'내카드',true);await p.goto(L+'/card/make.html?edit='+C,{waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);await shot(p,'수정',true);
await p.goto(L+'/newyear/?from=kakao',{waitUntil:'domcontentloaded'});await p.waitForTimeout(3000);await shot(p,'새해그림');
fs.writeFileSync(O+'t.txt',T);await b.close();console.log('화면',n)})().catch(e=>{fs.writeFileSync(O+'t.txt',T);console.log('멈춤',e.message.slice(0,300));process.exit(1)})
