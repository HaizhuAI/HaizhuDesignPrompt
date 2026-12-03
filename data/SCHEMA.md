# Template data schema

Each category file `data/templates/<category>.json` is a JSON array of template objects:

```json
{
  "id": "image-001",                 // <category>-<3 digit index>, unique
  "category": "image",               // one of the category ids below
  "sub": "人像摄影",                  // Chinese sub-category label (3-6 chars)
  "title": "电影感环境人像",           // Chinese title
  "title_en": "Cinematic Environmental Portrait",
  "desc": "一句话说明用途与效果（中文，<= 60 字）",
  "models": ["Midjourney v7", "GPT-Image", "Nano Banana Pro"],   // target models/tools
  "level": "入门" | "进阶" | "专家",
  "tags": ["人像", "光影", "35mm"],
  "prompt": "The full prompt template. Use {{variable_name}} placeholders for every user-replaceable part.",
  "prompt_en": "(optional) Full English counterpart prompt for bilingual image/video templates.",
  "img": "(optional) Image basename in public/images/<img >.webp without extension.",
  "aspect": "(optional) Reference image aspect ratio, e.g. 3:4, 16:9, 4:3, 1:1, 2:3.",
  "vars": [ { "key": "variable_name", "label": "中文标签", "default": "a sensible default value" } ],
  "tips": "使用技巧/参数建议/常见坑（中文，1-3 句）",
  "source": { "type": "original" | "x" | "github", "name": "作者或仓库", "url": "https://..." }
}
```

Rules
- `prompt` must be directly usable after filling variables. Text/coding prompts should be structured with clear sections (e.g. `# Role`, `# Context`, `# Task`, `# Constraints`, `# Output Format`) and may be in Chinese or English (choose what works best for the target model; image/video prompts are usually English).
- Every `{{key}}` in `prompt` must appear in `vars`, and vice-versa.
- Valid JSON only (UTF-8, no comments, no trailing commas).

Category ids
| id | 中文 |
| --- | --- |
| image | 图像创作 |
| video | 视频创作 |
| ui | UI/UX 设计 |
| frontend | 前端工程 |
| backend | 后端与架构 |
| game | 游戏开发 |
| vfx | 3D·动作·特效 |
| engineering | 大型工程 |
| reverse | 逆向工程 |
| agent | Agent·MCP·工作流 |
| data | 数据与AI工程 |
| product | 产品与文档 |
