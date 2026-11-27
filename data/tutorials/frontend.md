# 前端工程 提示词开发教程

前端是 AI 编码工具最"卷"的战场：v0、Lovable、Bolt 能一句话生成整页 UI，Cursor、Claude Code、Codex 能在真实仓库里改组件、跑测试。但生成"能看"的页面很容易，生成**可访问、可维护、性能达标、符合团队规范**的生产代码却很难。本教程总结一套可复用的前端提示词方法。

## 一、核心心法

1. **约束比描述更重要**。"做一个好看的登录页"只会得到平均水平的代码；写明"React 19 + Tailwind v4 + shadcn/ui、无 any、SSR 安全、WCAG 2.2 AA"才能得到可合并的代码。技术栈和版本一定要写死，否则模型会混用旧 API（如 Next.js 的 `getServerSideProps` 与 App Router 混写）。
2. **先设计后编码**。让模型先输出交互模型、组件树、Props API 或状态盘点表，你确认后再写代码，返工率会大幅下降。
3. **状态补全意识**。真实 UI 必须有 loading / empty / error / disabled / focus-visible 状态，AI 默认只写"快乐路径"，必须在提示词中显式要求。
4. **把"验证"写进提示词**。要求附带测试（Vitest + Testing Library / Playwright）、axe 断言、Lighthouse 目标，让模型自己对齐质量标准。
5. **上下文工程优先于提示词技巧**。在 Agent 场景，`AGENTS.md`、Figma MCP、Chrome DevTools MCP 提供的真实上下文，比任何花哨措辞都有效。

## 二、通用结构公式

```text
# Role        资深前端/设计系统/性能专家（点明擅长的具体技术与规范）
# Context     技术栈+版本 | 现有组件与 Token | 设计来源 | 业务需求
# Task        编号步骤：先分析/设计 → 再实现 → 再测试/自检
# Constraints 类型安全 | a11y 等级 | SSR/性能预算 | 禁止事项（div 按钮、硬编码色值、新依赖）
# Output Format 固定章节：说明 → 文件树 → 代码块(带路径) → 测试 → 检查清单
```

一个最小可用示例：

```text
# Role
你是精通 React 19 与 WAI-ARIA 的前端工程师。
# Context
栈：Next.js 15 App Router + Tailwind v4 + shadcn/ui；组件：可搜索的多选 Combobox。
# Task
1) 说明 ARIA 交互模型 2) 设计 Props（受控/非受控）3) 实现 4) Vitest 测试含键盘交互
# Constraints
无 any；不新增依赖；SSR 安全；支持 prefers-reduced-motion。
# Output Format
交互说明 / Props 表 / 组件代码 / 测试代码 / 已知限制
```

## 三、推荐工作流

1. **原型阶段**：用 v0 / Lovable / Google AI Studio 生成页面，英文结构化需求 + 一次一个页面，快速验证信息架构与视觉方向。
2. **落库阶段**：把原型代码迁入真实仓库，先让 Claude Code 或 Cursor 阅读 `AGENTS.md`，按团队规范重构（拆组件、替换为已有 Token 与组件）。
3. **设计还原**：连接 Figma Dev Mode MCP，选中具体 Frame，让模型先输出"Token/组件映射表"再写代码，杜绝魔法数字。
4. **数据与状态**：服务端状态交给 TanStack Query 或 RSC，URL 能表达的状态放 URL；用 OpenAPI 生成类型安全客户端。
5. **测试**：单元测试用 Testing Library（getByRole 优先），核心旅程用 Playwright；有 Playwright MCP 时让 Agent 先真实走一遍页面再生成 locator。
6. **性能与可访问性审计**：用 Lighthouse / Chrome DevTools MCP 录制 trace，把数据喂给"Core Web Vitals 诊断"模板；用 axe + 键盘手测做 a11y 审计。
7. **代码评审**：PR 中接入 Claude / Codex 自动评审，意见按 🔴🟡🟢 分级。

## 四、进阶技巧

- **两段式提示**：第一轮只要"分析与方案"，第二轮再说"按方案实现"，在复杂组件和迁移任务上效果显著。
- **反例约束**：直接列出 AI 常犯的错，例如"禁止用 useEffect 取数""禁止 default export""禁止修改测试使其通过"。
- **截图 + 描述**：多模态模型做截图转代码时，要求先描述布局、颜色 HEX 与字号层级，再编码，还原度明显提升。
- **让模型说"不确定"**：要求输出"假设与不确定项"，比让它自信地编造更安全。
- **版本漂移提示**：Next.js、React、Tailwind 迭代快，在提示中加一句"如 API 与当前版本不一致请指出"，可减少过时写法。

## 五、常见坑

- 只描述外观不写技术约束，结果每次生成的技术栈都不同。
- 一次让 v0/Lovable 生成整个应用，导致组件巨大、状态混乱。
- 忽略 SSR：在渲染期访问 `window`，上线后 hydration 报错。
- 动效只写"炫酷"，没有 `prefers-reduced-motion` 与性能约束，导致低端机卡顿。
- 把服务端数据复制到 Zustand/Redux，引发缓存失效混乱。
- 盲目相信 AI 的 a11y 输出：自动化工具只能发现部分问题，必须键盘 + 读屏器手测。

## 六、推荐工具与开源项目

| 工具 / 项目 | 用途 | 链接 |
| --- | --- | --- |
| shadcn/ui | 可拷贝的组件体系，AI 生成 UI 的事实标准 | https://github.com/shadcn-ui/ui |
| Radix Primitives | 无样式、可访问的底层组件 | https://github.com/radix-ui/primitives |
| TanStack Query / Table / Virtual | 服务端状态、表格、虚拟列表 | https://github.com/TanStack |
| Playwright + Playwright MCP | E2E 测试与 Agent 浏览器操作 | https://github.com/microsoft/playwright-mcp |
| Chrome DevTools MCP | 让 Agent 录制性能 trace、调试页面 | https://github.com/ChromeDevTools/chrome-devtools-mcp |
| screenshot-to-code | 截图生成前端代码 | https://github.com/abi/screenshot-to-code |
| axe-core | 自动化可访问性检测 | https://github.com/dequelabs/axe-core |
| openapi-typescript | OpenAPI 生成 TS 类型与 fetch 客户端 | https://github.com/openapi-ts/openapi-typescript |
| Motion | React 动效库（原 Framer Motion） | https://github.com/motiondivision/motion |
| awesome-cursorrules | 社区 Cursor 规则合集，可参考编写 AGENTS.md | https://github.com/PatrickJS/awesome-cursorrules |
