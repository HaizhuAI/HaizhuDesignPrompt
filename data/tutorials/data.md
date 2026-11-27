# 数据与AI工程 提示词开发教程

数据与 AI 工程类提示词覆盖面很广：从写 SQL、做 EDA、分析 A/B 实验，到搭建 RAG、微调模型、部署推理服务。它们有一个共同点——**结果可以被验证**。SQL 能跑出数字，检索能算 Recall，模型能看评测分。因此这一类提示词的关键不是“文采”，而是**给足事实依据（Schema、数据、日志）+ 要求可验证的输出 + 建立评测闭环**。

## 一、核心心法

1. **Grounding 优先**：永远把真实的表结构、字段注释、样例数据、执行计划、报错日志贴给模型。没有 Schema 的 Text-to-SQL、没有 EXPLAIN 的 SQL 优化，都是在让模型猜。
2. **先口径后代码**：数据问题 80% 的错误来自口径不清（时间范围、去重、是否剔除退款）。要求模型先写“理解与假设”，再写代码。
3. **防泄露意识**：建模、预测、评测中最隐蔽的错误是数据泄露——用了未来信息、评测集混入训练集。在提示词中显式要求检查。
4. **检索与生成分开看**：RAG 效果差时，先测检索 Recall，再看生成忠实度。检索不到的内容，再强的模型也答不对。
5. **数据质量 > 数据数量**：微调时 1000 条高质量样本常胜过 10 万条噪声样本。

## 二、通用结构公式

```text
# Role        领域专家身份 + 熟悉的工具栈（如 PostgreSQL 16 / Polars / vLLM）
# Context     业务目标 + 数据事实（Schema / 样例 / 规模 / 执行计划 / 日志）
# Task        分步骤的分析或实现任务
# Rules       口径约定、防泄露、性能约束、禁止臆造字段
# Validation  如何验证结果正确（对账、基线对比、单测、指标）
# Output      理解与假设 → 代码（可直接运行）→ 结果解读 → 风险与下一步
```

公式化表达：**可靠输出 = 真实上下文 + 明确口径 + 可执行代码 + 验证方法**。其中“验证方法”最常被省略，却最能防止模型一本正经地给出错误答案。

## 三、推荐工作流

1. **准备上下文包**：DDL + 字段注释 + 5 行样例数据 + 数据规模 + 业务口径文档。保存为可复用的文本片段。
2. **让模型先复述理解**：要求输出“理解与假设”，由你或业务方确认后再生成代码。
3. **生成代码并运行**：在 Claude Code / Cursor / Jupyter 中执行，把报错或结果回贴给模型迭代。
4. **交叉验证**：与已知总数对账、与 Naive 基线对比、换一种方法复算关键数字。
5. **固化为评测集**：RAG、抽取、微调类任务，把验证过的样本沉淀为评测集，接入 CI。
6. **工程化**：dbt 模型、Airflow/Dagster 管道、数据质量规则、可观测性一起上线。

## 四、进阶技巧

- **结构化输出 + evidence**：信息抽取时要求每个字段附原文证据，并使用 API 原生 JSON Schema（strict）模式，再用 Pydantic 二次校验。
- **Contextual Retrieval**：给每个文本块生成 50–100 字的上下文前缀再做 embedding，配合混合检索与 Rerank，可显著降低检索失败率；批量处理时利用 Prompt Caching 降本。
- **合成数据靠维度矩阵**：多样性来自“主题 × 难度 × 画像 × 风格 × 边界”的组合采样，而不是单纯提高温度。
- **Judge 交叉与校准**：用不同厂商模型做 Judge、交换 A/B 位置两次，再用 50 条人工标注计算一致性。
- **容量先算后调**：部署 vLLM 前先估算权重显存与 KV Cache，再决定量化与张量并行。

```python
# 结构化抽取的工程化模式（伪代码）
resp = client.responses.parse(model=MODEL, input=prompt, text_format=Invoice)  # 原生 schema
try:
    data = Invoice.model_validate(resp.output_parsed)
except ValidationError as e:
    data = retry_with_error(prompt, str(e))  # 携带校验错误重试一次
```

## 五、常见坑

- **只给问题不给 Schema**：模型会臆造字段名，SQL 看似合理却无法执行。
- **JOIN 重复计数**：一对多关联后直接 SUM，金额被放大；提示词中要明确要求检查粒度。
- **AUC 高得离谱**：多半是泄露，先检查特征的时间边界。
- **A/B 实验提前偷看**：未达预定样本量就停止实验，假阳性大增；SRM 未通过时结论无效。
- **合成数据同质化**：开头千篇一律，模型学到模板而非能力。
- **chat template 不匹配**：微调后输出重复或乱码，常因训练与推理模板不一致。

## 六、推荐工具与开源项目

| 类别 | 项目 | 地址 |
| --- | --- | --- |
| RAG 框架 | LlamaIndex | https://github.com/run-llama/llama_index |
| RAG 引擎 | RAGFlow | https://github.com/infiniflow/ragflow |
| 文档解析 | Docling | https://github.com/docling-project/docling |
| 文档解析 | MinerU | https://github.com/opendatalab/MinerU |
| 图谱 RAG | Microsoft GraphRAG | https://github.com/microsoft/graphrag |
| 轻量图谱 RAG | LightRAG | https://github.com/HKUDS/LightRAG |
| RAG 评测 | Ragas | https://github.com/explodinggradients/ragas |
| 向量数据库 | Qdrant | https://github.com/qdrant/qdrant |
| 向量数据库 | Milvus | https://github.com/milvus-io/milvus |
| 高效微调 | Unsloth | https://github.com/unslothai/unsloth |
| 后训练 | Hugging Face TRL | https://github.com/huggingface/trl |
| 一站式微调 | LLaMA-Factory | https://github.com/hiyouga/LLaMA-Factory |
| 推理服务 | vLLM | https://github.com/vllm-project/vllm |
| 统一模型网关 | LiteLLM | https://github.com/BerriAI/litellm |
| 数据建模 | dbt-core | https://github.com/dbt-labs/dbt-core |
| 编排 | Dagster | https://github.com/dagster-io/dagster |
| 编排 | Apache Airflow | https://github.com/apache/airflow |
| 数据质量 | Great Expectations | https://github.com/great-expectations/great_expectations |
| 数据处理 | Polars | https://github.com/pola-rs/polars |
| 时间序列 | StatsForecast | https://github.com/Nixtla/statsforecast |

> 建议从“Text-to-SQL + 口径确认”与“RAG 评测集”两个模板起步：前者立刻提升日常效率，后者为后续所有 AI 工程优化提供可度量的基准。
