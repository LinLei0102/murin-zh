import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="commit")
    time.sleep(0.6)
    print("early:", json.dumps(pg.evaluate("()=>({v:window.__murinZH&&window.__murinZH.version, bootAt:window.__murinZH&&window.__murinZH.bootAt, zh:/[\u4e00-\u9fff]/.test(document.body?document.body.innerText:'')})"),ensure_ascii=False))
    time.sleep(2)
    print("settled:", json.dumps(pg.evaluate("()=>({v:window.__murinZH.version, bootAt:window.__murinZH.bootAt})"),ensure_ascii=False))
    b.close()
