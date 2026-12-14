# 基准对照：01 视频 / 02 动画 / 03 分镜 / 08 音频 / 09 3D

日期：2026-12-15。只列实际打开读到内容的页面。以下页面试过但打不开（403 / 404 / 只返回站点名），所以没有写进手册：Runway 帮助中心的 Gen-4 / Gen-4.5 提示指南、Suno 官方 metatags 页、ElevenLabs 音乐最佳实践页、Material Design 3 时长与缓动页、Rive 文档、Meshy 图生 3D 使用指南页、Tripo 的博客和教程页（只有 Tripo 产品文档那一页通过另一个抓取工具打开了）。搜索摘要里看到的 Seedance「最多 12 / 50 个参考素材、4–30 秒」等数字来自第三方，没有采用。基准提示词只做技术归纳，不抄原文。

## 01 视频（单镜头）
对照的基准：
- OpenAI Cookbook · Sora 2 Prompting Guide（https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide）：时长、画幅、参考图靠 API 参数设；一镜一个运镜一个动作；对白单独成块；明确主张短 prompt 留给模型发挥、长 prompt 只用于严格连贯的镜头。
- Google Cloud Blog · Veo 3.1 提示指南（https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1）：五段公式、时间戳分段、对白用引号加 SFX: / Ambient noise: 标签、用肯定句描述想排除的东西、一段 4/6/8 秒。
- Runway · AI video prompting guide（https://runway.com/resources/ai-video-prompting-guide）：一条一个动作、描述想看到的不描述想避开的、每条 prompt 独立成立、一次只改一个元素迭代。
- 可灵 · Kling AI prompt guide（https://kling.ai/blog/kling-ai-prompt-guide）：主体、动作、场景、镜头、光、情绪的写法；台词标说话人；参考素材保持一致。
- 火山方舟 · Doubao-Seedance-2.0 提示词指南（https://docs.volcengine.com/docs/82379/1587797）：中文生态的官方指南，按「镜头 N」写、明说精确秒数不稳定、每镜一种运镜、用「保持无字幕」「不要生成水印」这类约束词。

改动与原因：
- 模板 D 和示例 2 从「0–3秒」分秒脚本改成「镜头1 / 镜头2」：Seedance 官方指南说精确秒数支持不稳定；Veo 的时间戳写法保留在说明里，按工具选。
- 「不要什么」槽、模板 A 的 `AVOID:`、示例 1 的否定句改成「想要的状态写成肯定句 + 少量硬限制」，常见坑加「写不要 X，X 反而出现」：Google 和 Runway 都建议正向描述；Seedance 仍直接用「不要」，所以硬限制（字幕、水印、logo）保留。
- 工具差异里「5–10 秒」这个过时的统一说法换成各家的时长（Veo 4/6/8、可灵 3–15 且一次最多 6 镜、Sora 用参数设），并加「一条 prompt 一个运镜、一件事」和各家对白写法的差异。
- 默认时长不再写死 5–8 秒，改为取工具实际可选的最接近 6 秒的值。
- 删了一条「完全静止镜头换模型」的无出处建议、一条重复的色调坑、模板 B 的例子，给新内容腾位置。长度约 +16%（字节），略超 15%，因为中文生态和对白格式是新增的必要事实。

## 02 动画与动效
对照的基准：
- LottieFiles · Preparing comps for Lottie（https://docs.lottiefiles.com/en/integrations/after-effects/04_preparing-comps）：AE 导出前的准备：表达式、调整图层、摄像机、大部分特效不支持，位图是文件变大的主因，帧率 24/30/60 的取舍，图层命名。
- LottieFiles · Developer handoff（https://docs.lottiefiles.com/en/integrations/figma/05_export-and-handoff/developer-handoff）：交接要写文件、格式（首选 .lottie）、播放器、是否交互。
- Remotion · System prompt（https://www.remotion.dev/docs/ai/system-prompt）：让 AI 写动画代码的规则：帧计时、默认 30fps 和 1920×1080、interpolate 加 clamp、不用 Math.random、Sequence 的 from。
- Google Cloud · Veo 3.1 提示指南（见上）：用于 AI 视频模型里的动画风格镜头，肯定句约束。

改动与原因：
- 规格槽的导出格式加「播放环境、是否交互」，并把 Lottie 首选格式从 JSON 改为 .lottie（原来只写 Lottie JSON）。
- 模板 C 加播放环境、交互、图层命名和「秒和帧同时给」：交给动画师或代码时这些是最常漏的。
- 工具差异里 AE / Lottie 一条加上不支持的功能、位图和帧率取舍；代码动画一条加 Remotion 的确定性和 clamp 规则。
- 模板 A 的 `AVOID:` 改成肯定句约束。
- 没找到比现有内容更好的「动效说明表」官方模板；Material Design 的时长缓动页没能打开，所以缓动和时长的默认值（ease-out、错开 0.1 秒）保持原样，没有加数字出处。

## 03 分镜与整片设计
对照的基准：
- 可灵 · VIDEO 3.0 Multi-Shot 指南（https://kling.ai/blog/kling-video-3-multi-shot-guide）：自动与自定义两种多镜头，最多 6 镜、总长 3–15 秒；每镜写时长、景别视角、叙事内容、运镜；每镜要有不同用途；参考素材保持一致；台词标说话人。
- Google Cloud Blog · Veo 3.1 提示指南：时间戳多镜头；Ingredients to Video 保持人物和场景一致。
- OpenAI · Sora 2 Prompting Guide：每镜一块、一机位一动作一套光，复用同一句描述保持连贯；两段短片拼接常比一段长片稳。
- 火山方舟 · Seedance 2.0 提示词指南：「镜头 N」写事件顺序、素材用「图片N」引用、先定义主体再复用标签。
- StudioBinder · Shot list template（https://www.studiobinder.com/blog/shot-list-template/）：专业镜头表的列、按 setup（镜头、地点）分组排拍摄顺序、状态列。

改动与原因：
- 工具差异里原来只有一句「有多镜头模式的工具」，换成四家的具体写法和限制（带「以官方为准」）。
- 摄影槽加「每镜一个用途」，常见坑加「同一拍换角度重拍凑数」：可灵指南明确要求。
- 制片槽和分镜主表加「状态」列和按场景、光、参照图分组生成：来自专业镜头表按 setup 分组的做法，也对应 AI 生成要重试、要挑选的现实。
- 制作顺序第 5 步提到可用多镜头功能出连贯的相邻几镜；验收加「按状态列标通过」。
- 示例里的表没有加状态列（保持篇幅）；整片设计单、七个角色的结构不变，因为这部分比各家指南更完整。长度约 +13%。

## 08 音乐、配音与音效
对照的基准：
- ElevenLabs · TTS best practices（https://elevenlabs.io/docs/overview/capabilities/text-to-speech/best-practices）：标注三类、标注要匹配音色、措辞像音效会被当成音效、v3 不支持 break 标签、IPA 与发音词典、数字和缩写读法因模型而异。
- ElevenLabs · Sound effects（https://elevenlabs.io/docs/overview/capabilities/sound-effects）：时长 0.1–30 秒、循环、prompt 影响度、按顺序描述多个声音、impact / whoosh / drone 等词、loop 加 BPM。
- ElevenLabs · Music（https://elevenlabs.io/docs/overview/capabilities/music）：3 秒到 5 分钟、分段重写、参考音轨、商用说明。
- 可灵 / Veo / Seedance 的对白与音效写法（见 01）：作为视频内对白的对照。
- Suno：官方 metatags 页（Notion）和帮助中心都没能打开，只搜到第三方文章；手册里 Suno 相关写法（风格框与歌词框分开、方括号标签不被唱出）保持原样，没有新增任何 Suno 事实，原有的 Suno 参考链接是上一版留下的，这次未重新核对。

改动与原因：
- 「音效一次只出几秒」是过时说法，改成 ElevenLabs 的 0.1–30 秒、可循环、可设 prompt 影响度，并在模板 D 加「按顺序写」「循环」。
- 配音工具一条改写：标注三类、v3 的停顿规则、IPA 与发音词典、多人对话；常见坑里「标注被念出来」补上「被当成音效」的原因和对策。
- 示例 2 的标注 [curious] 换成文档里有的 [excited]，并提醒先试听音色。
- 加 ElevenLabs 音乐的时长范围和分段重写；行家词加 impact / whoosh / drone / glitch。长度约 +11%。

## 09 3D 模型与游戏美术
对照的基准：
- Meshy · 3D Prompting Guide（https://docs.meshy.ai/en/webapp/guides/prompting）：已在手册里的四段式；游戏资产用 Smart Topology；排除项用短句。
- Meshy · Text to 3D / Image to 3D API 文档（https://docs.meshy.ai/en/api/text-to-3d ，https://docs.meshy.ai/en/api/image-to-3d）：prompt 上限 800 字符，拓扑、目标面数、pose_mode、enable_pbr 是参数不是文字；输入图格式和大小。
- Tripo · Image to 3D 产品文档（https://www.tripo3d.ai/product-doc/model-generation/image-to-3d）：输入图准备、多视图 2–4 张、最佳质量与干净拓扑、导出格式取舍、打印前先设真实尺寸并检查薄壁。
- 3D AI Studio · Prompt tips（https://docs.3daistudio.com/3d-generation/prompt-tips）：第三方聚合平台，5–20 词、一次一个物体；已标注为第三方。
- Tencent Hunyuan3D-2.1 GitHub（https://github.com/Tencent-Hunyuan/Hunyuan3D-2.1）：打开了，但只有模型和安装说明，没有提示词写法，所以没有采用其中内容。

改动与原因：
- 模板 A 第二步和示例 1 去掉写在文字里的面数和贴图尺寸，改成「在工具设置里选」：这些在 Meshy 里是参数，写在文字里只是暗示。
- 设定图槽加「一图一个主体」「背面缺失给 2–4 张多视图」，常见坑加认错主体、物体粘连的处理：来自 Tripo 文档。
- 3D 打印槽加「先设真实尺寸再查薄壁」；工具差异新增参数一条和导出格式一条（FBX / GLB / STL / 3MF）。
- 文生 3D 一条补上长度（Meshy 800 字符、第三方 5–20 词）。长度约 +16%。
- 没改：Rodin 没找到可打开的官方提示指南；Blender / Unity 的资产规范页本次没有逐页打开，所以引擎导入只留「以目标引擎文档为准」。
