import time, json
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
def run(use_force, label):
    with sync_playwright() as p:
        b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
        ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
        pg=ctx.new_page()
        if use_force: pg.add_init_script(FORCE)
        pg.add_init_script(US)
        pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
        print(label, json.dumps({
          "url": pg.url,
          "global": pg.evaluate("()=>typeof window.__murinZH"),
          "style": pg.evaluate("()=>!!document.getElementById('murin-zh-style')"),
          "attr": pg.evaluate("()=>document.documentElement.getAttribute('data-mz-lang')"),
          "text": pg.evaluate("()=>document.body.innerText.slice(0,40)"),
        }, ensure_ascii=False))
        b.close()
run(False, "US only:")
run(True, "FORCE+US:")
