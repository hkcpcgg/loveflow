const { chromium } = require('playwright'); const path=require('path'); const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..');
const UA='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36';
(async()=>{const b=await chromium.launch(); for (const [u,want] of [['/card/make.html?ev=gift26&one=1&way=one','무료'],['/card/make.html','무료'],['/card/make.html?sale=shop','유료'],['/card/make.html?art=pn12','새해 유료']]) {
 const ctx=await b.newContext({userAgent:UA,serviceWorkers:'block'}); await ctx.addInitScript(()=>{ if(!localStorage.getItem('x')){localStorage.setItem('x','1'); localStorage.setItem('lfPaidIds',JSON.stringify({abc123def0:'ev:gift26'})); localStorage.setItem('lf_event',JSON.stringify({ev:'gift26',ch:'gift',t:Date.now()}));} });
 const p=await ctx.newPage(); const e=[]; p.on('pageerror',x=>e.push(x.message));
 await p.route('**/*',r=>{const x0=r.request().url(); if(/^https?:\/\/www\.loveflow\.ai\.kr\//.test(x0)){let x=new URL(x0).pathname; if(x.endsWith('/'))x+='index.html'; return r.fulfill({path:path.join(ROOT,decodeURIComponent(x))}).catch(()=>r.abort());} if(/script\.google|googleusercontent/.test(x0)) return r.continue(); return r.abort();});
 await p.goto('https://www.loveflow.ai.kr'+u,{waitUntil:'domcontentloaded'}); await p.waitForTimeout(9000);
 const r=await p.evaluate(()=>{const g=document.getElementById('oG'),pr=document.querySelector('.oPr'); const all=document.body.innerText; return {banner:g&&!g.hidden?g.textContent:'(없음)', six:pr?pr.textContent||'(빈칸)':'?', money:(all.match(/[0-9,]+원/g)||[]).join(' ')};});
 console.log(want,'|',u,'| 위 줄:',r.banner,'| 6번 줄:',r.six,'| 화면의 금액:',r.money||'없음','| 오류',e.length); await ctx.close(); } await b.close();})();
