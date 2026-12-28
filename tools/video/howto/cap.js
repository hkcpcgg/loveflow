// 진짜 화면을 걸으며 장면을 찍음 (서버는 견본 · 돈 안 나감)
const fs=require('fs'),path=require('path'),{chromium}=require('playwright');const O='/home/claude/out/hv/s/';fs.rmSync(O,{recursive:true,force:true});fs.mkdirSync(O,{recursive:true});
const SRV='/home/claude/srvreal',PP=9900,PAID={};const g=require(SRV+'/tools/gas.js').makeGas({props:{LF_EV_gift26_END:'2027-01-16T00:00:00+09:00'}});
g.ctx.UrlFetchApp={fetch:()=>({getResponseCode:()=>200,getContentText:()=>'cb({"status":"ok","card":29900,"poster":9900})'})};g.load([SRV+'/card/Code.gs']);
const GET=q=>{g.ctx.__e={parameter:q};return g.run('doGet(__e)').getContent()},POST=s=>{g.ctx.__e={postData:{contents:s}};return g.run('doPost(__e)').getContent()};
(async()=>{const b=await chromium.launch({proxy:process.env.HTTPS_PROXY?{server:process.env.HTTPS_PROXY,bypass:'localhost,127.0.0.1'}:undefined});
const c=await b.newContext({viewport:{width:360,height:700},deviceScaleFactor:3,isMobile:true,hasTouch:true,ignoreHTTPSErrors:true,serviceWorkers:'block',locale:'ko-KR',timezoneId:'Asia/Seoul'});
await c.route(/google-analytics|googletagmanager/,r=>r.abort());
await c.route(/script\.google(usercontent)?\.com/,async rt=>{const q=rt.request(),u=new URL(q.url()),H={'access-control-allow-origin':'*'};if(/AKfycbxLIG_LRAZD3AMJH26gPhefdkwLbXmA5ip/.test(u.pathname))return rt.fulfill({contentType:'application/javascript',headers:H,body:(u.searchParams.get('callback')||'cb')+'({"status":"ok","card":29900,"poster":9900})'});if(!/AKfycby0RS9OH3NeQI3uuG7HemoGfcNOA/.test(u.pathname))return rt.abort();let out;try{out=q.method()==='POST'?POST(q.postData()):GET(Object.fromEntries(u.searchParams))}catch(e){out=JSON.stringify({ok:false,msg:e.message})}
 if(HOLD&&/"a":"save"/.test(q.postData()||''))await new Promise(z=>setTimeout(z,HOLD));return rt.fulfill({contentType:/^\s*\{/.test(out)?'application/json':'application/javascript',headers:H,body:out})});let HOLD=0;
await c.addInitScript(()=>{const O=Date,off=O.UTC(2027,0,2,1,0,0)-O.now();class D extends O{constructor(...a){if(a.length)super(...a);else super(O.now()+off)}static now(){return O.now()+off}}window.Date=D});const p=await c.newPage();p.on('pageerror',e=>console.log('E',e.message));const M=[];const st=async()=>p.addStyleTag({content:'#toast,.toast{visibility:hidden!important}*{caret-color:transparent!important}'});
const snap=async(n,sel,cap)=>{await p.waitForTimeout(500);let t=null;if(sel){const l=typeof sel==='string'?p.locator(sel).first():sel;const r=await l.boundingBox();if(r)t=[r.x+r.width/2,r.y+r.height/2,r.width,r.height]}await p.screenshot({path:O+n+'.png'});M.push({n,t});console.log(n,t&&t.map(Math.round).join(' '))};
await p.goto('http://localhost:8818/card/make.html?ev=gift26',{waitUntil:'domcontentloaded'});await p.waitForTimeout(5000);await st();
const H=async k=>{await p.click('#oR [data-s="'+k+'"] .oH');await p.waitForTimeout(1000)};

await snap('1a','#oA button[data-i="67"]');await p.click('#oA button[data-i="67"]');await snap('1b');
await H('who');await snap('2a','#allName');await p.fill('#allName','김영희 님께');await p.evaluate(()=>document.activeElement.blur());await snap('2b');
await H('msg');await snap('3a',p.locator('#oR [data-s="msg"] .oGr').nth(1));await p.locator('#oR [data-s="msg"] .oGr').nth(1).click();await snap('3b');
await H('sig');await p.fill('#from','다복');await p.evaluate(()=>document.activeElement.blur());await snap('4a','#cv');
const bx=await p.locator('#cv').boundingBox();const L=(x1,y1,x2,y2)=>{const o=[];for(let i=0;i<=8;i++)o.push([x1+(x2-x1)*i/8,y1+(y2-y1)*i/8]);return o};
/* 다복 */const S=[[...L(.2,.22,.36,.22)],L(.2,.22,.2,.62),L(.2,.62,.37,.58),L(.44,.12,.44,.8),L(.44,.42,.5,.42),L(.6,.15,.6,.42),L(.78,.15,.78,.42),L(.6,.28,.78,.28),L(.6,.42,.78,.42),L(.69,.42,.69,.54),L(.55,.55,.84,.55),[...L(.6,.66,.78,.66),...L(.78,.66,.78,.86)]];
let k=0;for(const w of S){await p.mouse.move(bx.x+w[0][0]*bx.width,bx.y+w[0][1]*bx.height);await p.mouse.down();for(const q of w)await p.mouse.move(bx.x+q[0]*bx.width+(Math.random()-.5)*1.5,bx.y+q[1]*bx.height+(Math.random()-.5)*1.5);await p.mouse.up();k++;await p.waitForTimeout(80);const e=w[w.length-1];await p.screenshot({path:O+'4s'+k+'.png'});M.push({n:'4s'+k,t:[bx.x+e[0]*bx.width,bx.y+e[1]*bx.height,1,1]})}
await snap('4b');
await H('biz');const sk=p.locator('#oR button:visible',{hasText:'건너뛰기'}).first();await sk.scrollIntoViewIfNeeded();await snap('5a',sk);await sk.click();await p.waitForTimeout(1500);await snap('6a');
const nx=p.locator('button:visible',{hasText:/^›$/}).first();await snap('6b',nx);await nx.click();await snap('6c');for(let i=0;i<9;i++){const en=await p.evaluate(()=>ST.pack.env);if(/navy-2|silk-3|saek-1/.test(en))break;await nx.click();await p.waitForTimeout(250)}await snap('6d','#oR [data-s="send"] .oH');
HOLD=3500;await p.click('#oR [data-s="send"] .oH');await p.waitForTimeout(700);await p.screenshot({path:O+'7a.png'});M.push({n:'7a'});HOLD=0;await p.waitForSelector('#lfevGo',{timeout:20000});await p.waitForTimeout(1500);await snap('7b','#lfevGo');await p.click('#lfevGo');await p.waitForTimeout(6000);const one=p.locator('button:visible',{hasText:'한 명에게 보내기'}).first();await one.scrollIntoViewIfNeeded().catch(()=>{});await snap('7c',one);
fs.writeFileSync(O+'m.json',JSON.stringify(M));await b.close()})().catch(e=>{console.log('멈춤',e.message);process.exit(1)})
