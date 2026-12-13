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
      const mk=(html)=>{const d=document.createElement('div'); d.innerHTML=html; document.body.appendChild(d); return d;};
      const a=mk('<span>Shaolin Vaira Abbot</span> <span>(NPC)</span>');
      const b=mk('<div><span>Heaven Rank</span><div>Top 10%</div></div>');
      const c=mk('<span>Baek Cheon-Gye</span>');
      await new Promise(r=>setTimeout(r,600));
      return [a.textContent, b.textContent, c.textContent, window.__murinZH.version];
    }""")
    print("synthetic:", json.dumps(out,ensure_ascii=False))
    b.close()
