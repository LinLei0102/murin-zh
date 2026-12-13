import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
JS="""async (texts)=>{
  const out=[];
  for(const t of texts){
    const s=document.createElement('span');
    s.className='text-4xs text-bone-soft font-extrabold uppercase tracking-widest';
    s.textContent=t; document.body.appendChild(s); out.push(s);
  }
  await new Promise(r=>setTimeout(r,500));
  return out.map(s=>s.textContent).concat([window.__murinZH.version]);
}"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    print("live:", json.dumps(pg.evaluate(JS, ["Formation II · Slash · Combo","Formation IV · Thrust · Finisher","FORMATION I · THRUST · COMBO"]),ensure_ascii=False))
    b.close()
