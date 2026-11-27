# 图像创作 提示词开发教程

## 一、核心心法

1. **像摄影师一样描述，而不是像观众一样赞美。** "beautiful, amazing, masterpiece" 几乎不提供信息；"85mm 镜头、f/1.8、左侧窗光、Kodak Portra 400 颗粒" 才是模型能执行的指令。
2. **主体优先，层层递进。** 模型对靠前的内容权重更高：先写"拍什么"，再写"在哪里、怎么拍、什么光、什么风格"。
3. **一次只解决一个问题。** 构图、光线、风格、文字同时出错时，先锁定构图，再迭代光线与风格，最后用编辑模型修文字。
4. **按模型特性选工具。** Midjourney v7 审美与质感强；GPT-Image、Nano Banana Pro 理解长指令与文字渲染更好，且支持多图参考与对话式编辑；Flux 系列适合本地部署与 LoRA 微调；Recraft 适合矢量与品牌插画；Seedream 4.0 中文文字表现突出。
5. **编辑优于重抽。** 2025 年之后的主流工作流是"生成 → 对话式局部编辑"，而不是反复重新生成碰运气。

## 二、通用结构公式

```text
[画面类型/用途] of [主体 + 关键特征], [动作/姿态],
in [环境/场景],
Composition: [景别, 机位角度, 主体位置, 留白],
Camera: [机身/镜头焦段, 光圈, 景深],
Lighting: [主光方向与质感, 辅光/轮廓光, 时间],
Color & Style: [色调, 胶片/媒介, 艺术参考],
Text (可选): "[需要渲染的精确文字]" + [字体/位置/层级],
Constraints: [不要出现的元素 / 需保持不变的部分],
[画幅比例与参数, 例如 --ar 3:2 --style raw --v 7]
```

编辑类提示词公式：

```text
Edit the attached image. Change ONLY: [具体修改].
Keep exactly the same: [构图 / 人物身份 / 光线 / 背景 / 分辨率 ...].
Match: [光线方向, 阴影软硬, 颗粒, 透视].
```

## 三、推荐工作流

1. **明确用途**：用于电商主图、社媒封面还是概念提案？用途决定画幅、留白与文字需求。
2. **收集参考**：准备 1-3 张风格或构图参考图，记录关键词（镜头、光线、色调）。
3. **写首版提示词**：套用上面的公式，变量化主体、场景、光线与情绪。
4. **小批量探索**：每个方向生成 4 张，挑出构图最好的一张，而不是"最好看"的一张。
5. **锁定与迭代**：用 `--sref` / 风格参考图 / Seed 锁定风格；用编辑模型修正局部。
6. **文字与品牌元素后置**：先生成画面，再用 Nano Banana Pro / GPT-Image 合成精确文字和真实 Logo。
7. **放大与交付**：使用 Upscale 或专业放大工具，检查手部、文字、边缘伪影，再交付。
8. **沉淀模板**：把成功的提示词变量化存入模板库，标注模型与参数。

## 四、进阶技巧

- **参考图编号法**：多图输入时写 "Image 1 是人物，Image 2 是服装"，并分别说明"保留什么"，能显著降低身份漂移。
- **角色一致性**：先生成一张"多视角设定图"，后续所有生成都附带它作为参考。
- **用 LLM 扩写**：让 GPT-5.x / Claude / Gemini 3 把简短创意扩写为结构化英文提示，再人工删减。
- **负向约束写成正向描述**：与其写"no blur"，不如写"tack-sharp focus on the eyes"。
- **系列化生产**：固定"光线 + 材质 + 背景 + 色板"段落，只替换主体变量，可批量生成风格统一的系列图。
- **Midjourney 参数**：`--style raw` 降低美化，`--s` 控制风格化强度，`--chaos` 增加多样性，`--oref`/`--sref` 引用角色或风格。

## 五、常见坑

- 堆砌形容词与画师名，导致风格冲突、画面混乱。
- 在 Midjourney 中写长段文字，期望精准渲染——文字请交给 GPT-Image / Nano Banana Pro / Ideogram。
- 把 Midjourney 参数原样粘贴到其他模型，结果参数被当成画面内容。
- 编辑时只写"改成 XX"，不写"其余保持不变"，导致整张图被重绘。
- 忽略版权与肖像权：不要生成真实名人的误导性图像，商业使用前确认模型授权条款。
- 不检查细节：手指、文字、反射与透视错误常在放大后才暴露。

## 六、推荐工具与开源项目

| 工具 / 项目 | 说明 | 链接 |
| --- | --- | --- |
| ComfyUI | 节点式图像生成工作流，支持 Flux、SDXL、ControlNet | https://github.com/comfyanonymous/ComfyUI |
| Flux (Black Forest Labs) | 开源权重的高质量文生图模型与推理代码 | https://github.com/black-forest-labs/flux |
| Diffusers | Hugging Face 扩散模型库，便于脚本化批量生成 | https://github.com/huggingface/diffusers |
| ControlNet | 用姿态、边缘、深度图精确控制构图 | https://github.com/lllyasviel/ControlNet |
| Fooocus | 开箱即用、提示词友好的本地生图工具 | https://github.com/lllyasviel/Fooocus |
| Stable Diffusion WebUI Forge | 经典 WebUI 的高性能分支 | https://github.com/lllyasviel/stable-diffusion-webui-forge |
| Real-ESRGAN | 图像超分放大与修复 | https://github.com/xinntao/Real-ESRGAN |
| GFPGAN | 人脸修复，适合老照片 | https://github.com/TencentARC/GFPGAN |
| Awesome GPT-4o Images | 社区整理的 GPT-Image 提示词与效果案例集 | https://github.com/jamez-bondos/awesome-gpt4o-images |
| Midjourney 官方文档 | 参数与 v7 功能说明 | https://docs.midjourney.com |
