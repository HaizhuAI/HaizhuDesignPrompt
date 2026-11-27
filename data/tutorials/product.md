# 产品与文档 提示词开发教程

产品与文档类提示词服务于产品经理、技术负责人、研究员与创业者：写 PRD、拆用户故事、做访谈与竞品分析、写 RFC 和 README、排路线图、写落地页与 BP。这类任务的难点不在“写得出来”，而在**写得准、写得可执行、经得起追问**。大模型很擅长生成看起来专业的文档，但也最容易生成空洞、编造、无法落地的“正确的废话”。好的提示词要把框架、证据与验收标准一起交给模型。

## 一、核心心法

1. **框架先行**：PRD、RFC、ADR、OKR、JTBD、RICE 都是被反复验证过的结构。直接在提示词中给出结构，比让模型自由发挥稳定得多。
2. **证据驱动，禁止编造**：所有数字、用户原话、竞品信息必须来自输入或标注【假设】【待核实】。这一条要写进每个提示词的约束里。
3. **为读者写作**：同一份内容，给 VP 的周报要结论先行一屏读完，给研发的 PRD 要可测试，给开发者的 API 文档要示例可复制。在提示词中明确读者与他们要做的决定。
4. **可验收**：需求用 Given-When-Then，KR 用“从基线到目标”，改进项要有负责人和截止日期。不可验收的文档等于没写。
5. **让模型先列假设再写正文**：信息不全时不要停下追问，也不要偷偷脑补，而是显式列出假设，方便评审时集中核对。

## 二、通用结构公式

```text
# Role        资深角色 + 方法论背景（如“熟悉 JTBD 与 Mom Test 的用户研究员”）
# Input       原始材料：想法 / 访谈纪要 / 提交记录 / 数据 / 约束
# Audience    读者是谁，读完要做什么决定
# Structure   明确的文档框架（逐节列出）
# Constraints 证据规则（禁止编造、标注假设）、篇幅、语气、禁用词
# Output      Markdown 正文 + 表格 + Mermaid 图 + 待确认问题清单
```

公式化表达：**高质量文档 = 方法论框架 × 真实输入 × 明确读者 × 可验收标准**。其中“真实输入”决定上限——把访谈原话、真实数据、提交记录贴进去，输出质量会有质的提升。

## 三、推荐工作流

1. **收集原始材料**：会议记录、访谈转写、用户反馈、数据截图描述、Git 提交记录，越原始越好。
2. **选择框架模板**：根据任务选用 PRD、用户故事、RFC、ADR、复盘等模板，并填入读者与约束。
3. **首轮生成 + 假设清单**：让模型输出正文与【假设】列表，人工逐条确认或修正。
4. **对抗式评审**：追加提示“请以挑剔的研发负责人/投资人身份，列出这份文档最薄弱的 5 个点”，再据此修订。
5. **转化为下游产物**：PRD → 用户故事 → v0/Lovable 原型提示词 → 测试用例；提交记录 → Release Notes → CHANGELOG。
6. **沉淀为团队模板**：把调优后的提示词与优秀范例存入团队知识库，持续复用。

## 四、进阶技巧

- **一稿多用**：同一份 PRD，分别生成给研发的技术要点、给设计的交互清单、给管理层的一页纸摘要。
- **结论式标题**：Pitch Deck、周报、报告的每个标题都写成结论（“6 个月留存保持在 65%”），读者只看标题也能理解故事。
- **AI 功能写“质量标准”**：AI 类需求必须包含 rubric、上线门槛、红线错误与评测集，否则研发无法判断何时算完成。
- **原型提示词一次只改一件事**：在 v0、Lovable 中迭代时，每轮只追加一个修改点，比反复重写整段提示词更稳定。
- **启用联网搜索做竞品**：竞品与市场数据时效性强，结合联网搜索并要求标注来源与时间。

```text
请以【挑剔的技术评审人】身份审阅上面的文档：
1. 找出 5 个最薄弱或最可能被追问的点，按严重度排序；
2. 指出所有缺少证据支撑的结论；
3. 给出每个问题的具体修改建议（直接给出修改后的段落）。
```

## 五、常见坑

- **空洞形容词**：“极致体验”“一站式”“强大的”，删掉它们，换成具体数字或场景。
- **把任务当结果**：KR 写成“上线新版官网”，PRD 目标写成“完成某功能”，无法衡量成败。
- **编造数据与原话**：模型会自然地“补全”用户引用和市场数字，务必要求标注来源或【待核实】。
- **没有 Out of Scope**：范围不清导致需求膨胀、延期。
- **复盘变成追责**：出现人名和指责性措辞，团队会隐瞒信息，复盘失去价值。
- **文档过长**：评审人读不完等于没读，用篇幅约束逼迫模型提炼重点。

## 六、推荐工具与开源项目

| 类别 | 项目 | 地址 |
| --- | --- | --- |
| 文本绘图 | Mermaid | https://github.com/mermaid-js/mermaid |
| 手绘白板 | Excalidraw | https://github.com/excalidraw/excalidraw |
| ADR 模板 | MADR | https://github.com/adr/madr |
| ADR 资料合集 | architecture-decision-record | https://github.com/joelparkerhenderson/architecture-decision-record |
| 变更日志规范 | Keep a Changelog | https://github.com/olivierlacan/keep-a-changelog |
| 自动发版 | release-please | https://github.com/googleapis/release-please |
| 提交规范工具链 | conventional-changelog | https://github.com/conventional-changelog/conventional-changelog |
| 文档站点 | Docusaurus | https://github.com/facebook/docusaurus |
| API 文档渲染 | Redoc | https://github.com/Redocly/redoc |
| API 文档 | Swagger UI | https://github.com/swagger-api/swagger-ui |
| Markdown 幻灯片 | Slidev | https://github.com/slidevjs/slidev |
| Markdown 幻灯片 | Marp | https://github.com/marp-team/marp |
| 产品分析/实验 | PostHog | https://github.com/PostHog/posthog |
| 特性开关与 A/B | GrowthBook | https://github.com/growthbook/growthbook |
| 提示词模式库 | Fabric | https://github.com/danielmiessler/fabric |
| AI 原型工具 | v0 / Lovable | https://v0.app 、https://lovable.dev |

> 建议从“结构化 PRD + 用户故事拆分 + PRD 转原型提示词”这条链路开始：一个想法在一小时内就能变成可评审的文档与可点击的原型。
