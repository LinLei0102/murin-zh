import sys, json, time
from playwright.sync_api import sync_playwright

URL = "https://murin-production.up.railway.app/"
OUT = "build/probe"
import os
os.makedirs(OUT, exist_ok=True)

def dump(page, tag):
    data = page.evaluate("""() => {
      const texts = [];
      const walk = (el) => {
        for (const n of el.childNodes) {
          if (n.nodeType === 3) { const t = n.textContent.trim(); if (t) texts.push(t); }
          else if (n.nodeType === 1) walk(n);
        }
      };
      walk(document.body);
      const attrs = [];
      for (const el of document.querySelectorAll('*')) {
        for (const a of ['title','placeholder','aria-label','alt']) {
          const v = el.getAttribute(a); if (v && v.trim()) attrs.push(a + '=' + v.trim());
        }
      }
      return { texts, attrs, html: document.body.innerHTML.length };
    }""")
    json.dump(data, open(f"{OUT}/{tag}.json","w"), ensure_ascii=False, indent=1)
    print(tag, "texts:", len(data['texts']), "attrs:", len(data['attrs']))
    return data

with sync_playwright() as p:
    b = p.chromium.launch(channel="msedge", headless=True, args=["--disable-gpu","--window-size=1400,900"])
    pg = b.new_page(viewport={"width":1400,"height":900})
    logs = []
    pg.on("console", lambda m: logs.append(m.type + ": " + m.text[:200]))
    pg.goto(URL, wait_until="networkidle", timeout=60000)
    time.sleep(3)
    d = dump(pg, "landing")
    pg.screenshot(path=f"{OUT}/landing.png", full_page=False)
    print(json.dumps(d['texts'][:80], ensure_ascii=False))
    print("ATTRS", json.dumps(d['attrs'][:40], ensure_ascii=False))
    json.dump(logs, open(f"{OUT}/console.json","w"), ensure_ascii=False, indent=1)
    b.close()
