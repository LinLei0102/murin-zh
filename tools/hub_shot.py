import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="report/screenshots"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    t=pg.evaluate(JS_TXT)
    print("hub txt:", json.dumps([x for x in t if len(x)<70][:40],ensure_ascii=False)[:1400])
    pg.screenshot(path=f"{OUT}/10-hub-tray-zh.png")
    # 打开医馆看 HEAL NOW / Turns into
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){b.click(); return;}}}""")
    time.sleep(2.5)
    t2=pg.evaluate(JS_TXT)
    print("infirmary:", json.dumps([x for x in t2 if len(x)<70][-18:],ensure_ascii=False)[:1200])
    pg.screenshot(path=f"{OUT}/11-infirmary-heal-zh.png")
    b.close()
