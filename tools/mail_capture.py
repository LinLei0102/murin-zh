import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};'
bodies=[]
def on_resp(r):
    try:
        u=r.url
        if '/api/' in u or u.endswith('/catalog'):
            ct=(r.header_value('content-type') or '')
            if 'json' in ct and len(u)<200:
                bodies.append((u, r.text()[:400000]))
    except Exception: pass
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1500,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.on("response", on_resp)
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    # open pigeon (信鸽) panel
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      for(const b of bs){const t=(b.innerText||'').trim(); if(t.includes('鸽')||t.includes('鳩')){b.click(); return;}}}""")
    time.sleep(3)
    # click each mail entry if any
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null); if(bs[0])bs[0].click();}""")
    time.sleep(2)
    print("captured", len(bodies))
    for u,body in bodies:
        if any(k in body for k in ['letter','mail','Letter','Mail']):
            print("== ", u, len(body))
    open('build/mail_bodies.json','w',encoding='utf-8').write(json.dumps(bodies,ensure_ascii=False))
    b.close()
