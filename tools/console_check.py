import time, json
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]; logs=[]
    pg.on("console", lambda m: (errs if m.type=="error" else logs).append(m.text[:160]))
    pg.on("pageerror", lambda e: errs.append("pageerror: "+str(e)[:200]))
    t0=time.time()
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(4)
    print("load secs", round(time.time()-t0,1))
    print("pageerrors:", json.dumps([e for e in errs if e.startswith('pageerror')][:6],ensure_ascii=False))
    print("console errors:", json.dumps([e for e in errs if not e.startswith('pageerror')][:6],ensure_ascii=False)[:400])
    try:
        print("typeof:", pg.evaluate("()=>typeof window.__murinZH"))
        print("dict:", pg.evaluate("()=>window.__murinZH?Object.keys(window.__murinZH.dict).length:-1"))
        print("lang:", pg.evaluate("()=>window.__murinZH?window.__murinZH.lang:'?'"))
    except Exception as e:
        print("eval fail", e)
    for g in ["我","師","門","醫"]:
        pg.evaluate("""(g)=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled);
          for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t===g){b.click();return;}}}""",g)
        time.sleep(1.5)
    print("errors after walk:", json.dumps([e for e in errs][:8],ensure_ascii=False)[:600])
    b.close()
