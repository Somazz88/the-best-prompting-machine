---
id: image
name: 图像生成
name_en: Image generation
keywords: [画, 画一张, 生成图片, 生图, 出图, 图片, 插画, 照片, 写实, 头像, 壁纸, 概念图, 表情包, 漫画, 二次元, 动漫风, 油画, 水彩, 素描, 赛博朋克, 人像, 风景, 绘本, image, picture, photo, illustration, art, artwork, portrait, wallpaper, avatar, concept art, anime, manga, comic, midjourney, mj, dall-e, gpt image, nano banana, imagen, flux, stable diffusion, sdxl, ideogram, 即梦, 通义万相, 文心一格, 可图, ghibli, 吉卜力, 宫崎骏, 新海诚, pixar, watercolor, oil painting, digital painting]
---

# 图像生成

> **适用**：从零生成一张图：插画、写实照片、概念图、头像、壁纸、绘本、漫画格、表情包。
> **不适用**：
> - 商品图、电商图、广告素材 → `05-product-ad`。
> - 在已有图片上改 → `06-image-edit`。
> - Logo、海报、封面这类有排版和文字的设计 → `07-graphic-design`。
> - 角色三视图、游戏道具、贴图 → `09-3d-game`。
> - 视频的首帧静图：照本文件写，但构图要跟分镜表（`03-storyboard`）一致。
>
> **没说工具时的默认**：写成自然语言长描述（多数新模型都吃这种写法），英文；画幅按用途给（头像 1:1、手机壁纸 9:16、电脑壁纸 16:9、社媒竖图 4:5）。另附一行「Midjourney 版」的关键词写法，方便用户换工具。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 用途 | 头像、壁纸、绘本内页、博客配图、海报主视觉……用途决定画幅和留白 | 从上下文猜；猜不出就问 |
| 主体 | 是谁、是什么，照用户的字面；数量写死（exactly 3 cats） | — |
| 画法 / 媒介 | 先叫名字：35mm film photograph、watercolor、ukiyo-e woodblock print、flat vector illustration、gouache、charcoal sketch、3D render、anime cel shading、pixel art | 往同一种画法的高级档猜；写实默认「真实照片质感」 |
| 构图 | 景别（特写、半身、全身、远景）、机位（平视、俯拍、仰拍）、主体在画面哪里、占多少、留白在哪 | 主体放在三分线上，留出用途需要的空白（例如放标题的位置） |
| 动作与表情 | 写看得见的：视线看向哪里、手在做什么、身体朝向 | 不写「开心」，写「眼睛弯起来，露出牙齿」 |
| 场景与时间 | 在哪、什么时候、天气 | 用题材最常见的时段 |
| 光 | 光源 + 方向 + 落点 + 软硬；光型名（Rembrandt、rim light、backlight、overcast soft light） | 按情绪选一种，写进「我替你定了」 |
| 色彩 | 主色调、色板、饱和度高低 | 跟画法和情绪一致，给 3 个主色 |
| 镜头与景深 | 焦段感（广角、标准、长焦）、浅景深还是全清晰 | 人像用长焦浅景深，风景用广角全清晰 |
| 质感 | 材质（布、金属、皮肤）、颗粒、笔触 | 写实人像加真实皮肤质感 |
| 图中文字 | 要字：引号里写原文 + 出现几次 + 位置 + 字体风格（描述字形，如粗黑无衬线，不靠字体名）；重要数字建议后期加 | 不要字：写 no text |
| 不要什么 | 水印、多余文字和 logo 这类可以直接排除；其余尽量改写成「要什么」（空街，不写「没有车」） | 见 §5，选 2–4 条 |

## 2. 缺口：谁来补

- **真实人物**：要画某个真人，需要用户本人同意和参考照片。不生成冒充真人的写实图，不画公众人物的误导性场景。
- **图里的文字**：标题、名字、日期、标语，一字不改照用户给的；用户没给就留【文字】，不自己编一句。
- **特定角色或 IP**：用户的原创角色要他给设定或参考图；不确定是哪个现成 IP，就写外形，不点名。
- **用途和尺寸**：印刷还是屏幕、要多大，直接决定画幅和分辨率。
- **风格参照**：用户说「像某某画家」时，问他喜欢的是哪几个特点（笔触、配色、构图），把特点写进 prompt，比只写名字更准，也避开模仿在世艺术家的问题。

## 3. 模板

**A. 自然语言长描述**（GPT Image、Gemini / Nano Banana、Imagen、Flux、即梦等新模型），按这个顺序写成几句话：

```
<用途和画法>: <主体，数量写死>, <动作和视线>. 
Setting: <在哪、什么时候>. 
Composition: <景别>, <机位>, <主体位置和占比>, <留白在哪>. 
Lighting: <光源> from <方向>, <软硬>, falling on <落点>; <色调>. 
Details: <材质、质感、镜头和景深>. 
Text: "<原文>" in <字体风格> at <位置>.   ← 不要字就写 No text anywhere.
Exclude: <水印、多余文字等 2–4 条；能写成正面描述的，写进上面各行>. Aspect ratio <比例>.
```

**B. 关键词 + 参数型**（Midjourney；Stable Diffusion 类），短语用逗号隔开，重要的放前面：

```
Midjourney：<主体与动作>, <画法>, <构图>, <光>, <色彩>, <质感> --ar <比例> --no <不要的东西>
（风格参照用 --sref <图片链接或风格码>；创意发散程度用 --stylize；版本以官方文档为准）

Stable Diffusion：正面提示词写关键词，重要的加权重 (keyword:1.2)；
负面提示词单独一栏：lowres, extra fingers, watermark, text …
```

**C. 中文原生模型**（即梦、通义万相、可图等）：中文写，顺序同 A；要渲染中文字时，把字放进引号，写清字体（黑体、宋体、手写）和位置。

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| 画法名（watercolor、ukiyo-e、flat vector…） | 直接说是哪种画 | 每一张图；比 beautiful、artistic 有用得多 |
| rule of thirds | 三分法：主体放在画面三等分线上 | 默认构图，留出一侧空间 |
| negative space | 留白，画面里故意空着的地方 | 要在图上放标题或文字时 |
| rim light / backlight | 轮廓光 / 逆光，从主体背后打过来 | 把主体从背景里分出来，有氛围 |
| Rembrandt lighting | 侧上方打光，脸的暗侧有一块三角形亮区 | 有故事感的人像 |
| golden hour | 日落前的暖金色低角度光 | 温暖、怀旧 |
| overcast soft light | 阴天的柔光，没有硬阴影 | 干净、真实的生活照 |
| shallow depth of field / bokeh | 浅景深，背景虚化成光斑 | 人像、特写，突出主体 |
| 35mm / 85mm | 广角一点的生活感 / 长焦人像的压缩感 | 写实照片的「镜头感」 |
| isometric | 等距视角，45 度俯视、没有透视变形 | 小场景、信息图、游戏感 |
| cel shading | 赛璐璐上色，色块分明、边缘硬 | 日式动漫风 |
| film grain | 胶片颗粒 | 写实照片去掉「太干净的 AI 感」 |
| exactly N | 数量写死 | 有数量要求时，模型常多画或少画 |
| style reference | 风格参照图 | 要跟一张已有图风格一致 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 只写 beautiful、epic、masterpiece，出来很普通 | 删掉，换成画法名、光、构图三个具体决定 |
| 人像像塑料、磨皮 | photorealistic, real skin texture with visible pores, natural imperfections, no smoothing |
| 手指多了少了、手和物体融在一起 | hands naturally holding the cup, five fingers on each hand；或者让手不进画面 |
| 数量不对（要 3 只猫出来 5 只） | exactly three cats, no other animals |
| 图里冒出乱码字和假 logo | No text, no letters, no logos, no watermark；要字就用引号写原文 |
| 中文字或长句渲染错 | 字越少越准；关键文字后期用设计软件加，见 `07-graphic-design` |
| 风格写了「像某某」，出来四不像 | 写出具体特点：thick impasto brushstrokes, swirling sky, saturated blues and yellows |
| 主体太小，看不清 | 景别写在最前面：close-up portrait / the cat fills most of the frame；动作别用会带出全身的词 |
| 光写成 moody，模型乱造光源 | 写光源和方向：the only light is a desk lamp on the left, warm, falling on her face and hands |
| 否定词反而被画出来（写「没有车」，车还在） | 改成正面描述：an empty street；有的模型根本不支持反向提示词，所以只留水印、文字这类必须排除的 |
| 复杂场景一句话塞满 | 按背景、中景、主体的顺序分几句写；一张图一个主体、一个故事，其余降为背景或删掉 |
| 把主题名词换成「更专业」的词 | 用户说「显卡」就写 graphics card；只升级周围的光、构图、材质 |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **自然语言型模型**（GPT Image、Gemini / Nano Banana、Imagen 等）：理解长句和空间关系，能照引号渲染文字，适合写清「谁在哪、做什么、字在哪」。OpenAI 的指南建议先写用途、主体、构图和画幅，再写材质、光、色，要字的写明出现次数，复杂需求用分段标签，改动一次一处；Google 的指南建议用完整的句子写场景，并说明图的用途，帮模型做取舍；两家都说小字和密集文字要检查拼写。
- **Midjourney**：参数放在 prompt 最后，用 `--` 开头，参数里不要加标点；画幅用 `--ar`，排除用 `--no`，风格参照用 `--sref`。审美强，文字和精确布局较弱。
- **Stable Diffusion 系**：关键词加权重、负面提示词单独写；受模型和插件影响大，同一个 prompt 换个模型效果差很多。
- **中文原生模型**：中文描述和中文字渲染通常更好。阿里云万相的官方公式是「主体 + 场景 + 风格」，进阶再加镜头语言、氛围词、细节；它的接口默认会让大模型改写你的 prompt（`prompt_extend`），想要逐字照写时看官方说明能否关掉。
- **有的模型没有反向提示词**（例如 FLUX.2 的 pro 和 max），只能把想要的写清楚。
- **想要多张一致的图**（同一个角色、同一种风格）：用参考图或风格参照功能，比靠文字描述稳。改图请看 `06-image-edit`。

## 7. 示例

### 示例 1

**随手版**：「画一个女孩在下雨的窗边看书，日系一点」

**升级版**（写给自然语言型模型，英文）：

```
Japanese slice-of-life anime illustration, soft cel shading with delicate line art: a teenage girl with a short black bob and an oversized cream sweater sits on a wide windowsill, knees pulled up, reading a paperback book, eyes lowered to the page.
Setting: a small apartment room on a rainy late afternoon; raindrops run down the window glass, the city outside is blurred grey-blue.
Composition: medium shot from slightly below eye level, the girl on the left third of the frame, the rainy window filling the right side.
Lighting: cool diffused daylight from the window lights the side of her face and the book pages; a small warm desk lamp behind her adds a soft orange rim on her hair.
Details: muted palette of blue-grey, cream and a touch of orange; visible paper texture; a cup of tea steaming on the sill beside her.
No text anywhere, no extra people. Aspect ratio 4:5.
```

**为什么这样写**：
- 「日系」叫出了具体画法：日常系动漫插画 + 赛璐璐上色 + 细线稿。只写「日系」，模型可能画成写真照片。
- 光写成冷暖两层：窗外的冷光打在脸和书上，背后台灯的暖光勾出头发。雨天的安静感靠这个冷暖对比。
- 女孩放在左三分线，右边留给雨窗：画面有呼吸，用户要加字也有地方。
- 加了一杯冒热气的茶：属于场景里的小道具，没有改变「女孩在雨天看书」这件事。不想要可以删。

### 示例 2

**随手版**：「赛博朋克城市的头像，男的，帅一点」

**升级版**（写给 Midjourney，附自然语言版）：

```
Midjourney：
close-up portrait of a young man with a sharp jawline and short undercut hair, light rain on his face, neon signs reflected in his eyes, cyberpunk city at night blurred behind him, magenta and cyan rim lighting from both sides, 85mm lens, shallow depth of field, cinematic photograph, film grain --ar 1:1 --no text, watermark, logo

自然语言版：
Photorealistic close-up portrait for a profile picture: a young man with a sharp jawline and a short undercut, light rain on his skin, looking slightly past the camera. Behind him, a cyberpunk street at night is blurred into neon bokeh. Magenta light from the left and cyan light from the right outline his face; his eyes reflect the signs. 85mm look, shallow depth of field, real skin texture, subtle film grain. No text, no logos. Square 1:1, face centered with room around the head so it crops well into a circle.
```

**为什么这样写**：
- 写了头像的用途要求：1:1、脸居中、头部周围留空，裁成圆形不会切到头。
- 「帅」写成看得见的特征：下颌线、发型、眼神方向，不写 handsome。
- 赛博朋克落到光上：左品红、右青色的双侧轮廓光，眼睛里反射霓虹。这是这类画面最有辨识度的一点。
- 背景虚化：头像很小，背景只要有氛围，不要细节抢脸。

## 8. 怎么验

- 缩到手机缩略图大小看：主体还能一眼认出来吗？
- 数一数：数量、手指、人数对不对；有没有冒出不要的字和 logo。
- 光从哪来，看得出来吗？是不是 prompt 里写的那个光源？
- 图里的文字逐字对一遍原文。

## 参考

- OpenAI · Image prompting：https://developers.openai.com/api/docs/guides/image-prompting —— 先写用途和主体，再写构图、风格、限制；精确文字放引号里；编辑时写清「只改什么、保留什么」。
- Midjourney · Parameter List：https://docs.midjourney.com/hc/en-us/articles/32859204029709-Parameter-List —— 参数要放在 prompt 最后、不加标点；--ar、--no、--stylize、--sref 等参数的作用。
- OpenAI Cookbook · GPT Image 提示指南：https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide —— 提示的写作顺序、文字写明出现次数并检查拼写、一次改一处、透明背景用参数而不是在 prompt 里画；参数值以官方为准。
- Google · Gemini 图像生成：https://aistudio.google.com/docs/image-generation —— 用完整句子写场景、说明用途、负面需求改写成正面描述、复杂场景分步写、小步迭代。
- 阿里云 · 文生图 Prompt 指南：https://help.aliyun.com/zh/model-studio/text-to-image-prompt —— 万相的「主体 + 场景 + 风格」公式、景别视角光线词典、反向提示词和智能改写参数。
- BFL · FLUX 提示总览：https://docs.bfl.ai/guides/prompting_unified_reference.md —— FLUX.2 pro / max 不支持反向提示词；用引号写短文字并放在前面。
- Midjourney · Style Reference：https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference —— 用参考图或风格码统一画风，--sw 控制风格强度。
