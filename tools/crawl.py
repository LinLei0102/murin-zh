import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/crawl"; os.makedirs(OUT,exist_ok=True)
US=open("murin-zh.user.js","r",encoding="utf-8").read()
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
JS_BTNS="""() => { const LF=String.fromCharCode(10);
  return [...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled).map((b,i)=>({i,txt:(b.innerText||'').trim().split(LF).join('|').slice(0,50)})); }"""
JS_RESID="""() => {
  const skip={SCRIPT:1,STYLE:1,NOSCRIPT:1,TEXTAREA:1,CODE:1};
  const bad=[];
  const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
  while((n=w.nextNode())){
    let el=n.parentElement,sk=false;
    while(el){ if(skip[el.tagName]||el.getAttribute('data-mz-switch')!==null||el.getAttribute('data-mz-skip')!==null){sk=true;break;} el=el.parentElement; }
    if(sk) continue;
    const t=(n.nodeValue||'').trim(); if(!t||!/[A-Za-z]{2,}/.test(t)) continue;
    const rest=t.replace(/online/gi,'').replace(/Lv\.?\s?\d*/g,'').replace(/\bEN\b/g,'').replace(/[\d.,%+\/:-]+/g,'');
    if(/[A-Za-z]{2,}/.test(rest)) bad.push(t.slice(0,200));
  }
  return bad;
}"""
def click_i(pg,i):
    return pg.evaluate("""(i)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled); const b=bs[i]; if(!b) return null; const t=(b.innerText||'').trim().slice(0,40); b.click(); return t;}""",i)
def glyph(pg,g):
    return pg.evaluate("""(g)=>{const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){ const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t===g){b.click(); return t;} } return null;}""",g)
allres=set(); screens={}
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(US)
    for g in ["我","師","練","書","演","丹","武","醫","門","囊"]:
        try:
            pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
        except Exception as e:
            print("goto fail",e); continue
        got=glyph(pg,g); time.sleep(2.5)
        tag0="hall-"+g
        r=pg.evaluate(JS_RESID); txt=pg.evaluate(JS_TXT); screens[tag0]={"residual":r,"texts":txt}
        allres.update(r); pg.screenshot(path=f"{OUT}/{tag0}.png")
        print("==",tag0,"clicked",got,"texts",len(txt),"resid",len(r))
        # enumerate panel buttons
        btns=pg.evaluate(JS_BTNS)
        seen=set()
        for k in range(min(len(btns),14)):
            t=click_i(pg,k)
            if not t or t in seen: continue
            seen.add(t)
            time.sleep(2.0)
            r2=pg.evaluate(JS_RESID); t2=pg.evaluate(JS_TXT)
            key=f"{tag0}-b{k}"
            screens[key]={"btn":t,"residual":r2,"texts":t2}
            allres.update(r2)
            if r2: print("   ->",t,"| resid",len(r2), json.dumps(r2[:6],ensure_ascii=False)[:400])
            pg.screenshot(path=f"{OUT}/{key.replace('/','_')}.png")
    json.dump(screens,open(f"{OUT}/screens.json","w"),ensure_ascii=False,indent=1)
    json.dump(sorted(allres),open(f"{OUT}/residual_all.json","w"),ensure_ascii=False,indent=1)
    print("TOTAL residual strings", len(allres))
    b.close()
