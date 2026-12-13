import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page(); errs=[]; logs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:300]))
    pg.on("console", lambda m: logs.append(m.type+": "+m.text[:160]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    print("typeof:", pg.evaluate("()=>typeof window.__murinZH"))
    print("errors:", json.dumps(errs[:4],ensure_ascii=False))
    print("logs:", json.dumps([l for l in logs if '武林' in l][:3],ensure_ascii=False))
    b.close()
