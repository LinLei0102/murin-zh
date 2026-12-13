import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(FORCE); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    ok=pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(settings|设置)$/i.test((x.getAttribute('aria-label')||''))||/^(settings|设置)$/i.test((x.getAttribute('title')||'')));
      if(b){b.click(); return b.getAttribute('aria-label');} return null;}""")
    time.sleep(2.5)
    print("opened via", ok)
    print("row present:", pg.evaluate("()=>!!document.querySelector('[data-mz-switch-row]')"))
    print("row html:", pg.evaluate("()=>{const r=document.querySelector('[data-mz-switch-row]'); return r? r.outerHTML.slice(0,400):'none';}"))
    t=pg.evaluate(JS_TXT); print("TXT:", json.dumps(t[-30:],ensure_ascii=False)[:1200])
    pg.screenshot(path=f"{OUT}/settings-zh.png")
    # 切英文
    pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch-row] [data-mz-switch]'); if(b)b.click();}")
    time.sleep(1.2)
    t2=pg.evaluate(JS_TXT); print("EN TXT:", json.dumps(t2[-24:],ensure_ascii=False)[:900])
    pg.screenshot(path=f"{OUT}/settings-en.png")
    pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch-row] [data-mz-switch]'); if(b)b.click();}")
    time.sleep(1.2)
    t3=pg.evaluate(JS_TXT); print("BACK ZH:", json.dumps(t3[-14:],ensure_ascii=False)[:600])
    b.close()
