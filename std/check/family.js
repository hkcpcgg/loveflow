const { chromium } = require('playwright'); const path=require('path');
(async()=>{const b=await chromium.launch(); const ctx=await b.newContext({userAgent:'Mozilla/5.0 Android KAKAOTALK',viewport:{width:390,height:844},deviceScaleFactor:2,serviceWorkers:'block'}); const p=await ctx.newPage(); const e=[]; p.on('pageerror',x=>e.push(x.message));
await p.route('**/*',r=>{const x0=r.request().url(); if(/^https?:\/\/www\.loveflow\.ai\.kr\//.test(x0)){ let x=new URL(x0).pathname; if(x.endsWith('/'))x+='index.html'; return r.fulfill({path:path.join('/home/claude/loveflow',decodeURIComponent(x))}).catch(()=>r.abort());} if(/script\.google|googleusercontent|kakaocdn/.test(x0)) return r.continue(); return r.abort();});
await p.goto('https://www.loveflow.ai.kr/card/make.html?ev=gift26&one=1&way=one',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(5000);
// 1번 그림 고르기
await p.evaluate(()=>{ const t=[...document.querySelectorAll('#one button, #one .oA *')].find(x=>/트리와 선물/.test(x.textContent)); if(t) t.click(); });
await p.waitForTimeout(1500);
const btns=await p.evaluate(()=>[...document.querySelectorAll('.oS[data-s=who] .oC button')].map(b=>b.textContent));
console.log('2번 단추:',btns.join(' | '));
await p.evaluate(()=>{ const b=[...document.querySelectorAll('.oS[data-s=who] .oC button')].find(x=>/가족/.test(x.textContent)); if(b) b.click(); });
await p.waitForTimeout(800); await p.evaluate(()=>{const a=document.getElementById('allName'); a.value='민수에게'; a.dispatchEvent(new Event('input',{bubbles:true}));}); await p.waitForTimeout(600);
const r=await p.evaluate(()=>({msg:document.getElementById('msg').value, step:document.body.getAttribute('data-lf-title')}));
console.log('고른 뒤 인사말 칸:',JSON.stringify(r));
const w=await p.$('.oS[data-s=who]'); if(w) await w.screenshot({path:'fam2.png'});
await p.evaluate(()=>{ const h=document.querySelector('.oS[data-s=who] .oH'); if(h&&!document.querySelector('.oS[data-s=who].on')) h.click(); }); await p.waitForTimeout(1200);
const m=await p.$('.oS[data-s=who]'); if(m) await m.screenshot({path:'fam3.png'});
console.log('오류',e.length,e[0]||''); await b.close();})();
