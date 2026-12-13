import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    pg.evaluate("()=>{window.__mzTrace=[];}")
    res=pg.evaluate("""async ()=>{
      const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      let target=null; for(const b of btns){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){target=b;break;}}
      target.click();
      await new Promise(r=>setTimeout(r,600));
      return {trace: window.__mzTrace.slice(0,40)};
    }""")
    print("pageerrors:", json.dumps(errs[:3],ensure_ascii=False))
    for row in res["trace"][:30]:
        print(json.dumps(row,ensure_ascii=False)[:160])
    b.close()
