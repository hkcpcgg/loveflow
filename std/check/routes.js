/* v2.2 · 261231 0번 총괄창 · 끝에서 문 시험(doors.js)을 함께 돌림 */
/* v2.1 · 261228 0번 총괄창 · 늘 이 시험이 든 폴더를 봄(앞에는 /home/claude/loveflow 만 봐서 다른 폴더에서 돌리면 엉뚱한 판을 통과시켰음) · 한 번에 넷씩 · 서버 답은 가짜 · 틀리면 실패로 끝남 */
/* (이전) v2 · 261225 총괄 · 시계를 12/26 1시로 고정 · 선물 주소 · 받은 카드만 무료(대표 22:41) */
const { chromium } = require('playwright'); const path=require('path'); const ROOT=process.env.LF_ROOT||path.resolve(__dirname,'../..');
const UA='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36 KAKAOTALK 10.9.0';
const L='https://www.loveflow.ai.kr';
// [이름, 시작 주소, 누를 것(선택), 기대]
const T=[
 ['메인 팝업 › 만들기', '/card/make.html?from=pop', null, '유료'],
 ['카드 홈(직접) › 만들기', '/card/home.html', 'x', '유료'],
 ['견본 그림 › 만들기', '/card/make.html?art=pb05', null, '유료'],
 ['그냥 공유된 주소 · 블로그 일반 글', '/card/make.html?from=blog', null, '유료'],
 ['선물권 화면 › 만들기', '/card/make.html?ev=gift26&one=1&way=one', null, '무료'],
 ['받은 카드 › 아래 만들기', '/card/make.html?from=card', null, '무료'],
 ['받은 카드 › 나도 보내 보기 › 카드 홈 › 만들기', '/card/home.html?from=recv', 'x', '무료'],
 ['판매용 쇼핑몰 › 만들기 바로', '/card/make.html?sale=shop', null, '유료'],
 ['판매용 밴드 › 카드 홈 › 만들기', '/card/home.html?sale=band', 'x', '유료'],
 ['판매용 블로그 › 카드 홈 › 만들기', '/card/home.html?sale=blog', 'x', '유료'],
 ['새해 그림 고름(메인 문)', '/card/make.html?from=pop&art=pn12', null, '유료'],
];
(async()=>{const b=await chromium.launch(); let bad=0;
const one=async([nm,u,click,want,ref])=>{
 const ctx=await b.newContext({userAgent:UA,viewport:{width:412,height:900},serviceWorkers:'block'}); await ctx.addInitScript(()=>{const D=Date,d=D.parse('2026-12-26T01:00:00+09:00')-D.now();window.Date=class extends D{constructor(...a){if(a.length){super(...a)}else{super(D.now()+d)}}static now(){return D.now()+d}}}); const p=await ctx.newPage(); const errs=[]; p.on('pageerror',e=>errs.push(e.message)); 
 await p.route('**/*',r=>{const x0=r.request().url(); if(/^https?:\/\/www\.loveflow\.ai\.kr\//.test(x0)){let x=new URL(x0).pathname; if(x.endsWith('/'))x+='index.html'; return r.fulfill({path:path.join(ROOT,decodeURIComponent(x))}).catch(()=>r.abort());} if(/a=evopen/.test(x0)){return r.fulfill({contentType:'text/javascript',body:new URL(x0).searchParams.get('cb')+'({"ok":true,"open":true})'});} return r.abort();});
 await p.goto(L+u,{referer:ref,waitUntil:'domcontentloaded'}); await p.waitForTimeout(3500);
 if(click){ if(!/\/newyear\//.test(p.url())) /* 261231 0번 · 카드 홈이 곧바로 테마 화면으로 넘어감(lf/ny-door.js) */ await Promise.all([p.waitForNavigation({timeout:8000}).catch(()=>{}), p.evaluate(()=>{var a=[...document.querySelectorAll('a[href*="/card/make.html"],a[href^="/newyear/"]')].filter(x=>/(크리스마스|새해) 카드 만들기/.test(x.textContent)).pop(); a.click();})]);
  /* 261231 2번 상품창 · 새해 카드로 가는 문이 테마 고르는 화면 하나로 모임(대표 12/31 17:49) › 거기서 그림 하나를 골라 만들기까지 */
  if(/\/newyear\//.test(p.url())){ await p.waitForTimeout(1200); await Promise.all([p.waitForNavigation({timeout:8000}).catch(()=>{}), p.evaluate(()=>document.querySelector('a.mk').click())]); } }
 if(!click&&/\/newyear\//.test(p.url())){ await Promise.all([p.waitForNavigation({timeout:8000}).catch(()=>{}), p.evaluate(()=>document.querySelector('a.mk').click())]); }
 await p.waitForTimeout(7000);
 const r=await p.evaluate(()=>({flow:document.body.classList.contains('one')?'새 7단계':'옛 6단계', ev:!!document.querySelector('.lfev-top'), one:window.LF_ONE, src947:([...document.scripts].find(x=>/LF_ONE/.test(x.textContent))||{textContent:'없음'}).textContent.slice(330,420), ss:sessionStorage.getItem('lfOne'), scr:[...document.scripts].map(x=>x.src).filter(x=>/make-(one|wiz)/.test(x)).join(), url:location.pathname+location.search}));
 let got=r.ev?'무료':'유료'; if(want==='무료*'){ const c=await p.evaluate(()=>{try{return (window.nyArt&&nyArt())?'ny':'xmas'}catch(e){return '?'}}); got = c==='ny'?'무료*':'?'+c; console.log('   새해 그림 → 행사 갈래(only=xmas)와 다름 → 7번 결제 상자'); } const ok=got===want&&r.flow==='새 7단계'&&!errs.length; if(!ok)bad++;
 console.log((ok?'통과':'✗ 틀림')+' | '+nm+' | 기대 '+want+' · 나옴 '+got+' · '+r.flow+' · '+r.url+' '+JSON.stringify([r.one,r.ss,r.scr,r.src947])+(errs.length?' · 오류 '+errs[0]:''));
 await ctx.close();};
const Q=T.slice(); await Promise.all([0,1,2,3].map(async()=>{while(Q.length)await one(Q.shift());}));

// ── 공통 부품 판정(일곱 상품) — 아무 화면에서 LFRoute.decide ──
const P=[['card','xmas','유료'],['card','ny','유료'],['namecard','','유료'],['home','','유료'],['poster','','유료'],['room','','유료'],['nori','','유료'],['work','','유료']];
for (const sale of ['', 'shop']) {
 const ctx=await b.newContext({userAgent:UA,serviceWorkers:'block'}); await ctx.addInitScript(()=>{const D=Date,d=D.parse('2026-12-26T01:00:00+09:00')-D.now();window.Date=class extends D{constructor(...a){if(a.length){super(...a)}else{super(D.now()+d)}}static now(){return D.now()+d}}}); const p=await ctx.newPage();
 await p.route('**/*',r=>{const x0=r.request().url(); if(/^https?:\/\/www\.loveflow\.ai\.kr\//.test(x0)){let x=new URL(x0).pathname; if(x.endsWith('/'))x+='index.html'; return r.fulfill({path:path.join(ROOT,decodeURIComponent(x))}).catch(()=>r.abort());} return r.abort();});
 await p.goto(L+'/poster/home.html'+(sale?'?sale='+sale:''),{waitUntil:'domcontentloaded'}); await p.waitForFunction(()=>window.LFRoute,null,{timeout:15000}).catch(()=>{});
 for (const [k,c,w0] of P) { const w = w0; const r=await p.evaluate(([k,c])=>window.LFRoute?LFRoute.decide(k,c):null,[k,c]); const got=r?(r.free?'무료':'유료'):'부품 없음'; const ok=got===w; if(!ok)bad++; console.log((ok?'통과':'✗ 틀림')+' | 부품 · '+(sale?'판매용 주소 sale='+sale:'일반 주소')+' · '+k+(c?'('+c+')':'')+' | 기대 '+w+' · 나옴 '+got+(r?' · '+r.why:'')); }
 await ctx.close(); }
await b.close();
 /* ★ 261231 0번 총괄창 · [대표 12/31 19:39 재발 방지] 문 시험을 여기서 함께 돌림 › 올리는 자물쇠와 매일 밤 점검이 이 시험을 부르므로, 어느 문이든 첫 화면이 갈라지면 올라가지 못함 */
 const D=require('child_process').spawnSync(process.execPath,[path.join(__dirname,'doors.js')],{stdio:'inherit',env:process.env}); if(D.status!==0)bad++;
 /* ★ 270101 0번 총괄창 · 증거 걷기도 함께 */ const PW=require('child_process').spawnSync(process.execPath,[path.join(__dirname,'proof.js')],{stdio:'inherit',env:process.env}); if(PW.status!==0)bad++;
 /* ★ 270101 0번 총괄창 · 정한 것 표(std/decided.json)도 함께 */ const DC=require('child_process').spawnSync(process.execPath,[path.join(__dirname,'decided.js')],{stdio:'inherit',env:process.env}); if(DC.status!==0)bad++;
 console.log('틀림',bad); process.exit(bad?1:0);})();
