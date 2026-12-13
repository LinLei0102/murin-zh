import time, json
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page()
    pg.add_init_script(FORCE)
    pg.add_init_script("window.__probe=1;" + US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    print("probe:", pg.evaluate("()=>window.__probe"))
    print("global:", pg.evaluate("()=>typeof window.__murinZH"))
    print("style:", pg.evaluate("()=>!!document.getElementById('murin-zh-style')"))
    print("switch:", pg.evaluate("()=>!!document.querySelector('[data-mz-switch]')"))
    print("html attr:", pg.evaluate("()=>document.documentElement.getAttribute('data-mz-lang')"))
    print("text:", json.dumps(pg.evaluate("()=>document.body.innerText.slice(0,100)"),ensure_ascii=False))
    print("frames:", len(pg.frames))
    b.close()
