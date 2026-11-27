"""Mine GitHub for prompt-library related projects (1000+), classify them, fetch README excerpts.
Outputs:
  research/github-projects.json  (full research dump)
  data/projects.json             (slim list for the website)
"""
import json, os, re, subprocess, sys, time, urllib.request, urllib.parse, base64
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TOKEN = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
H = {"Authorization": f"Bearer {TOKEN}", "Accept": "application/vnd.github+json", "User-Agent": "spectra-miner"}

def get(url, accept=None):
    h = dict(H)
    if accept: h["Accept"] = accept
    for attempt in range(5):
        try:
            req = urllib.request.Request(url, headers=h)
            with urllib.request.urlopen(req, timeout=30) as r:
                return r.status, r.read()
        except urllib.error.HTTPError as e:
            if e.code in (403, 429):
                reset = e.headers.get("x-ratelimit-reset")
                wait = max(5, int(reset) - int(time.time()) + 2) if reset and e.headers.get("x-ratelimit-remaining") == "0" else 20
                print(f"rate limited, sleep {wait}s", flush=True); time.sleep(min(wait, 90)); continue
            if e.code in (404, 451, 422): return e.code, b""
            time.sleep(3)
        except Exception as e:
            print("err", e, flush=True); time.sleep(3)
    return 0, b""

QUERIES = [
 ("prompts in:name,description,topics", "general"),
 ("awesome prompts", "general"), ("prompt engineering", "general"), ("prompt library", "general"),
 ("提示词", "general"), ("prompt template", "general"), ("system prompts", "engineering"),
 ("chatgpt prompts", "general"), ("claude prompts", "general"), ("gemini prompts", "general"),
 ("topic:prompt-engineering", "general"), ("topic:prompts", "general"), ("topic:chatgpt-prompts", "general"),
 ("midjourney prompts", "image"), ("stable diffusion prompts", "image"), ("nano banana", "image"),
 ("gpt-image prompts", "image"), ("flux prompts", "image"), ("comfyui workflow", "image"), ("text to image prompt", "image"),
 ("sora prompts", "video"), ("veo prompts", "video"), ("ai video generation", "video"), ("text to video", "video"),
 ("cursor rules", "frontend"), ("topic:cursor-rules", "frontend"), ("cursorrules", "frontend"), ("v0 prompt", "ui"),
 ("ui design ai", "ui"), ("design system prompt", "ui"), ("screenshot to code", "ui"), ("frontend ai agent", "frontend"),
 ("claude code", "engineering"), ("AGENTS.md", "engineering"), ("CLAUDE.md", "engineering"), ("coding agent", "engineering"),
 ("spec driven development", "engineering"), ("ai code review", "engineering"), ("system design llm", "backend"),
 ("backend llm api", "backend"), ("llm sql", "data"),
 ("game development ai", "game"), ("llm game", "game"), ("unity ai", "game"), ("godot ai", "game"), ("threejs ai", "vfx"),
 ("text to 3d", "vfx"), ("blender ai", "vfx"), ("shader ai", "vfx"), ("motion generation", "vfx"),
 ("reverse engineering llm", "reverse"), ("ghidra llm", "reverse"), ("ida pro ai", "reverse"), ("binary analysis llm", "reverse"),
 ("malware analysis llm", "reverse"), ("ai pentest", "reverse"), ("decompiler llm", "reverse"),
 ("mcp server", "agent"), ("topic:mcp", "agent"), ("ai agent framework", "agent"), ("agent workflow", "agent"), ("awesome mcp", "agent"),
 ("rag", "data"), ("llm evaluation", "data"), ("fine-tuning llm", "data"),
 ("prd ai", "product"), ("ai technical writing", "product"), ("prompt management", "product"),
]

CATS = {
 "image": r"midjourney|stable.?diffusion|\bsd\b|comfy|flux|nano.?banana|gpt-image|dall|text.?to.?image|image gen|生图|绘画|lora|imagen",
 "video": r"sora|veo|kling|runway|video|seedance|wan2|hunyuan.?video|视频",
 "ui": r"\bui\b|ux|design system|figma|v0|lovable|screenshot.?to.?code|界面|设计",
 "frontend": r"cursor|react|vue|next\.?js|tailwind|frontend|front-end|web app|前端|svelte",
 "backend": r"backend|api|microservice|database|server|后端|system design|架构",
 "game": r"game|unity|unreal|godot|游戏|npc",
 "vfx": r"3d|blender|three\.?js|shader|vfx|motion|animation|mesh|nerf|gaussian|特效|动画",
 "engineering": r"claude.?code|agents\.md|claude\.md|codex|coding agent|code review|copilot|spec|system prompt|devin|aider|swe",
 "reverse": r"reverse|ghidra|\bida\b|binary|malware|decompil|pentest|security|ctf|frida|radare|逆向|漏洞",
 "agent": r"\bmcp\b|agent|langgraph|langchain|autogen|crewai|workflow|n8n|dify|智能体",
 "data": r"\brag\b|embedding|vector|eval|fine.?tun|dataset|sql|llm ops|data",
 "product": r"prd|product|writing|docs|documentation|prompt management|marketing|产品|文案",
}

def classify(r, hint):
    text = " ".join([r.get("full_name") or "", r.get("description") or "", " ".join(r.get("topics") or [])]).lower()
    scores = {c: len(re.findall(p, text)) for c, p in CATS.items()}
    best = max(scores, key=scores.get)
    if scores[best] == 0:
        return hint if hint != "general" else "general"
    if hint != "general" and scores.get(hint, 0) > 0:
        return hint
    return best

def search():
    repos = {}
    for q, hint in QUERIES:
        for page in (1, 2, 3):
            url = "https://api.github.com/search/repositories?" + urllib.parse.urlencode({"q": q, "sort": "stars", "order": "desc", "per_page": 100, "page": page})
            st, body = get(url)
            time.sleep(2.2)
            if st != 200: break
            items = json.loads(body).get("items", [])
            for it in items:
                if it.get("fork") or it.get("archived") and it["stargazers_count"] < 200: continue
                k = it["full_name"].lower()
                if k not in repos:
                    repos[k] = {
                        "name": it["full_name"], "url": it["html_url"], "desc": (it.get("description") or "")[:300],
                        "stars": it["stargazers_count"], "forks": it["forks_count"], "lang": it.get("language") or "",
                        "topics": it.get("topics") or [], "license": (it.get("license") or {}).get("spdx_id") or "",
                        "updated": (it.get("pushed_at") or "")[:10], "queries": [q], "hint": hint,
                    }
                else:
                    repos[k]["queries"].append(q)
            print(f"{q!r} p{page}: +{len(items)} total={len(repos)}", flush=True)
            if len(items) < 100: break
    return repos

def readme_excerpt(name):
    st, body = get(f"https://api.github.com/repos/{name}/readme", accept="application/vnd.github.raw")
    if st != 200: return {"excerpt": "", "codeblocks": 0, "len": 0}
    t = body.decode("utf-8", "ignore")
    codeblocks = t.count("```") // 2
    clean = re.sub(r"```.*?```", " ", t, flags=re.S)
    clean = re.sub(r"<[^>]+>", " ", clean)
    clean = re.sub(r"!\[[^\]]*\]\([^)]*\)", " ", clean)
    clean = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", clean)
    lines = [l.strip() for l in clean.splitlines() if l.strip() and not l.strip().startswith(("#", "|", "-", "*", ">", "[", "!")) and len(l.strip()) > 40]
    return {"excerpt": " ".join(lines)[:500], "codeblocks": codeblocks, "len": len(t)}

if __name__ == "__main__":
    repos = search()
    allr = sorted(repos.values(), key=lambda r: -r["stars"])
    for r in allr:
        r["cat"] = classify(r, r["hint"])
    print("unique repos:", len(allr), flush=True)
    top = allr[:1200]
    with ThreadPoolExecutor(8) as ex:
        for r, ex_ in zip(top, ex.map(lambda r: readme_excerpt(r["name"]), top)):
            r.update(ex_)
    os.makedirs(os.path.join(ROOT, "research"), exist_ok=True)
    json.dump(allr, open(os.path.join(ROOT, "research", "github-projects.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    slim = [{k: r.get(k) for k in ("name", "url", "desc", "stars", "lang", "topics", "license", "updated", "cat", "codeblocks")} for r in allr]
    for s in slim: s["topics"] = s["topics"][:6]
    json.dump(slim, open(os.path.join(ROOT, "data", "projects.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print("done", len(slim), flush=True)
