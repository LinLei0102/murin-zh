import time, json
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page()
    errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
    pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    print("typeof:", pg.evaluate("()=>typeof window.__murinZH"))
    print("keys:", pg.evaluate("()=>Object.keys(window).filter(k=>/murin/i.test(k))"))
    print("errors:", json.dumps(errs[:5],ensure_ascii=False))
    print("body sample:", json.dumps(pg.evaluate("()=>document.body.innerText.slice(0,120)"),ensure_ascii=False))
    b.close()
