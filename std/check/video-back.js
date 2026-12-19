const { chromium } = require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch(); 
for (const mode of ['열지 않음','열고 닫기 단추','열고 뒤로']) { const ctx=await b.newContext({userAgent:'Mozilla/5.0 Android KAKAOTALK',viewport:{width:360,height:780},serviceWorkers:'block'}); const p=await ctx.newPage();
await p.route('**/*',r=>{const x0=r.request().url(); if(/kakao\.chat/.test(x0)) return r.fulfill({body:'chat',contentType:'text/html'}); if(/^https?:\/\/www\.loveflow\.ai\.kr\//.test(x0)){ let x=new URL(x0).pathname; if(x.endsWith('/'))x+='index.html'; return r.fulfill({path:path.join('/home/claude/loveflow',decodeURIComponent(x))}).catch(()=>r.abort());} return r.abort();});
await p.goto('https://kakao.chat/'); await p.goto('https://www.loveflow.ai.kr/card/gift/?from=one',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3500);
if(mode!=='열지 않음'){ await p.click('#hwB'); await p.waitForTimeout(800); if(mode==='열고 닫기 단추'){ await p.click('.lfht .x'); } else { await p.goBack(); } await p.waitForTimeout(1500); }
await p.goBack().catch(()=>{}); await p.waitForTimeout(1500); console.log(mode,'→ 뒤로 한 번:',p.url()); await ctx.close(); }
await b.close();})();
