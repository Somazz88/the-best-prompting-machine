# 基准对照：04 生图 / 05 商品图 / 06 改图 / 07 平面设计 / 12 界面设计

日期：2026-12-15。只列实际打开读过的页面；搜索摘要里看到但没打开的来源（Recraft 官方页、BytePlus Seedream 指南正文、亚马逊 Seller Central 官方页、BFL Kontext 单页）不算对照，也没有写进手册。基准提示词只做技术归纳，不抄原文。

## 04 图像生成
对照的基准：
- OpenAI Cookbook · GPT Image 提示指南（https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide）：厂商自己的写法顺序、文字写明出现次数、多场景示例、明确的排除语和验证提醒。
- Google · Gemini 图像生成指南（https://aistudio.google.com/docs/image-generation）：提示模板和技巧，强调完整句子、说明用途、正面描述代替否定。
- 阿里云 · 文生图 Prompt 指南（https://help.aliyun.com/zh/model-studio/text-to-image-prompt）：中文生态的官方公式和词典，列出反向提示词与智能改写参数。
- BFL · FLUX 提示总览（https://docs.bfl.ai/guides/prompting_unified_reference.md）：FLUX.2 各型号能力差异。

改动与原因：
- 「不要什么」槽和模板 A 的 `Avoid:` 改成 `Exclude:` 并改写原则：Google 建议正面描述，FLUX.2 pro/max 不支持反向提示词，OpenAI 仍用水印、多余文字这类排除语，所以只保留必须排除的。
- 图中文字槽加「出现几次」和「描述字形不点字体名」（OpenAI、Ideogram）。
- 常见坑加「否定词反而被画出来」，并把复杂场景改成分段写。
- 工具差异改成有出处的描述（原来那句「官方建议场景→主体→细节→限制」没找到出处，已替换），补万相公式与智能改写。
- 长度：+14.8%，接近上限。

## 05 商品图与广告素材
对照的基准：
- OpenAI Cookbook（同上）：产品透明背景用参数；广告写清受众和唯一一句标语。
- Google · Gemini 图像生成指南（同上）：商品图要写台面、灯光布置、机位、保持清晰的细节、画幅。
- Photoroom · Amazon 商品图要求（https://www.photoroom.com/blog/amazon-product-images）：第三方整理，主图纯白、占 85% 以上、无文字徽标，副图规则宽松；亚马逊官方页未能打开，已标注。

改动与原因：
- 主图占比由 80% 改为 85% 以上（原值与多数来源不符），并标注是第三方整理、以官方为准。
- 平台规则槽区分主图和副图；§6 说明副图可做标注但文字建议后期加。
- 加「透明底用参数、不要在 prompt 里画棋盘格」的坑。
- 注意：Photoroom 给的最小边长是 500px，而其他搜索结果写 1000px，两者不一致，所以手册没写像素值。

## 06 改图与参考图编辑
对照的基准：
- OpenAI Cookbook（同上）：编辑写「只改 X」、保留清单、每轮重复、需要像素级不变就合成回原图、遮罩和标注。
- Google · Gemini 图像生成指南（同上）：语义局部重绘、风格迁移、多图按顺序指代、角色一致时带上之前的成图。
- BFL · FLUX 提示总览（同上）：Kontext 只描述要改的部分，动词具体，明说保留项，替换文字放引号。

结论：原手册（保留清单、一次一处、光线融合、合回原图）已经与基准基本一致，改动很小：加「动词太大」的坑，在工具差异里补 Google 和 BFL 的做法，补两条参考。BFL 的 Kontext 单页和「避免模糊代词」的说法没能打开原页，未写入。

## 07 平面设计
对照的基准：
- Ideogram · 文字与排版（https://docs.ideogram.ai/using-ideogram/getting-started/prompting-guide/2-prompting-fundamentals/text-and-typography）：文字靠前、引号、位置、短句；描述字形；多段文字按阅读顺序；英文最准；生成文字与可编辑文字层的取舍。
- OpenAI Cookbook（同上）：logo 要简单、类矢量、轮廓清晰；信息图要核对数字。

改动与原因：
- 文字原文槽加「靠前、出现次数」；字体槽改成描述字形。
- 加「多段文字分别写」「非英文和带重音字母易错」的坑，并补纠错顺序（缩短重生成，再局部改）。
- 工具差异里把「Ideogram、Recraft 是强项」这类没出处的说法替换成官方指南的取舍标准；Recraft 本轮未打开官方页，写明未核对。

## 12 界面与体验设计
对照的基准：
- Anthropic · 用 skills 改进前端设计（https://claude.com/blog/improving-frontend-design-through-skills）：点名避开的默认（Inter、Roboto、Arial、白底紫渐变），字重和字号大对比，载入动效，背景氛围，模型会换到下一个默认。
- Google · Stitch Prompt Guide（https://discuss.ai.google.dev/t/stitch-prompt-guide/83844）：先整体后逐屏，一次一两处，标准界面词。
- Lovable · 设计指南（https://docs.lovable.dev/features/design-guidance.md）：风格方向、每个功能的各种状态、一次一页。
- Vercel · How to prompt v0（https://vercel.com/blog/how-to-prompt-v0）：三块结构、「手机优先」与「手机能用」的差别、Design Mode 与项目指令。

改动与原因：
- 原手册默认用 Inter 和 1.25–1.5 的字号阶梯，正好是基准点名的「通用默认」；改为展示体加正文体、字重和大小拉开，并把 Inter 从示例里替换掉（小程序示例保留系统字体，那是平台限制）。
- 新增「动效」槽（原手册没有）；加主题要落成多项特征、背景要写、模型会换下一个默认的提醒。
- Stitch 一条原来没有出处的描述换成官方指南的写法；新增 Lovable 和 Anthropic 条目；v0 条目补 Design Mode 和项目指令。
- 验收加「对照默认清单」。
- 未采用：Figma Make、v0 系统提示词原文本轮没有打开，原有条目保留。
- 长度：+14.1%。
