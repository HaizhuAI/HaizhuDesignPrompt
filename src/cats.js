// Category spectrum — order defines the angle in the prism and the star map.
export const CATS = [
  { id: 'image', zh: '图像创作', en: 'Image', c: '#ff4d6d', desc: 'Midjourney / GPT-Image / Nano Banana / Flux 的摄影、插画、商业海报与图像编辑提示词。' },
  { id: 'video', zh: '视频创作', en: 'Video', c: '#ff8a3d', desc: 'Veo / Sora / Kling / Seedance 的镜头语言、运镜、分镜与广告短片提示词。' },
  { id: 'ui', zh: 'UI/UX 设计', en: 'Interface', c: '#ffc93d', desc: '页面生成、设计系统、移动端、数据后台与 UX 评审提示词。' },
  { id: 'frontend', zh: '前端工程', en: 'Frontend', c: '#b8f23d', desc: '组件、状态、性能、测试与 Cursor Rules 等前端 AI 编程提示词。' },
  { id: 'backend', zh: '后端与架构', en: 'Backend', c: '#3df27a', desc: 'API 设计、数据库、分布式架构、可靠性与云原生交付提示词。' },
  { id: 'game', zh: '游戏开发', en: 'Game', c: '#3df2d2', desc: '玩法设计、引擎编程、游戏 AI、美术资产与叙事文案提示词。' },
  { id: 'vfx', zh: '3D·动作·特效', en: '3D / VFX', c: '#3dc2ff', desc: 'Blender / Houdini / Three.js / Shader、动作动画与程序化特效提示词。' },
  { id: 'engineering', zh: '大型工程', en: 'Engineering', c: '#3d7bff', desc: '代码库理解、重构迁移、AGENTS.md、架构治理与质量交付提示词。' },
  { id: 'reverse', zh: '逆向工程', en: 'Reverse', c: '#7a5cff', desc: '授权范围内的静态/动态分析、恶意样本研判、协议与固件审计、CTF。' },
  { id: 'agent', zh: 'Agent·MCP', en: 'Agents', c: '#b05cff', desc: '智能体设计、MCP Server 开发、多智能体编排与评测安全提示词。' },
  { id: 'data', zh: '数据与AI工程', en: 'Data / ML', c: '#ff5cd6', desc: '数据分析、RAG、微调、LLMOps 与机器学习工程提示词。' },
  { id: 'product', zh: '产品与文档', en: 'Product', c: '#ff5c9a', desc: 'PRD、用户研究、技术文档、规划管理与增长策略提示词。' },
  { id: 'general', zh: '通用角色', en: 'Personas', c: '#e9e7f5', desc: '社区经典角色扮演提示词（prompts.chat 等），一键设定 AI 身份。' },
]
export const CAT = Object.fromEntries(CATS.map((c) => [c.id, c]))
export const catColor = (id) => (CAT[id] || CAT.general).c
export const catName = (id) => (CAT[id] || { zh: id }).zh

export const MODELS = ['GPT-5.1', 'Claude Opus 4.5', 'Gemini 3 Pro', 'Nano Banana Pro', 'GPT-Image', 'Midjourney v7', 'Flux 2', 'Veo 3.1', 'Sora 2', 'Kling 2.5', 'Seedance', 'Runway Gen-4', 'Cursor', 'Claude Code', 'Codex', 'v0', 'Lovable', 'Unity', 'Unreal 5', 'Godot', 'Blender', 'Houdini', 'Three.js', 'Ghidra', 'IDA Pro', 'Frida', 'MCP', 'LangGraph']
