import sys,json
sys.argv=['x'];exec(open('/tmp/audit/run.py').read().split('res=[]')[0])
E=[('①명함',UR+'/card/my/'),('②모바일홈',UR+'/home/'),('⑤이야기방',UR+'/room/about/')]
J="""()=>{const L=document.querySelector('.lfi');const t=s=>(s||'').replace(/\\s+/g,' ').trim();
const r={};if(!L){r.intro=false;return r}
r.order=[...L.children].map(e=>e.className||e.tagName).join('>');
r.canBtn=L.querySelectorAll('.cn .cnb,.cn [data-cn]').length; r.canAll=L.querySelectorAll('.cn > *').length;
r.samples=L.querySelectorAll('.sw .sl, .sw > *').length; r.video=!!L.querySelector('.vr, video, .vd');
r.fold=[...L.querySelectorAll('.fl .flb')].map(b=>t(b.innerText).replace('›',''));
r.make=t((L.querySelector('a.go')||{}).innerText); r.makeHref=(L.querySelector('a.go')||{}).href||'';
r.mine=t((document.querySelector('.lfi .mb, #mineBx, .mineBx, [id*=mine]')||{}).innerText).slice(0,80);
r.faqN=L.querySelectorAll('.fq .flb').length;r.prepN=L.querySelectorAll('.pp li').length;r.pk=!!L.querySelector('.pk .pkb');r.pkHref=(L.querySelector('.pk .pkb')||{}).href||'';r.back=!!window.LFBack;r.pair=t((L.querySelector('.pr')||{}).innerText).slice(0,120);
const all=t(document.body.innerText);r.prep=/준비(물|하실|해 주)/.test(all);r.faq=/자주 묻는|궁금/.test(all);r.pack=/패키지|묶음/.test(all);
return r}"""
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':412,'height':860});ctx.route('**/*',route)
    for n,u in E:
        pg=ctx.new_page();pg.goto(u);pg.wait_for_timeout(2500)
        print(n,json.dumps(pg.evaluate(J),ensure_ascii=False));pg.close()
    b.close()
