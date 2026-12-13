import time, json
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
WRAP="window.__usErr=null;window.__usRan=0;try{" + US + "\nwindow.__usRan=1;}catch(e){window.__usErr=String(e)+' | '+(e&&e.stack||'').slice(0,300);}"
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page()
    pg.add_init_script(WRAP)
    pg.goto(URL,wait_until="networkidle",timeout=60000)
    time.sleep(0.5)
    print("early ran/err:", pg.evaluate("()=>[window.__usRan, window.__usErr, typeof window.__murinZH]"))
    time.sleep(3)
    print("late:", pg.evaluate("()=>[window.__usRan, window.__usErr, typeof window.__murinZH]"))
    print("url:", pg.url)
    b.close()
