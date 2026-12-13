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
      const mk=(t)=>{const s=document.createElement('span'); s.textContent=t; document.body.appendChild(s); return s;};
      const a=mk('Han Bing-ah'); const b=mk('Namgung Ryeon');
      await new Promise(r=>setTimeout(r,300));
      const before=[a.textContent,b.textContent];
      window.__murinZH.addSkip('Namgung Ryeon');
      window.__murinZH.rescan();
      await new Promise(r=>setTimeout(r,300));
      const after=[a.textContent,b.textContent];
      return {before, after, skip: window.__murinZH.skipList, version: window.__murinZH.version};
    }""")
    print(json.dumps(out,ensure_ascii=False))
    b.close()
