"""Build research/design-sites/vocab.json — the design vocabulary harvested from the 18 sites
(sitemap taxonomies + public facts), plus the few prompts that are shown publicly.
Polite: robots allowed (checked in probe), 1 req/s for page fetches.
"""
import json, os, re, html, time, urllib.request, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "research", "design-sites")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/140.0 SpectraResearchBot/1.0"

def get(u, t=30):
    try:
        return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": UA}), timeout=t).read().decode("utf-8", "ignore")
    except Exception:
        return ""

def locs(u):
    return re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", get(u))

def all_paths(base, max_sub=40):
    L = locs(base + "/sitemap.xml")
    for s in [x for x in L if x.endswith(".xml")][:max_sub]:
        L += locs(s)
    return [re.sub(r"^https?://[^/]+", "", x).rstrip("/") for x in L if not x.endswith(".xml")]

def seg(paths, *prefix):
    n = len(prefix)
    out = []
    for p in paths:
        s = [x for x in p.split("/") if x]
        if len(s) == n + 1 and s[:n] == list(prefix) and not s[n].isdigit():
            out.append(s[n])
    return sorted(set(out))

def human(slug):
    return re.sub(r"\s+", " ", slug.replace("-", " ")).strip()

def text_of(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>", " ", h, flags=re.S | re.I)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h))).strip()

V = {}
E = json.load(open(os.path.join(OUT, "extract.json"), encoding="utf-8"))

# 60fps
p = all_paths("https://60fps.design")
shots = seg(p, "shots")
V["60fps.design"] = {
    "interaction_glossary": [human(x) for x in seg(p, "glossary")],
    "shot_examples": [human(x) for x in shots[:: max(1, len(shots) // 160)]][:160],
    "motion_brands": [human(x) for x in seg(p, "motion")][:120],
    "counts": {"shots": len(shots), "apps": len(seg(p, "apps"))},
}
# footer.design
p = all_paths("https://footer.design")
V["footer.design"] = {"types": [human(x) for x in seg(p, "types")], "styles": [human(x) for x in seg(p, "styles")], "counts": {"sites": len(seg(p, "sites"))}}
# iconly
p = all_paths("https://iconly.design")
V["iconly.design"] = {"categories": [human(x) for x in seg(p, "category")], "colors": seg(p, "color"), "platforms": seg(p, "browse"), "counts": {"icons": len(seg(p, "icons"))}}
# posts.design
p = all_paths("https://posts.design")
V["posts.design"] = {"categories": [human(x) for x in seg(p, "categories")], "subjects": [human(x) for x in seg(p, "subjects")], "trends": [human(x) for x in seg(p, "trends")], "counts": {"brands": len(seg(p, "brands"))}}
# mobbin
p = all_paths("https://mobbin.com", 10)
V["mobbin.com"] = {"ui_glossary": [human(x) for x in seg(p, "glossary")], "research_posts": [human(x) for x in seg(p, "blog")]}
# recent.design
p = all_paths("https://recent.design")
items = [re.sub(r"^[0-9a-z]{7}-", "", x) for x in seg(p, "i")]
V["recent.design"] = {"design_items": [human(x) for x in items[:: max(1, len(items) // 150)]][:150], "counts": {"items": len(items)}}
# wonderlist
p = all_paths("https://wonderlist.design")
V["wonderlist.design"] = {"categories": sorted({human(re.sub(r"-\d+$", "", x)) for x in seg(p, "design")}), "counts": {"designs": len(seg(p, "design"))}}
# paperanimation
p = all_paths("https://paperanimation.ai")
V["paperanimation.ai"] = {"words": [human(x) for x in seg(p, "word")]}
# beui.dev
p = all_paths("https://beui.dev")
V["beui.dev"] = {g: [human(x) for x in seg(p, "components", g)] for g in ("motion", "blocks", "agents")}
V["beui.dev"]["mcp_example_prompt"] = E.get("beui.dev", {}).get("mcp_prompt", [])
# backgrounds.supply
p = all_paths("https://backgrounds.supply")
V["backgrounds.supply"] = {"wallpapers": [human(x) for x in seg(p, "wallpapers")], "gradients": [human(x) for x in seg(p, "gradients")], "tools": [human(x) for x in seg(p, "tools")],
                           "public_prompt_examples": [{"style": "Nocturne", "prompt": "a lone lighthouse on a rocky coast"}]}
# logotouse
p = all_paths("https://logotouse.com")
V["logotouse.com"] = {"logos": [human(x) for x in seg(p, "logo")][:140], "public_prompt_examples": ["A speciality coffee roaster in Lisbon"]}
# modulify
V["modulify.ai"] = {"template_names": E.get("modulify.ai/templates", {}).get("template_names", []),
                    "capabilities": ["Create full pages from a prompt, screenshot, or template", "Create desktop, tablet, and mobile-ready experiences", "Build beyond landing pages: dashboards, forms, CMS pages, and app flows"]}
# landdding (user wrote landddding.com; the live site is landdding.com)
lt = json.load(open(os.path.join(OUT, "landdding-taxonomy.json"), encoding="utf-8"))
def lget(key):
    for k, v in lt.items():
        if f"/{key}/" in k:
            return sorted({x for x in v if not x.isdigit() and x != key})
    return []
V["landdding.com"] = {"categories": [human(x) for x in lget("c")], "colors": lget("color"), "template_categories": [human(x) for x in lget("templates")],
                      "tags": [human(x) for x in lget("tag")][:200], "articles": [human(x) for x in lget("blog")]}
# on.design / motionin.design : public descriptions only
V["on.design"] = {"feeds": ["Popular", "Recent", "Debut", "UI", "Branding", "UX", "Minimal", "Web Design"]}
V["motionin.design"] = {"note": "Section prompts + spec files are a paid product; not collected. Public positioning: premium physics-based, cursor-responsive web sections — copy prompt → paste into AI → ship."}

# fontinlogo: brand → font facts (public), 1 req/s
p = all_paths("https://fontinlogo.com")
facts = []
for slug in seg(p, "logo")[:170]:
    t = text_of(get(f"https://fontinlogo.com/logo/{slug}"))
    m = re.search(r"The (.{2,40}?) logo font is ([A-Z][^.]{2,60})\.", t)
    c = re.search(r"Brand colou?r (#[0-9A-Fa-f]{6})", t)
    ind = re.search(r"Industry ([A-Z][\w &]+?)(?: Brand| Related|$)", t)
    if m:
        facts.append({"brand": m.group(1).strip(), "font": m.group(2).strip(), "color": c.group(1) if c else "", "industry": ind.group(1).strip() if ind else ""})
    time.sleep(1.0)
V["fontinlogo.com"] = {"brand_fonts": facts, "fonts": [human(x) for x in seg(p, "font")], "industries": [human(x) for x in seg(p, "industry")]}

json.dump(V, open(os.path.join(OUT, "vocab.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for k, v in V.items():
    print(k, {kk: (len(vv) if isinstance(vv, (list, dict)) else "…") for kk, vv in v.items()})
