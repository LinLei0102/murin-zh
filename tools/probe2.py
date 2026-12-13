import json, time, os
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"; os.makedirs(OUT, exist_ok=True)
def dump(pg, tag):
    d = pg.evaluate("""() => {
      const out=[];
      const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
      walk(document.body);
      const btns=[...document.querySelectorAll('button,[role=button],a,input')].map(e=>({tag:e.tagName,type:e.type||'',txt:(e.innerText||e.value||'').trim().slice(0,40),ph:e.placeholder||'',cls:(e.className||'').toString().slice(0,60)}));
      return {texts:out, btns};
    }""")
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    print("==",tag,"texts",len(d['texts']))
    print(json.dumps(d['texts'][:120], ensure_ascii=False))
    print("BTNS", json.dumps(d['btns'][:25], ensure_ascii=False))
    return d
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    pg=b.new_page(viewport={"width":1400,"height":900})
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    dump(pg,"01-landing"); pg.screenshot(path=f"{OUT}/01-landing.png")
    for label in ["Play","I have an account"]:
        try:
            btn = pg.get_by_text(label, exact=True).first
            btn.click(timeout=4000); time.sleep(1.5)
            dump(pg, "02-after-"+label.replace(" ","_")); pg.screenshot(path=f"{OUT}/02-"+label.replace(" ","_")+".png")
        except Exception as e:
            print("click fail", label, e)
    b.close()
