/* v1.2 · 261231 0번 총괄창 · 새해 그림 화면에서 무료 글과 끝나는 날을 뺌(대표 12/31 17:22) › 날짜 견주기는 다섯 자리 · 새해 화면을 여는 길 시험은 그대로 */
/* (이전) v1.1 · 261228 0번 총괄창 · 만든 분이 나중에 새 창으로 내 카드 · 수정 · 손글씨 · 옮기기를 여는 길 열넷 더함(운영-1228-28 ②) */
/* (이전) v1 · 261228 0번 총괄창 · 카카오톡 안에서 선물권으로 온 분께 「결제」 안내가 안 뜨는지 · 결제로 온 분은 전처럼 넘기는지
   쓰는 법: loveflow 폴더에서 node std/check/kakao-gift.js  (「틀림 0」 아니면 올리지 않음) */
const { chromium } = require('playwright'); const path=require('path'), fs=require('fs');
const ROOT=process.env.LF_ROOT||process.cwd();
const UA='Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36 KAKAOTALK 10.9.0', L='https://www.loveflow.ai.kr';
const IN='그대로', OUT='넘김', NOW='2026-12-28T22:00:00+09:00', LAST='2027-01-15T23:59:00+09:00', END='2027-01-16T00:01:00+09:00';
const KEY={lfCardKeys:'{"abc123def0":"k"}'}, EVT={lf_event:'{"ev":"gift26","ch":"gift","t":1}'};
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
 // 나중에 새 창으로 여는 길 — 이 카톡 안에 남은 것(넷째 · 다섯째 칸): KEY = 만든 카드 열쇠 · EVT = 선물권으로 만들던 흔적
 ['새 창 · 내 카드(만든 카드 있음)',['/card/mine.html'],IN,,KEY],
 ['새 창 · 내 카드(만들던 것만 있음)',['/card/mine.html'],IN,,EVT],
 ['새 창 · 카드 수정',['/card/make.html?edit=abc123def0'],IN,,KEY],
 ['새 창 · 확인하고 보내기',['/card/make.html?edit=abc123def0&pay=1'],IN,,KEY],
 ['새 창 · 손글씨 이름',['/card/sign.html?c=abc123def0'],IN,,KEY],
 ['새 창 · 옮기기 번호 받기',['/card/move.html'],IN,,KEY],
 ['새 창 · 내 카드 › 수정',['/card/mine.html','/card/make.html?edit=abc123def0'],IN,,KEY],
 ['행사가 끝난 뒤에도 내 카드',['/card/mine.html'],IN,END,KEY],
 ['행사가 끝난 뒤에도 카드 수정',['/card/make.html?edit=abc123def0'],IN,END,KEY],
 ['옮기기 번호를 들고 온 분은 전처럼 바깥에서 받음',['/card/move.html?m=123456'],OUT,,KEY],
 ['내 카드 · 이 안에 카드가 없음(바깥에서 만든 분)',['/card/mine.html'],OUT],
 ['남의 카드 수정 주소',['/card/make.html?edit=zzz999'],OUT,,KEY],
 ['카드가 있어도 표시 없는 새로 만들기(결제)',['/card/make.html?one=1'],OUT,,KEY],
 ['행사가 끝난 뒤 · 만들던 것만 있음',['/card/mine.html'],OUT,END,EVT],
];
// 끝나는 날이 적힌 다섯 자리가 모두 같은가 — 한 곳만 바꾸고 다른 곳을 빠뜨린 것이 12/26 ~ 12/28 사고의 까닭
function days(){ const rd=f=>fs.readFileSync(path.join(ROOT,f),'utf8'), utc=s=>{const m=s&&s.match(/Date\.UTC\(([\d, ]+)\)/); return m?Date.UTC(...m[1].split(',').map(Number)):NaN;}, iso=s=>Date.parse((s&&s.match(/20\d\d-\d\d-\d\dT[\d:+]+/)||[])[0]||'');
 const R=rd('lf/route.js').match(/ev: 'gift26'[^}]*doors: 'ev'/), F=rd('lf/frame.js').split('\n').filter(x=>/^\s*if \(Date\.now\(\) < Date\.UTC\(/.test(x)&&/newyear/.test(x)), S=rd('lf/gift-share.js').match(/END2 = Date\.UTC\([^)]*\)/), P=rd('lf/gift-pop.js').match(/END = new Date\('[^']+'/);
 return {'lf/route.js(원본)':iso((R&&R[0]||'').replace(/start: '[^']*'/,'')),'lf/frame.js(카톡 안)':utc(F[0]),'lf/frame.js(내 카드)':utc((rd('lf/frame.js').match(/mE\.ev === 'gift26' && Date\.now\(\) < Date\.UTC\([^)]*\)/)||[])[0]),'lf/gift-share.js':utc(S&&S[0]),'lf/gift-pop.js':iso(P&&P[0])}; }
(async()=>{const b=await chromium.launch(); let bad=0;
 { const d=days(), v=Object.values(d), ok=v.every(x=>x===v[0]&&x>0); if(!ok)bad++; console.log((ok?'통과':'✗ 틀림')+' | 끝나는 날 다섯 자리가 같음 | '+Object.keys(d).map(k=>k+' '+(d[k]?new Date(d[k]+324e5).toISOString().slice(0,16):'못 찾음')).join(' · ')); }
const one=async([nm,us,want,at,ls])=>{
 const ctx=await b.newContext({userAgent:UA,viewport:{width:360,height:780},serviceWorkers:'block'});
 await ctx.addInitScript(t0=>{const D=Date,d=D.parse(t0)-D.now();window.Date=class extends D{constructor(...a){if(a.length){super(...a)}else{super(D.now()+d)}}static now(){return D.now()+d}}},at||NOW);
 if(ls) await ctx.addInitScript(o=>{try{for(const k in o)localStorage.setItem(k,o[k])}catch(e){}},ls);
 const p=await ctx.newPage(), errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/*',r=>{const u=new URL(r.request().url()); if(u.hostname!=='www.loveflow.ai.kr')return r.abort(); let x=decodeURIComponent(u.pathname); if(x.endsWith('/'))x+='index.html'; const f=path.join(ROOT,x); return fs.existsSync(f)?r.fulfill({path:f}).catch(()=>{}):r.fulfill({status:404,body:''}).catch(()=>{});});
 let got=IN;
 for(const u of us){ await p.goto(L+u,{waitUntil:'domcontentloaded'}).catch(()=>{}); await p.waitForTimeout(1000);
  got=await p.evaluate(()=>document.getElementById('lfKkOut')?'넘김':(window.LFFrame&&document.body.innerText.length>100?'그대로':'빈 화면')).catch(()=>'못 봄'); if(got===OUT)break; }
 const ok=got===want; if(!ok)bad++; console.log((ok?'통과':'✗ 틀림')+' | '+nm+' | 기대 '+want+' · 나옴 '+got+(errs.length?' · 오류 '+errs[0]:'')); await ctx.close(); };
const Q=T.slice(); await Promise.all([0,1,2,3].map(async()=>{while(Q.length)await one(Q.shift());}));   // 한 번에 넷씩
await b.close();
/* ★ 270101 0번 총괄창 · [운영-0101-08 ⑤] 놀이의 나가는 길 시험 › nori 나 lf 가 본판과 다를 때와 본판 그 자체일 때(매일 밤)만 돎 · 본판을 못 읽으면 돎 */
const CP=require('child_process'),NB=path.join(__dirname,'nori-back.js'),gt=(...a)=>CP.spawnSync('git',a,{cwd:ROOT,encoding:'utf8'});
const same=gt('rev-parse','HEAD').stdout===gt('rev-parse','origin/main').stdout, touch=gt('diff','--quiet','origin/main','--','nori','lf').status!==0;
if(require('fs').existsSync(NB)&&(same||touch)){ if(CP.spawnSync(process.execPath,[NB],{stdio:'inherit',env:process.env}).status!==0)bad++; } else console.log('알림 | 놀이가 안 바뀜 › 나가는 길 시험은 쉼');
console.log('틀림',bad); process.exit(bad?1:0);})();
