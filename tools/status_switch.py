import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS="""async ()=>{
  const el=document.createElement('div'); el.textContent='STEADY'; document.body.appendChild(el);
  await new Promise(r=>setTimeout(r,400));
  const a=el.textContent;
  el.textContent='WOUNDED';
  await new Promise(r=>setTimeout(r,400));
  const b=el.textContent;
  el.textContent='STAGGERING';
  await new Promise(r=>setTimeout(r,400));
  const c=el.textContent;
  return [a,b,c,window.__murinZH.version];
}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1200,"height":800}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:150]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    print("states:", json.dumps(pg.evaluate(JS),ensure_ascii=False))
    print("errors:", json.dumps(errs[:3],ensure_ascii=False))
    b.close()
