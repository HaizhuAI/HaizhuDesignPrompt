# 大型工程 提示词开发教程

"大型工程"指的是那些**单个提示词装不下**的任务：理解几十万行的代码库、跨季度的重构与迁移、多团队的架构治理、多个 AI Agent 并行开发。这类任务中，AI 的价值不在于一次写出完美代码，而在于**快速建立上下文、把大问题拆成可验证的小步骤、批量执行机械性工作**。人负责边界、决策与审查。

## 一、核心心法

1. **先探索，后计划，再执行**。让 Agent 先只读调研并输出 `PLAN.md`，人审阅后再分阶段实施。这是 Claude Code、Codex、Cursor 等工具处理复杂任务最可靠的模式。
2. **每一步都可验证、可回滚**。把任务拆成"可独立合并、主干随时可发布"的步骤，每步附带验证命令（编译、测试、lint、diff 校验）。
3. **上下文是基础设施**。`AGENTS.md` / `CLAUDE.md`、架构文档、ADR、规格文档（requirements / design / tasks）要像代码一样维护，它们决定了 Agent 的上限。
4. **机器做机械，人做判断**。codemod、批量迁移、补测试、生成文档交给 Agent；架构边界、取舍、风险接受由人决定。
5. **证据驱动**。所有结论要求附 `path:line` 或数据来源；不确定处标注"待确认"。

## 二、通用结构公式

```text
# Role         Staff/Principal 工程师、架构治理或研发效能专家
# Context      仓库规模与结构 | 目标与动机 | 团队/时间/质量约束 | 已有数据
# Phases       Research(只读) → Plan(产出文档, 停下等待确认) → Implement(按步执行并验证)
# Constraints  范围白名单 | 禁止事项(删测试/加依赖/force push) | 每步 PR 规模 | 回滚要求
# Output Format 表格(盘点/风险/里程碑) + Mermaid(依赖/流程) + 可执行命令 + 任务卡
```

Agent 任务卡模板：

```text
目标：将 packages/billing 下的 moment 替换为 dayjs
范围：仅 packages/billing/**（禁止修改其他目录与测试断言）
步骤：运行 codemod → 修复剩余类型错误 → pnpm -F billing test && pnpm -F billing lint
完成标准：命令全部通过；any 数量不增加；输出变更摘要与 TODO 清单
遇到以下情况先停下询问：需要新依赖、需要修改公共接口、测试失败原因不明
```

## 三、推荐工作流

1. **建立上下文**：用"代码库导览"模板让 Agent 产出架构地图与核心链路，保存为 `docs/ONBOARDING.md`；再用 "AGENTS.md 编写" 模板生成项目规则。
2. **盘点与诊断**：用依赖分析、技术债盘点模板量化问题，结合 git churn 找热点，形成优先级。
3. **规格先行**：需求类工作用规格驱动模板产出 requirements / design / tasks 三件套，建立需求-任务-测试追溯矩阵。
4. **计划评审**：复杂改动先写 RFC 或 PLAN.md，明确非目标、备选方案与回滚策略。
5. **分批执行**：重构用 Strangler Fig / Branch by Abstraction，迁移用 codemod + Agent 分批修复；多人多 Agent 并行时"契约先合并"，用 git worktree 隔离。
6. **质量门禁**：大 PR 拆成 Stacked PR；深度审查模板多视角审查；补齐特征测试、变异测试；治理 flaky。
7. **安全交付**：Feature Flag + 金丝雀发布，SLO 燃烧率告警；事故后写无责复盘，改进项进入跟踪系统。
8. **度量改进**：用 DORA / SPACE 观察效果，重点关注 AI 时代的新瓶颈——审查与集成。

## 四、进阶技巧

- **检查点与记忆**：长任务让 Agent 在 PLAN.md 中勾选进度、记录偏差，新会话只需"读 PLAN.md 继续"即可续做。
- **双跑比对**：重写核心逻辑（定价、计费、利息）时，新旧实现影子并行并记录差异，比任何评审都可靠。
- **基线冻结**：架构规则、类型严格度等先用 baseline 冻结存量问题，再禁止新增，逐步清零。
- **审查 Agent**：让一个独立 Agent 按清单审查其他 Agent 的 PR，人只看高风险部分。
- **限制作弊路径**：明确禁止"删除/放宽测试""加 ts-ignore""吞掉异常"，并在完成标准中加入可度量的检查（如 any 数量）。

## 五、常见坑

- 直接让 Agent "重构整个模块"，结果产出数千行无法审查的 diff。
- 没有测试安全网就开始重构或迁移，行为悄悄改变。
- 多个 Agent 同时修改路由注册表、依赖清单等共享文件，合并冲突不断。
- AGENTS.md 写成空洞口号，或命令与 CI 实际不一致。
- 迁移提交与功能提交混在一起，出问题无法回滚。
- 用覆盖率数字衡量测试质量，Agent 生成大量"只调用不断言"的测试。
- 用代码行数衡量 AI 带来的效率，忽视返工率与审查等待时间。

## 六、推荐工具与开源项目

| 工具 / 项目 | 用途 | 链接 |
| --- | --- | --- |
| Claude Code | 终端中的自主编码 Agent | https://github.com/anthropics/claude-code |
| OpenAI Codex CLI | 本地编码 Agent | https://github.com/openai/codex |
| AGENTS.md | Agent 项目说明文件约定 | https://github.com/openai/agents.md |
| GitHub Spec Kit | 规格驱动开发工具包 | https://github.com/github/spec-kit |
| ast-grep | 多语言 AST 搜索与重写 | https://github.com/ast-grep/ast-grep |
| OpenRewrite | Java 等语言的自动化重构与升级 | https://github.com/openrewrite/rewrite |
| jscodeshift | JavaScript/TypeScript codemod | https://github.com/facebook/jscodeshift |
| dependency-cruiser | JS/TS 依赖规则校验 | https://github.com/sverweij/dependency-cruiser |
| Nx / Turborepo | Monorepo 构建与受影响分析 | https://github.com/nrwl/nx / https://github.com/vercel/turborepo |
| Stryker | 变异测试 | https://github.com/stryker-mutator/stryker-js |
| OpenFeature | 厂商中立的 Feature Flag 标准 | https://github.com/open-feature/spec |
| Apache DevLake | 研发效能数据平台（DORA） | https://github.com/apache/incubator-devlake |
