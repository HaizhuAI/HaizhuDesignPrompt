"""Second pass: extract public prompts + taxonomy from the 18 design sites (robots-respecting, polite).
Output: research/design-sites/extract.json
"""
import json, os, re, html, time, urllib.request, ssl, collections
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "research", "design-sites")
RAW = os.path.join(OUT, "raw")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 SpectraResearchBot/1.0"

def get(url, timeout=25):
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=timeout, context=ssl.create_default_context()) as r:
            return r.read().decode("utf-8", "ignore")
    except Exception as e:
        return ""

def text_of(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>|<svg.*?</svg>", " ", h, flags=re.S | re.I)
    h = re.sub(r"<[^>]+>", " ", h)
    return re.sub(r"\s+", " ", html.unescape(h)).strip()

def raw(host):
    p = os.path.join(RAW, host + ".html")
    return open(p, encoding="utf-8").read() if os.path.exists(p) else ""

def sitemap_paths(base, limit_sub=6):
    xml = get(base + "/sitemap.xml")
    locs = re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", xml)
    # sitemap index → fetch a few children
    subs = [l for l in locs if l.endswith(".xml")]
    for s in subs[:limit_sub]:
        locs += re.findall(r"<loc>\s*([^<\s]+)\s*</loc>", get(s))
    paths = [re.sub(r"^https?://[^/]+", "", l) for l in locs if not l.endswith(".xml")]
    return sorted(set(paths))

def group_paths(paths, depth=1, top=25):
    c = collections.Counter()
    for p in paths:
        seg = [s for s in p.split("/") if s]
        if len(seg) > depth:
            c["/".join(seg[:depth])] += 1
    return c.most_common(top)

def slugs_under(paths, prefix, n=80):
    out = []
    for p in paths:
        seg = [s for s in p.split("/") if s]
        if len(seg) >= 2 and seg[0] == prefix:
            out.append(seg[1])
    return sorted(set(out))[:n]

R = {}

# --- modulify.ai : homepage example prompts + templates names
h = raw("modulify.ai")
t = text_of(h)
R["modulify.ai"] = {
    "examples": sorted(set(re.findall(r'(?:Build|Create|Make|Design)\s[^.<>"]{20,140}', t)))[:30],
    "sitemap_groups": group_paths(sitemap_paths("https://modulify.ai")),
}
ht = raw("modulify.ai_templates")
names = re.findall(r'<h[23][^>]*>([^<]{3,60})</h[23]>', ht)
R["modulify.ai/templates"] = {"template_names": sorted(set(n.strip() for n in names))[:120]}

# --- motionin.design : public section names + descriptions (prompts themselves are paid → not collected)
h = raw("motionin.design")
secs = re.findall(r"<h3[^>]*>(.*?)</h3>\s*(?:<[^>]+>\s*)*<p[^>]*>(.*?)</p>", h, re.S)
R["motionin.design"] = {
    "sections": [{"name": text_of(a)[:80], "desc": text_of(b)[:300]} for a, b in secs][:80],
    "note": "Full prompts/spec files are a paid product; only public section names/descriptions were used as inspiration.",
}

# --- backgrounds.supply : public composer examples "Style X Prompt: Y"
t = text_of(raw("backgrounds.supply"))
pairs = re.findall(r"Style ([A-Z][\w\- ]{2,24}?) Prompt: ([^.]{8,160}?)(?= \1|\s+[A-Z][a-z]+ [a-z]| 16:9| 9:16| 1:1| 4:3|$)", t)
alts = re.findall(r'Background generated in the ([\w\- ]+?) style from the prompt: ([^"]{6,200})"', raw("backgrounds.supply"))
R["backgrounds.supply"] = {
    "examples": sorted({(a.strip(), b.strip()) for a, b in pairs + alts}),
    "styles": sorted(set(re.findall(r'"name":"([A-Z][\w ]{2,24})","slug"', raw("backgrounds.supply"))))[:60],
    "sitemap_groups": group_paths(sitemap_paths("https://backgrounds.supply")),
}

# --- beui.dev : component catalog (open-source) + MCP example prompt
paths = sitemap_paths("https://beui.dev")
R["beui.dev"] = {
    "groups": group_paths(paths, 2, 40),
    "components": slugs_under([p.replace("/components/", "/c/", 1) for p in paths], "c", 200),
    "mcp_prompt": re.findall(r'prompt:"([^"]{6,120})"', raw("beui.dev"))[:5],
}

# --- logotouse.com : example generator prompts shown on the page
t = text_of(raw("logotouse.com"))
R["logotouse.com"] = {
    "examples": sorted(set(re.findall(r"\b(?:A|An) [a-z][a-z \-]{6,60} (?:in|for|from|based in) [A-Z][\w ]{2,24}", t)))[:30],
    "sitemap_groups": group_paths(sitemap_paths("https://logotouse.com")),
}

# --- taxonomy-only sites (gallery / inspiration) : sitemap groups + slugs
for host, base in [("60fps.design", "https://60fps.design"), ("footer.design", "https://footer.design"),
                   ("iconly.design", "https://iconly.design"), ("posts.design", "https://posts.design"),
                   ("on.design", "https://on.design"), ("recent.design", "https://recent.design"),
                   ("wonderlist.design", "https://wonderlist.design"), ("paperanimation.ai", "https://paperanimation.ai"),
                   ("mobbin.com", "https://mobbin.com"), ("fontinlogo.com", "https://fontinlogo.com")]:
    p = sitemap_paths(base)
    grp = group_paths(p, 1, 30)
    R[host] = {"paths_total": len(p), "groups": grp,
               "slugs": {g: slugs_under(p, g, 120) for g, _ in grp[:6]},
               "page_text_sample": text_of(raw(host))[:1200]}
    time.sleep(0.5)

# --- fontinlogo : brand → font facts from a polite sample of brand pages
brands = R["fontinlogo.com"]["slugs"]
first = next(iter(brands.values()), [])
facts = []
group = next(iter(brands.keys()), "")
for slug in first[:60]:
    pg = get(f"https://fontinlogo.com/{group}/{slug}")
    tt = text_of(pg)
    m = re.search(r"(?:font|typeface)[^.]{0,40}?(?:is|called|named)\s+([A-Z][\w\-]+(?: [A-Z0-9][\w\-]+){0,3})", tt)
    title = re.search(r"<title[^>]*>(.*?)</title>", pg, re.S)
    facts.append({"slug": slug, "title": text_of(title.group(1)) if title else "", "font": m.group(1) if m else ""})
    time.sleep(1.0)
R["fontinlogo.com"]["brand_fonts"] = facts

json.dump(R, open(os.path.join(OUT, "extract.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for k, v in R.items():
    print(k, {kk: (len(vv) if isinstance(vv, (list, dict)) else vv) for kk, vv in v.items() if kk != "page_text_sample"})
