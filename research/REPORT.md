# 调研报告 · Research Report

> 由 `scripts/mine_github.py` + `scripts/extract_x.py` 自动采集，`scripts/report.py` 生成。

## 总览

| 指标 | 数值 |
| --- | --- |
| GitHub 检索关键词 / Topic | 68 组 |
| 去重后调研仓库 | **15,579** |
| README 深度读取（Top 1200） | **1187** 个，共 13,129 个代码/提示词块 |
| 站点星图收录（≥80★） | 3,600 |
| X 社区帖子 | **127** 篇（含提示词正文 121 篇） |
| 创意生图双语图鉴 | **36** 套完整双语创意生图案例（全库配图案例共 **48** 套，均附实生成参考图） |
| AI 设计资源站调研 | **18** 个站点 → 沉淀 **90** 条专项模板 + 完整设计词汇/字体库 |
| 沉淀提示词模板 | **3,854** 条（创意双语图鉴 36 · 原创精编与图例 300 · 设计站衍生 90 · X 社区 121 · GitHub 开源 3,307） |

## 领域分布

| 领域 | 仓库数 | Star 总和 | 代表项目 |
| --- | ---: | ---: | --- |
| Agent·MCP | 1,856 | 10,185,624 | [morluto/rea](https://github.com/morluto/rea)、[obra/superpowers](https://github.com/obra/superpowers)、[n8n-io/n8n](https://github.com/n8n-io/n8n) |
| 图像创作 | 1,809 | 518,899 | [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners)、[invoke-ai/InvokeAI](https://github.com/invoke-ai/InvokeAI)、[PicoTrex/Awesome-Nano-Banana-images](https://github.com/PicoTrex/Awesome-Nano-Banana-images) |
| 大型工程 | 1,665 | 8,855,862 | [affaan-m/ECC](https://github.com/affaan-m/ECC)、[multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills)、[anomalyco/opencode](https://github.com/anomalyco/opencode) |
| 3D·动作·特效 | 1,339 | 278,606 | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender)、[lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar)、[yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) |
| 通用/提示词综合 | 1,177 | 1,456,021 | [fighting41love/funNLP](https://github.com/fighting41love/funNLP)、[starship/starship](https://github.com/starship/starship)、[lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) |
| 前端工程 | 1,121 | 999,112 | [f/prompts.chat](https://github.com/f/prompts.chat)、[msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents)、[Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| 视频创作 | 1,120 | 384,944 | [Anil-matcha/Open-Generative-AI](https://github.com/Anil-matcha/Open-Generative-AI)、[HBAI-Ltd/Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app)、[Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API) |
| 数据与AI工程 | 1,087 | 3,517,619 | [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps)、[infiniflow/ragflow](https://github.com/infiniflow/ragflow)、[PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) |
| 游戏开发 | 1,046 | 186,519 | [microsoft/AirSim](https://github.com/microsoft/AirSim)、[CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp)、[kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) |
| 逆向工程 | 989 | 231,948 | [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector)、[BaaRai/ARTEX](https://github.com/BaaRai/ARTEX)、[0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) |
| UI/UX 设计 | 970 | 622,154 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)、[VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md)、[abi/screenshot-to-code](https://github.com/abi/screenshot-to-code) |
| 产品与文档 | 771 | 267,906 | [github/spec-kit](https://github.com/github/spec-kit)、[snarktank/ralph](https://github.com/snarktank/ralph)、[halfrost/Halfrost-Field](https://github.com/halfrost/Halfrost-Field) |
| 后端与架构 | 629 | 218,166 | [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat)、[apify/crawlee](https://github.com/apify/crawlee)、[teng-lin/notebooklm-py](https://github.com/teng-lin/notebooklm-py) |

## 语言分布（Top 12）

| 语言 | 仓库数 |
| --- | ---: |
| Python | 5,441 |
| TypeScript | 2,180 |
| JavaScript | 1,480 |
| HTML | 585 |
| Jupyter Notebook | 434 |
| C# | 400 |
| Shell | 399 |
| Rust | 315 |
| Go | 291 |
| C++ | 180 |
| Java | 165 |
| GDScript | 146 |

## 各领域 Top 15 仓库

### Agent·MCP

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [morluto/rea](https://github.com/morluto/rea) | 479,725 | TypeScript | Reverse engineer anything with agents, from app behavior down to native binaries. |
| 2 | [obra/superpowers](https://github.com/obra/superpowers) | 327,448 | Shell | An agentic skills framework & software development methodology that works. |
| 3 | [n8n-io/n8n](https://github.com/n8n-io/n8n) | 212,298 | TypeScript | Fair-code workflow automation platform with native AI capabilities. Combine visual building with custom code,  |
| 4 | [langgenius/dify](https://github.com/langgenius/dify) | 161,957 | Python | Build Agentic workflows, RAG pipelines, with rich AI model and tool support on one collaborative workspace. De |
| 5 | [Snailclimb/JavaGuide](https://github.com/Snailclimb/JavaGuide) | 159,688 | JavaScript | Java 面试 & 后端通用面试指南，覆盖计算机基础、数据库、分布式、高并发、系统设计与 AI 应用开发 |
| 6 | [open-webui/open-webui](https://github.com/open-webui/open-webui) | 159,643 | Svelte | User-friendly AI Interface (Supports Ollama, OpenAI API, ...) |
| 7 | [langflow-ai/langflow](https://github.com/langflow-ai/langflow) | 156,973 | Python | Langflow is a powerful tool for building and deploying AI-powered agents and workflows. |
| 8 | [langchain-ai/langchain](https://github.com/langchain-ai/langchain) | 150,038 | Python | The agent engineering platform. |
| 9 | [browser-use/browser-use](https://github.com/browser-use/browser-use) | 122,151 | Python | Open-source Python library for AI browser agents, plus Browser Use Cloud: stealth browsers and a hosted agent  |
| 10 | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | 117,513 | Rust | The design vocabulary for your coding agent. Steer with polish and bolder, review with critique and audit, cat |
| 11 | [paperclipai/paperclip](https://github.com/paperclipai/paperclip) | 117,376 | TypeScript | The open-source app everyone uses to manage agents at work |
| 12 | [Panniantong/Agent-Reach](https://github.com/Panniantong/Agent-Reach) | 115,050 | Python | Give your AI agent eyes to see the entire internet. Read & search Twitter, Reddit, YouTube, GitHub, Bilibili,  |
| 13 | [D4Vinci/Scrapling](https://github.com/D4Vinci/Scrapling) | 105,992 | Python | 🕷️ The BEST Web Scraping framework that handles everything from a single request to a full-scale crawl! Don't  |
| 14 | [ruvnet/RuView](https://github.com/ruvnet/RuView) | 105,288 | Rust | π RuView turns commodity WiFi signals into real-time spatial intelligence, vital sign monitoring, and presence |
| 15 | [punkpeye/awesome-mcp-servers](https://github.com/punkpeye/awesome-mcp-servers) | 98,539 | — | A collection of MCP servers. |

### 图像创作

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | 124,338 | Jupyter Notebook | 21 Lessons, Get Started Building with Generative AI  |
| 2 | [invoke-ai/InvokeAI](https://github.com/invoke-ai/InvokeAI) | 29,165 | TypeScript | Invoke is a leading creative engine that uses image and video generation models to empower professionals, arti |
| 3 | [PicoTrex/Awesome-Nano-Banana-images](https://github.com/PicoTrex/Awesome-Nano-Banana-images) | 24,129 | — | A curated collection of fun and creative examples generated with Nano Banana & Nano Banana Pro🍌, Gemini-2.5-fl |
| 4 | [Evolink-AI/awesome-gpt-image-2-API-Prompts](https://github.com/Evolink-AI/awesome-gpt-image-2-API-Prompts) | 17,431 | Python | GPT-Image-2 API and Prompts |
| 5 | [Anionex/banana-slides](https://github.com/Anionex/banana-slides) | 16,094 | Python | 一站式原生AI PPT生成应用，几分钟内生成一套幻灯片; 支持上传任意模板图片，上传任意素材&智能解析，一句话/大纲/页面描述自动生成PPT，口头修改指定区域、一键导出可编辑ppt、视频等 - An AI-native  |
| 6 | [YouMind-OpenLab/awesome-nano-banana-pro-prompts](https://github.com/YouMind-OpenLab/awesome-nano-banana-pro-prompts) | 13,879 | TypeScript | 🍌 World's largest Nano Banana Pro prompt library — 10,000+ curated prompts with preview images, 16 languages.  |
| 7 | [Acly/krita-ai-diffusion](https://github.com/Acly/krita-ai-diffusion) | 10,957 | Python | Streamlined interface for generating images with AI in Krita. Inpaint and outpaint with optional text prompt,  |
| 8 | [ZeroLu/awesome-nanobanana-pro](https://github.com/ZeroLu/awesome-nanobanana-pro) | 10,422 | — | 🚀 An awesome list of curated Nano Banana pro prompts and examples. Your go-to resource for mastering prompt en |
| 9 | [YouMind-OpenLab/awesome-gpt-image-2](https://github.com/YouMind-OpenLab/awesome-gpt-image-2) | 10,339 | TypeScript | 🚀 World's largest GPT Image 2 prompt library, updated daily — 2000+ curated prompts with preview images, 16 la |
| 10 | [jamez-bondos/awesome-gpt4o-images](https://github.com/jamez-bondos/awesome-gpt4o-images) | 8,177 | JavaScript | Awesome curated collection of images and prompts generated by GPT-4o and gpt-image-1. Explore AI generated vis |
| 11 | [ZHO-ZHO-ZHO/ComfyUI-Workflows-ZHO](https://github.com/ZHO-ZHO-ZHO/ComfyUI-Workflows-ZHO) | 7,996 | — | 我的 ComfyUI 工作流合集 \| My ComfyUI workflows collection |
| 12 | [promptslab/Awesome-Prompt-Engineering](https://github.com/promptslab/Awesome-Prompt-Engineering) | 6,460 | TypeScript | This repository contains a hand-curated resources for Prompt Engineering with a focus on Generative Pre-traine |
| 13 | [swyxio/ai-notes](https://github.com/swyxio/ai-notes) | 6,256 | HTML | notes for software engineers getting up to speed on new AI developments. Serves as datastore for https://laten |
| 14 | [wuyoscar/GPT-Image2-Skill](https://github.com/wuyoscar/GPT-Image2-Skill) | 6,206 | Python | GPT Image 2/2.5/2.6 prompt gallery, image prompt library, agentic skill, and CLI for OpenAI image generation/e |
| 15 | [HisMax/RedInk](https://github.com/HisMax/RedInk) | 5,744 | Python | Red Ink - A one-stop Xiaohongshu image-and-text generator based on the 🍌Nano Banana Pro🍌, "One Sentence, One I |

### 大型工程

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [affaan-m/ECC](https://github.com/affaan-m/ECC) | 311,284 | JavaScript | The agent harness performance optimization system. Skills, instincts, memory, security, and research-first dev |
| 2 | [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills) | 235,920 | — | A single CLAUDE.md file to improve Claude Code behavior, derived from Andrej Karpathy's observations on LLM co |
| 3 | [anomalyco/opencode](https://github.com/anomalyco/opencode) | 229,399 | TypeScript | The open source coding agent. |
| 4 | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | 199,339 | JavaScript | Makes your AI agent think like the laziest senior dev in the room. The best code is the code you never wrote. |
| 5 | [ultraworkers/claw-code](https://github.com/ultraworkers/claw-code) | 194,726 | Rust | An agent-managed museum exhibit, built in Rust with Gajae-Code / LazyCodex — developed and maintained with no  |
| 6 | [farion1231/cc-switch](https://github.com/farion1231/cc-switch) | 157,422 | Rust | A cross-platform desktop All-in-One assistant for Claude Code, Codex, OpenCode,DeepSeek Harness and more. Only |
| 7 | [anthropics/claude-code](https://github.com/anthropics/claude-code) | 157,212 | TypeScript | Claude Code is an agentic coding tool that lives in your terminal, understands your codebase, and helps you co |
| 8 | [Graphify-Labs/graphify](https://github.com/Graphify-Labs/graphify) | 153,838 | Python | Turn any codebase, with its docs, SQL schemas, configs, and PDFs, into a queryable knowledge graph. A /graphif |
| 9 | [x1xhlol/system-prompts-and-models-of-ai-tools](https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools) | 144,890 | — | FULL Augment Code, Claude Code, Cluely, CodeBuddy, Comet, Cursor, Devin AI, Junie, Kiro, Leap.new, Lovable, Ma |
| 10 | [garrytan/gstack](https://github.com/garrytan/gstack) | 142,741 | TypeScript | Use Garry Tan's exact Claude Code setup: 23 opinionated tools that serve as CEO, Designer, Eng Manager, Releas |
| 11 | [stablyai/orca](https://github.com/stablyai/orca) | 140,316 | TypeScript | Orca lets you run a fleet of bots with your own subscription (e.g. Claude Code, Grok, Agy, Codex). Available o |
| 12 | [openai/codex](https://github.com/openai/codex) | 136,581 | Rust | Lightweight coding agent that runs in your terminal |
| 13 | [earendil-works/pi](https://github.com/earendil-works/pi) | 124,069 | TypeScript | AI agent toolkit: unified LLM API, agent loop, TUI, coding agent CLI |
| 14 | [JuliusBrussee/caveman](https://github.com/JuliusBrussee/caveman) | 123,081 | Go | why use many token when few token do trick. Skill + local proxy for coding agents: shorter answers, smaller to |
| 15 | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | 120,607 | JavaScript | Production-grade engineering skills for AI coding agents. |

### 3D·动作·特效

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [ahujasid/mcp-for-blender](https://github.com/ahujasid/mcp-for-blender) | 35,916 | Python | Community plugin to control Blender 3D with any LLM of your choice. Not affiliated with the official Blender F |
| 2 | [lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) | 21,562 | JavaScript | A toolbox of film styles made in code for Claude Code: 99 ready to use, and your own. Each style is a style pr |
| 3 | [yihui-dev/awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos) | 16,590 | — | A growing collection of viral videos made with Claude Opus 5.5 and the prompts behind them. Watch each origina |
| 4 | [ashawkey/stable-dreamfusion](https://github.com/ashawkey/stable-dreamfusion) | 8,884 | Python | Text-to-3D & Image-to-3D & Mesh Exportation with NeRF + Diffusion. |
| 5 | [lightningpixel/modly](https://github.com/lightningpixel/modly) | 8,795 | TypeScript | Desktop app to generate 3D models from images or prompt using local AI — runs entirely on your GPU |
| 6 | [netease-youdao/EmotiVoice](https://github.com/netease-youdao/EmotiVoice) | 8,544 | Python | EmotiVoice 😊: a Multi-Voice and Prompt-Controlled TTS Engine |
| 7 | [carson-katri/dream-textures](https://github.com/carson-katri/dream-textures) | 8,269 | Python | Stable Diffusion built-in to Blender |
| 8 | [agmmnn/awesome-blender](https://github.com/agmmnn/awesome-blender) | 7,761 | TypeScript | 🪐 A curated list of awesome Blender add-ons, AI/MCP tools, tutorials, and 3D resources. |
| 9 | [xiangechen/chili3d](https://github.com/xiangechen/chili3d) | 5,033 | TypeScript | A browser-based 3D CAD for AI-assisted, parametric and direct modeling. |
| 10 | [nv-tlabs/kimodo](https://github.com/nv-tlabs/kimodo) | 4,382 | Python | Official implementation of Kimodo, a kinematic motion diffusion model for high-quality human(oid) motion gener |
| 11 | [Tencent-Hunyuan/Hunyuan3D-1](https://github.com/Tencent-Hunyuan/Hunyuan3D-1) | 3,509 | Python | Tencent Hunyuan3D-1.0: A Unified Framework for Text-to-3D and Image-to-3D Generation |
| 12 | [signerlabs/ShipSwift](https://github.com/signerlabs/ShipSwift) | 3,283 | Swift | Agent skills and an AI-native SwiftUI component library for iOS apps: animations, Metal shaders, charts, compo |
| 13 | [majidmanzarpour/threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | 2,905 | Python | Agent skills for building playable, polished Three.js browser games with gameplay, AAA-style graphics, UI, QA, |
| 14 | [digitalsamba/claude-code-video-toolkit](https://github.com/digitalsamba/claude-code-video-toolkit) | 2,792 | Python | Make videos with Claude Code: script, AI voiceover, music, video clips and render, on open-source models that  |
| 15 | [Tencent-Hunyuan/HY-Motion-1.0](https://github.com/Tencent-Hunyuan/HY-Motion-1.0) | 2,689 | Python | HY-Motion model for 3D human motion or 3D character animation generation.  |

### 通用/提示词综合

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [fighting41love/funNLP](https://github.com/fighting41love/funNLP) | 84,792 | Python | 中英文敏感词、语言检测、中外手机/电话归属地/运营商查询、名字推断性别、手机号抽取、身份证抽取、邮箱抽取、中日文人名库、中文缩写库、拆字词典、词汇情感值、停用词、反动词表、暴恐词表、繁简体转换、英文模拟中文发音、汪峰歌词 |
| 2 | [starship/starship](https://github.com/starship/starship) | 60,945 | Rust | ☄🌌️  The minimal, blazing-fast, and infinitely customizable prompt for any shell! |
| 3 | [lllyasviel/Fooocus](https://github.com/lllyasviel/Fooocus) | 53,979 | Python | Focus on prompting and generating |
| 4 | [danielmiessler/Fabric](https://github.com/danielmiessler/Fabric) | 44,779 | Go | Fabric is an open-source framework for augmenting humans using AI. It provides a modular system for solving sp |
| 5 | [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer) | 42,601 | TypeScript | An AI prompt optimizer for writing better prompts and getting better AI results. |
| 6 | [anthropics/prompt-eng-interactive-tutorial](https://github.com/anthropics/prompt-eng-interactive-tutorial) | 39,852 | Jupyter Notebook | Anthropic's Interactive Prompt Engineering Tutorial |
| 7 | [suno-ai/bark](https://github.com/suno-ai/bark) | 39,432 | Jupyter Notebook | 🔊 Text-Prompted Generative Audio Model |
| 8 | [stanfordnlp/dspy](https://github.com/stanfordnlp/dspy) | 39,252 | Python | DSPy: The framework for programming—not prompting—language models |
| 9 | [linexjlin/GPTs](https://github.com/linexjlin/GPTs) | 32,022 | — | leaked prompts of GPTs |
| 10 | [JushBJJ/Mr.-Ranedeer-AI-Tutor](https://github.com/JushBJJ/Mr.-Ranedeer-AI-Tutor) | 29,529 | — | A GPT-4 AI Tutor Prompt for customizable personalized learning experiences. |
| 11 | [Dujltqzv/Some-Many-Books](https://github.com/Dujltqzv/Some-Many-Books) | 26,601 | — | 个人收藏书籍列表　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　　 |
| 12 | [JanDeDobbeleer/oh-my-posh](https://github.com/JanDeDobbeleer/oh-my-posh) | 23,797 | Go | The most customisable and low-latency cross platform/shell prompt renderer |
| 13 | [AI4Finance-Foundation/FinGPT](https://github.com/AI4Finance-Foundation/FinGPT) | 21,725 | Jupyter Notebook | FinGPT: Open-Source Financial Large Language Models!  Revolutionize 🔥    We release the trained model on Huggi |
| 14 | [voyager-crew/voyager](https://github.com/voyager-crew/voyager) | 20,740 | TypeScript | Enhancement suite for Gemini, AI Studio, Claude, ChatGPT & DeepSeek — plus a prompt manager for any website, D |
| 15 | [spaceship-prompt/spaceship-prompt](https://github.com/spaceship-prompt/spaceship-prompt) | 20,616 | Shell | 🚀✨ Minimalistic, powerful and extremely customizable Zsh prompt |

### 前端工程

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [f/prompts.chat](https://github.com/f/prompts.chat) | 178,594 | MDX | f.k.a. Awesome ChatGPT Prompts. Share, discover, and collect prompts from the community. Free and open source  |
| 2 | [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents) | 170,424 | Shell | A complete AI agency at your fingertips - From frontend wizards to Reddit community ninjas, from whimsy inject |
| 3 | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | 121,966 | JavaScript | Agent skills that give coding agents taste: art direction, reference images and a browser check instead of gen |
| 4 | [thedaviddias/Front-End-Checklist](https://github.com/thedaviddias/Front-End-Checklist) | 74,831 | MDX | 🗂 The essential checklist for modern web development, for humans and AI agents |
| 5 | [code-yeongyu/oh-my-openagent](https://github.com/code-yeongyu/oh-my-openagent) | 71,140 | TypeScript | OmO: Just type "mass ulw" keyword with your prompt. Now you are the master of graph engineering. |
| 6 | [wshobson/agents](https://github.com/wshobson/agents) | 42,927 | Python | Plugins, agents, skills, and commands for Claude Code, Codex CLI, Cursor, OpenCode, Antigravity CLI, GitHub Co |
| 7 | [ToolJet/ToolJet](https://github.com/ToolJet/ToolJet) | 41,308 | HTML | Open-source foundation of ToolJet AI - the enterprise app generation platform for internal tools, dashboards,  |
| 8 | [PatrickJS/awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) | 41,201 | JavaScript | 📄  Configuration files that enhance Cursor AI editor experience with custom rules and behaviors |
| 9 | [CopilotKit/CopilotKit](https://github.com/CopilotKit/CopilotKit) | 38,998 | TypeScript | The Frontend Stack for Agents & Generative UI. React, Angular, Mobile, Slack, and more.  Makers of the AG-UI P |
| 10 | [liyupi/ai-guide](https://github.com/liyupi/ai-guide) | 22,419 | JavaScript | 程序员鱼皮的 AI 资源大全 + Vibe Coding 零基础教程，分享 OpenClaw 保姆级教程、大模型玩法（DeepSeek / GPT / Gemini / Claude / GLM）、最新 AI 资讯、Pr |
| 11 | [wasp-lang/open-saas](https://github.com/wasp-lang/open-saas) | 16,447 | MDX | A 100% free modern JS SaaS boilerplate (React, NodeJS, Prisma). Full-featured: Auth (email, google, github, sl |
| 12 | [lnkiai/m3e-canvas](https://github.com/lnkiai/m3e-canvas) | 10,927 | TypeScript | Sketch Material 3 Expressive screens in the browser and turn them into vibe-coding prompts. |
| 13 | [liyupi/codefather](https://github.com/liyupi/codefather) | 9,110 | TypeScript | 程序员鱼皮的编程宝典 ⭐️ 2026年最全编程学习路线图！包含Java学习路线、前端学习路线、Python学习路线、C++学习路线、算法学习路线、计算机基础学习路线、AI应用开发学习路线、AI Agent开发学习路线等。 |
| 14 | [rockbenben/ChatGPT-Shortcut](https://github.com/rockbenben/ChatGPT-Shortcut) | 8,984 | TypeScript | Stop writing prompts from scratch — a searchable prompt library for ChatGPT, Claude, Gemini and Cursor · Русск |
| 15 | [aidenybai/react-grab](https://github.com/aidenybai/react-grab) | 7,743 | TypeScript | Copy any UI element for your agent |

### 视频创作

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [Anil-matcha/Open-Generative-AI](https://github.com/Anil-matcha/Open-Generative-AI) | 36,452 | JavaScript | Uncensored AI Image & Video Generator — Free AI image & video generation studio with 800+ models (Flux, Midjou |
| 2 | [HBAI-Ltd/Toonflow-app](https://github.com/HBAI-Ltd/Toonflow-app) | 22,928 | TypeScript | 短剧、漫剧制作工具 Toonflow：开源 AI 视频创作平台，集成剧本创作、智能分镜、角色与场景资产管理、图像生成和视频生成。融合无限画布、AI Agent 与可视化工作流，支持本地部署、自选模型、跨平台客户端、MCP |
| 3 | [Evil0ctal/Douyin_TikTok_Download_API](https://github.com/Evil0ctal/Douyin_TikTok_Download_API) | 21,584 | Python | 🚀 自托管的抖音、TikTok、B 站数据采集与无水印视频下载 API，支持 AI agent 通过 MCP 调用与离线语音转文字，Docker 一键部署。\| Self-hosted TikTok, Douyin &  |
| 4 | [duixcom/Duix-Avatar](https://github.com/duixcom/Duix-Avatar) | 16,455 | C | 🚀 Truly open-source AI avatar(digital human) toolkit for offline video generation and digital human cloning. |
| 5 | [JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) | 13,664 | Python | Reverse-engineer any video, shot by shot: filmed, AI-generated or coded, and how to remake it. Breakdowns in t |
| 6 | [zai-org/CogVideo](https://github.com/zai-org/CogVideo) | 13,232 | Python | text and image to video generation: CogVideoX (2024) and CogVideo (ICLR 2023) |
| 7 | [TEN-framework/ten-framework](https://github.com/TEN-framework/ten-framework) | 11,248 | Python |  Open-source framework for conversational voice AI agents |
| 8 | [vietnh1009/ASCII-generator](https://github.com/vietnh1009/ASCII-generator) | 8,439 | Python | ASCII generator (image to text, image to image, video to video) |
| 9 | [brycedrennan/imaginAIry](https://github.com/brycedrennan/imaginAIry) | 8,183 | Python | Pythonic AI generation of images and videos |
| 10 | [open-mmlab/mmagic](https://github.com/open-mmlab/mmagic) | 7,482 | Jupyter Notebook | OpenMMLab Multimodal Advanced, Generative, and Intelligent Creation Toolbox. Unlock the magic 🪄: Generative-AI |
| 11 | [Forget-C/Jellyfish](https://github.com/Forget-C/Jellyfish) | 7,351 | Python | 开源 AI短剧生成与短剧制作工作台，支持剧本拆解、短剧分镜、角色一致性管理和视频生成。Open-source AI short drama studio for storyboarding and video gener |
| 12 | [SerpentAI/SerpentAI](https://github.com/SerpentAI/SerpentAI) | 6,987 | Python | Game Agent Framework. Helping you create AIs / Bots that learn to play any game you own! |
| 13 | [YILS-LIN/short-video-factory](https://github.com/YILS-LIN/short-video-factory) | 6,303 | TypeScript | 一键生成产品营销与泛内容短视频，AI批量自动剪辑，高颜值跨平台桌面端工具 One click generation of product marketing and general content short video |
| 14 | [buxuku/SmartSub](https://github.com/buxuku/SmartSub) | 6,173 | TypeScript | 视频转字幕、字幕翻译、AI 配音与声音克隆、字幕烧录——免费开源的一站式桌面工具。基于 Whisper / FunASR 等本地模型离线语音转文字，批量处理 + 全平台 GPU 加速，跨 Windows / macOS  |
| 15 | [Likely7/Veyra-NRVideo](https://github.com/Likely7/Veyra-NRVideo) | 6,167 | C++ | Bring PS5 GTA6 to 120FPS with DLSS 5. An advanced Windows video player and capture enhancement tool featuring  |

### 数据与AI工程

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | 145,840 | Python | 100+ AI Agents, Agent Skills and RAG Apps - Free and Open Source. |
| 2 | [infiniflow/ragflow](https://github.com/infiniflow/ragflow) | 94,772 | Go | RAGFlow is an agent-native database: a Retrieval-Augmented Generation (RAG) engine that grew into context infr |
| 3 | [PaddlePaddle/PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) | 93,317 | Python | Turn any PDF or image document into structured data for your AI. A powerful, lightweight OCR toolkit that brid |
| 4 | [datawhalechina/hello-agents](https://github.com/datawhalechina/hello-agents) | 88,024 | Python | 📚 《从零开始构建智能体》——从零开始的智能体原理与实践教程 |
| 5 | [opendatalab/MinerU](https://github.com/opendatalab/MinerU) | 84,378 | Python | Transforms complex documents like PDFs and Office docs into LLM-ready markdown/JSON for your Agentic workflows |
| 6 | [unslothai/unsloth](https://github.com/unslothai/unsloth) | 80,310 | Python | Local UI to run and train LLMs and diffusion models. Supports GGUF, MLX, Qwen3.8, DeepSeek-V4.1, MiniMax-H3, G |
| 7 | [hiyouga/LlamaFactory](https://github.com/hiyouga/LlamaFactory) | 76,296 | Python | Unified Efficient Fine-Tuning of 100+ LLMs & VLMs (ACL 2024) |
| 8 | [mem0ai/mem0](https://github.com/mem0ai/mem0) | 69,513 | Python | The Memory Layer for AI Agents - Drop-in memory infrastructure for AI agents and apps. Context that persists.  |
| 9 | [Mintplex-Labs/anything-llm](https://github.com/Mintplex-Labs/anything-llm) | 68,672 | JavaScript | Stop renting your intelligence. Own it with AnythingLLM. Everything you need for a powerful local-first agent  |
| 10 | [HKUDS/DeepTutor](https://github.com/HKUDS/DeepTutor) | 63,250 | Python | DeepTutor: Lifelong Personalized Tutoring. https://deeptutor.info/. |
| 11 | [pathwaycom/pathway](https://github.com/pathwaycom/pathway) | 61,958 | Python | Python ETL framework for stream processing, real-time analytics, LLM pipelines, and RAG. |
| 12 | [pathwaycom/serviette](https://github.com/pathwaycom/serviette) | 58,675 | Python | A no-code RAG server that keeps answers in sync with your documents. Works with 8 vector databases. Built on P |
| 13 | [FlowiseAI/Flowise](https://github.com/FlowiseAI/Flowise) | 55,601 | TypeScript | Build AI Agents, Visually |
| 14 | [run-llama/llama_index](https://github.com/run-llama/llama_index) | 53,019 | Python | LlamaIndex is the document processing platform for AI |
| 15 | [milvus-io/milvus](https://github.com/milvus-io/milvus) | 46,746 | Go | Milvus is a high-performance, cloud-native vector database built for scalable vector ANN search |

### 游戏开发

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [microsoft/AirSim](https://github.com/microsoft/AirSim) | 18,639 | C++ | Open source simulator for autonomous vehicles built on Unreal Engine / Unity, from Microsoft AI & Research |
| 2 | [CoplayDev/unity-mcp](https://github.com/CoplayDev/unity-mcp) | 16,213 | C# | Unity MCP acts as a bridge between AI assistants and your Unity Editor. Give your LLM tools to manage assets,  |
| 3 | [kingcharleslzy-ai/dsh-purge](https://github.com/kingcharleslzy-ai/dsh-purge) | 12,916 | JavaScript | dsh-purge Community · DeepSeek Harness 社区维护版：宿主兼容、状态诊断、提示词管理、更新与本机备份回滚。基于小杨 / YuJunZhiXue 的 dsh-purge。 |
| 4 | [sebastianstarke/AI4Animation](https://github.com/sebastianstarke/AI4Animation) | 8,941 | C++ | Bringing Characters to Life with Computer Brains in Unity |
| 5 | [Coding-Solo/godot-mcp](https://github.com/Coding-Solo/godot-mcp) | 6,776 | JavaScript | MCP server for interfacing with Godot game engine. Provides tools for launching the editor, running projects,  |
| 6 | [killop/anything_about_game](https://github.com/killop/anything_about_game) | 4,220 | — | A wonderful list of Game Development resources. |
| 7 | [keijiro/AICommand](https://github.com/keijiro/AICommand) | 4,098 | C# | ChatGPT integration with Unity Editor |
| 8 | [scenario-labs/skills](https://github.com/scenario-labs/skills) | 4,044 | Python | Get production-ready images, video, audio, and 3D from any AI agent: skills that pick the right model, price b |
| 9 | [hi-godot/godot-ai](https://github.com/hi-godot/godot-ai) | 3,716 | GDScript | Production-grade MCP server and AI tools for the Godot engine. A Snap to install. Totally free and fun. |
| 10 | [unitycatalog/unitycatalog](https://github.com/unitycatalog/unitycatalog) | 3,591 | Java | Open, Multi-modal Catalog for Data & AI |
| 11 | [bitbrain/beehave](https://github.com/bitbrain/beehave) | 3,335 | GDScript | 🐝 behavior tree AI for Godot Engine |
| 12 | [Tencent/behaviac](https://github.com/Tencent/behaviac) | 3,051 | C# | behaviac is a framework of the game AI development, and it also can be used as a rapid game prototype design t |
| 13 | [KsanaDock/Microverse](https://github.com/KsanaDock/Microverse) | 2,522 | GDScript | A god-simulation sandbox game built on Godot 4 as a multi-agent AI social simulation system. In this virtual w |
| 14 | [Alex-Rachel/TEngine](https://github.com/Alex-Rachel/TEngine) | 2,417 | C# | Unity 商用级别开发框架，原生内置 AI 工作流支持，集成 HybridCLR 高性能热更、Obfuz 代码混淆加固、YooAssets 企业级资源管理方案，构建高效、安全、可扩展的工业化开发底座。 |
| 15 | [keijiro/AIShader](https://github.com/keijiro/AIShader) | 2,382 | C# | ChatGPT-powered shader generator for Unity |

### 逆向工程

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [NVIDIA/SkillSpector](https://github.com/NVIDIA/SkillSpector) | 27,801 | Python | Security scanner for AI agent skills. Detect vulnerabilities, malicious patterns, security risks, prompt injec |
| 2 | [BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) | 22,228 | Go | Actively maintained ARTEX: AI autonomous penetration testing system. Self-hosted, model-agnostic, evidence-bac |
| 3 | [0x4m4/hexstrike-ai](https://github.com/0x4m4/hexstrike-ai) | 13,943 | Python | HexStrike AI MCP Agents is an advanced MCP server that lets AI agents (Claude, GPT, Copilot, etc.) autonomousl |
| 4 | [mrexodia/ida-pro-mcp](https://github.com/mrexodia/ida-pro-mcp) | 13,594 | Python | AI-powered reverse engineering assistant that bridges IDA Pro with language models through MCP. |
| 5 | [firerpa/lamda](https://github.com/firerpa/lamda) | 8,773 | Python | Android Full-Stack Device Control Platform: WebRTC/H.264 remote desktop, UI/OCR/image-matching automation, one |
| 6 | [albertan017/LLM4Decompile](https://github.com/albertan017/LLM4Decompile) | 7,320 | Python | Reverse Engineering: Decompiling Binary Code with Large Language Models |
| 7 | [qybaihe/bla](https://github.com/qybaihe/bla) | 6,995 | TypeScript | 🛡️ BLA (bla-agents / Blind LLM Agents) — Open-source Blue Defense MCP server & CLI protecting JS/TS, Electron  |
| 8 | [infobyte/faraday](https://github.com/infobyte/faraday) | 6,890 | Python | Open-source and AI-powered cybersecurity tools for offensive security, vulnerability management, and autonomou |
| 9 | [superagent-ai/superagent](https://github.com/superagent-ai/superagent) | 6,888 | TypeScript | Superagent protects your AI applications against prompt injections, data leaks, and harmful outputs. Embed saf |
| 10 | [BitterSecurity/Decepticon](https://github.com/BitterSecurity/Decepticon) | 6,833 | Python | Autonomous Hacking Agent for Red Team |
| 11 | [Astrosp/Awesome-OSINT-List](https://github.com/Astrosp/Awesome-OSINT-List) | 4,713 | Shell | 📡 Comprehensive collection of OSINT tools for cybersecurity professionals, researchers, and bug bounty hunters |
| 12 | [JoasASantos/REA-Prompts](https://github.com/JoasASantos/REA-Prompts) | 4,435 | Batchfile | REAP - Prompts for you to use REA (Reverse Engineer Anything), get the most out of it, and clone or break down |
| 13 | [alexandreborges/malwoverview](https://github.com/alexandreborges/malwoverview) | 4,150 | Python | Malwoverview is a first response tool for threat hunting across VirusTotal, Hybrid Analysis, URLHaus, Polyswar |
| 14 | [GH05TCREW/pentestagent](https://github.com/GH05TCREW/pentestagent) | 3,343 | Python | PentestAgent is an AI agent framework for black-box security testing, supporting bug bounty, red-team, and pen |
| 15 | [Armur-Ai/Pentest-Swarm-AI](https://github.com/Armur-Ai/Pentest-Swarm-AI) | 3,312 | Go | Open-source autonomous AI pentester (the open-source XBOW alternative). A swarm of recon, exploit and report a |

### UI/UX 设计

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | 154,620 | Python | An AI skill that provides design intelligence for building professional UI/UX across multiple platforms. |
| 2 | [VoltAgent/awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 129,219 | — | A collection of DESIGN.md files analysis by popular brand design systems. Drop one into your project and let c |
| 3 | [abi/screenshot-to-code](https://github.com/abi/screenshot-to-code) | 81,458 | Python | Drop in a screenshot and convert it to clean code (HTML/Tailwind/React/Vue) |
| 4 | [onlook-dev/onlook](https://github.com/onlook-dev/onlook) | 27,985 | TypeScript | The Developer Tool for Designers • An Open-Source AI-First Design tool • Visually build, style, and edit your  |
| 5 | [heydamir/unslop](https://github.com/heydamir/unslop) | 22,197 | JavaScript | A Claude skill that turns vibecoded, AI-looking UI into a designed interface |
| 6 | [emilwallner/Screenshot-to-code](https://github.com/emilwallner/Screenshot-to-code) | 16,538 | HTML | A neural network that transforms a design mock-up into a static website. |
| 7 | [GLips/Figma-Context-MCP](https://github.com/GLips/Figma-Context-MCP) | 16,323 | TypeScript | MCP server to provide Figma layout information to AI coding agents like Cursor |
| 8 | [plandex-ai/plandex](https://github.com/plandex-ai/plandex) | 15,930 | Go | Open source AI coding agent. Designed for large projects and real world tasks. |
| 9 | [powerline/powerline](https://github.com/powerline/powerline) | 14,856 | Python | Powerline is a statusline plugin for vim, and provides statuslines and prompts for several other applications, |
| 10 | [creativetimofficial/ui](https://github.com/creativetimofficial/ui) | 12,157 | TypeScript | Open-source components, blocks, and AI agents designed to speed up your workflow. Import them seamlessly into  |
| 11 | [DouyinFE/semi-design](https://github.com/DouyinFE/semi-design) | 10,503 | TypeScript | 🚀A modern, comprehensive, flexible design system and React UI library, AI-friendly built-in.🎨Provide 3000+ Des |
| 12 | [OpenCoworkAI/open-codesign](https://github.com/OpenCoworkAI/open-codesign) | 8,259 | TypeScript | Open-source Claude Design alternative. One-click import your Claude Code / Codex API key. Prompt → prototype / |
| 13 | [ParthJadhav/app-store-screenshots](https://github.com/ParthJadhav/app-store-screenshots) | 8,051 | TypeScript | end to end app store screenshot creation using AI |
| 14 | [nraiden/cofounder](https://github.com/nraiden/cofounder) | 6,647 | TypeScript | ai-generated apps , full stack + generative UI |
| 15 | [Jakubantalik/transitions.dev](https://github.com/Jakubantalik/transitions.dev) | 6,536 | HTML | UI motion agent, a library of 43+ crafted transitions, a skill that fits your workflow. |

### 产品与文档

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [github/spec-kit](https://github.com/github/spec-kit) | 151,613 | Python | 💫 Toolkit to help you get started with SDD or any other process! |
| 2 | [snarktank/ralph](https://github.com/snarktank/ralph) | 22,350 | TypeScript | Ralph is an autonomous AI agent loop that runs repeatedly until all PRD items are complete.  |
| 3 | [halfrost/Halfrost-Field](https://github.com/halfrost/Halfrost-Field) | 13,261 | Go | ✍🏻 Source Code Deep Dives, System Design & Engineering Blogs \| Halfrost-Field 冰霜之地：源码解析、系统设计与工程实践笔记  |
| 4 | [deanpeters/Product-Manager-Skills](https://github.com/deanpeters/Product-Manager-Skills) | 8,171 | Python | Product Management skills framework built on battle-tested methods for Claude Code, Cowork, Codex, and AI agen |
| 5 | [lingfengQAQ/webnovel-writer](https://github.com/lingfengQAQ/webnovel-writer) | 8,087 | Python | 基于 Claude Code 的长篇网文辅助创作系统，解决 AI 写作中的「遗忘」和「幻觉」问题，支持 200 万字量级 连载创作。 |
| 6 | [Adkid-Zephyr/anti-defensive-writing-Skill](https://github.com/Adkid-Zephyr/anti-defensive-writing-Skill) | 7,332 | Python | 极致轻量｜阻止论文的防御性写作 \| Anti-defensive writing for academic papers — 学术写作原则 Skill + prompt pack (CN/EN) |
| 7 | [conorbronsdon/avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing) | 6,348 | JavaScript | Skill that audits and rewrites content to remove AI writing patterns. Use it with your favorite agents includi |
| 8 | [AIScientists-Dev/academic-humanizer](https://github.com/AIScientists-Dev/academic-humanizer) | 6,345 | — | Strip AI-writing tells from papers and grant proposals (NSF/NIH), while keeping scholarly voice and tying clai |
| 9 | [PenglongHuang/chinese-novelist-skill](https://github.com/PenglongHuang/chinese-novelist-skill) | 5,608 | JavaScript | 🎭 AI 写小说：从零生成 10-50 章完整中文小说，三层问答 · 创作记忆 · 悬念钩子 · 自动校验，长篇网文连载皆宜｜开源免费，适配主流 agent harness｜🤝 Infistar.cc 赞助 · 注册送  |
| 10 | [ahmetbersoz/chatgpt-prompts-for-academic-writing](https://github.com/ahmetbersoz/chatgpt-prompts-for-academic-writing) | 5,090 | — | This list of writing prompts covers a range of topics and tasks, including brainstorming research ideas, impro |
| 11 | [MrGeDiao/shuorenhua](https://github.com/MrGeDiao/shuorenhua) | 2,805 | Python | 说人话｜中文优先的去 AI 味改写 skill：保事实、分场景、改完可直接发。Chinese-first rewrite skill for Codex / Claude Code / Cursor / ChatGPT  |
| 12 | [howl-anderson/unlocking-the-power-of-llms](https://github.com/howl-anderson/unlocking-the-power-of-llms) | 2,461 | Shell | 使用 Prompts 和 Chains 让 ChatGPT 成为神奇的生产力工具！Unlocking the power of LLMs. |
| 13 | [bohyy/academic-ai-prompt](https://github.com/bohyy/academic-ai-prompt) | 2,445 | — | 一套为研究生和学术研究者设计的完整AI Prompt库  📖 包含内容： ✨ 40+ 精心设计的AI Prompt ✨ 论文选题系统方法（生成、评估、论证） ✨ 论文查找快速方案（8个不同方案） ✨ 文献综述框架和工具  |
| 14 | [saeedezzati/superpower-chatgpt](https://github.com/saeedezzati/superpower-chatgpt) | 1,706 | JavaScript | ChatGPT with superpowers! Search chat history, create folders, export all chats, pin messages, access thousand |
| 15 | [deanpeters/product-manager-prompts](https://github.com/deanpeters/product-manager-prompts) | 1,201 | Python | A repository of Generative AI prompts for product managers using agents such as ChatGPT, Claude, & Gemini |

### 后端与架构

| # | 仓库 | ★ | 语言 | 简介 |
| ---: | --- | ---: | --- | --- |
| 1 | [LibreChat-AI/LibreChat](https://github.com/LibreChat-AI/LibreChat) | 47,563 | TypeScript | Enhanced ChatGPT Clone: Features Agents, MCP, Skills, DeepSeek, Anthropic, AWS, OpenAI, Responses API, Azure,  |
| 2 | [apify/crawlee](https://github.com/apify/crawlee) | 26,593 | TypeScript | Crawlee—A web scraping and browser automation library for Node.js to build reliable crawlers. In JavaScript an |
| 3 | [teng-lin/notebooklm-py](https://github.com/teng-lin/notebooklm-py) | 20,385 | Python | Unofficial Python API and agentic skill for Google Gemini Notebook. Full programmatic access to Gemini Noteboo |
| 4 | [stackblitz/bolt.new](https://github.com/stackblitz/bolt.new) | 16,612 | TypeScript | Prompt, run, edit, and deploy full-stack web applications. -- bolt.new -- Help Center: https://support.bolt.ne |
| 5 | [ShishirPatil/gorilla](https://github.com/ShishirPatil/gorilla) | 13,090 | Python | Gorilla: Training and Evaluating LLMs for Function Calls (Tool Calls) |
| 6 | [baserow/baserow](https://github.com/baserow/baserow) | 6,396 | Python | Build databases, automations, apps & agents with AI — no code.  Open source platform available on cloud and se |
| 7 | [open-free-llm-api/awesome-freellm-apis](https://github.com/open-free-llm-api/awesome-freellm-apis) | 6,130 | — | 134+ free LLM APIs & AI API keys from 40+ providers. Google Gemini, NVIDIA NIM, Groq, OpenRouter & more. One-c |
| 8 | [sgl-project/mini-sglang](https://github.com/sgl-project/mini-sglang) | 5,658 | Python | A compact implementation of SGLang, designed to demystify the complexities of modern LLM serving systems. |
| 9 | [AgnesAI-Labs/AgnesAI-Models](https://github.com/AgnesAI-Labs/AgnesAI-Models) | 5,317 | — | Official Agnes AI gateway and model catalog for OpenAI-compatible text, image, video, and agent workflows. |
| 10 | [Integuru-AI/Integuru](https://github.com/Integuru-AI/Integuru) | 4,801 | Python | The first AI agent that builds permissionless integrations through reverse engineering platforms' internal API |
| 11 | [trigaten/Learn_Prompting](https://github.com/trigaten/Learn_Prompting) | 4,749 | MDX | Prompt Engineering, Generative AI, and LLM Guide by Learn Prompting \| Join our discord for the largest Prompt |
| 12 | [promptslab/Promptify](https://github.com/promptslab/Promptify) | 4,646 | Python | Prompt Engineering \| Prompt Versioning \| Use GPT or other prompt based models to get structured output. Join |
| 13 | [Mouseww/anything-analyzer](https://github.com/Mouseww/anything-analyzer) | 3,921 | TypeScript | 全能协议分析工具：浏览器抓包 + MITM 代理 + 指纹伪装 + AI 分析 + MCP Server 无缝对接 AI Agent/IDE   \|  All-in-one protocol analysis tool |
| 14 | [Yue-Yang/ChatGPT-Siri](https://github.com/Yue-Yang/ChatGPT-Siri) | 3,658 | — | Shortcuts for Siri using ChatGPT API, supports continuous conversations, configure the API key & save chat rec |
| 15 | [oxylabs/chatgpt-scraper](https://github.com/oxylabs/chatgpt-scraper) | 3,361 | Java | Easily collect responses from ChatGPT scraper by providing a prompt along with valid Web Scraper API credentia |


## AI 设计资源站调研（18 站）

| # | 站点 | 分类 | 定位 | 采集词汇/事实 | 沉淀模板 |
| ---: | --- | --- | --- | --- | ---: |
| 1 | [Modulify](https://modulify.ai) | AI 建站 | 最好用的 vibe coding 工具 | capabilities(3) | 5 |
| 2 | [Modulify Templates](https://modulify.ai/templates) | 模板库 | 免费模板 | template_names(60) | 5 |
| 3 | [Landdding](https://landdding.com) | 落地页灵感 | 顶级落地页 | categories(40)、colors(27)、tags(60) | 5 |
| 4 | [Motion](https://motionin.design) | 交互区块 | 1 条提示词，1 个网站 | 公开说明/付费边界 | 5 |
| 5 | [Iconly](https://iconly.design) | App 图标 | 最好的图标 | categories(40)、colors(11) | 5 |
| 6 | [Font In Logo](https://fontinlogo.com) | 品牌字体 | 品牌使用的字体 | brand_fonts(80)、fonts(60)、industries(29) | 5 |
| 7 | [on.design](https://on.design) | 设计社区 | 设计社区 | feeds(8) | 5 |
| 8 | [Godly](https://godly.website) | 网站灵感 | 获奖网站 | 公开说明/付费边界 | 5 |
| 9 | [60fps](https://60fps.design) | 移动动效 | 移动端 UI 动画 | interaction_glossary(60)、shot_examples(60) | 5 |
| 10 | [Footer](https://footer.design) | 页脚 | 页脚设计灵感 | types(60)、styles(36) | 5 |
| 11 | [Recent](https://recent.design) | 设计灵感 | 超高水准的设计 | design_items(60) | 5 |
| 12 | [Backgrounds Supply](https://backgrounds.supply) | 背景素材 | 背景 | wallpapers(53)、public_prompt_examples(1) | 5 |
| 13 | [posts.design](https://posts.design) | 社媒视觉 | 大品牌的帖子 | categories(22)、subjects(23) | 5 |
| 14 | [beUI](https://beui.dev) | 动画组件 | 带动画的组件 | motion(60)、blocks(24)、agents(19)、mcp_example_prompt(1) | 5 |
| 15 | [Wonderlist](https://wonderlist.design) | Figma 模板 | Figma 设计稿 | categories(16) | 5 |
| 16 | [Mobbin](https://mobbin.com) | 真实界面 | 真实应用界面 | ui_glossary(59)、research_posts(10) | 5 |
| 17 | [Logo To Use](https://logotouse.com) | Logo 素材 | 高端标志 | logos(60)、public_prompt_examples(1) | 5 |
| 18 | [Paper Animation](https://paperanimation.ai) | 纸片动画 | 纸张动画 | words(38) | 5 |

> 说明：仅在遵守 `robots.txt` 前提下采集公开页面元数据、分类体系、公开示例提示词与公开字体事实；`motionin.design` 等付费提示词内容不予抓取，仅学习其「Prompt + Spec File」工程方法并编写原创模板。`landddding.com` 经核实实际可访问域名为 `landdding.com`。

## X 社区帖子索引

| # | 作者 | 领域 | 摘要 | 链接 |
| ---: | --- | --- | --- | --- |
| 1 | @karpathy | 大型工程 | Karpathy 提出“vibe coding”概念的原帖，描述完全依赖 LLM 自然语言写代码的工作流。 | [原帖](https://x.com/karpathy/status/1886192184808149383) |
| 2 | @bcherny | 大型工程 | Claude Code 负责人宣布 Claude Code 内置语音模式（被 claude-code-tips 仓库引用）。 | [原帖](https://x.com/bcherny/status/2032238378389840018) |
| 3 | @gdb | 大型工程 | Greg Brockman 的推文，被 awesome-chatgpt-prompts（prompts.chat）提示词库作为推荐背书引用。 | [原帖](https://x.com/gdb/status/1602072566671110144) |
| 4 | @woj_zaremba | 大型工程 | OpenAI 联合创始人 Wojciech Zaremba 的推文，被 awesome-chatgpt-prompts 提示词库引用为推荐。 | [原帖](https://x.com/woj_zaremba/status/1601362952841760769) |
| 5 | @clementdelangue | 大型工程 | Hugging Face CEO 的推文，被 awesome-chatgpt-prompts 提示词库引用为推荐。 | [原帖](https://x.com/clementdelangue/status/1830976369389642059) |
| 6 | @ashtom | 大型工程 | 前 GitHub CEO Thomas Dohmke 的推文，被 awesome-chatgpt-prompts 提示词库引用为推荐。 | [原帖](https://x.com/ashtom/status/1887250944427237816) |
| 7 | @sedgabi | UI/UX 设计 | 用 Gemini 3 一句话生成指定主题风格（感恩节史努比）电商商店页面的提示词。 | [原帖](https://x.com/sedgabi/status/1993326264741146985) |
| 8 | @omarsar0 | UI/UX 设计 | 为 AI 游戏设计充满动画的未来感落地页的提示词。 | [原帖](https://x.com/omarsar0/status/1993101718041903565) |
| 9 | @jasonzhou1993 | UI/UX 设计 | 对比 Gemini 3 生成 Hello World 页面并逐步指定 Linear 风格的 UI 提示词实验。 | [原帖](https://x.com/jasonzhou1993/status/1991754086417682891) |
| 10 | @Shin_Engineer | 前端工程 | 用 Next.js + Three.js 构建奢侈手表 3D 产品体验页的详细需求提示词。 | [原帖](https://x.com/Shin_Engineer/status/1991740779652657455) |
| 11 | @hylarucoder | 前端工程 | 让 AI 扮演游戏编程大师，用 WebCodecs 编写塞尔达游戏录屏编辑器的提示词。 | [原帖](https://x.com/hylarucoder/status/1991491913720218098) |
| 12 | @HarshithLucky3 | 前端工程 | 用 Three.js、Anime.js、Tailwind 单文件生成奢侈智能手表 3D 落地页的提示词。 | [原帖](https://x.com/HarshithLucky3/status/1991474311916580881) |
| 13 | @kawai_design | UI/UX 设计 | 一次生成 40 个通用 SVG 图标并附下载按钮的提示词。 | [原帖](https://x.com/kawai_design/status/1991461556597715056) |
| 14 | @laobaishare | 游戏开发 | 生成体素风宝塔花园单文件 HTML 3D 场景的提示词。 | [原帖](https://x.com/laobaishare/status/1991427416603128159) |
| 15 | @laobaishare | UI/UX 设计 | 复刻未来感暗色加密货币数据仪表盘（玻璃拟态）的 UI 提示词。 | [原帖](https://x.com/laobaishare/status/1991427411129561513) |
| 16 | @laobaishare | 前端工程 | 用 SVG 制作带齿轮传动与自平衡车厢的摩天轮机械动画提示词。 | [原帖](https://x.com/laobaishare/status/1991427405538554207) |
| 17 | @laobaishare | UI/UX 设计 | 仿 Keep 风格的中文健身课程网站页面提示词。 | [原帖](https://x.com/laobaishare/status/1991427408323572067) |
| 18 | @laobaishare | 前端工程 | Keep 风格中文健身页，含可点击高亮肌肉的交互式 SVG 人体图的单文件提示词。 | [原帖](https://x.com/laobaishare/status/1991427402757730387) |
| 19 | @laobaishare | UI/UX 设计 | 生成新野兽派（Neo-Brutalist）响应式网站的提示词。 | [原帖](https://x.com/laobaishare/status/1991427399884624333) |
| 20 | @laobaishare | 前端工程 | 调用摄像头的复古拍立得相机网页应用与照片墙的提示词。 | [原帖](https://x.com/laobaishare/status/1991427396625383621) |
| 21 | @songguoxiansen | 产品与文档 | 用贴纸拼贴记录梦境并生成塔罗风梦境卡片的中文 Web 应用提示词。 | [原帖](https://x.com/songguoxiansen/status/1991424776473317412) |
| 22 | @masahirochaen | 前端工程 | 用 React、react-three-fiber、Tailwind 和 Gemini API 构建 3D 积木搭建应用的提示词。 | [原帖](https://x.com/masahirochaen/status/1991414295398346786) |
| 23 | @hellokaton | 产品与文档 | 粘贴推文后由后端调用 Gemini API 推断 MBTI 的 Linear 风格分析器应用提示词。 | [原帖](https://x.com/hellokaton/status/1991413950098075659) |
| 24 | @songguoxiansen | 产品与文档 | AI 汉服衣橱虚拟试穿应用（上传照片一键试穿各朝代汉服）的提示词。 | [原帖](https://x.com/songguoxiansen/status/1991408418658349419) |
| 25 | @Lessnoise365 | 前端工程 | 以摩托罗拉寻呼机为主题的复古打字机网页应用提示词。 | [原帖](https://x.com/Lessnoise365/status/1991391000833716683) |
| 26 | @songguoxiansen | 产品与文档 | 以绘本形式讲述星座希腊神话故事的中文 Web 应用提示词。 | [原帖](https://x.com/songguoxiansen/status/1991329649419530336) |
| 27 | @songguoxiansen | 产品与文档 | 面向年轻人的赛博风现代黄历 Web 应用提示词。 | [原帖](https://x.com/songguoxiansen/status/1991315808338014231) |
| 28 | @bggg_ai | 前端工程 | 复古拍立得风格摄像头网页应用（快门出片）的提示词。 | [原帖](https://x.com/bggg_ai/status/1991310988201849346) |
| 29 | @benhylak | 3D·动作·特效 | 为虚构“数字热狗”创业公司设计带鼠标交互着色器与抖动效果的极繁主义网站提示词。 | [原帖](https://x.com/benhylak/status/1991225744194691289) |
| 30 | @SRKDAN | 3D·动作·特效 | GLSL 光线步进 Mandelbulb 分形加音频响应粒子与 Bloom 的 Three.js 提示词。 | [原帖](https://x.com/SRKDAN/status/1991210377179234355) |
| 31 | @ardadoteth | UI/UX 设计 | 让 AI 扮演 makemepulse 设计工作室为客户打造网站的角色提示词。 | [原帖](https://x.com/ardadoteth/status/1991203658269090295) |
| 32 | @fangyex | 3D·动作·特效 | 用 Mediapipe 人脸关键点 + Three.js 实现实时激光眼特效的提示词。 | [原帖](https://x.com/fangyex/status/1991186281704173931) |
| 33 | @agno_three | 游戏开发 | 用 Three.js 复刻 Minecraft 生存模式的游戏开发提示词。 | [原帖](https://x.com/agno_three/status/1991176488289223136) |
| 34 | @godofprompt | UI/UX 设计 | 生成企业级交互式响应式落地页的通用提示词模板。 | [原帖](https://x.com/godofprompt/status/1991146150859039013) |
| 35 | @songguoxiansen | 产品与文档 | 每日介绍一种中国传统色的 Web 应用提示词。 | [原帖](https://x.com/songguoxiansen/status/1991137382876541379) |
| 36 | @karminski3 | 前端工程 | 单 HTML 文件实现类 Word 富文本编辑器的编码测试提示词。 | [原帖](https://x.com/karminski3/status/1991136616312963096) |
| 37 | @hellokaton | UI/UX 设计 | 以审美在线的前端工程师身份生成“中文推特 KOL 排行榜”落地页的提示词。 | [原帖](https://x.com/hellokaton/status/1991044658638840304) |
| 38 | @songguoxiansen | 产品与文档 | 一句话生成英语学习绘本 Web 应用的提示词。 | [原帖](https://x.com/songguoxiansen/status/1991039234632003693) |
| 39 | @songguoxiansen | 数据与AI工程 | 生成抖音推荐算法原理演示动画的提示词。 | [原帖](https://x.com/songguoxiansen/status/1991030405198458940) |
| 40 | @gkxspace | 前端工程 | 多级齿轮联动系统交互动画的提示词。 | [原帖](https://x.com/gkxspace/status/1990963691433701755) |
| 41 | @ai_muzi | 前端工程 | 带爆炸视觉效果的视差滚动首页提示词。 | [原帖](https://x.com/ai_muzi/status/1990905917735317857) |
| 42 | @masahirochaen | UI/UX 设计 | 基于输入文本用 React 生成高端瑞士风格落地页的生成器规范提示词。 | [原帖](https://x.com/masahirochaen/status/1990905875104739689) |
| 43 | @gkxspace | UI/UX 设计 | 玻璃拟态霓虹界面 UI 的简短提示词。 | [原帖](https://x.com/gkxspace/status/1990890398005219692) |
| 44 | @gkxspace | 前端工程 | 用 SVG 绘制特斯拉 FSD 道路识别交互演示的提示词。 | [原帖](https://x.com/gkxspace/status/1990845658706612581) |
| 45 | @jacobsamro | UI/UX 设计 | 一句话复刻 GitHub 上 React 项目页面 UI 的提示词。 | [原帖](https://x.com/jacobsamro/status/1990844468996813279) |
| 46 | @sabosugi | 游戏开发 | 用 three.js 创建可第一人称漫游的美术馆场景提示词。 | [原帖](https://x.com/sabosugi/status/1990840115984294112) |
| 47 | @goodfellow_ian | 游戏开发 | Ian Goodfellow 分享：根据图片生成单页 threejs 体素艺术场景的提示词。 | [原帖](https://x.com/goodfellow_ian/status/1990839056331337797) |
| 48 | @AlanShiflett | 游戏开发 | 带打乱与自动还原按钮的 3D 魔方 Web 应用提示词。 | [原帖](https://x.com/AlanShiflett/status/1990834197414785280) |
| 49 | @lepadphone | UI/UX 设计 | 用 Gemini 一句话设计剪映（CapCut）式视频编辑器 UI 的提示词。 | [原帖](https://x.com/lepadphone/status/1990834118511505486) |
| 50 | @gkxspace | 游戏开发 | 单 HTML 文件实现完整台球游戏的提示词。 | [原帖](https://x.com/gkxspace/status/1990822470308221043) |
| 51 | @gkxspace | UI/UX 设计 | 生成“量子核心监控系统”单页 HTML/SVG 仪表盘的提示词。 | [原帖](https://x.com/gkxspace/status/1990818141610324361) |
| 52 | @JiahaoYang_art | 视频创作 | Seedance 2.0 生成 15 秒电影感日式纯爱短片的视频提示词。 | [原帖](https://x.com/JiahaoYang_art/status/2033119940216344616) |
| 53 | @johnAGI168 | 视频创作 | Seedance 2.0 好莱坞高定时装奇幻大片风格的结构化视频提示词。 | [原帖](https://x.com/johnAGI168/status/2025849650654122348) |
| 54 | @johnAGI168 | 视频创作 | Seedance 2.0 现代田园美学治愈系短片的结构化视频提示词。 | [原帖](https://x.com/johnAGI168/status/2021818021354848258) |
| 55 | @johnAGI168 | 视频创作 | Seedance 2.0 真人版动漫“水之呼吸 vs 雷之呼吸”对决特效视频提示词。 | [原帖](https://x.com/johnAGI168/status/2021610292979876208) |
| 56 | @songguoxiansen | 视频创作 | Seedance 2.0 分秒分镜的“80 岁说唱老人”街头 MV 视频提示词。 | [原帖](https://x.com/songguoxiansen/status/2033175478765289598) |
| 57 | @CharaspowerAI | 视频创作 | Seedance 2 夜间街头赛车电影感镜头序列提示词。 | [原帖](https://x.com/CharaspowerAI/status/2039651574297792688) |
| 58 | @Gundys69 | 视频创作 | Grok Imagine 生成 CIA 电脑人脸扫描并定位目标的视频提示词。 | [原帖](https://x.com/Gundys69/status/2125352434570567771) |
| 59 | @Sakekinsijin | 视频创作 | Grok Imagine“人类瞬间消失会怎样”15 秒竖屏定格动画视频的制作规格提示词。 | [原帖](https://x.com/Sakekinsijin/status/2125255861128077806) |
| 60 | @HaluAIArt | 视频创作 | Grok Imagine 欧式露台粉发蝴蝶少女 15 秒电影感视频提示词。 | [原帖](https://x.com/HaluAIArt/status/2124812705286545673) |
| 61 | @Aiminithoughts | 视频创作 | Grok Imagine 心形吊坠变形组装成未来超级摩托的视频提示词。 | [原帖](https://x.com/Aiminithoughts/status/2124697159828373968) |
| 62 | @Aiminithoughts | 视频创作 | Grok Imagine 心形反应堆发光变身未来装甲的视频提示词。 | [原帖](https://x.com/Aiminithoughts/status/2124687802734678120) |
| 63 | @Aiminithoughts | 视频创作 | Grok Imagine 赛博天使展开银色机械翅膀变身的视频提示词。 | [原帖](https://x.com/Aiminithoughts/status/2124568642608300232) |
| 64 | @lighthouse42f | 视频创作 | Grok Imagine 雪山玻璃天文台与发光蝴蝶的黄昏场景视频提示词。 | [原帖](https://x.com/lighthouse42f/status/2123825272348889247) |
| 65 | @RockGrokAI | 视频创作 | Grok Imagine 液态金线在黑玻璃上汇聚成雕塑的微距环绕镜头视频提示词。 | [原帖](https://x.com/RockGrokAI/status/2123789657842328011) |
| 66 | @RockGrokAI | 视频创作 | Grok Imagine 生物机械大教堂中舞者后仰的宽画幅电影感提示词。 | [原帖](https://x.com/RockGrokAI/status/2123575803376259559) |
| 67 | @ViceCityClipsX | 视频创作 | Grok Imagine 生成 GTA6 角色 Lucia 驾驶宝马穿街的视频提示词。 | [原帖](https://x.com/ViceCityClipsX/status/2123306479797330326) |
| 68 | @hanagekkou | 视频创作 | Grok Imagine 银翼黑发女魔法师与绿色能量球的奇幻视频提示词。 | [原帖](https://x.com/hanagekkou/status/2123303256768352580) |
| 69 | @HaluAIArt | 视频创作 | Grok Imagine 12 秒窗边午后女子静谧时刻的真人感视频提示词。 | [原帖](https://x.com/HaluAIArt/status/2123257455878754415) |
| 70 | @SherryBossMama | 视频创作 | Grok Imagine 特斯拉 Optimus 机器人军团行进时代广场的视频提示词。 | [原帖](https://x.com/SherryBossMama/status/2122930521269526583) |
| 71 | @GCSantiniX | 视频创作 | 用 Grok Imagine 将《经济学人》封面图片动态化的图生视频提示词。 | [原帖](https://x.com/GCSantiniX/status/2122876989698875451) |
| 72 | @stark_nico99 | 图像创作 | Nano Banana Pro 生成名人肖像+中英文名言宽幅卡片的可参数化提示词。 | [原帖](https://x.com/stark_nico99/status/1991718646570426763) |
| 73 | @MansiSanghani1 | 图像创作 | Nano Banana Pro 液态玻璃 Bento 网格 8 模块产品信息图的系统指令式提示词。 | [原帖](https://x.com/MansiSanghani1/status/2013550795224961492) |
| 74 | @akirakudo_ai | 图像创作 | 根据人物照片生成手绘风 note 文章头图的 Nano Banana Pro 提示词。 | [原帖](https://x.com/akirakudo_ai/status/1992096860765561190) |
| 75 | @FlorianGallwitz | 图像创作 | 生成标注各联邦州的水彩风德国地图的提示词。 | [原帖](https://x.com/FlorianGallwitz/status/1991796624646091091) |
| 76 | @songguoxiansen | 图像创作 | 保持人脸一致的 2026 新年祝福四宫格写真提示词。 | [原帖](https://x.com/songguoxiansen/status/2005822648027091031) |
| 77 | @AllaAisling | 图像创作 | 19 世纪美国专利文件风格的发明图纸生成提示词。 | [原帖](https://x.com/AllaAisling/status/2004212035333365763) |
| 78 | @okknews | 图像创作 | 把 AI 新闻总结成老师板书风格图解的提示词。 | [原帖](https://x.com/okknews/status/1992173611520868372) |
| 79 | @dotey | 图像创作 | 宝玉分享的结构化 Markdown 镜前自拍宅系房间场景生图提示词。 | [原帖](https://x.com/dotey/status/1976485558319722711) |
| 80 | @VoxcatAI | 图像创作 | 用江户浮世绘木版画重新诠释现代场景的提示词。 | [原帖](https://x.com/VoxcatAI/status/1995497350543110411) |
| 81 | @AJMorales73 | 图像创作 | 手工定格动画黏土木偶微距肖像的提示词。 | [原帖](https://x.com/AJMorales73/status/2125214098938048614) |
| 82 | @kawagoe_ai | 图像创作 | Nano Banana 2 用人脸图+服装图双参考生成写实人像的提示词。 | [原帖](https://x.com/kawagoe_ai/status/2125012883276992564) |
| 83 | @dreamydigiarts | 图像创作 | 复古胶片颗粒感黄金时刻抱白玫瑰人像提示词。 | [原帖](https://x.com/dreamydigiarts/status/2124337084575932832) |
| 84 | @aynellex | 图像创作 | 超写实海边人像的提示词。 | [原帖](https://x.com/aynellex/status/2123415106650611885) |
| 85 | @kawagoe_ai | 图像创作 | 人脸贴玻璃搞怪竖版实拍人像的结构化参考图提示词。 | [原帖](https://x.com/kawagoe_ai/status/2123293895543185501) |
| 86 | @xnouraya | 图像创作 | 参考图复刻戴刺绣棒球帽女性写实人像的提示词。 | [原帖](https://x.com/xnouraya/status/2122701137539399799) |
| 87 | @Elvorya | 图像创作 | 严格保持身份特征的超写实冬季时尚人像提示词。 | [原帖](https://x.com/Elvorya/status/2121243826673349104) |
| 88 | @LoveAiko2003 | 图像创作 | 人脸+服装参考的超写实高层公寓自拍人像提示词。 | [原帖](https://x.com/LoveAiko2003/status/2121201759297339607) |
| 89 | @LoveAiko2003 | 图像创作 | 中式室内长椅场景的服装参考人像提示词。 | [原帖](https://x.com/LoveAiko2003/status/2118658181018907099) |
| 90 | @JamilAI55 | 图像创作 | 黄金时刻室内情侣竖版特写人像提示词。 | [原帖](https://x.com/JamilAI55/status/2118522982247309322) |
| 91 | @LoveAiko2003 | 图像创作 | 甜甜圈遮眼趣味极近特写人像提示词。 | [原帖](https://x.com/LoveAiko2003/status/2118475455150039154) |
| 92 | @JimmyCarsttle | 图像创作 | 东京涩谷酒店浴室手机闪光灯镜前自拍提示词。 | [原帖](https://x.com/JimmyCarsttle/status/2118144960243572839) |
| 93 | @JimmyCarsttle | 图像创作 | 用手指、表盘时间、镜像等细节对比 Nano Banana 与 GPT Image 的测试提示词。 | [原帖](https://x.com/JimmyCarsttle/status/2118025493119136101) |
| 94 | @JimmyCarsttle | 图像创作 | 适用于 GPT Image 与 Nano Banana 的 iPhone 质感图书馆写实人像提示词。 | [原帖](https://x.com/JimmyCarsttle/status/2115828745101828419) |
| 95 | @kawagoe_ai | 图像创作 | Nano Banana 带狗写实街拍的分项结构化提示词。 | [原帖](https://x.com/kawagoe_ai/status/2115291131521241198) |
| 96 | @LoveAiko2003 | 图像创作 | Nano Banana Pro 湖中岩石人像的对比测试提示词。 | [原帖](https://x.com/LoveAiko2003/status/2113604713631678955) |
| 97 | @kawai_design | 图像创作 | 以附件书籍为主体生成日式电车广告风图片的规格化提示词。 | [原帖](https://x.com/kawai_design/status/1992142466255114727) |
| 98 | @timedoctor_nft | 图像创作 | Nano Banana Pro JSON 结构超现实高定时尚人像提示词。 | [原帖](https://x.com/timedoctor_nft/status/2123499567270248845) |
| 99 | @timedoctor_nft | 图像创作 | 头发化作巨大鸟巢的 JSON 结构超现实肖像提示词。 | [原帖](https://x.com/timedoctor_nft/status/2122782942678094209) |
| 100 | @timedoctor_nft | 图像创作 | 悬浮白色皮革缆车与白玫瑰的 JSON 编辑大片人像提示词。 | [原帖](https://x.com/timedoctor_nft/status/2121294296049389593) |
| 101 | @dreamydigiarts | 图像创作 | 射箭主题时尚编辑摄影提示词。 | [原帖](https://x.com/dreamydigiarts/status/2119059798884823085) |
| 102 | @imzaibmalik | 图像创作 | 泰姬陵建造过程多场景纪录片风参数化提示词。 | [原帖](https://x.com/imzaibmalik/status/2117785897567674490) |
| 103 | @Gdgtify | 图像创作 | 把随机物体转化为地标建筑的 2x2 网格分析式提示词。 | [原帖](https://x.com/Gdgtify/status/2105051745303114040) |
| 104 | @OlatundeAI | 图像创作 | 分析产品并生成四分区商业广告参考图的工作流提示词。 | [原帖](https://x.com/OlatundeAI/status/2101379401703116870) |
| 105 | @AIGuideNote | 图像创作 | 左右页手写便签风菜谱插画的输入数据模板提示词。 | [原帖](https://x.com/AIGuideNote/status/2098528281293381651) |
| 106 | @AIGuideNote | 图像创作 | 手写风三步流程图幻灯片的模板化提示词。 | [原帖](https://x.com/AIGuideNote/status/2098480666380038330) |
| 107 | @heathergreen | 图像创作 | 复古英国讽刺漫画风格插画提示词。 | [原帖](https://x.com/heathergreen/status/2097112687675117974) |
| 108 | @ofer_shapira | 数据与AI工程 | 把企业营收报告生成清晰信息图图表的提示词。 | [原帖](https://x.com/ofer_shapira/status/2095056890828816510) |
| 109 | @lovimg_com | 图像创作 | 四城市复古日式旅行手账编辑拼贴提示词。 | [原帖](https://x.com/lovimg_com/status/2094308761930518987) |
| 110 | @Strength04_X | 图像创作 | 10 格俯拍烹饪分镜编辑排版提示词。 | [原帖](https://x.com/Strength04_X/status/2093994617268322412) |
| 111 | @Gdgtify | 图像创作 | 区域文化图鉴海报（南半球冷门早餐）2x2 网格提示词。 | [原帖](https://x.com/Gdgtify/status/2093324721693868044) |
| 112 | @heathergreen | 图像创作 | 带泡泡字标语的黑白线稿涂色页插画提示词。 | [原帖](https://x.com/heathergreen/status/2091812770274492604) |
| 113 | @Strength04_X | 图像创作 | 专业牛肉塔可产品摄影提示词。 | [原帖](https://x.com/Strength04_X/status/2091192289385451787) |
| 114 | @StanMacNabb | 图像创作 | 水滴内含银河的微距超写实折射提示词。 | [原帖](https://x.com/StanMacNabb/status/2118105347457978844) |
| 115 | @iamdomprompt | 图像创作 | 90 年代黑色动作片女主角风格的分项提示词。 | [原帖](https://x.com/iamdomprompt/status/2112081503635067351) |
| 116 | @Gertywood5 | 图像创作 | 多参考图合成好莱坞科幻电影剧照（指定人物、场景与调色）的提示词。 | [原帖](https://x.com/Gertywood5/status/2107715555411247528) |
| 117 | @elio_ia | 图像创作 | 1923 年南极探险档案照片风格的历史写实对比提示词。 | [原帖](https://x.com/elio_ia/status/2104929448155844935) |
| 118 | @NsoforN68641 | 图像创作 | 扮演缩略图设计师为图片添加醒目字幕的 YouTube 封面提示词。 | [原帖](https://x.com/NsoforN68641/status/2100528242935406983) |
| 119 | @SheBuildsAI_ | 图像创作 | JSON 结构的受损飞船孤独宇航员电影感提示词。 | [原帖](https://x.com/SheBuildsAI_/status/2097384480181018752) |
| 120 | @qwertyu_alex | 图像创作 | 把照片转为正面直视高清棚拍肖像的提示词。 | [原帖](https://x.com/qwertyu_alex/status/2095226945437143283) |
| 121 | @image__lab | 图像创作 | 生成甲子园高中棒球决赛电视转播画面截图的提示词。 | [原帖](https://x.com/image__lab/status/2090876589949255789) |
| 122 | @Gdgtify | 图像创作 | 用类 SQL 伪代码描述的文字排版涌现电影海报 2x2 网格提示词。 | [原帖](https://x.com/Gdgtify/status/2083089277542351177) |
| 123 | @Gdgtify | 图像创作 | 亚洲城市微缩立体书（pop-up book）实景模型的规则化提示词。 | [原帖](https://x.com/Gdgtify/status/2082221056652443680) |
| 124 | @getimg_ai | 图像创作 | 把办公室咖啡机做成科幻 Boss 战封面图的提示词。 | [原帖](https://x.com/getimg_ai/status/2074492631569301673) |
| 125 | @Its_shah2i0 | 图像创作 | 巨人女子坐在威尼斯圣马可广场的超现实提示词。 | [原帖](https://x.com/Its_shah2i0/status/2072340606400045317) |
| 126 | @Gdgtify | 图像创作 | 用类 C 伪代码描述的体育纪录片主视觉海报提示词。 | [原帖](https://x.com/Gdgtify/status/2071629767795937759) |
| 127 | @Madhuribhai | 图像创作 | 顶级制作暗黑奇幻动漫电影画面风格提示词。 | [原帖](https://x.com/Madhuribhai/status/2093257994733863137) |

> 说明：X 帖子通过网页检索与公开提示词合集（如 awesome-nano-banana-pro-prompts 等）中引用的原帖链接收集，均保留作者与原帖链接；如需移除请提 Issue。