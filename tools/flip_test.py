import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    res=pg.evaluate("""async ()=>{
      const found={appear:null, flip:null};
      const target='Acupuncture opens at Infirmary Lv.2.';
      const zhRe=/针灸在医馆/;
      const mo=new MutationObserver(()=>{});
      const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      let btn=null; for(const b of btns){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){btn=b;break;}}
      const t0=performance.now();
      btn.click();
      // 5ms 轮询
      while(performance.now()-t0<1500){
        const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n; let seenZh=false, seenEn=false;
        while((n=w.nextNode())){
          const t=n.nodeValue||'';
          if(t.indexOf(target)>=0) seenEn=true;
          if(zhRe.test(t)) seenZh=true;
        }
        if(seenEn && found.appear===null) found.appear=Math.round(performance.now()-t0);
        if(seenZh && found.flip===null){ found.flip=Math.round(performance.now()-t0); break; }
        await new Promise(r=>setTimeout(r,5));
      }
      return found;
    }""")
    print("appear/flip ms:", json.dumps(res,ensure_ascii=False))
    b.close()
