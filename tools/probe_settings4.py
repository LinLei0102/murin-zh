import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
FORCE='try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(FORCE); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(settings|设置)$/i.test((x.getAttribute('aria-label')||''))); if(b)b.click();}""")
    time.sleep(2.2)
    info=pg.evaluate("""()=>{
      const close=[...document.querySelectorAll('button')].find(x=>/^(close|关闭)$/i.test((x.getAttribute('aria-label')||'')));
      if(!close) return 'no close';
      const chain=[]; let el=close;
      for(let i=0;i<9 && el;i++){ const r=el.getBoundingClientRect();
        chain.push({tag:el.tagName, cls:(el.className||'').toString().slice(0,90), w:Math.round(r.width),h:Math.round(r.height), x:Math.round(r.x),y:Math.round(r.y), kids:el.children.length, len:(el.textContent||'').length}); el=el.parentElement; }
      const panel=chain.findIndex(c=>c.w>600);
      return {chain, panelIdx:panel};
    }""")
    print(json.dumps(info,ensure_ascii=False,indent=1)[:3000])
    b.close()
