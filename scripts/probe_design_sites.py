"""Probe the 18 design resource sites: robots.txt, status, title, meta, prompt-like content, sitemap size.
Writes research/design-sites/probe.json and raw html to research/design-sites/raw/<host>.html
"""
import json, os, re, urllib.request, urllib.robotparser, ssl, time
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "research", "design-sites")
RAW = os.path.join(OUT, "raw")
os.makedirs(RAW, exist_ok=True)
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0 Safari/537.36 SpectraResearchBot/1.0"

SITES = [
 ("https://modulify.ai", "最好用的 vibe coding 工具"),
 ("https://landddding.com", "顶级落地页"),
 ("https://modulify.ai/templates", "免费模板"),
 ("https://motionin.design", "1 条提示词，1 个网站"),
 ("https://iconly.design", "最好的图标"),
 ("https://fontinlogo.com", "品牌使用的字体"),
 ("https://on.design", "设计社区"),
 ("https://godly.website", "获奖网站"),
 ("https://60fps.design", "移动端 UI 动画"),
 ("https://footer.design", "页脚设计灵感"),
 ("https://recent.design", "超高水准的设计"),
 ("https://backgrounds.supply", "背景"),
 ("https://posts.design", "大品牌的帖子"),
 ("https://beui.dev", "带动画的组件"),
 ("https://wonderlist.design", "Figma 设计稿"),
 ("https://mobbin.com", "真实应用界面"),
 ("https://logotouse.com", "高端标志"),
 ("https://paperanimation.ai", "纸张动画"),
]

def get(url, timeout=25):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "text/html,application/xhtml+xml,*/*"})
    try:
        with urllib.request.urlopen(req, timeout=timeout, context=ssl.create_default_context()) as r:
            return r.status, r.geturl(), r.read().decode("utf-8", "ignore")
    except urllib.error.HTTPError as e:
        return e.code, url, ""
    except Exception as e:
        return 0, url, str(e)

def probe(item):
    url, label = item
    host = re.sub(r"^https?://", "", url).replace("/", "_")
    base = re.match(r"https?://[^/]+", url).group(0)
    rp = urllib.robotparser.RobotFileParser()
    st_r, _, robots = get(base + "/robots.txt", 15)
    allowed = True
    if st_r == 200 and robots:
        rp.parse(robots.splitlines()); allowed = rp.can_fetch(UA, url)
    st, final, html = get(url) if allowed else (None, url, "")
    open(os.path.join(RAW, host + ".html"), "w", encoding="utf-8").write(html)
    t = re.search(r"<title[^>]*>(.*?)</title>", html, re.S | re.I)
    d = re.search(r'<meta[^>]+name=["\']description["\'][^>]+content=["\']([^"\']*)', html, re.I) or re.search(r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\']([^"\']*)', html, re.I)
    text = re.sub(r"<script.*?</script>|<style.*?</style>", " ", html, flags=re.S | re.I)
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"\s+", " ", text)
    sm_st, _, sm = get(base + "/sitemap.xml", 15)
    return {
        "url": url, "label": label, "robots": st_r, "allowed": allowed, "status": st, "final": final,
        "title": (t.group(1).strip() if t else "")[:160], "desc": (d.group(1) if d else "")[:300],
        "html_len": len(html), "text_len": len(text), "prompt_hits": len(re.findall(r"prompt", html, re.I)),
        "next_data": "__NEXT_DATA__" in html, "nuxt": "__NUXT__" in html, "framer": "framer" in html.lower(),
        "sitemap_urls": len(re.findall(r"<loc>", sm)) if sm_st == 200 else 0,
        "text_sample": text[:400],
    }

with ThreadPoolExecutor(6) as ex:
    res = list(ex.map(probe, SITES))
json.dump(res, open(os.path.join(OUT, "probe.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
for r in res:
    print(f"{r['url']:34} st={r['status']} robots={r['robots']} ok={r['allowed']} len={r['html_len']} text={r['text_len']} prompt={r['prompt_hits']} sitemap={r['sitemap_urls']} next={r['next_data']} framer={r['framer']} | {r['title'][:60]}")
