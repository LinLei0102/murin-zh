import json, time, os, sys
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"
STEPS=int(sys.argv[1]) if len(sys.argv)>1 else 6
JS_DUMP = """() => {
  const LF = String.fromCharCode(10);
  const out=[];
  const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
  walk(document.body);
  const btns=[...document.querySelectorAll('button,[role=button],a')].map(e=>({txt:(e.innerText||'').trim().split(LF).join('|').slice(0,70),dis:e.disabled}));
  return {texts:out, btns};
}"""
JS_CLICK = """(CTA)=>{
  const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null && !b.disabled);
  for(const kw of CTA){ for(const b of bs){ const t=(b.innerText||'').toUpperCase(); if(t.includes(kw)) { b.click(); return t.trim().slice(0,40);} } }
  return null;
}"""
JS_FILL = """(val)=>{
  const inputs=[...document.querySelectorAll('input[type=text],input:not([type]),textarea')].filter(i=>i.offsetParent!==null && !i.value);
  if(!inputs.length) return null;
  const el=inputs[0];
  const d=Object.getOwnPropertyDescriptor(el.constructor.prototype,'value').set;
  d.call(el,val); el.dispatchEvent(new Event('input',{bubbles:true})); el.dispatchEvent(new Event('change',{bubbles:true}));
  return el.placeholder || el.id || 'filled';
}"""
def dump(pg, tag, shot=True):
    d = pg.evaluate(JS_DUMP)
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    if shot: pg.screenshot(path=f"{OUT}/{tag}.png")
    print("=====",tag,"texts",len(d['texts']))
    print("TXT:", json.dumps(d['texts'][:180], ensure_ascii=False)[:3200])
    return d
CTA = ["ENTER THE MURIM","ENTER","NEXT","CONTINUE","CONFIRM","BEGIN","START","READY","CREATE","ACCEPT","PROCEED","LET'S GO","PLAY","FIGHT","JOIN","CLAIM","OK","CLOSE","DONE"]
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page()
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    print("FILL1", pg.evaluate(JS_FILL, "ygtest"))
    time.sleep(0.5)
    for i in range(STEPS):
        tag=f"game-{i:02d}"
        dump(pg, tag)
        f = pg.evaluate(JS_FILL, "ygtest")
        if f: print("FILLED-after:", f)
        clicked = pg.evaluate(JS_CLICK, CTA)
        print("CLICKED:", clicked)
        time.sleep(5)
        if not clicked and not f: break
    ctx.storage_state(path=f"{OUT}/state.json")
    b.close()
