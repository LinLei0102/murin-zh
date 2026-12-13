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
      const collect=()=>{
        const out=[]; const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null); let n;
        while((n=w.nextNode())){
          const t=(n.nodeValue||'').trim();
          if(!t || !/[A-Za-z]{3,}/.test(t)) continue;
          if(/^(Murin|LinLei|LINLEI|MURIN)$/.test(t)) continue;
          if(/^(Lv\.?\d*|HP|CP|Qi|XP|EN|X1|X2)$/.test(t)) continue;
          out.push(t.slice(0,60));
        }
        return out;
      };
      const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null);
      let target=null;
      for(const b of btns){const t=(b.innerText||'').trim().split(String.fromCharCode(10))[0]; if(t==='醫'){target=b;break;}}
      if(!target) return {err:'no btn'};
      const start=performance.now();
      target.click();
      const timeline=[];
      for(let i=0;i<40;i++){
        await new Promise(r=>requestAnimationFrame(r));
        const c=collect();
        timeline.push({t:Math.round(performance.now()-start), n:c.length, sample:c.slice(0,4)});
      }
      return {timeline};
    }""")
    tl=res.get("timeline",[])
    for row in tl[:16]:
        print(row["t"], "ms |", row["n"], "|", json.dumps(row["sample"],ensure_ascii=False)[:180])
    b.close()
