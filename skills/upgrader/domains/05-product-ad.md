---
id: product-ad
name: 商品图与广告素材
name_en: Product photos & ad creatives
keywords: [商品图, 产品图, 主图, 电商, 详情页, 白底图, 场景图, 种草图, 带货, 淘宝, 天猫, 京东, 拼多多, 抖音小店, 亚马逊, shopee, lazada, 虚拟试穿, 模特图, 平铺, 广告图, 投放素材, 买量, product photo, product shot, packshot, e-commerce, ecommerce, amazon listing, hero image, lifestyle shot, flat lay, ad creative, meta ads, facebook ads, banner ad, virtual try-on, ugc ad]
---

# 商品图与广告素材

> **适用**：电商主图、白底图、场景 / 生活方式图、平铺图、模特穿戴或手持、虚拟试穿、投放用的广告创意图、同一张图的 A/B 变体。
> **不适用**：
> - 商品视频、广告片 → 整支片用 `03-storyboard`，单个镜头用 `01-video`；产品保真规则照本文件。
> - 海报、横幅上要排很多字和版式 → `07-graphic-design`。
> - 改一张已有的商品照（换背景、去瑕疵）→ `06-image-edit`，保真规则照本文件。
>
> **没说工具时的默认**：用支持参考图的生图模型，把用户的商品实拍图当参考；英文 prompt；电商主图 1:1，社媒信息流 4:5，竖屏广告 9:16。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 图的类型 | 白底主图 / 场景图 / 平铺 / 模特手持或穿戴 / 细节特写 / 广告创意图 | 从用途猜：上架用主图，投放用广告图 |
| 商品本体 | 一句固定描述（材质、颜色、形状、尺寸感），每张图一字不改；附商品实拍图当参考 | 必须有参考图，没有就问 |
| 包装和标签上的字 | 照实物一字不改；建议后期贴真实包装图或真 logo | 不让模型自己画品牌字 |
| 平台规则 | 主图和副图规则不同。以亚马逊一类平台为例（据第三方整理，以官方为准）：主图纯白底（RGB 255）、商品占画面 85% 以上、只有商品、无文字和徽标；副图可放场景、尺寸标注、卖点文字 | 写「符合平台主图规范」，并在「我替你定了」问是哪个平台、出主图还是副图 |
| 场景与目标人群 | 在哪里用这个商品、谁在用；场景里的道具要配合人群 | 选最典型的使用场景，不加用户没提的人群设定 |
| 光 | 白底主图：柔和均匀的大面积柔光 + 地面淡淡的接触阴影；场景图：有方向的自然光 | 主图默认 softbox 柔光；场景图默认窗边自然光 |
| 构图与留白 | 商品位置、占比、角度（正面、三分之四侧、俯拍）；广告图留出放标题和 CTA 的区域 | 主图居中、占 85% 左右；广告图留上方或左侧 1/3 |
| 材质表现 | 玻璃的通透和高光、金属的反射、布料的纹理、食物的新鲜感 | 按材质补一条 |
| 卖点的画面化 | 用户给的卖点，用一个画面动作表现（防水 → 水珠挂在表面） | 只画用户给的卖点 |
| 变体 | 做 A/B 时每个变体只改一处（只换背景色 / 只换角度） | 默认给 2–3 个只差一处的变体 |

## 2. 缺口：谁来补

- **卖点、功效、数据**：防水几米、续航多久、成分含量、销量——只能用用户给的，不能编，也不能夸大。
- **价格、优惠、赠品、认证标志**：用户没给就不出现在图上。认证标志和奖项是法律问题，绝不画假的。
- **商品外观**：没有实拍参考图，模型画出来的就是「另一个商品」。必须要图。
- **品牌名、logo、包装文字**：一字不改，最好后期贴真文件。
- **模特**：要用真人模特的脸，需要本人授权；虚拟模特写外形，不写「像某明星」。
- **用户评价、前后对比效果**：不编评价，不画夸大的「使用前后」。

## 3. 模板

**A. 白底主图**：

```
E-commerce main image of <商品固定描述>, matching the reference photo exactly in shape, color, proportions and label.
Pure white background (#FFFFFF), the product centered and filling at least 85% of the frame, <角度：front view / three-quarter view>.
Soft, even studio lighting from a large softbox above and in front; a faint natural contact shadow under the product; <材质表现：crisp highlights on the glass / visible fabric texture>.
No props, no text, no watermark, no added logos. Aspect ratio 1:1.
```

**B. 场景 / 生活方式图**：

```
Lifestyle product photo: <商品固定描述, from the reference>, <放在哪里、被谁怎么用>.
Setting: <场景>, <时间>, <道具 2–3 个，配合目标人群>.
Composition: <景别和角度>, the product is the sharpest and brightest object in the frame, <留白位置>.
Lighting: <光源和方向>, <色调>.
Keep the product identical to the reference: same shape, color and label. No text, no extra logos. Aspect ratio <比例>.
```

**C. 广告创意图**（投放用）：

```
Ad creative for <平台>, <比例>.
One message: <这张图只说的那一件事，来自用户>.
Visual: <把卖点变成一个画面动作>, <商品固定描述, from the reference>.
Layout: product on the <位置>; keep the <上方 / 左侧> third clean for a headline and a CTA button added later.
Lighting and color: <与品牌色一致的色调>.
No text rendered in the image, no fake badges, no exaggerated before/after.
```

**D. 模特穿戴 / 手持**：

```
<模特外形：年龄段、风格、肤色、发型>, <动作：holding / wearing the product>, hands natural with five fingers, the product clearly visible and unobstructed, matching the reference exactly. <场景和光>. <比例>.
```

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| packshot | 只拍商品本身的干净标准照 | 白底主图、目录图 |
| hero shot | 商品最好看的那一张，有光有气势 | 首图、广告主视觉 |
| lifestyle shot | 商品在真实生活场景里被使用 | 场景图、社媒 |
| flat lay | 从正上方俯拍，东西平铺摆好 | 服饰、文具、美妆套装 |
| softbox | 柔光箱，大面积柔和的光 | 白底图、反光材质 |
| contact shadow | 商品贴地处那一点淡阴影 | 让白底图里的商品「站得住」，不像抠出来贴上去的 |
| specular highlight | 光滑表面上那道亮的高光 | 玻璃、金属、塑料，表现质感 |
| three-quarter view | 三分之四侧面，看得到正面和一个侧面 | 显出立体感的默认角度 |
| negative space for copy | 给文案留的空白区 | 广告图要后期加标题和按钮 |
| safe zone | 平台界面不会遮住的区域 | 竖屏广告，上下会被按钮和文字遮住 |
| A/B variant | 只改一处的对照版本 | 投放测试哪张更好 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 生成出来的商品跟实物不一样（形状、颜色、按钮位置变了） | 一定附实拍参考图，写 matching the reference exactly in shape, color, proportions and label；出图后逐项对照 |
| 包装上的品牌字被画错 | No text on the packaging；后期把真实包装或 logo 合成上去 |
| 要透明底的素材图，结果带着画出来的格子或假背景 | 用工具的透明背景参数（OpenAI 是 `background` 设为透明，输出 PNG），再检查 alpha 通道；Gemini 的指南也说别在 prompt 里提棋盘格或底色，只描述主体 |
| 白底图的商品像贴纸，飘在空中 | 加 faint natural contact shadow under the product |
| 玻璃瓶、香水瓶一片死白或发灰 | 写透光和边缘高光：clear glass with crisp edge highlights, the liquid visible inside |
| 道具抢戏 | 道具不超过 3 个，颜色比商品暗、比商品虚：the product is the sharpest and brightest object |
| 广告图把标题直接画进图里，字是错的 | 图里不放字；写好留白位置，标题和 CTA 后期加 |
| 一个变体改了五处，测不出是哪处起作用 | 每个变体只改一处，并写明改了哪处 |
| 模特手里的商品变形，手指融进瓶子 | the product held firmly, hands natural with five fingers, the product clearly visible and not covered by fingers |
| 写了「效果惊人」「全网第一」 | 删掉；图上只放用户能证明的信息 |
| 竖屏广告的商品被平台按钮挡住 | 商品放画面中间偏上，避开上下各约 15% 的区域；以平台规则为准 |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **支持参考图的生图模型**（GPT Image、Gemini / Nano Banana 等的编辑和参考功能，Midjourney 的参考图功能）：商品保真全靠参考图。纯文字描述画不出「你的」商品。
- **电商平台和广告平台的规则**各不相同，也会变：主图底色、文字、水印、尺寸以平台的最新规定为准。主图要求最严（白底、只有商品）；副图宽松，可以做场景、对比、尺寸和卖点标注，但文字建议后期加，图里的数字要核对。
- **Gemini 的商品图写法**：写清商品、摆放的台面、灯光布置（如三点柔光）、机位（如略高的 45 度）、要保持清晰的细节、画幅；这几项就是本文件的槽位。
- **批量变体**：先定一张满意的主图，再用编辑功能逐个改背景或角度，比每次从头生成更一致。
- **商品视频**：先用本文件把首帧做对，再按 `01-video` 让它动。

## 7. 示例

### 示例 1

**随手版**：「帮我做个保温杯的淘宝主图，要高级感」（附了一张实拍图：哑光鼠尾草绿的不锈钢杯身，拉丝银色杯盖，杯身下方有一个压印 logo）

**升级版**（写给支持参考图的生图模型，附商品实拍图，英文；外观描述全部照实拍图写）：

```
E-commerce main image of a matte sage-green stainless steel vacuum bottle with a brushed silver cap, matching the reference photo exactly in shape, color, proportions and the small embossed logo position.
Pure white background (#FFFFFF), the bottle standing upright, centered, filling at least 85% of the frame height, three-quarter view so the cap and the body curve are both visible.
Soft, even studio lighting from a large softbox above and to the left; a thin vertical specular highlight runs down the right edge of the bottle; a faint natural contact shadow under its base.
No props, no text, no watermark, no added logos or badges. Aspect ratio 1:1.

Variant B (change only one thing): same as above, but a soft warm-grey seamless background instead of white, for the second image slot.
```

**为什么这样写**：
- 「高级感」写成三个具体决定：哑光材质、右侧一道竖向高光、柔光箱从左上打。主图的高级感来自干净的光和材质，不是加装饰。
- 商品写死并对照参考图：杯子形状和 logo 位置跟实物一致，主图最怕「货不对板」。
- 白底、居中、占画面 85% 以上、无文字：这是亚马逊一类平台主图的常见要求（第三方整理）；具体以你上架的平台规则为准，国内平台可能不同。
- 加了接触阴影：白底图里的商品才不会像贴纸。
- 多给一个只换背景色的变体：给第二张图位用，也可以拿来做点击率测试。

### 示例 2

**随手版**：「我卖手工蜡烛，想要投 Instagram 广告的图」（附了实拍图：琥珀色玻璃罐，木质烛芯，牛皮纸标签）

**升级版**（广告创意图，英文；括号里是要你补的）：

```
Ad creative for Instagram feed, 4:5.
One message: [which one? e.g. "hand-poured soy wax" / "burns for [N] hours" / "gift-ready" — please pick one and give the exact claim].
Visual: a hand-poured candle in an amber glass jar (matching the reference photo exactly: jar shape, wax color, wooden wick, the paper label left blank for the real label to be added later), lit, on a wooden side table beside a folded linen throw, early evening.
Composition: the candle in the lower right third, the flame at eye level; the top 40% of the frame is a soft, dark, out-of-focus wall left clean for a headline and a "Shop now" button added later.
Lighting: the candle flame is the main warm light, lighting the jar and the table edge; a dim cool window light from the left keeps the shadows from going black.
No text rendered in the image, no fake badges, no price.
```

**为什么这样写**：
- 一张图只说一件事，而且这件事让你来挑：广告图塞三个卖点等于一个都没说，卖点也只能用你能证明的。
- 烛光当主光源：蜡烛广告的情绪就在火光，用它照亮商品，比打一盏影棚灯更有说服力。
- 上方 40% 留空给标题和按钮：字后期加，不让模型画错字。
- 标签留白、后期贴真标签：品牌字一个都不能错。

## 8. 怎么验

- 把成图和商品实拍图并排：形状、颜色、比例、按钮和标签位置逐项对一遍。
- 白底主图：底色是不是纯白，有没有冒出多余文字、水印、logo。
- 广告图：缩到手机信息流大小，1 秒内看得出卖的是什么吗？留白区够不够放标题？
- 图上每一条文字和标志，都能在用户给的资料里找到出处。

## 参考

- OpenAI · Image prompting：https://developers.openai.com/api/docs/guides/image-prompting —— 写清用途（如产品照、广告）、构图和限制；参考图要标明每张的角色；编辑时写清只改什么、保留什么。
- OpenAI Cookbook · GPT Image 提示指南：https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide —— 广告写清风格、受众和唯一一句标语的位置；透明底用参数。
- Google · Gemini 图像生成：https://aistudio.google.com/docs/image-generation —— 商品图写台面、灯光布置、机位、要保持清晰的细节；透明素材只描述主体。
- Photoroom · Amazon 商品图要求（第三方整理，未能打开亚马逊官方页，以官方为准）：https://www.photoroom.com/blog/amazon-product-images —— 主图纯白底、商品占 85% 以上、无文字徽标；副图可有场景和标注。
- Midjourney · Omni Reference：https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference —— 用参考图把指定物体放进新画面，以及参考强度参数（新版本改用 Edit Model，以官方说明为准）。
