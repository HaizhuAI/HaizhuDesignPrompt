"""Merge all sources into the static JSON consumed by the website (public/data/*)."""
import json, os, re, glob
from collections import Counter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
D = os.path.join(ROOT, "data")
OUT = os.path.join(ROOT, "public", "data")
os.makedirs(OUT, exist_ok=True)
CATS = ["image", "video", "ui", "frontend", "backend", "game", "vfx", "engineering", "reverse", "agent", "data", "product", "general"]

def load(p):
    with open(p, encoding="utf-8") as f:
        return json.load(f)

def slim(t):
    return {
        "id": t["id"], "c": t["category"], "sub": t.get("sub", ""), "t": t["title"], "te": t.get("title_en", ""),
        "d": t.get("desc", ""), "m": t.get("models", []), "l": t.get("level", "进阶"), "tg": t.get("tags", [])[:6],
        "p": t["prompt"], "v": t.get("vars", []), "tip": t.get("tips", ""),
        "s": t.get("source", {}), **({"img": t["img"]} if t.get("img") else {}),
    }

# ---- curated originals
core = []
for c in CATS:
    p = os.path.join(D, "templates", f"{c}.json")
    if os.path.exists(p):
        core += [slim(t) for t in load(p)]
show = load(os.path.join(D, "showcase.json"))
for t in show:
    t["source"] = {"type": "original", "name": "Spectra Lab · 图例", "url": ""}
core = [slim(t) for t in show] + core

# ---- X posts → templates
ARG = re.compile(r'\{argument name=\\?"([^"\\]+)\\?"(?: default=\\?"([^"\\]*)\\?")?\}')
def conv_x(i, p):
    prompt = p.get("prompt", "") or ""
    vars_, seen = [], set()
    def rep(m):
        name, default = m.group(1), m.group(2) or ""
        key = re.sub(r"[^a-z0-9]+", "_", name.lower().replace("_en", "")).strip("_") or f"v{len(seen)}"
        if key not in seen:
            seen.add(key); vars_.append({"key": key, "label": name.replace("_en", "").replace("_", " "), "default": default})
        return "{{" + key + "}}"
    prompt = ARG.sub(rep, prompt)
    # strip any leftover single-brace placeholders like {ingredientsLeft}
    for m in re.findall(r"(?<!\{)\{([A-Za-z][A-Za-z0-9_]{1,30})\}(?!\})", prompt):
        if m not in seen:
            seen.add(m); vars_.append({"key": m, "label": m, "default": ""})
        prompt = prompt.replace("{" + m + "}", "{{" + m + "}}")
    s = p.get("summary_zh", "")
    title = re.split(r"[，。；、：]", s)[0][:30] or "X 社区提示词"
    return {
        "id": f"x-{i:03d}", "category": p.get("area") if p.get("area") in CATS else "general", "sub": "X 社区",
        "title": title, "title_en": "", "desc": s, "models": [], "level": "进阶",
        "tags": ["X", p.get("author", "")], "prompt": prompt + ("…" if len(prompt) >= 490 else ""), "vars": vars_,
        "tips": "摘录自 X 社区公开帖子，完整版本与效果图请查看原帖。",
        "source": {"type": "x", "name": p.get("author", ""), "url": p.get("url", "")},
    }

posts = load(os.path.join(ROOT, "research", "x-posts.json")) if os.path.exists(os.path.join(ROOT, "research", "x-posts.json")) else []
xt = [slim(conv_x(i, p)) for i, p in enumerate(posts, 1) if (p.get("prompt") or "").strip()]
core += xt

# ---- community harvest
community = []
for f in sorted(glob.glob(os.path.join(D, "harvest", "*.json"))):
    for t in load(f):
        t["prompt"] = t["prompt"][:2400] + ("\n…（已截断，完整内容见来源链接）" if len(t["prompt"]) > 2400 else "")
        community.append(slim(t))

# ---- tutorials
tut = {}
for c in CATS:
    p = os.path.join(D, "tutorials", f"{c}.md")
    if os.path.exists(p):
        tut[c] = open(p, encoding="utf-8").read()

# ---- projects
projects_all = load(os.path.join(D, "projects.json")) if os.path.exists(os.path.join(D, "projects.json")) else []
BLOCK = re.compile(r"jailbreak|l1b3rt4s|liberat|crack|cheat|keygen|bypass|nsfw|porn|stealer|ransom", re.I)
proj = [p for p in projects_all if p.get("stars", 0) >= 80 and not BLOCK.search(p["name"] + " " + (p.get("desc") or ""))]
proj.sort(key=lambda p: -p["stars"])
proj = proj[:3600]
for p in proj:
    p["desc"] = (p.get("desc") or "")[:220]
    p.pop("codeblocks", None)

# ---- signals
sig = [{"u": p["url"], "a": p.get("author", ""), "c": p.get("area", "general"), "s": p.get("summary_zh", ""), "p": (p.get("prompt") or "")[:500], "l": p.get("links", [])[:3]} for p in posts]

def dump(name, obj):
    with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    print(f"{name}: {os.path.getsize(os.path.join(OUT, name)) / 1024:.0f} KB")

dump("library-core.json", core)
dump("library-community.json", community)
dump("tutorials.json", tut)
dump("projects.json", proj)
dump("signals.json", sig)
meta = {
    "templates": len(core) + len(community), "core": len(core), "community": len(community), "x_templates": len(xt),
    "projects_researched": len(projects_all), "projects_indexed": len(proj),
    "posts": len(posts), "cats": len(CATS),
    "by_cat": Counter([t["c"] for t in core + community]),
}
dump("meta.json", meta)
print(json.dumps(meta, ensure_ascii=False))
