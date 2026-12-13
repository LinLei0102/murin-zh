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
      const rec={enAt:null, zhAt:null, enText:null};
      const t0=performance.now();
      const isTarget=t=>/Acupuncture opens at Infirmary/.test(t||'');
      const isZh=t=>/针灸在医馆/.test(t||'');
      // 自己的观察器：记录英文出现与中文出现的时间
      const own=new MutationObserver(()=>{});
      own.observe(document.body,{subtree:true,childList:true,characterData:true});
      const scan=()=>{
        const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
        while((n=w.nextNode())){
          const t=n.nodeValue||'';
          if(rec.enAt===null && isTarget(t)){ rec.enAt=Math.round(performance.now()-t0); rec.enText=t.slice(0,40); }
          if(rec.zhAt===null && isZh(t)){ rec.zhAt=Math.round(performance.now()-t0); }
        }
      };
      const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      let btn=null; for(const b of btns){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){btn=b;break;}}
      btn.click();
      const iv=setInterval(scan, 4);
      await new Promise(r=>setTimeout(r,1200));
      clearInterval(iv); own.disconnect();
      return rec;
    }""")
    print("timing:", json.dumps(res,ensure_ascii=False))
    b.close()
