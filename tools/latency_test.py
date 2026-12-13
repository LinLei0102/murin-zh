import json, time
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
SHIM='window.GM_registerMenuCommand=function(){return 1;};window.GM_unregisterMenuCommand=function(){};try{localStorage.setItem("murin-zh-lang","zh");}catch(e){}'
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); errs=[]
    pg.on("pageerror", lambda e: errs.append(str(e)[:160]))
    pg.add_init_script(SHIM); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(2)
    print("errors:", json.dumps(errs[:3],ensure_ascii=False))
    # 1) 首屏渲染延迟：插入 -> 测多久变中文
    res=pg.evaluate("""async () => {
      const out={};
      const mk=()=>{const el=document.createElement('span'); el.id='lt1'; el.appendChild(document.createTextNode('Drills · +1 every ')); el.appendChild(document.createTextNode('4')); el.appendChild(document.createTextNode('h')); document.body.appendChild(el); return el;};
      const el=mk();
      let t0=performance.now();
      while(performance.now()-t0<1500){ if(/[\u4e00-\u9fff]/.test(el.textContent)) break; await new Promise(r=>requestAnimationFrame(r)); }
      out.firstRender=Math.round(performance.now()-t0);
      out.firstText=el.textContent;
      // 2) 模拟框架重绘：把内容改回英文，测恢复时间
      el.textContent='Drills · +1 every 4h';
      t0=performance.now();
      while(performance.now()-t0<1500){ if(/[\u4e00-\u9fff]/.test(el.textContent)) break; await new Promise(r=>requestAnimationFrame(r)); }
      out.rerender=Math.round(performance.now()-t0);
      out.rerenderText=el.textContent;
      return out;
    }""")
    print("latency:", json.dumps(res,ensure_ascii=False))
    b.close()
