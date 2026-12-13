import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="report/screenshots"; os.makedirs(OUT,exist_ok=True)
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(FORCE); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    pg.screenshot(path=f"{OUT}/01-hub-zh.png")
    # settings zh
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(settings|设置)$/i.test((x.getAttribute('aria-label')||''))); if(b)b.click();}""")
    time.sleep(2.2); pg.screenshot(path=f"{OUT}/02-settings-zh.png")
    pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch]'); if(b)b.click();}")
    time.sleep(1.4); pg.screenshot(path=f"{OUT}/03-settings-en.png")
    pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch]'); if(b)b.click();}")
    time.sleep(1.2)
    # close panel & infirmary
    pg.evaluate("()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(close|关闭)$/i.test((x.getAttribute('aria-label')||''))); if(b)b.click();}")
    time.sleep(1.2)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){b.click();return;}}}""")
    time.sleep(2.5); pg.screenshot(path=f"{OUT}/04-infirmary-zh.png")
    # character sheet
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2.5)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='我'){b.click();return;}}}""")
    time.sleep(2.5); pg.screenshot(path=f"{OUT}/05-character-zh.png")
    # sect gate
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2.5)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='門'){b.click();return;}}}""")
    time.sleep(2.5); pg.screenshot(path=f"{OUT}/06-sectgate-zh.png")
    print("shots done")
    b.close()
