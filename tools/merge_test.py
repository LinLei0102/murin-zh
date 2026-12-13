import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    print("pageerrors:", json.dumps(errs[:4],ensure_ascii=False))
    pg.evaluate("""()=>{
      const mk=(parts)=>{const d=document.createElement('span'); d.id='t'+Math.random().toString(36).slice(2); for(const p of parts) d.appendChild(document.createTextNode(p)); document.body.appendChild(d); return d.id;};
      window.__ids=[
        mk(['Drills · +1 every ','4','h']),
        mk(['战意只由实战而来： ','109 more for Combat Experience Lv ','6.']),
        mk(['No drills ready: one returns every ','4','h.'])
      ];
    }""")
    time.sleep(1.2)
    out=pg.evaluate("()=>window.__ids.map(id=>document.getElementById(id).textContent)")
    print("merged:", json.dumps(out,ensure_ascii=False))
    # 切英文还原
    pg.evaluate("()=>window.__murinZH.setLang('en')")
    time.sleep(1.0)
    print("en:", json.dumps(pg.evaluate("()=>window.__ids.map(id=>document.getElementById(id).textContent)"),ensure_ascii=False))
    pg.evaluate("()=>window.__murinZH.setLang('zh')")
    time.sleep(1.0)
    print("zh again:", json.dumps(pg.evaluate("()=>window.__ids.map(id=>document.getElementById(id).textContent)"),ensure_ascii=False))
    b.close()
