---
id: graphic-design
name: 平面设计：Logo / 海报 / 封面
name_en: Graphic design: logos, posters, covers
keywords: [logo, 标志, 商标, 图标, 品牌, VI, 品牌视觉, 海报, 封面, 缩略图, YouTube封面, 小红书封面, 公众号封面, 头图, 横幅, banner, 名片, 传单, 邀请函, 菜单, 贴纸, 社媒图, 九宫格, 字体设计, 排版, poster, flyer, cover, thumbnail, brand identity, icon, wordmark, typography, social media graphic, canva, ideogram, recraft, figma, youtube thumbnail]
---

# 平面设计：Logo / 海报 / 封面

> **适用**：有品牌、有文字、有版式的设计：Logo、海报、视频封面和缩略图、社媒图、横幅、名片、传单、邀请函、菜单、整套品牌视觉。
> **不适用**：
> - 没有文字和版式的纯画面 → `04-image`。
> - 商品主图、广告素材 → `05-product-ad`（广告图的版式部分可以再看本文件）。
> - 网页和 App 界面 → `12-ui-ux`。
> - 演示文稿 → `19-slides`。
>
> **没说工具时的默认**：把工作分成两半写。AI 生图负责主视觉和氛围；精确的文字、排版、矢量 logo 定稿交给设计软件（Figma、Canva、Illustrator 等）。prompt 用英文，图里要出现的字照原文放在引号里。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 用途和尺寸 | 在哪用、多大：YouTube 缩略图 16:9、手机竖版海报、印刷 A4、社媒方图；印刷还是屏幕 | 默认：按用途最常见的尺寸做（缩略图 16:9、海报竖版 3:4、社媒方图 1:1）；用户说了印刷或具体尺寸就照用户的 |
| 要传达的一件事 | 看的人 1 秒内要明白的那一句 | 从用户的话里提炼，写进「我替你定了」 |
| 文字原文 | 主标题、副标题、日期、地点、价格、联系方式，一字不改，放引号，写在 prompt 靠前的位置；每段文字各写一次出现几次 | 用户给的照抄；没给的日期、价格、联系方式这类事实，请用户补，留【文字】，不编 |
| 信息层级 | 第一眼看什么、第二眼、第三眼；主标题和正文的字号差距 | 主标题 > 主视觉 > 细节，三层以内 |
| 主视觉 | 一个画面或一个物件，占画面多少 | 一个主体，占 40–60% |
| 字体气质 | 描述字形而不是点字体名：衬线或无衬线、粗细、宽窄、大小写、字距；中文写黑体、宋体还是书法 | 按品牌调性选一种，最多两种字体 |
| 配色 | 2–3 个主色（写色值）+ 一个强调色；背景深还是浅 | 给一套具体色板，写进「我替你定了」 |
| 版式和留白 | 网格、对齐方式、边距；主体和文字的位置关系 | 左右分栏或上下分区，四周留安全边距 |
| 品牌约束 | 已有的 logo、品牌色、字体、禁用的颜色 | 已有的 logo、品牌色、字体请用户补；没提就当没有，按行业调性定一套，写进「我替你定了」 |
| 交付格式 | PNG / JPG / PDF / SVG；要不要透明背景；要不要黑白版 | Logo 默认要矢量和黑白版 |

## 2. 缺口：谁来补

- **品牌名、标语、所有文字**：一字不改照用户给的。拼写是用户的事实，请用户核对，不替他改字、不猜字。
- **日期、时间、地点、价格、联系方式、二维码**：一个都不能编，缺了留【占位】。
- **品牌规范**：已有 logo、品牌色、指定字体，要用户提供文件或色值。
- **Logo 的含义**：用户想让 logo 表达什么（行业、价值、一个故事），默认：按行业最常见的方向定一个（面包店走温暖手作，科技公司走简洁几何，律所走稳重衬线），写进「我替你定了」，附一句「想表达别的可改」；不把选择题留在 prompt 里。
- **封面上的真人**：用谁的脸，要本人同意和照片；不用名人的脸给自己做封面。
- **商标冲突**：不仿照现有知名品牌的 logo 和配色；提醒用户正式使用前查商标。

## 3. 模板

**A. Logo（给 AI 出概念草图，定稿再矢量化）**：

```
Logo concept for "<品牌名，照原文>", a <行业 / 做什么的>.
Type: <wordmark / lettermark / pictorial mark / combination mark / emblem>.
Idea: <要表达的一件事，来自用户>; symbol: <一个简单图形>.
Style: flat vector, <几何 / 手绘 / 粗线条>, <2–3 个颜色写色值>, clean edges, no gradients, no photographic detail, no 3D effects.
Must stay recognizable at 16 px as a favicon; also works in one color (black on white).
Centered on a plain white background, generous padding. Spell the name exactly: <逐字母拼写>.
```

**B. 海报 / 传单**：

```
<用途> poster, <尺寸或比例>, <印刷 / 屏幕>.
Headline text: "<主标题原文>" — largest element, <字体气质>, <位置>.
Secondary text: "<副标题原文>", "<日期地点原文>" — <位置>, much smaller.
Key visual: <一个主视觉>, occupying about <比例> of the poster, <位置>.
Palette: <色值>; background <深 / 浅>.
Layout: <网格和对齐>, clear hierarchy: headline → visual → details; margins of at least 5% on every side.
No other text, no fake logos, no watermark.
```

**C. 视频封面 / 缩略图**：

```
<平台> thumbnail, <比例>.
Three elements only: <一张脸或一个人物的表情>, <一个物件>, <2–5 个字的大字："<原文>">.
The big text adds information the video title does not already say.
High contrast: <背景色> background, the subject outlined with a <颜色> rim; text in <颜色> with a thick outline, readable at phone size.
Subject on the <左 / 右> half, text on the other half; nothing important in the bottom-right corner (the duration badge covers it).
```

**D. 分工说明**（附在 prompt 后面给用户看）：

```
AI 出：主视觉 / logo 概念草图（不带字或只带简单字）。
设计软件做：最终文字排版、字体、精确对齐、矢量 logo 描图、导出印刷文件。
```

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| visual hierarchy | 视觉层级：先看什么、再看什么 | 所有海报和封面；三层以内 |
| wordmark / lettermark | 纯文字 logo / 首字母 logo | 名字本身好记时用文字标；名字长时用首字母 |
| pictorial / combination mark | 图形 logo / 图形加文字的组合 logo | 要一个能单独当图标用的符号时 |
| favicon test | 缩到 16px 还认得出来吗 | 检查 logo 够不够简洁 |
| negative space | 负空间，故意留白，或者留白本身形成图形 | 高级的 logo 和海报 |
| grid | 网格：所有东西对齐的隐形格线 | 让版面整齐，不是随便摆 |
| kerning | 字距：字母和字母之间的距离 | logo 文字、大标题 |
| contrast ratio | 文字和背景的对比度 | 小屏幕上看得清 |
| bleed / safe area | 出血（印刷裁切多留的边）/ 安全区（重要内容不能靠近边缘） | 印刷品；视频封面避开平台的角标 |
| type pairing | 字体搭配：标题一种、正文一种 | 最多两种字体 |
| vector / SVG | 矢量：放多大都不糊 | logo 定稿必须是矢量 |
| monochrome version | 单色版 | logo 要能印在发票、印章、单色物料上 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 品牌名被拼错、字母变形 | 名字放引号并逐字母拼写；字多时 AI 只出图形，文字在设计软件里加 |
| Logo 做得很复杂、有渐变和光影，缩小后一团糊 | flat vector, 2–3 colors, no gradients, no 3D；要求 16px 可辨认、能出单色版 |
| 海报上所有字一样大，看不出重点 | 写清层级：主标题最大，比正文大 4 倍以上；三层以内 |
| 封面把视频标题再写一遍 | 封面的大字只补标题没说的信息，2–5 个字 |
| 封面塞了五六样东西 | 三样以内：一张脸、一个物件、一句大字 |
| 中文长句渲染错字；英文以外的文字和带重音的字母更容易错 | 中文大字后期加；或者只让 AI 渲染 2–6 个字，并逐字核对；错了先缩短词句重生成，再不行只改文字那一块 |
| 一张图有多段文字，位置和样式串了 | 每段单独写：原文、字形、位置，按从上到下的阅读顺序列出 |
| 字放在复杂背景上看不清 | 字下面放纯色块或暗角，或者把背景虚化；写清对比度 |
| 重要内容贴着边，印刷被裁掉 | 四周留至少 5% 的安全边距；印刷品加出血 |
| 「简洁大气」「高端」这种词 | 换成具体决定：留白比例、字体气质、色板色值 |
| 仿了知名品牌的 logo | 写 original design, not resembling any existing brand logo；提醒查商标 |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **自然语言生图模型**（GPT Image、Gemini / Nano Banana、Imagen 等）：能照引号渲染短文字，适合出带简单标题的海报和封面草稿。官方建议文字放在引号里、写清位置和字体风格，生僻词逐字母拼写，生成后检查拼写。
- **擅长文字的工具**（Ideogram 等）：官方指南说短标题最稳，长正文应后期加；文字可以做成物体的一部分（帽子上的刺绣）。判断标准：字属于画面（招牌、墙上的字）就让它生成；字之后还要改措辞、字体、位置，就用设计软件里的可编辑文字层。
- **Logo 类**（OpenAI 的示例做法）：要简单的类矢量形状、轮廓清晰、透明背景输出；Recraft 一类矢量工具本轮未核对，以各家官方为准。
- **Midjourney**：审美和氛围强，文字弱；适合出海报主视觉，字后期加。
- **设计软件里的 AI**（Canva、Figma、Adobe Express 等）：直接在可编辑的版面里改，最后一公里交给它们。
- **Logo 定稿**：AI 出的是位图概念稿，正式使用要矢量化（描图）并做黑白版、小尺寸版测试。

## 7. 示例

### 示例 1

**随手版**：「帮我设计个 logo，我的面包店叫麦田小屋」

**升级版**（Logo 概念，英文）：

```
Logo concept for a small neighborhood bakery named "麦田小屋" (Chinese, 4 characters, spelled exactly: 麦 田 小 屋).
Type: combination mark — a simple symbol above the name.
Idea: warm and handmade, like a neighborhood bakery that bakes at dawn.
Symbol: a single wheat stalk whose curve forms the roof line of a tiny house.
Style: flat vector, warm wheat yellow #E3B04B and dark brown #4A2E1F only, slightly rounded hand-drawn line, clean edges, no gradients, no photographic detail, no 3D effects.
Must stay recognizable at 16 px; also works in black on white.
Centered on a plain white background with generous padding. Original design, not resembling any existing brand logo.
```

另附：
- AI 出的是概念草图。选定方向后，在设计软件里矢量化，中文字用真字体重新排（AI 画的中文笔画常有错），再出黑白版和小图标版。

**为什么这样写**：
- logo 要表达什么你没说，我按面包店最常见的方向定成「温暖手作」，直接写进 prompt；想表达「麦田新鲜」或「小屋温馨」，改 Idea 那一行就行。
- 一个图形做两件事（麦穗弯成屋顶）：名字里「麦田」和「小屋」都在一个符号里，比画一个麦穗加一个房子更好记。
- 两个颜色、扁平、不要渐变：logo 要印在纸袋、贴纸、招牌上，复杂效果都会糊。
- 要求 16px 认得出、能出黑白版：这是 logo 的及格线。
- 中文字交给设计软件：AI 画的汉字常缺笔画，店名错一笔就不能用。

### 示例 2

**随手版**：「给我的 YouTube 视频做个封面，视频讲我怎么一个月存了一万块」

**升级版**（缩略图，英文）：

```
YouTube thumbnail, 16:9, readable at phone size.
Three elements only:
1. [YOUR PHOTO] with a surprised, wide-eyed expression, on the left half, cut out with a thin white outline.
2. A glass jar stuffed with banknotes, on the right, slightly tilted toward the face.
3. Big text: "就这样存", top right, heavy rounded sans-serif, bright yellow with a thick black outline.
Background: solid deep green, a soft light behind the head so the face pops.
Nothing important in the bottom-right corner (the video length badge covers it). No other text, no fake logos.
```

**为什么这样写**：
- 封面三样东西：你的脸、一个存钱罐、一句大字。缩略图在手机上只有指甲盖大，多一样就看不清。
- 大字不重复标题，只补标题没说的：标题说「存了一万」，封面再写一遍就浪费了这块地方。你没给大字，我先定了「就这样存」：不编数字和方法；视频里有更抓人的词，换掉引号里的字就行。
- 用你自己的照片：频道封面用真人脸，观众认得出是你。照片只有你有，所以留了 [YOUR PHOTO] 这个占位，请附一张正脸、表情夸张的。
- 右下角留空：视频时长的标签会盖在那里。

## 8. 怎么验

- 缩到最终显示的大小看（logo 缩到 16px，封面缩到手机列表大小）：还认得出、字还看得清吗？
- 逐字核对所有文字：品牌名、日期、价格，有一个错就不能用。
- 只看一秒：第一眼看到的是不是你最想让人看到的那样东西？
- Logo：黑白版成立吗？跟知名品牌撞不撞？

## 参考

- OpenAI · Image prompting：https://developers.openai.com/api/docs/guides/image-prompting —— 精确文字放引号里并写位置和字体风格；生僻词和品牌名逐字母拼写；要求不要多余文字，生成后检查拼写和可读性。
- Ideogram · 文字与排版：https://docs.ideogram.ai/using-ideogram/getting-started/prompting-guide/2-prompting-fundamentals/text-and-typography —— 文字放引号并靠前、写位置、保持简短；描述字形不点字体名；多段文字按阅读顺序分别写；英文最准；长文后期加。
- OpenAI Cookbook · GPT Image 提示指南：https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide —— 文字写明出现次数；logo 要简单、类矢量、轮廓清晰；信息图和幻灯片要核对数字。
- Midjourney · Parameter List：https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List —— 画幅、排除、风格参照等参数，适合出海报主视觉。
