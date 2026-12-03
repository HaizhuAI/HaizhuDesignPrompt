<div align="center">

<img src="docs/screenshots/01-hero.png" alt="SPECTRA 提示词光谱馆" width="100%" />

# SPECTRA · 提示词光谱馆

**一句提示词，折射整片创作光谱。**

面向开发者的 AI 开发与创作提示词模板库：图像、视频、UI/UX、前端、后端架构、游戏、3D·动作·特效、大型工程、逆向工程、Agent·MCP、数据与 AI 工程、产品文档，共 13 个领域。

[![Pages](https://img.shields.io/badge/在线访问-GitHub%20Pages-7a5cff?style=flat-square)](https://haizhuai.github.io/HaizhuDesignPrompt/)
![templates](https://img.shields.io/badge/提示词模板-3,854-ff4d6d?style=flat-square)
![illustrated](https://img.shields.io/badge/实拍图例案例-48-3df2a0?style=flat-square)
![design-sites](https://img.shields.io/badge/AI%20设计站-18-ffc93d?style=flat-square)
![repos](https://img.shields.io/badge/调研仓库-15,745-3df27a?style=flat-square)
![x](https://img.shields.io/badge/X%20社区帖子-127-ffffff?style=flat-square)
![license](https://img.shields.io/badge/license-MIT-3dc2ff?style=flat-square)

🌐 **在线体验：<https://haizhuai.github.io/HaizhuDesignPrompt/>**

</div>

---

## ✨ 这是什么

SPECTRA 用「棱镜色散」做核心隐喻：一束白光（一句提示词）射进棱镜，被拆成角色、上下文、任务、约束、格式、示例六种光，再折射成 13 个创作领域的光束。网站是一个**沉浸式、可交互的提示词工作台**，不只是一份静态清单：

| 模块 | 说明 |
| --- | --- |
| 🔺 **棱镜 Hero** | Canvas 实时渲染：提示词字符组成的光束射入玻璃棱镜，色散成 13 条领域光线。移动鼠标可以改变色散角，点击光束直接进入对应领域 |
| 🧬 **提示词解剖** | 滚动时固定画面，按「角色 → 上下文 → 任务 → 约束 → 输出格式 → 示例」的顺序依次点亮一段真实提示词 |
| 🌈 **十三束光** | 13 个领域卡片，每张配图都由 AI 生成，鼠标悬停有跟随光斑 |
| 📚 **模板库 + 双语调制台** | 3,854 条模板，支持中英文全文搜索（含 `site:` 按来源精确筛选）、领域/来源/难度以及「只看带参考图例」筛选。点开进入「调制台」：支持 **中文成品 ⇄ English Prompt** 实时切换、按语言联动 `{{变量}}` 实时填充、生图快速附加参数（`--ar` 画幅 / 原生质感去磨皮 / 胶片颗粒）与高清参考图点击放大灯箱 |
| 🖼 **实拍图例画廊（48 组）** | 按自然画幅展示的瀑布流视觉灵感墙，分类筛选写实人像、脑洞创意、商业电商、国风动漫、3D 潮玩、平面 UI、电影空间与跨领域图例。每张参考图均由对应提示词实际生成，点开即得完整双语提示词 |
| 🎓 **开发教程** | 12 篇领域教程，包含核心心法、通用结构公式、推荐工作流、进阶技巧、常见坑和推荐开源项目 |
| 📡 **X 社区信号** | 127 篇 X 帖子，附作者、领域、摘要、提示词摘录和原帖链接 |
| 🌌 **开源项目星图** | 15,745 个调研仓库中收录 3,600 个精选（≥80★）。星图里角度代表领域，半径代表 Star 数（取对数）；支持悬停预览、点击跳转，并附领域和语言分布统计 |
| 🧭 **设计雷达（18 站）** | 汇总 18 个高频 AI 设计灵感与工具站（Modulify、Landdding、Motion、Iconly、Font In Logo、60fps、Footer、Backgrounds Supply、posts.design、beUI、Mobbin、Logo To Use、Paper Animation 等），展示采集的设计词汇/品牌字体/交互术语（点击即复制）与 90 条专项衍生提示词模板 |
| ⌨️ **命令面板** | `Ctrl/⌘ + K` 全局搜索模板、设计雷达站点、领域和项目；`/` 快速定位到搜索框 |
| 🎚 **动效开关** | 默认开启全部动效；导航栏右上角的波形按钮可以一键切换为低动效模式（设置会记住） |

## 📸 页面截图

| 棱镜 Hero | 提示词解剖 |
| --- | --- |
| ![hero](docs/screenshots/01-hero.png) | ![anatomy](docs/screenshots/02-anatomy.png) |
| **十三束光** | **模板库** |
| ![spectrum](docs/screenshots/03-spectrum.png) | ![library](docs/screenshots/04-library.png) |
| **双语调制台（带参考原图与调参）** | **全文搜索（示例：Ghidra）** |
| ![composer](docs/screenshots/05-composer.png) | ![search](docs/screenshots/06-search.png) |
| **实拍图例画廊（48 组瀑布流）** | **开发教程** |
| ![gallery](docs/screenshots/07-gallery.png) | ![academy](docs/screenshots/08-academy.png) |
| **X 社区信号** | **开源项目星图** |
| ![signals](docs/screenshots/09-signals.png) | ![observatory](docs/screenshots/10-observatory.png) |
| **设计雷达（18 个 AI 设计站）** | **设计站专项模板（90 条）** |
| ![radar](docs/screenshots/14-radar.png) | ![design-templates](docs/screenshots/15-design-templates.png) |
| **命令面板** | **移动端** |
| ![palette](docs/screenshots/11-palette.png) | <img src="docs/screenshots/12-mobile-hero.png" width="48%"/> <img src="docs/screenshots/13-mobile-library.png" width="48%"/> |

## 📊 数据规模（v2.0）

| 来源 | 数量 | 说明 |
| --- | ---: | --- |
| 创意生图双语图鉴 | 36 | 写实人像、脑洞创意、商业电商、国风动漫、3D 潮玩、平面 UI、电影空间七大方向；每条含 250–380 字原生中文实拍级成品提示词 + 完整英文 Prompt + 实生成参考案例图 |
| 跨领域图例模板 | 12 | 图像、视频、UI、游戏类跨领域提示词与图例（全库带完整参考图的实战案例共 **48** 套） |
| 原创精编模板 | 288 | 12 个领域 × 24 条，结构化写法（Role / Context / Task / Constraints / Output Format），每条带 2–5 个变量 |
| AI 设计站衍生模板 | 90 | 围绕 18 个高频 AI 设计站（5 条/站），融合公开示例、142 条大牌字体事实、交互术语与组件分类改写 |
| X 社区模板 | 121 | 从 127 篇 X 帖子中提取，`{argument}` 语法统一转换为 `{{变量}}` |
| GitHub 开源模板 | 3,307 | [f/prompts.chat](https://github.com/f/prompts.chat)（CC0）3,050 条 + [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules)（CC0）257 条 |
| GitHub 项目调研 | 15,745 | 68 组关键词/Topic 检索去重；深度读取了 Top 1,200 个仓库的 README（共 13,286 个代码/提示词块） |
| 教程 | 12 篇 | 每个领域一篇 |
| AI 生成配图 | 61 张 | 由 Gemini 图像模型（Nano Banana 系列）按库内提示词实际生成（含 48 套参考案例图 + 13 张领域封面/主视觉） |

完整调研报告见 [research/REPORT.md](research/REPORT.md)，包含领域分布、语言分布、各领域 Top 15 仓库和 X 帖子索引。

## 🗂 目录结构

```
HaizhuDesignPrompt/
├── index.html                # 页面骨架
├── src/
│   ├── main.js               # 交互：模板库 / 调制台 / 画廊 / 教程 / 信号 / 星图 / 命令面板
│   ├── prism.js              # Canvas 棱镜色散 Hero
│   ├── starmap.js            # Canvas 开源项目星图
│   ├── cats.js               # 13 个领域的配置（颜色、文案）
│   └── styles.css            # 视觉系统
├── data/
│   ├── SCHEMA.md             # 模板数据规范（贡献前必读）
│   ├── templates/*.json      # 原创模板（12 个领域）
│   ├── design/               # 18 个 AI 设计站卡片数据与 90 条专项模板
│   ├── tutorials/*.md        # 领域教程
│   ├── creative-cases.json   # 36 套双语创意生图实战案例（含原生中文 + 英文提示词）
│   ├── showcase.json         # 12 套跨领域图例模板
│   └── harvest/*.json        # 开源数据集采集结果
├── research/
│   ├── REPORT.md             # 调研报告（含 GitHub / X / 18 个设计站）
│   ├── design-sites/         # 18 个 AI 设计站的公开探测与词汇采集
│   ├── github-projects.json  # 15,745 个仓库的原始调研数据
│   └── x-posts.json          # X 社区帖子
├── scripts/
│   ├── mine_github.py        # GitHub 项目检索 + README 深度读取
│   ├── harvest.py            # 采集开源提示词数据集
│   ├── extract_x.py          # 整理 X 帖子
│   ├── build_data.py         # 合并生成 public/data/*.json
│   ├── optimize_images.py    # 配图转 WebP
│   ├── report.py             # 生成调研报告
│   └── screenshots.mjs       # 自动截图（puppeteer-core）
├── public/
│   ├── data/                 # 网站读取的数据
│   └── images/               # AI 生成配图（WebP）
└── .github/workflows/pages.yml   # 自动部署到 GitHub Pages
```

## 🚀 本地运行

```bash
git clone https://github.com/HaizhuAI/HaizhuDesignPrompt.git
cd HaizhuDesignPrompt
npm install
npm run dev          # http://localhost:5178
npm run build        # 输出到 dist/
```

重新采集或重建数据（需要 Python 3.10+，GitHub 采集还需要已登录的 `gh` CLI）：

```bash
npm run mine         # 检索 GitHub 项目并深度读取 README（耗时约 20–30 分钟）
npm run harvest      # 采集 prompts.chat 与 awesome-cursorrules
npm run data         # 合并生成 public/data/*.json
python scripts/report.py
```

## 🤝 贡献模板

1. 阅读 [data/SCHEMA.md](data/SCHEMA.md)，在对应的 `data/templates/<领域>.json` 中追加模板。
2. `prompt` 里所有可替换的部分都写成 `{{key}}`，并在 `vars` 中声明 `label` 和 `default`。
3. 运行 `npm run data && npm run dev` 本地预览，确认无误后提交 PR。
4. 也可以在 Issues 中投稿你在 X 或 GitHub 发现的优质提示词（请附原链接）。

## ⚖️ 来源与许可

- 本仓库的代码和原创模板（`data/creative-cases.json`、`data/templates`、`data/design`、`data/tutorials`、`data/showcase.json`）采用 **MIT** 协议。
- 18 个 AI 设计资源站仅在遵守 `robots.txt` 前提下抓取公开页面元数据、分类体系、公开示例提示词与品牌字体事实；付费内容（如 `motionin.design` 的付费提示词）未作抓取，仅学习其方法论编写原创模板并保留出处链接。
- `prompts.chat` 和 `awesome-cursorrules` 的数据遵循原仓库的 **CC0-1.0** 协议，模板中保留了来源链接。
- X 社区内容仅作摘录和索引，版权归原作者所有，每条都附有原帖链接；如需移除请提 Issue。
- 「逆向工程」类模板只面向**合法授权**的场景：分析自有软件、在沙箱中分析恶意样本、互操作性研究、固件审计和 CTF。每条模板的约束里都写明了授权要求，不提供破解、外挂或盗号相关内容。
- 网站配图由 AI 生成，生成用的提示词就收录在库中。

## 🗺 路线图

- [ ] 模板在线投稿与社区评分
- [ ] 提示词版本对比与 A/B 结果画廊
- [ ] 一键把提示词发送到常用模型的 Playground
- [ ] 英文界面
- [ ] 补充更多领域：音频/音乐、硬件/嵌入式、安全合规

<div align="center"><sub>Built with Vite · GSAP · Lenis · Canvas 2D — Spectra Lab © 2026</sub></div>
