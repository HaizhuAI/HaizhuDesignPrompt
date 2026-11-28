"""Re-harvest fontinlogo brand → font facts with a more tolerant parser, and patch vocab.json."""
import json, os, re, html, time, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VP = os.path.join(ROOT, "research", "design-sites", "vocab.json")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0 SpectraResearchBot/1.0"
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=30).read().decode("utf-8", "ignore")
def text_of(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>", " ", h, flags=re.S | re.I)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()
locs = []
for s in re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", get("https://fontinlogo.com/sitemap.xml")):
    locs += re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", get(s)) if s.endswith(".xml") else [s]
slugs = sorted({l.rstrip("/").split("/")[-1] for l in locs if "/logo/" in l})
facts = []
for slug in slugs[:170]:
    try:
        t = text_of(get(f"https://fontinlogo.com/logo/{slug}"))
    except Exception:
        continue
    m = re.search(r"The (.{2,40}?) logo font is ([A-Z][^.]{2,60}?)\.", t) or re.search(r"is ([A-Z][\w\- ]{2,40}?) - Get The Font", t)
    b = re.search(r"^(.{2,40}?) Font Font is", t)
    if not m: continue
    brand = m.group(1) if m.re.groups == 2 else (b.group(1) if b else slug.replace("-", " ").title())
    font = m.group(2) if m.re.groups == 2 else m.group(1)
    c = re.search(r"Brand colou?r (#[0-9A-Fa-f]{6})", t)
    ind = re.search(r"Industry ([A-Z][\w &]+?) (?:Brand colou?r|Related)", t)
    facts.append({"brand": brand.strip(), "font": font.strip(), "color": c.group(1) if c else "", "industry": ind.group(1).strip() if ind else ""})
    time.sleep(1.0)
V = json.load(open(VP, encoding="utf-8"))
V["fontinlogo.com"]["brand_fonts"] = facts
json.dump(V, open(VP, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("brand fonts:", len(facts)); print(facts[:8])
