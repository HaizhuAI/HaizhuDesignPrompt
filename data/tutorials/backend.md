# 后端与架构 提示词开发教程

后端与架构类任务的特点是：**正确性重于速度、取舍重于答案**。一个看似合理的缓存方案可能隐藏数秒的不一致窗口，一个"标准"的数据库迁移可能锁住亿级大表。用好 AI 的关键，是让模型像资深架构师一样**先澄清约束、再比较方案、最后给出可验证的落地细节**。

## 一、核心心法

1. **数字驱动**。QPS、数据量、延迟目标、一致性窗口、预算——给出具体数字，模型才能做出有意义的估算与选型。"高并发"三个字毫无信息量，"峰值读 8 万 QPS、写 500"才有。
2. **强制权衡**。要求"每个选型说明为什么不是另一个"，并给出对比表，避免模型堆砌技术名词。
3. **失败路径优先**。分布式系统的难点在失败：超时、重试、重复消息、部分成功。提示词中明确要求"每一步的失败处理与回滚方式"。
4. **证据与推测分离**。排障、性能诊断类任务要求标注"已确认 / 推测"，并给出下一步验证命令，防止模型自信地编造根因。
5. **可执行产出**。最终交付物应是 DDL、OpenAPI YAML、K8s 清单、k6 脚本、告警规则等可以直接运行或校验的文件，而不只是文字。

## 二、通用结构公式

```text
# Role         领域专家身份 + 熟悉的规范/工具（如 RFC 9457、AIP、OTel、Debezium）
# Context      业务场景 | 规模数字 | 一致性/SLO 要求 | 技术栈与团队约束
# Task         澄清需求 → 方案对比 → 推荐方案详细设计 → 失败与回滚 → 验证方式
# Constraints  安全底线 | 兼容性 | 不可接受的方案 | 明确标注推测
# Output Format 表格(对比/决策) + Mermaid(架构/时序) + 代码/配置文件 + 检查清单
```

示例（慢 SQL 诊断）：

```text
# Role 你是能精确解读 EXPLAIN (ANALYZE, BUFFERS) 的 PostgreSQL DBA。
# Context PG16；SQL：...；执行计划：...；orders 表 8000 万行，已有索引 (status)。
# Task 1) 逐节点解读计划 2) 判断根因 3) 给出 SQL 改写/索引/配置方案 4) 生产验证与回滚
# Constraints 评估索引写放大；不确定之处标注并说明需补充的信息。
# Output Format 计划解读 / 根因 / 优化方案 / 验证与回滚
```

## 三、推荐工作流

1. **需求澄清**：先用系统设计模板让推理模型（Claude Opus、GPT-5.x Thinking、Gemini 3 Pro）列出功能/非功能需求与假设，和团队确认。
2. **契约先行**：用 REST/GraphQL/gRPC 模板产出 OpenAPI、SDL 或 Proto，接入 Spectral、`buf breaking` 等 lint，评审通过后再写实现。
3. **决策留痕**：关键选型用 ADR 模板记录，写清"接受的代价"与"验证方式"。
4. **实现与测试**：让 Claude Code / Codex 按分层结构生成服务，使用 Testcontainers 做真实依赖的集成测试，不 mock 自己的数据库。
5. **上线准备**：生成 Dockerfile + K8s 清单、CI/CD 流水线、OpenTelemetry 埋点与 SLO 告警；数据库变更走 expand-contract。
6. **压测与容量**：用 k6 开放模型压测，结合 Little's Law 校验结果并规划容量。
7. **运行与排障**：故障时把日志、指标、堆栈喂给排障模板，先止血后定位，事后复盘。

## 四、进阶技巧

- **角色对抗**：让模型先给方案，再以"挑剔的评审人 / 安全工程师 / SRE"身份攻击这个方案，最后修订，能发现大量隐藏问题。
- **场景演练表**：要求输出"故障场景 | 现象 | 处理"表格（如 Kafka 分区再平衡、Redis 宕机、回调重复），检验设计完整性。
- **分阶段可回滚**：迁移、重构、拆分类任务，要求每个阶段"主干可发布 + 独立回滚"。
- **给出版本**：Spring Boot 3.4、SQLAlchemy 2.0、Next.js 缓存 API 等版本差异大，明确版本可避免过时写法。
- **LLM 应用后端**：RAG 服务务必要求"检索阶段做权限过滤""无依据时拒答""建立评估集"，这是与普通 CRUD 最大的不同。

## 五、常见坑

- 不给规模数字，得到的是教科书式的"万能架构"。
- 盲信"exactly-once"，消费端不做幂等。
- 缓存方案不写不一致窗口，上线后价格、库存出错。
- 在 liveness 探针里检查数据库，依赖抖动引发全量重启。
- 重试不区分幂等性、没有重试预算，引发重试风暴。
- 让模型直接在生产执行 DDL 或排障命令，而未评估锁与风险。
- 安全审计只看注入，忽略 BOLA（对象级越权）这一 API 头号漏洞。

## 六、推荐工具与开源项目

| 工具 / 项目 | 用途 | 链接 |
| --- | --- | --- |
| system-design-primer | 系统设计知识体系 | https://github.com/donnemartin/system-design-primer |
| Spectral | OpenAPI/AsyncAPI 规范 lint | https://github.com/stoplightio/spectral |
| Buf | Protobuf lint 与破坏性变更检测 | https://github.com/bufbuild/buf |
| Testcontainers | 基于真实依赖的集成测试 | https://github.com/testcontainers |
| Debezium | CDC 与 Outbox 事件发布 | https://github.com/debezium/debezium |
| OpenTelemetry Collector | 可观测性数据采集与处理 | https://github.com/open-telemetry/opentelemetry-collector |
| k6 | 现代负载测试工具 | https://github.com/grafana/k6 |
| gh-ost | MySQL 在线表结构变更 | https://github.com/github/gh-ost |
| OpenFGA | Zanzibar 风格的细粒度授权 | https://github.com/openfga/openfga |
| Semgrep | 静态安全扫描与自定义规则 | https://github.com/semgrep/semgrep |
| LiteLLM | 多模型 LLM 网关 | https://github.com/BerriAI/litellm |
