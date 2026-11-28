import json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = json.load(open(os.path.join(ROOT, "research/design-sites/extract.json"), encoding="utf-8"))
L = []
for k, v in R.items():
    L.append("##### " + k)
    for kk, vv in v.items():
        if kk == "page_text_sample":
            L.append("  text: " + vv[:300]); continue
        if kk == "slugs":
            for g, s in vv.items():
                L.append("  slugs[%s] %d: %s" % (g, len(s), ", ".join(s[:30])[:400]))
            continue
        if kk == "brand_fonts":
            L.append("  fonts: " + "; ".join("%s=%s|%s" % (x["slug"], x["font"], x["title"][:50]) for x in vv[:25])[:1500]); continue
        L.append("  %s : %s" % (kk, str(vv)[:600]))
open(os.path.join(ROOT, "research/design-sites/summary.txt"), "w", encoding="utf-8").write("\n".join(L))
print("\n".join(L))
