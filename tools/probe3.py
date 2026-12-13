import json, time, os, random, string
from playwright.sync_api import sync_playwright
URL="https://murin-production.up.railway.app/"; OUT="build/probe"; os.makedirs(OUT, exist_ok=True)
def dump(pg, tag, shot=True):
    d = pg.evaluate("""() => {
      const out=[];
      const walk=el=>{for(const n of el.childNodes){ if(n.nodeType===3){const t=n.textContent.trim(); if(t) out.push(t);} else if(n.nodeType===1) walk(n);}};
      walk(document.body);
      const btns=[...document.querySelectorAll('button,[role=button],a')].map(e=>({txt:(e.innerText||'').trim().slice(0,50),aria:e.getAttribute('aria-label')||'',cls:(e.className||'').toString().slice(0,50)}));
      return {texts:out, btns, url:location.href};
    }""")
    json.dump(d, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    if shot: pg.screenshot(path=f"{OUT}/{tag}.png")
    print("==",tag,"texts",len(d['texts']),"url",d['url'])
    print(json.dumps(d['texts'][:200], ensure_ascii=False))
    print("BTNS", json.dumps(d['btns'][:40], ensure_ascii=False))
    return d
user = "yg" + "".join(random.choices(string.digits, k=6))
with sync_playwright() as p:
    b=p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu"])
    ctx=b.new_context(viewport={"width":1400,"height":900})
    pg=ctx.new_page()
    logs=[]
    pg.on("console", lambda m: logs.append(m.type+": "+m.text[:300]))
    pg.goto(URL, wait_until="networkidle", timeout=60000); time.sleep(2)
    pg.fill("input[type=text]", user)
    pg.fill("input[type=password]", "Test123456!")
    pg.screenshot(path=f"{OUT}/03-filled.png")
    pg.get_by_role("button", name="PLAY").click()
    time.sleep(6)
    d = dump(pg, "04-after-play")
    json.dump(logs[-30:], open(f"{OUT}/console.json","w"), ensure_ascii=False, indent=1)
    print("CONSOLE", json.dumps(logs[-10:], ensure_ascii=False))
    ctx.storage_state(path=f"{OUT}/state.json")
    print("USER", user)
    b.close()
