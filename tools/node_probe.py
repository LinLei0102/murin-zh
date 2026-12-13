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
    info=pg.evaluate("""()=>{
      const res=[];
      const els=[...document.querySelectorAll('span,div')].filter(e=>e.children.length===0 || true);
      const seen=new Set();
      for(const e of els){
        const t=e.textContent||'';
        if(!/Drills|Up to \+|more for Combat|Training Yard is open|NEW:/i.test(t)) continue;
        if(seen.has(t)) continue; seen.add(t);
        res.push({cls:(e.className||'').toString().slice(0,60), text:t.slice(0,140), kids:[...e.childNodes].map(n=>n.nodeType===3?('TEXT:'+JSON.stringify(n.nodeValue)):('EL:'+n.tagName)).slice(0,6)});
        if(res.length>8) break;
      }
      return res;
    }""")
    print(json.dumps(info,ensure_ascii=False,indent=1)[:2500])
    print("translate('Drills · +1 every 4 小时') =", pg.evaluate("()=>window.__murinZH.translate('Drills · +1 every 4 小时')"))
    print("translate('109 more for Combat Experience Lv 6.') =", pg.evaluate("()=>window.__murinZH.translate('109 more for Combat Experience Lv 6.')"))
    b.close()
