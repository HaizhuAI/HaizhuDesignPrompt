"""Generate research/REPORT.md from the mined GitHub data and the X posts."""
import json, os
from collections import Counter, defaultdict
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
R = os.path.join(ROOT, "research")
import re
BLOCK = re.compile(r"jailbreak|l1b3rt4s|liberat|crack|cheat|keygen|bypass|nsfw|porn|stealer|ransom", re.I)
repos = [r for r in json.load(open(os.path.join(R, "github-projects.json"), encoding="utf-8")) if not BLOCK.search(r["name"] + " " + (r.get("desc") or ""))]
posts = json.load(open(os.path.join(R, "x-posts.json"), encoding="utf-8"))
meta = json.load(open(os.path.join(ROOT, "public", "data", "meta.json"), encoding="utf-8"))
ZH = {"image": "图像创作", "video": "视频创作", "ui": "UI/UX 设计", "frontend": "前端工程", "backend": "后端与架构", "game": "游戏开发", "vfx": "3D·动作·特效", "engineering": "大型工程", "reverse": "逆向工程", "agent": "Agent·MCP", "data": "数据与AI工程", "product": "产品与文档", "general": "通用/提示词综合"}

deep = [r for r in repos if r.get("excerpt") is not None and "len" in r]
by = defaultdict(list)
for r in repos: by[r["cat"]].append(r)
L = []
L.append("# 调研报告 · Research Report\n")
L.append("> 由 `scripts/mine_github.py` + `scripts/extract_x.py` 自动采集，`scripts/report.py` 生成。\n")
L.append("## 总览\n")
L.append("| 指标 | 数值 |\n| --- | --- |")
L.append(f"| GitHub 检索关键词 / Topic | {len(set(q for r in repos for q in r['queries']))} 组 |")
L.append(f"| 去重后调研仓库 | **{len(repos):,}** |")
L.append(f"| README 深度读取（Top 1200） | **{sum(1 for r in deep if r.get('len'))}** 个，共 {sum(r.get('codeblocks', 0) for r in deep):,} 个代码/提示词块 |")
L.append(f"| 站点星图收录（≥80★） | {meta['projects_indexed']:,} |")
L.append(f"| X 社区帖子 | **{len(posts)}** 篇（含提示词正文 {sum(1 for p in posts if p.get('prompt'))} 篇） |")
dz_n = meta.get("design_templates", 0)
ds_n = meta.get("design_sites", 0)
cc_n = meta.get("creative_cases", 0)
ill_n = meta.get("illustrated", 0)
orig_n = meta["core"] - meta["x_templates"] - dz_n
L.append(f"| 创意生图双语图鉴 | **{cc_n}** 套完整双语创意生图案例（全库配图案例共 **{ill_n}** 套，均附实生成参考图） |")
L.append(f"| AI 设计资源站调研 | **{ds_n}** 个站点 → 沉淀 **{dz_n}** 条专项模板 + 完整设计词汇/字体库 |")
L.append(f"| 沉淀提示词模板 | **{meta['templates']:,}** 条（创意双语图鉴 {cc_n} · 原创精编与图例 {orig_n - cc_n} · 设计站衍生 {dz_n} · X 社区 {meta['x_templates']} · GitHub 开源 {meta['community']:,}） |\n")
L.append("## 领域分布\n")
L.append("| 领域 | 仓库数 | Star 总和 | 代表项目 |\n| --- | ---: | ---: | --- |")
for c, lst in sorted(by.items(), key=lambda kv: -len(kv[1])):
    lst.sort(key=lambda r: -r["stars"])
    top = "、".join(f"[{r['name']}]({r['url']})" for r in lst[:3])
    L.append(f"| {ZH.get(c, c)} | {len(lst):,} | {sum(r['stars'] for r in lst):,} | {top} |")
L.append("\n## 语言分布（Top 12）\n")
L.append("| 语言 | 仓库数 |\n| --- | ---: |")
for l, n in Counter(r["lang"] for r in repos if r["lang"]).most_common(12):
    L.append(f"| {l} | {n:,} |")
L.append("\n## 各领域 Top 15 仓库\n")
for c, lst in sorted(by.items(), key=lambda kv: -len(kv[1])):
    L.append(f"### {ZH.get(c, c)}\n")
    L.append("| # | 仓库 | ★ | 语言 | 简介 |\n| ---: | --- | ---: | --- | --- |")
    for i, r in enumerate(lst[:15], 1):
        d = (r["desc"] or "").replace("|", "\\|").replace("\n", " ")[:110]
        L.append(f"| {i} | [{r['name']}]({r['url']}) | {r['stars']:,} | {r['lang'] or '—'} | {d} |")
    L.append("")
design_p = os.path.join(ROOT, "public", "data", "design.json")
if os.path.exists(design_p):
    ds = json.load(open(design_p, encoding="utf-8"))
    L.append("\n## AI 设计资源站调研（18 站）\n")
    L.append("| # | 站点 | 分类 | 定位 | 采集词汇/事实 | 沉淀模板 |\n| ---: | --- | --- | --- | --- | ---: |")
    for i, s in enumerate(ds, 1):
        vc = "、".join(f"{k}({len(v)})" for k, v in (s.get("vocab") or {}).items()) or "公开说明/付费边界"
        L.append(f"| {i} | [{s['name']}]({s['url']}) | {s['kind']} | {s['tagline']} | {vc} | {s.get('templates', 0)} |")
    L.append("\n> 说明：仅在遵守 `robots.txt` 前提下采集公开页面元数据、分类体系、公开示例提示词与公开字体事实；`motionin.design` 等付费提示词内容不予抓取，仅学习其「Prompt + Spec File」工程方法并编写原创模板。`landddding.com` 经核实实际可访问域名为 `landdding.com`。\n")
L.append("## X 社区帖子索引\n")
L.append("| # | 作者 | 领域 | 摘要 | 链接 |\n| ---: | --- | --- | --- | --- |")
for i, p in enumerate(posts, 1):
    L.append(f"| {i} | {p.get('author','')} | {ZH.get(p.get('area'), p.get('area'))} | {p.get('summary_zh','').replace('|','/')} | [原帖]({p['url']}) |")
L.append("\n> 说明：X 帖子通过网页检索与公开提示词合集（如 awesome-nano-banana-pro-prompts 等）中引用的原帖链接收集，均保留作者与原帖链接；如需移除请提 Issue。")
open(os.path.join(R, "REPORT.md"), "w", encoding="utf-8").write("\n".join(L))
print("ok", len(L))
