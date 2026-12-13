import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS="""async ()=>{
  const mk=(parts)=>{const d=document.createElement('div'); for(const p of parts){const s=document.createElement('span'); s.textContent=p; d.appendChild(s);} document.body.appendChild(d); return d;};
  const a=mk(['MERIDIANS OPEN · +','20','% Qi on next circulation']);
  const b=mk(['MERIDIANS OPENED · +','20','% Internal Energy ','on the next Qi Circulation']);
  await new Promise(r=>setTimeout(r,600));
  return [a.textContent, b.textContent, window.__murinZH.version];
}"""
with sync_playwright() as p:
    br=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=br.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:150]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    print("live:", json.dumps(pg.evaluate(JS),ensure_ascii=False))
    print("errors:", json.dumps(errs[:3],ensure_ascii=False))
    br.close()
