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
    print("switch before panel:", pg.evaluate("()=>{const b=document.querySelector('[data-mz-switch]'); if(!b) return 'none'; return b.outerHTML.slice(0,120)+' | parent='+(b.parentElement.className||'').slice(0,60);}"))
    pg.evaluate("""()=>{const b=[...document.querySelectorAll('button')].find(x=>/^(settings|设置)$/i.test((x.getAttribute('aria-label')||''))); if(b)b.click();}""")
    time.sleep(2.0)
    dbg=pg.evaluate("""()=>{
      const closers=[...document.querySelectorAll('button')].filter(b=>/^(close|关闭)$/i.test((b.getAttribute('aria-label')||'')));
      const out={closers:closers.length, panels:[]};
      for(const c of closers){
        let el=c.parentElement, d=0;
        while(el && d<8){ const t=el.textContent||'';
          out.panels.push({d, len:t.length, hasAudio:/Audio|音效/.test(t), hasAcc:/Account|账号|保存账号/.test(t), cls:(el.className||'').toString().slice(0,50), kids:el.children.length});
          el=el.parentElement; d++; }
        out.headerHTML=(c.parentElement? c.parentElement.outerHTML.slice(0,300):'none');
      }
      const sw=document.querySelector('[data-mz-switch]');
      out.switch=(sw? sw.outerHTML.slice(0,150)+' | parent='+(sw.parentElement.className||'').slice(0,60) : 'none');
      return out;
    }""")
    print(json.dumps(dbg,ensure_ascii=False,indent=1)[:2500])
    pg.screenshot(path="build/probe/settings-debug.png")
    b.close()
