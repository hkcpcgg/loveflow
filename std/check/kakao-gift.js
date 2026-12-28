/* v1 · 261228 0번 총괄창 · 카카오톡 안에서 선물권으로 온 분께 「결제」 안내가 안 뜨는지 · 결제로 온 분은 전처럼 넘기는지
   쓰는 법: loveflow 폴더에서 node std/check/kakao-gift.js  (「틀림 0」 아니면 올리지 않음) */
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const ROOT=process.env.LF_ROOT||process.cwd();
const UA='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36 KAKAOTALK 10.9.0', L='https://www.loveflow.ai.kr';
const IN='그대로', OUT='넘김', NOW='2026-12-28T22:00:00+09:00', LAST='2027-01-15T23:59:00+09:00', END='2027-01-16T00:01:00+09:00';
// [이름, 차례로 여는 주소, 마지막 화면에서 기대, 때]
const T=[
 ['선물권 화면 › 만들기',['/card/gift/?from=kakao','/card/make.html?ev=gift26&one=1'],IN],
 ['선물권 단체 문(새해)',['/card/gift/open/ny/?from=room'],IN],
 ['선물권 단체 문(앞 것)',['/card/gift/open/?from=room'],IN],
 ['새해 화면 ?ev=gift26',['/newyear/?ev=gift26'],IN],
 ['새해 화면 ?ev=gift26 › 만들기',['/newyear/?ev=gift26','/card/make.html?ev=gift26&one=1&art=ny01'],IN],
 ['새해 화면 from=kprof',['/newyear/?from=kprof'],IN],
 ['받은 카드 › 카드 홈',['/card/home.html?from=recv'],IN],
 ['받은 카드 › 카드 홈 › 만들기',['/card/home.html?from=recv','/card/make.html?from=recv'],IN],
 ['선물로 만든 뒤 내 카드',['/card/make.html?ev=gift26&one=1','/card/mine.html'],IN],
 ['선물로 만든 뒤 이어 만들기',['/card/make.html?ev=gift26&one=1','/card/make.html?resume=1'],IN],
 ['판매용으로 왔다가 선물권을 받음',['/card/home.html?sale=shop&kk=0','/card/make.html?ev=gift26&one=1'],IN],
 ['선물 · 1월 15일 밤 11시 59분',['/card/make.html?ev=gift26&one=1'],IN,LAST],
 ['선물 · 1월 16일 0시 1분',['/card/make.html?ev=gift26&one=1'],OUT,END],
 ['표시 없는 만들기(결제)',['/card/make.html?one=1'],OUT],
 ['카드 홈 바로(결제)',['/card/home.html'],OUT],
 ['새해 화면 표시 없음(결제)',['/newyear/'],OUT],
 ['새해 화면 from=blog2(결제)',['/newyear/?from=blog2'],OUT],
 ['판매용 만들기',['/card/make.html?sale=shop'],OUT],
 ['선물 뒤 판매용 주소를 새로 엶',['/card/make.html?ev=gift26&one=1','/card/make.html?sale=shop'],OUT],
 ['다른 상품(자서전)은 전처럼',['/memoir/'],OUT],
];
// 끝나는 날이 적힌 다섯 자리가 모두 같은가 — 한 곳만 바꾸고 다른 곳을 빠뜨린 것이 12/26 ~ 12/28 사고의 까닭
function days(){ const rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8'), utc=s=>{const m=s&&s.match(/Date\.UTC\(([\d, ]+)\)/); return m?Date.UTC(...m[1].split(',').map(Number)):NaN;}, iso=s=>Date.parse((s&&s.match(/20\d\d-\d\d-\d\dT[\d:+]+/)||[])[0]||'');
 const R=rd('lf/route.js').match(/ev: 'gift26'[^}]*doors: 'ev'/), F=rd('lf/frame.js').split('\n').filter(x=>/^\s*if \(Date\.now\(\) < Date\.UTC\(/.test(x)&&/newyear/.test(x)), S=rd('lf/gift-share.js').match(/END2 = Date\.UTC\([^)]*\)/), P=rd('lf/gift-pop.js').match(/END = new Date\('[^']+'/), N=rd('newyear/index.html').match(/Date\.now\(\)>=Date\.UTC\([^)]*\)/);
 return {'lf/route.js(원본)':iso((R&&R[0]||'').replace(/start: '[^']*'/,'')),'lf/frame.js(카톡 안)':utc(F[0]),'lf/gift-share.js':utc(S&&S[0]),'lf/gift-pop.js':iso(P&&P[0]),'newyear':utc(N&&N[0])}; }
(async()=>{const b=await chromium.launch(); let bad=0;
 { const d=days(), v=Object.values(d), ok=v.every(x=>x===v[0]&&x>0); if(!ok)bad++; console.log((ok?'통과':'✗ 틀림')+' | 끝나는 날 다섯 자리가 같음 | '+Object.keys(d).map(k=>k+' '+(d[k]?new Date(d[k]+324e5).toISOString().slice(0,16):'못 찾음')).join(' · ')); }
for(const [nm,us,want,at] of T){
 const ctx=await b.newContext({userAgent:UA,viewport:{width:360,height:780},serviceWorkers:'block'});
 await ctx.addInitScript(t0=>{const D=Date,d=D.parse(t0)-D.now();window.Date=class extends D{constructor(...a){if(a.length){super(...a)}else{super(D.now()+d)}}static now(){return D.now()+d}}},at||NOW);
 const p=await ctx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>{const u=new URL(r.request().url()); if(u.hostname!=='www.loveflow.ai.kr')return r.abort(); let x=decodeURIComponent(u.pathname); if(x.endsWith('/'))x+='index.html'; const f=path.join(ROOT,x); return fs.existsSync(f)?r.fulfill({path:f}).catch(()=>{}):r.fulfill({status:404,body:''}).catch(()=>{});});
 let got=IN;
 for(const u of us){ await p.goto(L+u,{waitUntil:'domcontentloaded'}).catch(()=>{}); await p.waitForTimeout(1000);
  got=await p.evaluate(()=>document.getElementById('lfKkOut')?'넘김':(window.LFFrame&&document.body.innerText.length>100?'그대로':'빈 화면')).catch(()=>'못 봄'); if(got===OUT)break; }
 const ok=got===want; if(!ok)bad++; console.log((ok?'통과':'✗ 틀림')+' | '+nm+' | 기대 '+want+' · 나옴 '+got+(errs.length?' · 오류 '+errs[0]:'')); await ctx.close(); }
console.log('틀림',bad); await b.close(); process.exit(bad?1:0);})();
