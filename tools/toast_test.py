import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
src=open("murin-zh.user.js","r",encoding="utf-8").read()
old=src.replace("const VERSION = '2.6.0'","const VERSION = '2.4.0'")
SHIM='''window.GM_registerMenuCommand=function(){return 1;};
window.GM_unregisterMenuCommand=function(){};
window.GM_xmlhttpRequest=function(o){ setTimeout(function(){ o.onload({responseText: JSON.stringify({code:0,data:{script:{version:"9.9.9"}}}) }); }, 200); };
try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'''
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:150]))
    pg.add_init_script(SHIM); pg.add_init_script(old)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(5)
    txt = pg.evaluate("()=>{const e=document.getElementById('mz-update-toast'); return e ? e.innerText : null}")
    print("toast:", json.dumps(txt, ensure_ascii=False))
    print("cache:", pg.evaluate("()=>localStorage.getItem('murin-zh-latest')"))
    pg.screenshot(path="report/screenshots/17-update-toast.png")
    print("errors:", json.dumps(errs[:3], ensure_ascii=False))
    b.close()
