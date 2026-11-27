# 3D·动作·特效 提示词开发教程

3D、动画与特效是“艺术 + 工程”交叉最深的领域：同一个需求，既要描述清楚视觉目标，又要约束软件版本、单位、性能预算与管线规范。本教程总结让 GPT-5.x、Claude、Gemini 以及 Veo 3、Kling、Meshy 等模型稳定产出可用结果的方法。

## 核心心法

1. **先拆解，再生成**：任何特效都可以拆成“形体 → 运动 → 材质 → 光照 → 合成”五层，爆炸、魔法、变身镜头还可以按“蓄力 → 爆发 → 消散”的时间轴拆解。让模型先输出拆解，再写代码或提示词，质量会明显提升。
2. **版本与单位是硬约束**：Blender 4.x 的节点组接口、Houdini 的单位尺度、Three.js TSL 的导入路径都在快速变化。提示词里必须写明版本、坐标系（Y-up/Z-up）、单位（1 单位 = 1 米）和帧率。
3. **数值优于形容词**：与其说“烟雾更蓬松”，不如给出浮力、湍流、体素尺寸的起始值，并要求模型说明“调大/调小会怎样”。
4. **性能预算前置**：面数、粒子上限、Draw Call、显存、单帧渲染时间都要在提示词开头声明，让模型从设计阶段就考虑降级方案。
5. **AI 视频按秒写剧本**：视频模型对时间描述非常敏感，“第 0-2 秒蓄力、2-5 秒爆发”比“一个很酷的爆炸”可控得多。

## 通用结构公式

代码/技术类（Blender、Houdini、Niagara、Three.js、Nuke 等）：

```text
# Role      领域专家身份 + 软件与版本（如 Houdini 20.5 FX TD）
# Context   镜头/资产描述 + 尺度单位 + 帧率 + 目标引擎/渲染器 + 预算
# Task      分阶段：拆解设计 → 实现（节点/代码）→ 验证 → 性能
# Constraints 版本 API 限制、幂等性、命名规范、不可编造的接口需标注
# Output Format 节点图(ASCII) + 参数表(预览/最终两列) + 代码块 + 排错清单
```

AI 视频特效类（Veo 3 / Sora 2 / Kling / Seedance / Runway）：

```text
[景别+主体+环境] + [按秒的动作时间轴] + [特效物理描述: 颜色/形状/运动方式]
+ [镜头: 机位/焦段/运镜速度] + [光照: 特效即主光源] + [风格/调色/帧率/时长/画幅]
+ [音效分层] + [负面: 闪烁/形变/多余肢体/文字]
```

## 推荐工作流

1. **定义目标**：写清用途（影视/游戏/网页）、平台与预算，附参考图或参考片。
2. **让模型先出拆解与方案**：要求输出节点图、模块堆栈或分镜表，人工确认方向。
3. **分块生成实现**：按阶段（源 → 解算 → 缓存 → 渲染）或按文件逐个生成代码，避免一次性超长输出导致遗漏。
4. **在软件中跑最小样例**：先用低精度（粗体素、少粒子、低采样）验证造型与节奏。
5. **把报错和截图回传**：附上控制台报错、`renderer.info` 数据或渲染截图，让模型定位问题。
6. **固化为模板**：将验证过的提示词变量化（如 `{{shot_description}}`、`{{poly_budget}}`），沉淀到团队库。

## 进阶技巧

- **预览/最终双列参数**：让模型给出“预览值”和“最终值”两列，迭代速度提升数倍。
- **一致性锚点**：多镜头 AI 视频中，把角色、场景、画面风格、特效外观各写成一段固定描述，逐字复制到每个镜头提示词，可显著抑制漂移。
- **首尾帧控制变身**：先用 Nano Banana Pro 以相同机位和光照生成起止两帧，再用 Kling/Seedance 首尾帧模式生成形变过程。
- **图生 3D 优于文生 3D**：先生成白底、均匀光照、三分之四视角的参考图，再交给 Hunyuan3D/TRELLIS/Tripo。
- **让模型标注不确定的 API**：要求对不确定的函数签名加 `// verify` 注释，比凭空编造更安全。
- **结合 MCP 闭环**：通过 blender-mcp 等工具让 Agent 直接执行脚本、读取场景状态并自我修正。

## 常见坑

- 对欧拉角通道独立滤波导致动捕数据翻转，应先修复四元数连续性。
- Houdini 场景尺度错误（厘米当米），导致浮力、湍流全部失真。
- GPU 粒子未设置固定包围盒（Bounds），镜头一转就被剔除。
- 法线贴图 OpenGL/DirectX 绿通道混用，粗糙度贴图误设为 sRGB。
- R3F 在 `useFrame` 里创建对象或 setState，引发 GC 卡顿。
- AE 脚本用显示名称访问特效，中文版直接失效，应使用 matchName。
- AI 视频不写时间轴，爆炸在第一帧就发生，缺乏铺垫；手部细节不加约束易崩坏。

## 推荐工具与开源项目

- Blender：https://github.com/blender/blender
- Blender MCP（让 Claude 等直接操控 Blender）：https://github.com/ahujasid/blender-mcp
- Microsoft TRELLIS（图/文生 3D）：https://github.com/microsoft/TRELLIS
- Tencent Hunyuan3D-2（图生 3D 与贴图）：https://github.com/Tencent/Hunyuan3D-2
- InstantMesh（单图生成网格）：https://github.com/TencentARC/InstantMesh
- MotionGPT（文生动作）：https://github.com/OpenMotionLab/MotionGPT
- three.js：https://github.com/mrdoob/three.js
- React Three Fiber：https://github.com/pmndrs/react-three-fiber
- drei（R3F 辅助组件库）：https://github.com/pmndrs/drei
- three-mesh-bvh（高性能射线检测）：https://github.com/gkjohnson/three-mesh-bvh
- OpenUSD：https://github.com/PixarAnimationStudios/OpenUSD
- MaterialX：https://github.com/AcademySoftwareFoundation/MaterialX
- OpenVDB（体积数据标准）：https://github.com/AcademySoftwareFoundation/openvdb
- Unity VFX Graph 官方示例：https://github.com/Unity-Technologies/VisualEffectGraph-Samples
