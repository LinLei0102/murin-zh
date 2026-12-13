import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
US=open("murin-zh.user.js","r",encoding="utf-8").read()
JS_TXT="""() => { const o=[]; const w=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) o.push(t);} else if(n.nodeType===1) w(n);}}; w(document.body); return o; }"""
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge",headless=True,args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900}, storage_state="build/verify/state.json")
    pg=ctx.new_page(); pg.add_init_script(US)
    pg.goto(URL,wait_until="networkidle",timeout=60000); time.sleep(3)
    # 列出无文字按钮位置，找底部工具栏
    boxes=pg.evaluate("""() => [...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!(b.innerText||'').trim())
      .map(b=>{const r=b.getBoundingClientRect(); return {x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.width),h:Math.round(r.height),cls:(b.className||'').toString().slice(0,60),aria:b.getAttribute('aria-label')||'', title:b.getAttribute('title')||''};})""")
    print("ICON BUTTONS:", json.dumps(boxes, ensure_ascii=False))
    # 点最靠右下的齿轮候选
    cand=sorted([b for b in boxes if b['y']>600], key=lambda b:-b['x'])
    print("bottom cands", json.dumps(cand[:6], ensure_ascii=False))
    if cand:
        pg.evaluate("""(xy)=>{const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&!(b.innerText||'').trim());
          let best=null,bd=1e9; for(const b of bs){const r=b.getBoundingClientRect(); const d=Math.abs(r.x-xy[0])+Math.abs(r.y-xy[1]); if(d<bd){bd=d;best=b;}}
          if(best) best.click();}""",[cand[-1]['x'],cand[-1]['y']])
        time.sleep(2.5)
    t=pg.evaluate(JS_TXT); print("TXT:", json.dumps(t[:80],ensure_ascii=False)[:1500])
    pg.screenshot(path=f"{OUT}/settings.png")
    b.close()
