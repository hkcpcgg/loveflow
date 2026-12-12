import sys,os,json
sys.argv=['x'];exec(open('/tmp/audit/run.py').read().split('OBS=')[0])
part,tot,out=int(os.environ['P']),int(os.environ['T']),os.environ['O']
pages=[]
for base,root in [(LF,'/home/claude/loveflow'),(UR,'/home/claude/hkcpcgg/uriyagi')]:
    for dp,dn,fn in os.walk(root):
        if '/.git' in dp or 'node_modules' in dp or '/tools' in dp: continue
        for f in fn:
            if f.endswith('.html'): pages.append((base,(dp[len(root):] or '')+'/'+f))
pages.sort(); pages=pages[part::tot]
DET="""()=>{const o=[];for(const e of document.querySelectorAll('body *')){
 let t='';for(const n of e.childNodes)if(n.nodeType===3)t+=n.textContent;t=t.trim();if(t.length<3)continue;
 const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden'||+cs.opacity===0)continue;
 const r=e.getBoundingClientRect();if(r.height<1||r.width<1&&r.height<20)continue;
 const fs=parseFloat(cs.fontSize)||14,lh=parseFloat(cs.lineHeight)||fs*1.3;
 if(/vertical/.test(cs.writingMode)){o.push({t:t.slice(0,24),why:'writing-mode',w:Math.round(r.width)});continue}
 if(r.width<fs*2.3&&r.height>lh*2.6&&t.replace(/\\s/g,'').length>=3)o.push({t:t.slice(0,24),w:Math.round(r.width),h:Math.round(r.height),fs:Math.round(fs),id:e.id||'',c:(e.className&&e.className.baseVal===undefined?e.className:'').slice(0,40),pc:(e.parentElement&&e.parentElement.className&&e.parentElement.className.baseVal===undefined?e.parentElement.className:'').slice(0,30)})}
 const W=document.documentElement.scrollWidth;return {v:o.slice(0,8),ov:W>innerWidth+4?W:0}}"""
res=[]
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':412,'height':860},service_workers='block',user_agent='Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',is_mobile=True,has_touch=True)
    ctx.route('**/*',route)
    for base,path in pages:
        pg=ctx.new_page();pg.on('dialog',lambda d:d.dismiss())
        try:
            pg.goto(base+path,wait_until='load',timeout=12000);pg.wait_for_timeout(900)
            d=pg.evaluate(DET)
            if d['v'] or d['ov']: res.append({'s':'LF' if base==LF else 'UR','p':path,**d})
        except Exception as e: pass
        pg.close()
    b.close()
json.dump(res,open(out,'w'),ensure_ascii=False)
