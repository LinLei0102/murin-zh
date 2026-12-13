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
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    out=pg.evaluate("""async ()=>{
      const mk=(parts)=>{const el=document.createElement('span'); for(const p of parts) el.appendChild(document.createTextNode(p)); document.body.appendChild(el); return el;};
      const a=mk(['Up to +','400',' XP / drill']);
      const b=mk(['+1 IN ','3h 03m']);
      const c=mk(['Drills · +1 every ','4','h']);
      await new Promise(r=>setTimeout(r,400));
      return [a.textContent,b.textContent,c.textContent];
    }""")
    print("rendered:", json.dumps(out,ensure_ascii=False))
    print("errors:", json.dumps(errs[:3],ensure_ascii=False))
    b.close()
