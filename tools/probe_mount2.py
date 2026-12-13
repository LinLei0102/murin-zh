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
    time.sleep(2.0)
    out=pg.evaluate("""()=>{
      const res={};
      res.before = (()=>{const s=document.querySelector('[data-mz-switch]'); return s? (s.parentElement.className||'').slice(0,60):'none';})();
      try{ window.__murinZH.mount(); }catch(e){ res.err=String(e); }
      const s=document.querySelector('[data-mz-switch]');
      res.after = s? {parent:(s.parentElement.className||'').slice(0,60), inPanel: s.hasAttribute('data-mz-in-panel'), html:s.outerHTML.slice(0,90)} : 'none';
      // 复刻 finder
      const closers=[...document.querySelectorAll('button[aria-label="Close"],button[aria-label="关闭"]')];
      res.closers=closers.length;
      const picked=[];
      for(const c of closers){ let el=c.parentElement,d=0;
        while(el&&d<8){ const t=el.textContent||''; if(/Audio|音效/.test(t)&&/Account|账号|保存账号/.test(t)&&t.length<900){ picked.push({d,len:t.length,cls:(el.className||'').toString().slice(0,50),hasClose:!!el.querySelector('button[aria-label="Close"]'),header:(el.querySelector('button[aria-label="Close"]')||{}).parentElement?.outerHTML?.slice(0,120)}); break; }
          el=el.parentElement; d++; } }
      res.picked=picked;
      return res;
    }""")
    print(json.dumps(out,ensure_ascii=False,indent=1)[:2500])
    b.close()
