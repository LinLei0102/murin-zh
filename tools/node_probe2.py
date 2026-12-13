import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1600,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    tests=['战意只由实战而来： 109 more for Combat Experience Lv 6.','战意只由实战而来: 109 more for Combat Experience Lv 6.','Drills · +1 every 4 小时','Up to +400 XP / drill','New: The Training Yard is open','NEW: THE TRAINING YARD IS OPEN','The Training Yard is open']
    for t in tests:
        print(repr(t), '=>', pg.evaluate("(s)=>window.__murinZH.translate(s)", t))
    b.close()
