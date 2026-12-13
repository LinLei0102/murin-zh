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
    print("version:", pg.evaluate("()=>window.__murinZH.version"))
    print("rescan ms:", pg.evaluate("""()=>{const t0=performance.now(); window.__murinZH.rescan(); return Math.round(performance.now()-t0);}"""))
    print("translate long ms:", pg.evaluate("""()=>{const s='The Stance broke: cannot attack or react until it steadies, takes more damage and is open to the Finisher.'; const t0=performance.now(); for(let i=0;i<200;i++) window.__murinZH.translate(s); return Math.round(performance.now()-t0);}"""))
    print("translate missing ms:", pg.evaluate("""()=>{const s='Some unknown sentence with words that are not in the dictionary at all.'; const t0=performance.now(); for(let i=0;i<200;i++) window.__murinZH.translate(s); return Math.round(performance.now()-t0);}"""))
    # 打开一个面板，测量从点击到出现中文的帧数
    r=pg.evaluate("""async ()=>{
      const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      let target=null; for(const b of btns){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='師'){target=b;break;}}
      if(!target) return {err:'no btn'};
      const t0=performance.now(); target.click();
      let frames=0; let firstZh=null;
      while(performance.now()-t0<2000){
        await new Promise(r=>requestAnimationFrame(r)); frames++;
        const txt=document.body.innerText;
        if(/门派大厅/.test(txt) && /尚无师父|Sect Works/.test(txt)){ firstZh=Math.round(performance.now()-t0); }
        const hasEn=/Sect Hall|Sect Works|No master/.test(txt);
        if(!hasEn && firstZh!==null) break;
      }
      return {firstZh, frames, total:Math.round(performance.now()-t0)};
    }""")
    print("panel open:", json.dumps(r,ensure_ascii=False))
    b.close()
