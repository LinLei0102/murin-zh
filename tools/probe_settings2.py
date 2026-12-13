import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    print("click settings:", pg.evaluate("""()=>{const b=document.querySelector('button[aria-label=Settings]')||[...document.querySelectorAll('button')].find(x=>(x.getAttribute('aria-label')||'').toLowerCase().includes('setting'));
      if(b){b.click(); return b.getAttribute('aria-label');} return null;}"""))
    time.sleep(2.5)
    t=pg.evaluate(JS_TXT); print("TXT:", json.dumps(t[:90],ensure_ascii=False)[:1800])
    print("PANEL HTML:", pg.evaluate("""()=>{const els=[...document.querySelectorAll('div')].filter(d=>/Settings|音效|设置/.test(d.textContent||'')&&d.textContent.length<300);
      const e=els[els.length-1]; return e? e.outerHTML.slice(0,1200):'none';}"""))
    pg.screenshot(path=f"{OUT}/settings2.png")
    b.close()
