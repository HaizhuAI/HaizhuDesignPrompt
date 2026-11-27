# 视频创作 提示词开发教程

## 一、核心心法

1. **你是导演，不是作家。** 视频提示词的本质是"一个镜头的拍摄指令"：景别、运镜、主体动作、光线、声音，缺一项模型就会自己猜。
2. **一个镜头只做一件事。** 当前主流模型（Veo 3.1、Sora 2、Kling 2.5、Seedance、Runway Gen-4、海螺 Hailuo 02）单段时长多在 4-10 秒，塞进多个动作只会得到混乱的表演。
3. **运动是第一要素。** 图像提示描述"是什么"，视频提示必须描述"怎么动"——主体怎么动、镜头怎么动、环境怎么动。
4. **声音也是提示词的一部分。** Veo 3.x 与 Sora 2 支持原生音频与口型同步，写清对白、环境声和音效，并用 "no subtitles" 避免模型生成乱码字幕。
5. **先图后视频。** 用图像模型锁定首帧（角色、构图、色调），再做图生视频，是目前最可控、最省钱的工作流。

## 二、通用结构公式

```text
[景别 + 运镜]. [主体 + 外观关键特征] [具体动作，按时间顺序],
in [场景/环境 + 时间 + 天气].
Camera: [镜头焦段, 景深, 运动方式与速度, 是否一镜到底].
Lighting: [主光/轮廓光/实用光源, 色温].
Style: [影像质感/胶片/动画风格, 帧率, 参考作品].
Audio: [对白 "..." / 环境声 / 音效 / 音乐], no subtitles.
Constraints: [时长, 画幅, 禁止形变/多余肢体/文字].
```

多镜头分镜写法：

```text
[Shot 1 · 0–3s] 景别 + 运镜 + 画面内容
[Shot 2 · 3–6s] ...
Global: 统一的角色描述、光线、风格与声音设计
```

## 三、推荐工作流

1. **写一句话创意与分镜**：用 LLM（GPT-5.x / Claude / Gemini 3）把创意拆成 4-6 个镜头，每个镜头写明目的。
2. **建立"角色与风格圣经"**：一段 100 词以内的英文描述，固定角色外观、服装、色调与画质，每个镜头原样复用。
3. **生成关键帧**：用 Nano Banana Pro / GPT-Image / Midjourney 生成每个镜头的首帧（必要时生成尾帧）。
4. **图生视频**：提示词只写运动与声音，不重复描述外观；动作复杂时按时间段拆分节拍。
5. **小样测试**：先用低成本/快速模式（如 Veo Fast、Kling 标准模式）验证运动，再用高质量模式出成片。
6. **衔接与延长**：用首尾帧、Extend、参考图功能保证镜头之间的连续性。
7. **后期合成**：在剪映 / Premiere / DaVinci Resolve 中统一调色、加字幕、Logo 与音乐。
8. **合规标注**：按平台要求标注 AI 生成内容，避免使用未经授权的真人肖像与声音。

## 四、进阶技巧

- **时间码节拍**：`0–2s / 2–4s / 4–6s` 拆分动作，能显著降低随机性。
- **运镜词汇要准确**：dolly in/out（推拉轨道）、truck（横移）、pedestal（升降）、orbit（环绕）、crane（摇臂）、FPV、rack focus（变焦点）。效果类运镜（如 Dolly Zoom）要同时写出"操作 + 视觉结果"。
- **JSON 结构化提示**：把 shot / subject / lighting / audio / constraints 拆成字段，便于团队批量替换生成多版本。
- **对白控制**：每 8 秒台词不超过 2-3 句，用 "Character A says: "..."" 指明说话人。
- **首尾帧魔法**：先用图像编辑模型基于首帧生成尾帧，再交给 Kling / Veo 3.1 插值，可做出高质量转场与变形。
- **循环视频**：选择单方向匀速运动，或首尾帧指定同一张图。

## 五、常见坑

- 一个提示词里写一整个故事，结果只生成了混乱的 8 秒。
- 只描述画面不描述运动，生成近乎静止的"PPT 视频"。
- 图生视频时又重新描述外观，与参考图冲突，导致角色漂移。
- 忽略物理细节：车轮反转、脚底滑步、手指数量错误——要在约束中明确写出。
- 让模型生成画面内文字与 Logo，结果乱码；文字一律后期添加。
- 不关注成本：高质量模式反复抽卡费用高，先用快速模式验证。

## 六、推荐工具与开源项目

| 工具 / 项目 | 说明 | 链接 |
| --- | --- | --- |
| Wan 2.x (通义万相) | 阿里开源的文生/图生视频模型 | https://github.com/Wan-Video/Wan2.1 |
| HunyuanVideo | 腾讯开源的视频生成大模型 | https://github.com/Tencent/HunyuanVideo |
| CogVideoX | 智谱开源的文生视频模型 | https://github.com/THUDM/CogVideo |
| LTX-Video | Lightricks 开源的实时级视频生成模型 | https://github.com/Lightricks/LTX-Video |
| Open-Sora | 开源复现的 Sora 类视频生成框架 | https://github.com/hpcaitech/Open-Sora |
| ComfyUI | 节点式工作流，可串联图像与视频模型 | https://github.com/comfyanonymous/ComfyUI |
| FramePack | 低显存长视频图生视频方案 | https://github.com/lllyasviel/FramePack |
| Real-ESRGAN / Video2X | 视频超分与放大 | https://github.com/k4yt3x/video2x |
| Google Veo 提示指南 | Veo 官方提示词与能力说明 | https://cloud.google.com/vertex-ai/generative-ai/docs/video/video-gen-prompt-guide |
| Runway 帮助中心 | Gen-4 / References / Act-Two 使用说明 | https://help.runwayml.com |
