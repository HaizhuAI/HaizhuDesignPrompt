# 游戏开发 提示词开发教程

## 核心心法

游戏开发是“设计 + 程序 + 美术 + 叙事”的交叉学科，给 AI 写提示词时最大的误区，是把它当成一个会写代码的搜索引擎。真正好用的游戏提示词遵循三条心法：

1. **先给体验目标，再给实现要求。** “跳跃要像 Celeste 一样干脆”比“写一个跳跃脚本”有效得多。模型需要知道“好玩”的标准，才会主动加上土狼时间、跳跃缓冲这些手感细节。
2. **锁定引擎与版本。** Unity 6、UE 5.5、Godot 4.4 的 API 差异巨大，不写版本，模型很容易混用旧 API（如 Godot 3 的 `yield`、Built-in 管线的 `UnityCG.cginc`）。
3. **要求可验证的产出。** 让模型输出调参表、测试用例、试玩观察指标、性能预算，而不是只给一段代码或一段散文。游戏是靠迭代打磨出来的，提示词也要为迭代服务。

## 通用结构公式

下面的公式适用于玩法设计、引擎编程、游戏 AI 和叙事类文本提示词：

```text
# Role        资深<岗位>，熟悉<代表作/方法论>（如 GAS、GOAP、起承转合）
# Context     引擎+版本 / 游戏类型 / 目标平台与性能预算 / 当前问题或试玩反馈
# Task        一句话说明要交付什么，以及“好玩/好用”的标准
# Workflow    1. 诊断 → 2. 设计 → 3. 实现 → 4. 调参 → 5. 验证
# Constraints 技术约束（API 版本、无 GC 分配、数据驱动）+ 设计约束（无暗黑模式、AI 不作弊）
# Output      固定章节：表格 / 代码块（标注文件路径）/ 调参表 / 测试或试玩清单
```

美术资产类图像提示词则使用另一套公式：

```text
<资产类型：概念原画/三视图/精灵表/瓦片集> of <主体>, <游戏类型与视角>,
<构图与网格规则>, <光照与氛围>, <材质与风格>, <禁止项：no text, no watermark>
--ar <画幅> --v 7 --style raw --s <风格化强度>
```

## 推荐工作流

1. **立项对齐**：用一页纸 GDD 模板明确设计支柱与 Won't 清单，把它存为项目知识库，后续所有提示词都引用它。
2. **拆分请求**：大系统（如 GAS 技能框架、GOAP 规划器）先让模型输出架构图与文件树，确认后再分文件生成代码，避免单次输出被截断。
3. **原型验证**：把生成的代码放进白盒场景，跑通后再把真实问题（报错日志、Profiler 数据、试玩录像笔记）贴回给模型诊断。
4. **数据驱动调参**：要求所有数值进入 ScriptableObject / Data Asset / Resource，让策划可以不改代码调手感与数值。
5. **美术定调**：先批量出概念图（加 `--chaos`）选方向，再用 `--sref`、`--oref` 或上传参考图锁定风格，最后再做精灵表、瓦片集等量产资产。
6. **发布前审查**：用性能剖析与移植清单模板逐项核对，并让模型生成回归测试与认证自查清单。

## 进阶技巧

- **以“不做什么”约束模型**：明确写出“不要使用引擎物理参与回滚”“NPC 不能读取玩家真实位置”，能显著降低不合理方案。
- **让模型扮演试玩者**：生成关卡或任务后追问“列出玩家最可能卡关或做出意外行为的 5 个点”，提前补兜底逻辑。
- **结构化输出接引擎**：LLM NPC 对话一定要求严格 JSON，并在引擎侧用 Schema 校验和动作白名单二次过滤。
- **数值先模拟后落地**：经济与成长曲线用 Python 蒙特卡洛模拟跑多种玩家画像，比拍脑袋调表可靠得多。
- **一个对话只做一个系统**：上下文过长时模型会悄悄改写已确认的设定或接口，必要时新开对话并重新附上接口定义。

## 常见坑

- **API 幻觉**：Three.js WebGPU、UE5 GAS 等快速迭代的 API 最容易出错，生成后先对照官方文档和你安装的版本核对导入路径。
- **AI 像素图不是真像素**：生成的精灵表需要在 Aseprite 中最近邻缩放并修帧，导入时关闭压缩、使用 Point 过滤。
- **只看编辑器性能**：Profiler 数据必须来自真机 Development Build，编辑器内的数据会严重失真。
- **分支对话爆炸**：分支叙事要用“分支-收束”结构，Ink 中善用 gather，否则内容量呈指数增长。
- **主机认证细则**：平台认证要求受保密协议约束，模型只能给通用框架，具体条款务必到官方开发者门户核实。

## 推荐工具与开源项目

| 工具/项目 | 用途 | 链接 |
| --- | --- | --- |
| Godot Engine | 开源游戏引擎 | https://github.com/godotengine/godot |
| three.js | Web 3D / WebGPU 渲染 | https://github.com/mrdoob/three.js |
| Bevy | Rust ECS 游戏引擎 | https://github.com/bevyengine/bevy |
| GASDocumentation | UE5 GAS 权威社区文档 | https://github.com/tranek/GASDocumentation |
| ECS Samples | Unity DOTS 官方示例 | https://github.com/Unity-Technologies/EntityComponentSystemSamples |
| ML-Agents | Unity 强化学习智能体 | https://github.com/Unity-Technologies/ml-agents |
| ink | inkle 分支叙事脚本语言 | https://github.com/inkle/ink |
| Yarn Spinner | 对话系统（Unity/Godot） | https://github.com/YarnSpinnerTool/YarnSpinner |
| GGPO / GGRS | 回滚网络代码库 | https://github.com/pond3r/ggpo / https://github.com/gschup/ggrs |
| Rapier | 跨平台物理引擎 | https://github.com/dimforge/rapier |
| Tiled / LDtk | 2D 关卡与瓦片地图编辑器 | https://github.com/mapeditor/tiled / https://github.com/deepnight/ldtk |
| Aseprite | 像素画与精灵动画 | https://github.com/aseprite/aseprite |
