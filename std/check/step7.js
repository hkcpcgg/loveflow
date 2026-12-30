const { chromium } = require('playwright'); const path=require('path'); const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..');
const cases=[['한 명 · 서버 ok',1,{ok:true}],['세 명 · 서버 ok',3,{ok:true}],['서버 「한 대 한 장」(dv)',1,{ok:false,code:'dv',msg:'이미 받으신 휴대폰이에요'}],['서버 「다 참」(full)',1,{ok:false,code:'full',msg:'선착순이 다 찼어요'}],['서버 「마감」(over · 12/25 뒤)',1,{ok:false,code:'over',msg:'마감됐어요'}]];
(async()=>{const b=await chromium.launch();
for (const [nm,n,ans] of cases) { for (const u of ['/card/make.html?ev=gift26&one=1','/card/make.html?from=pop']) {
 const ctx=await b.newContext({serviceWorkers:'block',userAgent:'Mozilla/5.0 Android KAKAOTALK'}); const p=await ctx.newPage(); const e=[]; p.on('pageerror',x=>e.push(x.message));
 await p.route('**/*',r=>{const x0=r.request().url(); if(/^https?:\/\/www\.loveflow\.ai\.kr\//.test(x0)){let x=new URL(x0).pathname; if(x.endsWith('/'))x+='index.html'; return r.fulfill({path:path.join(ROOT,decodeURIComponent(x))}).catch(()=>r.abort());}
   if(/script\.google/.test(x0)&&r.request().method()==='POST'){ const bd=r.request().postData()||''; if(/evtake/.test(bd)) return r.fulfill({contentType:'application/json',body:JSON.stringify(ans)}); return r.fulfill({contentType:'application/json',body:'{"ok":true}'}); }
   if(/script\.google|googleusercontent/.test(x0)) return r.continue(); return r.abort();});
 await p.goto('https://www.loveflow.ai.kr'+u,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(8000);
 const r=await p.evaluate(async(n)=>{ var drawn=0; window.drawSent=function(){drawn++}; var L=[]; for(var i=0;i<n;i++)L.push({c:'tst'+i+'abcdef',k:'k'+i}); SENT=L; window.SENT=L;
   var box=document.getElementById('payOne'); if(box){box.style.display='block';} payBox(); await new Promise(r=>setTimeout(r,4000));
   var t1=(box||document.body).innerText; var go=document.getElementById('lfevGo'); var before={free:!!go, money:/[0-9,]+원|결제/.test(t1)};
   if(go){ go.click(); await new Promise(r=>setTimeout(r,2500)); }
   var t2=(box||document.body).innerText; return {before, after:{drawn, pay:/결제 전에 확인|카드 결제|계좌이체/.test(t2), money:/[0-9,]+원/.test(t2)}, paid:localStorage.getItem('lfPaidIds')}; }, n);
 console.log(nm,'|',u.replace('/card/make.html',''),'| 상자:',r.before.free?'선물권 사용하기':'결제', r.before.money?'· 금액/결제 말 있음':'· 금액 없음','| 누른 뒤:',r.after.drawn?'보내기 화면':'—', r.after.pay?'· 결제 상자 뜸':'', '| 오류',e.length);
 await ctx.close(); } }
await b.close();})();
