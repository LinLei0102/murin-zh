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
      const glyph='醫';
      const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      let target=null;
      for(const b of btns){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t===glyph){target=b;break;}}
      if(!target) return {err:'btn not found'};
      const samples=[];
      const hasEn=(s)=>/[A-Za-z]{3,}/.test(s.replace(/\b(Lv|HP|CP|Qi|XP|EN)\b/g,''));
      const start=performance.now();
      target.click();
      for(let i=0;i<90;i++){
        await new Promise(r=>requestAnimationFrame(r));
        const txt=document.body.innerText;
        samples.push({t:Math.round(performance.now()-start), en:hasEn(txt)});
        if(i>20 && !samples.slice(-5).some(s=>s.en)) break;
      }
      const enFrames=samples.filter(s=>s.en).length;
      const lastEn=samples.filter(s=>s.en).slice(-1)[0];
      return {frames:samples.length, enFrames, lastEnAt:lastEn?lastEn.t:null, sample:samples.slice(0,12)};
    }""")
    print("flicker:", json.dumps(res,ensure_ascii=False)[:1200])
    b.close()
