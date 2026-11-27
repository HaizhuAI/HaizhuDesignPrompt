"""Harvest permissively licensed prompt datasets into data/harvest/*.json (same schema as templates).
Sources:
  - f/prompts.chat  prompts.csv  (CC0-1.0)
  - PatrickJS/awesome-cursorrules rules/*/.cursorrules (CC0-1.0)
"""
import csv, io, json, os, re, subprocess, urllib.request, time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "data", "harvest")
os.makedirs(OUT, exist_ok=True)
TOKEN = subprocess.check_output(["gh", "auth", "token"], text=True).strip()
H = {"Authorization": f"Bearer {TOKEN}", "User-Agent": "spectra"}

def fetch(url, api=False):
    for _ in range(4):
        try:
            req = urllib.request.Request(url, headers=H if api else {"User-Agent": "spectra"})
            return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
        except Exception as e:
            err = e; time.sleep(2)
    print("fail", url, err); return ""

KW = [
 ("image", r"image|photo|midjourney|draw|art|paint|illustrat|logo|picture|生图|绘画"),
 ("video", r"video|film|movie|youtube|screenplay|storyboard|tiktok"),
 ("ui", r"\bui\b|ux|design(er)?\b|figma|interface|web design"),
 ("frontend", r"javascript|typescript|react|vue|css|html|frontend|front-end|next\.?js|angular|svelte|web develop"),
 ("backend", r"sql|database|backend|api|server|linux|devops|docker|kubernetes|cloud|python|java\b|golang|rust|regex"),
 ("game", r"game|rpg|dungeon|chess|unity|unreal|godot|player"),
 ("vfx", r"3d|blender|shader|animation|vfx"),
 ("engineering", r"code review|architect|software|engineer|programmer|developer|commit|refactor|debug|git\b|test"),
 ("reverse", r"security|cyber|penetration|hacker|reverse|malware|ctf"),
 ("agent", r"agent|automation|workflow|prompt generator|prompt engineer|mcp"),
 ("data", r"data|statistic|machine learning|\bml\b|\bai\b model|excel|spreadsheet|analy"),
 ("product", r"product|startup|business|marketing|writer|copy|seo|manager|essay|blog|email|resume|interview|teacher|tutor"),
]

def classify(text, default="general"):
    t = text.lower()
    best, bs = default, 0
    for c, p in KW:
        s = len(re.findall(p, t))
        if s > bs: best, bs = c, s
    return best

def harvest_prompts_chat():
    raw = fetch("https://raw.githubusercontent.com/f/prompts.chat/main/prompts.csv")
    csv.field_size_limit(10_000_000)
    rows = list(csv.DictReader(io.StringIO(raw)))
    print("prompts.chat rows", len(rows), rows[0].keys() if rows else None)
    out = []
    for i, r in enumerate(rows, 1):
        act = (r.get("act") or "").strip(); prompt = (r.get("prompt") or "").strip()
        if not act or not prompt or len(prompt) < 40 or len(prompt) > 20000: continue
        dev = str(r.get("for_devs", "")).upper() == "TRUE"
        typ = (r.get("type") or "").upper(); cat = "image" if typ == "IMAGE" else "video" if typ == "VIDEO" else classify(act + " " + prompt[:300], "engineering" if dev else "general")
        out.append({
            "id": f"pc-{i:04d}", "category": cat, "sub": "开发者角色" if dev else "角色扮演",
            "title": act, "title_en": act, "desc": prompt[:90].replace("\n", " ") + ("…" if len(prompt) > 90 else ""),
            "models": ["ChatGPT", "Claude", "Gemini"], "level": "入门", "tags": ["prompts.chat", "角色"] + (["for devs"] if dev else []),
            "prompt": prompt, "vars": [], "tips": "来自 prompts.chat 社区精选（CC0），可直接作为 System Prompt 或首轮消息使用。",
            "source": {"type": "github", "name": "f/prompts.chat", "url": "https://github.com/f/prompts.chat"},
        })
    return out

def harvest_cursorrules():
    tree = json.loads(fetch("https://api.github.com/repos/PatrickJS/awesome-cursorrules/git/trees/main?recursive=1", api=True) or "{}")
    paths = [t["path"] for t in tree.get("tree", []) if t["path"].startswith("rules/") and t["path"].endswith((".cursorrules", ".mdc"))]
    print("cursorrules files", len(paths))
    def get(p):
        return p, fetch("https://raw.githubusercontent.com/PatrickJS/awesome-cursorrules/main/" + urllib.request.quote(p))
    out = []
    with ThreadPoolExecutor(8) as ex:
        for i, (p, body) in enumerate(ex.map(get, paths), 1):
            body = body.strip()
            if len(body) < 80: continue
            slug = p.split("/")[1].rsplit(".", 1)[0]
            name = re.sub(r"-cursorrules-prompt-file|-cursorrules|-prompt-file", "", slug).replace("-", " ").strip().title()
            cat = classify(slug + " " + body[:600], "frontend")
            if cat in ("general", "product", "image", "video"): cat = "frontend"
            out.append({
                "id": f"cr-{i:04d}", "category": cat, "sub": "Cursor Rules",
                "title": f"{name} 项目规则", "title_en": f"{name} .cursorrules",
                "desc": f"{name} 技术栈的 AI 编码规则文件，可用于 .cursorrules / AGENTS.md / CLAUDE.md。",
                "models": ["Cursor", "Claude Code", "Codex", "Windsurf"], "level": "进阶", "tags": ["cursorrules", "AGENTS.md", name.split(" ")[0]],
                "prompt": body[:6000], "vars": [], "tips": "放到项目根目录 .cursorrules 或改名为 AGENTS.md/CLAUDE.md，按团队规范删改。",
                "source": {"type": "github", "name": "PatrickJS/awesome-cursorrules", "url": "https://github.com/PatrickJS/awesome-cursorrules/blob/main/" + p},
            })
    return out

if __name__ == "__main__":
    a = harvest_prompts_chat(); json.dump(a, open(os.path.join(OUT, "prompts-chat.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    b = harvest_cursorrules(); json.dump(b, open(os.path.join(OUT, "cursorrules.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    from collections import Counter
    print("prompts.chat", len(a), Counter(x["category"] for x in a))
    print("cursorrules", len(b), Counter(x["category"] for x in b))
