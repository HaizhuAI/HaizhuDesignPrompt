# UI/UX 设计 提示词开发教程

## 一、核心心法

1. **先定义问题，再要界面。** "做一个好看的仪表盘"只会得到平均审美的模板；"运营经理需要在 10 秒内看出本周哪个渠道转化下降"才能得到有用的设计。
2. **把设计系统写进提示词。** 字号层级、8px 间距、圆角、主色、组件库（shadcn/ui、Radix、Material 3）一旦写清，AI 的产出会立刻从"Demo 感"变为"产品感"。
3. **状态比主画面更重要。** 加载、空状态、错误、禁用、无权限……AI 默认只生成理想路径，必须显式要求。
4. **可访问性是底线而不是加分项。** 对比度 ≥ 4.5:1、键盘可达、语义化标签、44px 点击区域，应作为固定约束出现在每个 UI 提示词里。
5. **对抗 AI 平均审美。** 明确美学方向和"不要什么"（紫色渐变、千篇一律的圆角卡片、emoji 图标），才能得到有个性的设计。

## 二、通用结构公式

```text
# Role
资深产品设计师 + 前端工程师（指定参考水准，如 Linear / Stripe）

# Context
- 产品与用户：谁，在什么场景，要完成什么任务
- 业务目标：转化 / 激活 / 效率
- 设计方向：风格关键词 + 参考产品 + 品牌色
- 技术栈：Next.js + Tailwind + shadcn/ui ...

# Task
1. 先输出分析（信息架构 / 线框 / 设计盘点）
2. 再按区块/组件实现
3. 补齐交互状态与响应式

# Constraints
- 设计系统：间距、字号、圆角、颜色令牌
- 无障碍：WCAG 2.2 AA
- 内容：真实文案，禁止 lorem ipsum
- 禁止项：不要的风格与做法

# Output Format
设计说明 → 代码（按文件） → 待确认事项清单
```

## 三、推荐工作流

1. **梳理需求**：用 LLM 输出用户旅程或任务清单，确认页面要回答的核心问题。
2. **定风格**：生成品牌到 UI 的视觉风格指南，并用 Nano Banana Pro / Midjourney 生成 2-3 张概念图做情绪板。
3. **信息架构与线框**：先让 AI 输出 ASCII 线框或 Mermaid 流程图，确认结构后再进入视觉阶段。
4. **生成高保真/代码**：在 v0、Lovable、Bolt.new、Google Stitch 或 Figma Make 中生成首版；复杂项目在 Cursor / Claude Code 中按组件迭代。
5. **逐区块迭代**：每轮只改一个区块，并声明"其他部分保持不变"。
6. **评审**：上传截图做启发式评估与 WCAG 审计，修正问题。
7. **沉淀设计系统**：将令牌、组件规格与文案准则写入项目规则文件（`.cursor/rules`、`CLAUDE.md`、`AGENTS.md`），后续生成自动遵守。
8. **真实用户验证**：AI 评审不能替代用户测试，用可用性测试脚本做 5-6 人小样本验证。

## 四、进阶技巧

- **分析先行**：要求 AI 先输出"设计盘点"（栅格、字号、颜色、组件树）再写代码，截图还原度显著提升。
- **令牌化一切**：颜色、间距、动效都用 CSS 变量或 DTCG 令牌表达，方便主题切换与多平台导出。
- **接入 MCP**：Figma Dev Mode MCP、shadcn/ui MCP、Playwright MCP 能让 Agent 读取真实设计变量、调用组件文档并自动截图回归。
- **视觉自检闭环**：让 Claude Code / Cursor 通过浏览器截图对比设计稿，自我修正间距与对齐。
- **双语与本地化**：文案生成时同时要求中英文版本并标注长度膨胀风险。
- **使用 Skill/规则**：为团队编写 UI 生成规则（禁止项、组件库约定、文案语气），一次编写，处处复用。

## 五、常见坑

- 一次要求生成整个产品，结果每个页面都浅尝辄止且风格不一致。
- 只给形容词（"现代、简洁、高级"），不给数值和参考，得到千篇一律的模板。
- 忽略移动端与暗色模式，后期返工成本高。
- 相信 AI 自报的对比度数值——务必用工具复核。
- 模型对最新平台 API（如 iOS 26 Liquid Glass、Material 3 Expressive）可能产生幻觉，要求其标注不确定之处并提供回退方案。
- 让 AI 生成的 UI 图直接交付——图像中的文字和细节不可编辑，应仅用于探索方向。

## 六、推荐工具与开源项目

| 工具 / 项目 | 说明 | 链接 |
| --- | --- | --- |
| shadcn/ui | 可复制源码的 React 组件集合，AI 生成 UI 的事实标准 | https://github.com/shadcn-ui/ui |
| Radix UI Primitives | 无样式、可访问的底层组件 | https://github.com/radix-ui/primitives |
| Tailwind CSS | 原子化 CSS 框架，AI 生成代码首选 | https://github.com/tailwindlabs/tailwindcss |
| TanStack Table | 无头表格库，适合复杂数据表格 | https://github.com/TanStack/table |
| Motion (Framer Motion) | React 动效库 | https://github.com/motiondivision/motion |
| Style Dictionary | 设计令牌多平台导出工具 | https://github.com/style-dictionary/style-dictionary |
| axe-core | 自动化无障碍检测引擎 | https://github.com/dequelabs/axe-core |
| assistant-ui | 构建 AI 对话界面的 React 组件库 | https://github.com/assistant-ui/assistant-ui |
| screenshot-to-code | 截图/设计稿转代码开源工具 | https://github.com/abi/screenshot-to-code |
| Penpot | 开源设计与原型工具 | https://github.com/penpot/penpot |
| v0 / Lovable / Google Stitch | 主流 AI UI 生成平台 | https://v0.app · https://lovable.dev · https://stitch.withgoogle.com |
