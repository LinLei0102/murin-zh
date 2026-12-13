import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='練'){b.click(); return;}}}""")
    time.sleep(2.5)
    info=pg.evaluate("""()=>{
      const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
      while((n=w.nextNode())){
        const t=n.nodeValue||''; if(!/^\s*[Qq][Ii]\s*$/.test(t)) continue;
        const el=n.parentElement;
        out.push({txt:JSON.stringify(t), codes:[...t].map(c=>c.charCodeAt(0)), tag:el.tagName, cls:(el.className||'').toString().slice(0,60), pcls:(el.parentElement?.className||'').toString().slice(0,40)});
      }
      return out;
    }""")
    print(json.dumps(info,ensure_ascii=False,indent=1)[:1500])
    b.close()
