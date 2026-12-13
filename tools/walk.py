import json, time, os, sys
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"; os.makedirs(OUT, exist_ok=True)
STEPS=int(sys.argv[1]) if len(sys.argv)>1 else 10
JS_DUMP = """() => {
  const LF = String.fromCharCode(10);
  const out=[];
  const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
  walk(document.body);
  const btns=[...document.querySelectorAll('button,[role=button],a')].map(e=>({txt:(e.innerText||'').trim().split(LF).join('|').slice(0,60),dis:e.disabled}));
  return {texts:out, btns};
}"""
JS_CLICK = """(CTA)=>{
  const bs=[...document.querySelectorAll('button,[role=button]')].filter(b=>b.offsetParent!==null && !b.disabled);
  for(const kw of CTA){ for(const b of bs){ const t=(b.innerText||'').toUpperCase(); if(t.includes(kw)) { b.click(); return t.trim().slice(0,40);} } }
  return null;
}"""
def dump(pg, tag, shot=True):
    d = pg.evaluate(JS_DUMP)
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    if shot: pg.screenshot(path=f"{OUT}/{tag}.png")
    print("=====",tag, "texts", len(d['texts']))
    print("TXT:", json.dumps(d['texts'][:170], ensure_ascii=False)[:3000])
    print("BTN:", json.dumps(d['btns'][:30], ensure_ascii=False)[:1500])
    return d
CTA = ["NEXT","CONTINUE","CONFIRM","BEGIN","START","READY","ENTER","CREATE","ACCEPT","PROCEED","LET'S GO","PLAY","FIGHT","JOIN","CLAIM"]
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page()
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    for i in range(STEPS):
        tag=f"walk-{i:02d}"
        dump(pg, tag)
        clicked = pg.evaluate(JS_CLICK, CTA)
        print("CLICKED:", clicked)
        if not clicked: break
        time.sleep(4)
    ctx.storage_state(path=f"{OUT}/state.json")
    b.close()
