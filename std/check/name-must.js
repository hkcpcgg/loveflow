/* v1.3 · 261231 0번 총괄창 · 서명 칸이 크게 열리는 창으로 바뀜(.oSb 를 눌러 .oSs 에서 씀) · 이름을 꼭 적게 하는 시험은 그대로
   (이전) v1.2 · 261229 2번 상품창(총괄-1229-04 ⑪ · 총괄-1229-03 ⑬) · 칸 차례를 화면에서 읽음(일곱 칸 · 네 칸 둘 다) · 이름 없이 저장되고 결제만 남은 카드(?edit=번호&pay=1)도 이름부터 묻는지 봄
   (이전) v1.1 · 261229 0번 총괄창 · [대표 12/29 9:55] 새로 만들기 하나만 보다가 카드 수정 화면의 구멍을 놓침 › 수정 · 사업용이 쓰는 화면(make-wiz)도 함께 봄
   (이전) v1 · 261228 0번 총괄창 · 보내는 분 이름이 비면 카드 만들기가 다음으로 못 넘어가는지(대표 12/28 21:45 「이름을 안 쓰면 안 넘어가게」) · 자물쇠가 저절로 돌림
   쓰는 법: node std/check/name-must.js  (「틀림 0」 아니면 올리지 않음 · 저장 안 함 · 서버 답은 가짜) */
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..'), L='https://www.loveflow.ai.kr';
let bad=0; const ok=(c,m)=>{if(!c)bad++; console.log((c?'통과':'✗ 틀림')+' | '+m);};
(async()=>{const b=await chromium.launch();
for(const [nm,name,draw] of [['빈칸',''],['빈칸만 여러 개','   '],['서명만 하고 이름은 빈칸','',1],['이름 있음','홍길동']]){
 const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'});
 await ctx.addInitScript(()=>{const D=Date,d=D.parse('2026-12-29T10:00:00+09:00')-D.now();window.Date=class extends D{constructor(...a){if(a.length){super(...a)}else{super(D.now()+d)}}static now(){return D.now()+d}}});
 const p=await ctx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>{const u=new URL(r.request().url()); if(/script\.google/.test(u.hostname)&&/a=evopen/.test(u.search))return r.fulfill({contentType:'text/javascript',body:u.searchParams.get('cb')+'({"ok":true,"open":true})'}); if(u.hostname!=='www.loveflow.ai.kr')return r.abort(); let x=decodeURIComponent(u.pathname); if(x.endsWith('/'))x+='index.html'; const f=path.join(ROOT,x); return fs.existsSync(f)?r.fulfill({path:f}).catch(()=>{}):r.fulfill({status:404,body:''}).catch(()=>{});});
 await p.goto(L+'/card/make.html?ev=gift26&one=1&art=pn20',{waitUntil:'domcontentloaded'}); await p.waitForSelector('[data-s="sig"] .oH',{state:'attached',timeout:15000}).catch(()=>{}); await p.waitForTimeout(2500);
 const head=k=>p.evaluate(k=>{const h=document.querySelector('[data-s="'+k+'"] .oH'); if(h)h.click(); return !!h;},k);
 const at=()=>p.evaluate(()=>{const s=document.querySelector('[data-s="sig"]'), n=document.getElementById('from'); return !!(s&&n&&n.offsetParent&&n.getBoundingClientRect().height);});   // 이름 칸이 펼쳐져 있으면 아직 이름 차례
 await head('who'); await p.waitForTimeout(500); await p.evaluate(()=>{const a=document.querySelector('[data-s="who"] input'); a.value='어머니'; a.dispatchEvent(new Event('input',{bubbles:true}));}); await p.waitForTimeout(300);
 for(const k of await p.evaluate(()=>{const L=[...document.querySelectorAll('[data-s]')].map(x=>x.dataset.s); return L.slice(L.indexOf('who')+1,L.indexOf('sig')+1);})){ await head(k); await p.waitForTimeout(800); }   // 받는 분 뒤부터 이름까지, 화면에 있는 칸 차례대로
 const a0=await at(); ok(a0,nm+' · 이름 차례까지 감');
 await p.evaluate(v=>{const n=document.getElementById('from'); n.value=v; n.dispatchEvent(new Event('input',{bubbles:true}));},name);
 if(draw){ await p.locator('.oSb').first().click(); await p.waitForTimeout(700); const cv=p.locator('.oSs canvas').first(); const q=await cv.boundingBox(); await p.mouse.move(q.x+30,q.y+30); await p.mouse.down(); for(let i=1;i<9;i++)await p.mouse.move(q.x+30+i*15,q.y+30+(i%2)*25); await p.mouse.up(); await p.waitForTimeout(400); await p.locator('.oSs button',{hasText:'다 썼어요'}).click(); await p.waitForTimeout(600); ok(await p.locator('.oSb img').count()>0,nm+' · 서명이 들어감'); }
 const nx=await p.evaluate(()=>{const L=[...document.querySelectorAll('[data-s]')].map(x=>x.dataset.s); return L[L.indexOf('sig')+1];});
 await head(nx); await p.waitForTimeout(900);
 if(!name.trim()){ ok(a0&&await at(),nm+' · 다음으로 안 넘어감'); await head('env'); await p.waitForTimeout(700); await head('send'); await p.waitForTimeout(700); ok(a0&&await at(),nm+' · 봉투 · 보내기를 바로 눌러도 안 넘어감'); }
 else { const w=await p.$('.oSq .n'); ok(!!w,nm+' · 손글씨를 한 번 권함'); if(w)await w.click(); await p.waitForTimeout(900); ok(!(await at()),nm+' · 「손글씨 없이 계속하기」로 넘어감'); }
 ok(!errs.length,nm+' · 화면 오류 0 '+(errs[0]||'')); await ctx.close();}
/* 카드 수정 · 사업용이 쓰는 화면 — 이름 칸이 보이고, 비면 못 넘어가고, 이름이 있으면 넘어감 */
for(const q of ['one=0','biz=1']){ const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}), p=await ctx.newPage();
 await p.route('**/*',r=>{const u=new URL(r.request().url()); if(u.hostname!=='www.loveflow.ai.kr')return r.abort(); let x=decodeURIComponent(u.pathname); if(x.endsWith('/'))x+='index.html'; const f=path.join(ROOT,x); return fs.existsSync(f)?r.fulfill({path:f}).catch(()=>{}):r.fulfill({status:404,body:''});});
 await p.goto(L+'/card/make.html?'+q+'&art=pn01',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(3000);
 const T=()=>p.evaluate(()=>(document.getElementById('wzT')||{}).textContent||''), nx=async()=>{await p.evaluate(()=>{const n=document.getElementById('wzNext'); if(n)n.click();}); await p.waitForTimeout(700);};
 for(let i=0;i<10&&!/이름과 서명/.test(await T());i++){ if(i===0&&q==='biz=1')await p.evaluate(()=>{const a=[...document.querySelectorAll('#lfBiz button')].find(x=>/아니/.test(x.textContent)); if(a)a.click();}); await nx(); }
 const nm='옛 화면 '+q; ok(/이름과 서명/.test(await T()),nm+' · 이름 차례까지 감'); ok(await p.isVisible('#from').catch(()=>false),nm+' · 이름 칸이 보임');
 await p.evaluate(()=>{const n=document.getElementById('from'); n.value=''; n.dispatchEvent(new Event('input',{bubbles:true}));}); await nx(); ok(/이름과 서명/.test(await T()),nm+' · 빈칸 · 다음으로 안 넘어감');
 await p.evaluate(()=>{const n=document.getElementById('from'); n.value='홍길동'; n.dispatchEvent(new Event('input',{bubbles:true}));}); await nx(); const w=await p.$('.oSq .n'); if(w){await w.click(); await p.waitForTimeout(700);} ok(!/이름과 서명/.test(await T()),nm+' · 이름이 있으면 넘어감'); await ctx.close(); }
/* 저장은 됐고 결제만 남은 카드 — 이름이 없으면 결제 상자 앞에 이름 칸, 이름이 있으면 바로 결제 상자 */
for(const [nm,from] of [['이름 없음',''],['이름 있음','홍길동 드림']]){ const ctx=await b.newContext({viewport:{width:390,height:844},serviceWorkers:'block'}); await ctx.addInitScript(()=>localStorage.setItem('lfCardKeys','{"testcard1":"k"}')); const p=await ctx.newPage();
 await p.route('**/*',r=>{const u=new URL(r.request().url()); if(/script\.google/.test(u.hostname)){ if(u.searchParams.get('a')==='get')return r.fulfill({contentType:'application/json',headers:{'access-control-allow-origin':'*'},body:JSON.stringify({ok:true,mine:true,grade:'무료',unpaid:true,has:{},hands:{},card:{art:'pn01',to:'어머니께',greeting:'어머니,\n고맙습니다.',from:from}})}); const cb=u.searchParams.get('callback'); return cb?r.fulfill({contentType:'text/javascript',body:cb+'({"status":"ok","card":29900,"poster":0})'}):r.abort(); } if(u.hostname!=='www.loveflow.ai.kr')return r.abort(); let x=decodeURIComponent(u.pathname); if(x.endsWith('/'))x+='index.html'; const f=path.join(ROOT,x); return fs.existsSync(f)?r.fulfill({path:f}).catch(()=>{}):r.fulfill({status:404,body:''});});
 await p.goto(L+'/card/make.html?edit=testcard1&pay=1',{waitUntil:'domcontentloaded'}); await p.waitForTimeout(7000);
 const n=await p.isVisible('#from').catch(()=>false), pay=await p.evaluate(()=>[...document.querySelectorAll('.lfpo')].some(e=>e.offsetParent));
 if(!from){ ok(n,'결제만 남은 카드 · '+nm+' · 이름 칸이 먼저'); ok(!pay,'결제만 남은 카드 · '+nm+' · 결제 상자가 아직 안 뜸'); } else { ok(!n&&pay,'결제만 남은 카드 · '+nm+' · 바로 결제 상자'); } await ctx.close(); }
await b.close();
/* ★ 270101 0번 총괄창 · 지적 시험(said.js)도 함께 › 이 시험은 올리는 자물쇠와 매일 밤 점검이 부름 */ const SD=require('child_process').spawnSync(process.execPath,[path.join(__dirname,'said.js')],{stdio:'inherit',env:process.env}); if(SD.status!==0)bad++;
console.log('틀림',bad); process.exit(bad?1:0);})();
