import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};'
def run(with_script):
    with sync_playwright() as p:
        b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
        ctx=b.new_context(viewport={"width":1200,"height":800})
        pg=ctx.new_page(); errs=[]
        pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
        pg.add_init_script(SHIM)
        if with_script: pg.add_init_script(US)
        pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
        txt = pg.evaluate("()=>document.body.innerText.slice(0,200)")
        print(("WITH script" if with_script else "NO script"), "| errors:", json.dumps(errs[:3],ensure_ascii=False))
        print("  body:", json.dumps(txt[:160], ensure_ascii=False))
        b.close()
run(False)
run(True)
