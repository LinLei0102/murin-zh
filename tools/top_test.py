import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    out=pg.evaluate("""async ()=>{
      const d=document.createElement('div');
      d.innerHTML='<div><span class="text-4xs text-bone-soft tabular-nums">Top 10%</span></div>'+
                  '<div><span class="text-2xs font-extrabold">Slot II· 开放于二流</span></div>'+
                  '<div><span class="text-2xs text-bone font-extrabold truncate">Shaolin Vajra Abbot</span></div>';
      document.body.appendChild(d);
      await new Promise(r=>setTimeout(r,500));
      return d.textContent;
    }""")
    print("rendered:", json.dumps(out,ensure_ascii=False))
    print("version:", pg.evaluate("()=>window.__murinZH.version"))
    b.close()
