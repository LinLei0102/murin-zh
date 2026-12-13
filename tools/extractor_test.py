import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
EX=open("锅巴汉化-文本提取器-2.0.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_setClipboard=function(s){window.__clip=s;};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
    pg.add_init_script(SHIM)
    pg.goto(URL,wait_until="networkidle",timeout=60000)
    pg.add_script_tag(content=EX)   # 提取器（无汉化脚本，看原文）
    time.sleep(3)
    n=pg.evaluate("()=>window.__guobaExtract.scan()")
    lst=pg.evaluate("()=>window.__guobaExtract.list()")
    print("collected:", n)
    print("sample:", json.dumps(lst[:12],ensure_ascii=False))
    print("has junk:", any(len(x)<=2 or not any(c.isalpha() for c in x) for x in lst))
    print("errors:", json.dumps(errs[:3],ensure_ascii=False))
    b.close()
