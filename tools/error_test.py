import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1500,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:180]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    # 遍历各堂口 + 点击面板内按钮
    for g in ["我","師","練","書","演","丹","武","醫","門","囊"]:
        pg.evaluate("""(g)=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
          for(const b of bs){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t===g){b.click(); return;}}}""",g)
        time.sleep(1.2)
        for i in range(4):
            pg.evaluate("""(i)=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!b.disabled); if(bs[i])bs[i].click();}""",i)
            time.sleep(0.7)
        pg.evaluate("""()=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null); for(const b of bs){const t=(b.innerText||'').trim(); if(t==='←'){b.click();return;}}}""")
        time.sleep(0.6)
    print("pageerrors:", len(errs))
    for e in errs[:6]: print(" -", e)
    # 合成多节点元素仍旧能合译
    res=pg.evaluate("""async ()=>{
      const el=document.createElement('span'); el.id='mz1';
      el.appendChild(document.createTextNode('Drills · +1 every ')); el.appendChild(document.createTextNode('4')); el.appendChild(document.createTextNode('h'));
      document.body.appendChild(el);
      await new Promise(r=>setTimeout(r,300));
      return el.textContent;
    }""")
    print("merged:", res)
    print("errors after synth:", len(errs))
    b.close()
