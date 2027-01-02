/* ★ 현재 버전 ▶ std/check/pay-hold.js · v1 · 270102 · 2번 상품창 · [대표 1/2 17:15 「권고대로」 · 마케-0102-29 ⑥]
   값 서버가 답하지 않을 때 카드가 결제 없이 완성되지 않는지 · 판매 중 · 판매 끔 · 선물권은 전과 같은지
   쓰는 법: LF_ROOT=폴더 node std/check/pay-hold.js   (가짜 서버 · 실제로 담거나 결제하지 않음)
   © 2026 사랑흐름 · LFRI™. 무단 복제 · 배포 · 상업적 이용 금지. */
'use strict';
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..'),L='https://www.loveflow.ai.kr';
const TY={'.html':'text/html; charset=utf-8','.js':'application/javascript; charset=utf-8','.css':'text/css','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.svg':'image/svg+xml'};
const ST2=require(path.join(__dirname,'../../tools/check/2_step.js'));
(async()=>{const b=await chromium.launch();let bad=0;
/* pay: on 판매 중 · off 값 0 · cut 끊김 · slow 답 없음 · err 서버가 틀림을 답함 · nofile 결제 파일을 못 받음 */
async function run(name,url,pay,want,later,edit){
 const c=await b.newContext({viewport:{width:390,height:780},isMobile:true,hasTouch:true,serviceWorkers:'block',timezoneId:'Asia/Seoul',locale:'ko-KR'});const p=await c.newPage();let S={pay},errs=[];p.on('pageerror',e=>errs.push(e.message));
 await c.route('**/*',r=>{const q=r.request(),u=new URL(q.url());
  if(/script\.google/.test(u.hostname)){const cb=u.searchParams.get('callback')||u.searchParams.get('cb');
   if(u.searchParams.get('op')==='price'){if(S.pay==='cut'||S.pay==='nofile')return r.abort();if(S.pay==='slow')return;return r.fulfill({contentType:TY['.js'],body:cb+'('+JSON.stringify(S.pay==='err'?{status:'error'}:S.pay==='nocard'?{status:'ok',poster:9900}:S.pay==='nullcard'?{status:'ok',card:null,poster:9900}:{status:'ok',card:S.pay==='off'?0:29900,poster:9900})+')'})}
   if(cb)return r.fulfill({contentType:TY['.js'],body:cb+'({"ok":true,"open":true})'});
   if(u.searchParams.get('a')==='get')return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,mine:true,unpaid:true,grade:'결제 전',card:{to:'어머니께',from:'김민수 드림',art:'pn45',greeting:'어머니께\n새해 복 많이 받으세요',mood:'',way:'',buttons:[]}})});
   return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,c:'testcard01',k:'testkey01',url:L+'/card/?c=testcard01'})})}
  if(q.method()!=='GET'||/google-analytics|googletagmanager|clarity/.test(u.hostname))return r.abort();
  if(u.hostname==='www.loveflow.ai.kr'){let f=decodeURIComponent(u.pathname);if(S.pay==='nofile'&&f==='/lf/pay-one.js')return r.abort();if(f.endsWith('/'))f+='index.html';f=path.join(ROOT,f);if(fs.existsSync(f)&&fs.statSync(f).isFile())return r.fulfill({body:fs.readFileSync(f),contentType:TY[path.extname(f)]||'application/octet-stream'});return r.fulfill({status:404,body:''})}
  return r.continue().catch(()=>{})});
 if(edit)await c.addInitScript(()=>{try{localStorage.setItem('lfCardKeys',JSON.stringify({testcard01:'testkey01'}))}catch(e){}});
 let saw='';try{await p.goto(L+url,{waitUntil:'domcontentloaded'});await p.waitForTimeout(4000);
  const a=p.locator('.oAsk .n');if(await a.count()){await a.click();await p.waitForTimeout(700)}
  if(!edit){await ST2.go(p,'who');await p.fill('.oS.on input[type=text]:visible','어머니');await ST2.go(p,'from');await p.fill('#from','김민수');await ST2.go(p,'env');await p.locator('.oS.on .oNx:visible').last().click()}
  const look=()=>p.evaluate(()=>{const v=e=>!!e&&e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden',q=s=>[...document.querySelectorAll(s)].some(v);return q('#payRe')||q('.lfpoAgain')?'멈춤':q('#lfevGo')?'선물권':q('#payOne .lfpo .pw')?'결제':q('#lfDone .lfd')||q('.srec')?'완성':'기다림'});
  for(let i=0;i<(pay==='slow'?66:30);i++){await p.waitForTimeout(1000);saw=await look();if(saw!=='기다림')break}
  if(later&&saw==='멈춤'){S.pay='on';await p.waitForTimeout(500);await p.locator('#payRe:visible,.lfpoAgain:visible').first().click();await p.waitForTimeout(3500);saw+=' › '+await look()}
  if(process.env.LF_SHOT)await p.screenshot({path:process.env.LF_SHOT+'/'+pay+(url.includes('ev=')?'_ev':'')+(later?'_re':'')+(edit?'_edit':'')+'.png'});
 }catch(e){saw+=' 중간에 멈춤: '+e.message.split('\n')[0].slice(0,100)}
 const ok=saw===want&&!errs.length;if(!ok)bad++;console.log((ok?'통과':'✗ 틀림')+' | '+name+' | '+saw+(ok?'':' · 바라는 것 '+want)+(errs.length?' · 오류 '+errs[0]:''));await c.close()}
const M='/card/make.html?one=1&art=pn45',G=M+'&ev=gift26',FREE=Date.now()<Date.parse('2027-01-16T00:00:00+09:00');
await Promise.all([
 run('판매 중: 결제 상자',M,'on','결제'),
 run('값을 0 으로 둠(판매 끔): 전처럼 완성',M,'off','완성'),
 run('값 서버가 끊김: 멈춤 › 이어지면 결제',M,'cut','멈춤 › 결제',1),
 run('값 서버가 틀림을 답함: 멈춤',M,'err','멈춤')]);
await Promise.all([
 run('답은 왔는데 카드 값이 빠짐: 멈춤 › 이어지면 결제',M,'nocard','멈춤 › 결제',1),
 run('카드 값이 빈 값(null): 멈춤',M,'nullcard','멈춤')]);
await Promise.all([
 run('값 서버가 끝까지 답하지 않음: 멈춤',M,'slow','멈춤'),
 run('결제 파일을 못 받음: 멈춤 › 이어지면 결제',M,'nofile','멈춤 › 결제',1),
 ...(FREE?[run('선물권으로 온 분: 판매 중',G,'on','선물권'),run('선물권으로 온 분: 값 서버가 끊겨도 선물권',G,'cut','선물권')]:[])]);
await Promise.all([
 run('결제만 남은 카드를 다시 엶: 판매 중',M.replace('one=1&art=pn45','edit=testcard01&pay=1'),'on','결제',0,1),
 run('결제만 남은 카드를 다시 엶: 값 서버가 답하지 않음',M.replace('one=1&art=pn45','edit=testcard01&pay=1'),'slow','멈춤',0,1),
 run('결제만 남은 카드를 다시 엶: 판매 끔',M.replace('one=1&art=pn45','edit=testcard01&pay=1'),'off','완성',0,1)]);
await b.close();console.log('결제 멈춤 틀림 '+bad);process.exit(bad?1:0)})();
