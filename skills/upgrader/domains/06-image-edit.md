---
id: image-edit
name: 改图与参考图编辑
name_en: Image editing & reference-based generation
keywords: [改图, 修图, P图, 换背景, 去背景, 抠图, 换衣服, 换发型, 换脸, 去水印, 去路人, 消除, 扩图, 补全, 局部重绘, 上色, 老照片修复, 变清晰, 换风格, 照片转动漫, 转手绘, 保持一致, 同一个角色, 参考图, 垫图, edit image, photo edit, retouch, remove background, inpainting, outpainting, extend image, change background, style transfer, reference image, character consistency, keep the same face, photoshop generative fill, 这张照片, 这张图, 这张图片, 背景换, 换成, 去掉, 去除, 路人, p掉, this photo, my photo, remove the background, change the background, replace the background, upscale, inpaint, outpaint, 自拍, 背景太乱, 人别动, 人不要动, 修一下照片]
---

# 改图与参考图编辑

> **适用**：在已有图片上改，或者拿已有图片当参考生成新图。包括换背景、换衣服、去掉物体、修瑕疵、扩图、局部重绘、换画风、老照片修复、多张参考图合成，以及让同一个角色出现在不同场景里。
> **不适用**：
> - 从零生成新图 → `04-image`。
> - 商品图换背景：写法照本文件，商品保真规则看 `05-product-ad`。
> - 让图片动起来 → `02-animation`（插画）或 `01-video`（写实）。
>
> **没说工具时的默认**：写给支持「指令式编辑」的模型（用自然语言说改哪里），英文；一次只改一处。
>
> **相册几步就能做的调整**（调亮、调色、裁切、拉直、去一点噪点）：另在【顺手写好的】里给两三行手机相册或 Lightroom 的手动调法：调哪几项、往哪个方向、大概多少。这比 AI 重画快，也不会改掉原图里的东西。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 输入图和角色 | 每张图编号，写清每张提供什么：「图 1：人物；图 2：衣服；图 3：背景」 | 照用户上传的顺序编号；没说分工，默认：图 1 是要保留的主体（人物），后面的图依次是衣服、背景或风格，写进 prompt |
| 保留什么 | 逐项列出不能变的：脸和身份、姿势、构图、光线方向、表情、衣服、文字、其他物体 | 默认保留一切没提到要改的东西，并明说出来 |
| 只改什么 | 一处：改哪个东西、改成什么样 | — |
| 改的范围 | 哪个区域（左下角、天空、她的外套）；有遮罩就说明用遮罩 | 范围越小越准 |
| 跟原图怎么融合 | 新东西的光线方向、色温、阴影、透视、颗粒要跟原图一致 | 默认写「match the original lighting, perspective and grain」 |
| 画风变换 | 要换成哪种画法；哪些要保留（构图、人物辨识度） | 画法叫出名字 |
| 输出 | 画幅不变还是扩展、分辨率 | 默认跟原图一样 |
| 不要什么 | 不要顺手改脸、不要改色调、不要加文字和水印 | 见 §5 |

## 2. 缺口：谁来补

- **改谁的照片**：改真人照片（换脸、换衣服、换场景、改表情），需要照片里的人同意。不做冒充本人、伪造证据、误导性的新闻图，也不做色情化真人。
- **要保留的身份特征**：用户在意的是哪几样（脸、发型、胎记、眼镜）。默认：脸、发型、体型、表情、衣服全部保留，逐项写出来，因为模型最容易悄悄改这几样；用户点名要改某一样，再把它从保留清单里拿掉。
- **图片顺序和角色分工**：多张参考图时，哪张提供什么。默认：第一张提供要保留的主体，其余每张只提供一样（衣服、背景或风格）；把分工写明，用户要换再改。
- **去水印**：只帮用户处理自己有权使用的图片；别人的版权水印不去。
- **文字内容**：图里要改的字，改成什么，一字不改照用户给的。

## 3. 模板

**A. 指令式编辑（一处改动）**，顺序固定：先保留，再只改，再不要动：

```
Edit the provided image.
Keep exactly the same: <人物的脸和身份 / 姿势 / 构图和机位 / 光线方向 / 其他物体 / 文字>.
Change ONLY: <改哪个东西> → <改成什么样，具体到材质、颜色、形状>.
Blend: match the original lighting direction, color temperature, shadows, perspective and film grain.
Do not change anything else: no new objects, no text, no retouching of the face, no color grading changes.
```

**B. 多张参考图合成**：

```
Image 1 is <人物 / 主体>. Image 2 is <衣服 / 物品>. Image 3 is <背景 / 风格>.
Create one image where <Image 1 的主体> <做什么>, <使用 Image 2 的什么>, in <Image 3 的什么>.
Keep from Image 1: <脸、身份、发型、体型>. Keep from Image 2: <颜色、图案、版型>. Take from Image 3: <背景或风格，只拿这一项>.
Lighting: <统一成哪一套光>. Aspect ratio <比例>.
```

**C. 同一角色放进新场景（角色一致性）**：

```
Using the character in the reference image — same face, hairstyle, hair color, outfit and body proportions — show them <新动作> in <新场景>. <构图和光>. The character must be recognizable as the same person; do not change their age, face shape or clothing.
```

**D. 扩图（outpainting）**：

```
Extend the image to <新比例> by adding more of the scene on the <左右 / 上下>. Continue the existing <地面、墙、天空> naturally with the same lighting, perspective and grain. Do not change any part of the original image. No new people or text.
```

**E. 换画风**：

```
Redraw this photo as <画法名>, keeping the exact composition, poses and the people recognizable. <画法的 2–3 个特征：线条、上色、质感>. No text.
```

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| inpainting | 局部重绘：只重画图里圈出来的一块 | 去掉路人、改衣服、修瑕疵 |
| outpainting | 扩图：往画面外面补出更多内容 | 横图改竖图、补全被切掉的部分 |
| mask | 遮罩：标出允许修改的区域 | 编辑工具支持时，比文字描述范围更准 |
| reference image | 参考图：给模型看「要这个样子」 | 角色一致、商品保真、风格统一 |
| identity preservation | 保持身份：人还是那个人 | 改照片里的人时必写 |
| relighting | 重新打光：改光线方向和色调 | 换背景后人物光线对不上时 |
| color match | 色彩匹配：新加的东西跟原图同色温、同饱和度 | 合成看起来不假的关键 |
| contact shadow | 接触阴影：物体贴地的那一点阴影 | 新加的物体「站得住」 |
| style transfer | 风格迁移：内容不变，换画法 | 照片转插画、转油画 |
| upscale | 放大：提高分辨率 | 老照片、小图要印刷 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 让它换背景，它顺手把脸也改了 | 先写 Keep exactly the same face, identity and expression，再写改背景；改完放大看脸 |
| 动词太大，整个人被「变」了（写 transform her） | 动词选具体的：change the jacket to a red wool coat，只写要变的东西；其余让原图提供，不用重述整张图 |
| 一次要改五处，结果哪处都不对 | 一轮只改一处；把上一轮的结果当下一轮的输入，每轮重复「保留」清单 |
| 新背景的光和人物对不上，像抠图贴上去 | 写光线方向和色温：the background light comes from the left like the original, warm evening tone；加 contact shadow |
| 多图合成把图 1 和图 2 的角色搞反 | 每张图开头写清编号和角色；顺序照用户给的 |
| 换画风后人认不出来了 | keep the people recognizable; same face shape, hairstyle and glasses |
| 扩图后接缝处明显 | Continue the existing floor and wall lines; same perspective and grain；扩的方向一次只扩一边 |
| 去掉一个物体，留下一块糊掉的区域 | 写清后面应该露出什么：remove the trash can and continue the brick wall and sidewalk behind it |
| 要「一模一样」的地方还是有细微变化 | 生成模型很难做到像素级不变；要严格不变的区域，最后用原图在软件里合回去 |
| 色调整体被改了 | no color grading changes, keep the original white balance and contrast |
| 改字时把字体和排版也改了 | Change only the text "旧字" to "新字", same font, size, color and position |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **指令式编辑模型**（GPT Image、Gemini / Nano Banana 等）：用自然语言说「只改什么、保留什么」。官方建议每次编辑都把要保留的清单重复一遍，防止多轮之后慢慢走样；Google 的指南补充了几条：局部重绘只点名一个要改的元素并说明其余不变，多图合成按「第一张、第二张」指代，做同一角色的新角度时把之前的成图一起带上。BFL 的 Kontext / FLUX.2 指南的做法类似：只描述要变的部分，动词具体，明说要保留什么，替换的文字放引号里。
- **有遮罩 / 涂抹功能的工具**（Photoshop 生成式填充、各类 inpainting 工具）：先圈范围再写改成什么，范围控制比纯文字准。
- **Midjourney**：用参考图功能放入人物或物体、用风格参照统一画风；局部重绘和扩图在编辑器里做。具体参数和功能以官方文档为准。
- **要像素级保留的区域**：生成模型都会有细微变化。最稳的做法是生成后在图像软件里把改动区域合成回原图。

## 7. 示例

### 示例 1

**随手版**：「把这张照片的背景换成海边，人不要变」

**升级版**（指令式编辑，英文）：

```
Edit the provided photo.
Keep exactly the same: the woman's face, identity, expression, hairstyle, white shirt, pose and position in the frame, and the camera angle.
Change ONLY the background: replace the office behind her with a calm sandy beach at late afternoon, the sea horizon at the height of her shoulders, soft waves, a clear sky fading from pale blue to warm peach.
Blend: the sunlight in the new background comes from the left, matching the existing light on her face; warm late-afternoon color temperature; keep the original slight background blur so she stays the sharpest thing in the image; same film grain.
Do not change anything else: no retouching of her face or skin, no new people, no text, no change to the photo's overall contrast.
```

**为什么这样写**：
- 「人不要变」拆成了一条清单：脸、表情、发型、衣服、姿势、位置、机位。模型最容易悄悄改的就是这些，要逐项点名。
- 新背景的光照方向写成跟原图一致（左边来）：换背景最容易露馅的地方就是光对不上。
- 背景保持原来的虚化程度：原照片背景是虚的，新背景如果清晰锐利，人像就像贴上去的。
- 海平线写在肩膀高度：避免地平线从头顶或脖子穿过去，这是人像构图的老规矩。

### 示例 2

**随手版**：「用我这张角色图，让她在不同场景出现，做一套小红书图」

**升级版**（角色一致性，英文，先做第一张）：

```
Using the character in the reference image — same face, short silver hair with a blunt fringe, round black glasses, oversized yellow raincoat, and the same body proportions — show her buying fruit at a morning street market.
Composition: medium shot, she is on the left third looking at the fruit, vertical 3:4.
Lighting: soft overcast morning light.
Style: exactly the art style of the reference image (same line weight, coloring and level of detail).
She must be recognizable as the same character; do not change her age, face shape, hairstyle, glasses or raincoat. No text.

After this one is approved: reuse the approved image as an additional reference for the next five scenes, changing only the scene line. Scenes 2 to 6: waiting at a rainy bus stop; eating noodles at a small counter; reading in a quiet bookshop; feeding a stray cat on a doorstep; watering plants on a balcony at dusk.
```

**为什么这样写**：
- 把角色的辨识特征写死成一句（银色短发、齐刘海、圆眼镜、黄色雨衣）：每一张都原样复制这一句，一套图才像同一个人。
- 场景你没说，我定了 6 个日常生活片段（菜市场、公交站、面馆、书店、喂猫、阳台浇花），第一张写全，后五张只换场景那一行。想换场景，改这一行就行。
- 画风写成「跟参考图完全一样」：只写画风名的话，每张会有偏差。
- 先做一张，定稿后把它也当参考图：用两张参考图做后面的，比只用最初那张更稳。

## 8. 怎么验

- 原图和新图并排，逐项对「保留」清单：脸、姿势、构图、光、文字，一项一项看有没有变。
- 放大看改动区域的边缘：有没有接缝、糊块、光对不上。
- 多张一致性：把一套图缩小排在一起，一眼看过去是不是同一个人、同一种画风。
- 改真人照片：确认照片里的人同意，成图不会被误认为真实发生的事。

## 参考

- OpenAI · Image prompting：https://developers.openai.com/api/docs/guides/image-prompting —— 编辑时写「只改 X」并列出要保留的身份、几何、布局、光线、文字；多张参考图按编号说明各自的作用；一次改一处，每轮重复保留清单。
- Google · Gemini 图像生成：https://aistudio.google.com/docs/image-generation —— 编辑写法：局部重绘只改一个元素、风格迁移说明保留哪些构图、多图按顺序指代、关键细节写明必须不变、角色一致时带上之前的成图。
- BFL · FLUX 提示总览：https://docs.bfl.ai/guides/prompting_unified_reference.md —— Kontext 只描述要改的部分、用具体动词、明说保留项；FLUX.2 各型号的参考图数量上限不同，以官方为准。
- Midjourney · Omni Reference：https://docs.midjourney.com/hc/en-us/articles/36285124473997-Omni-Reference —— 把参考图里的人物或物体放进新画面，以及参考强度的设置。
- Midjourney · Style Reference：https://docs.midjourney.com/hc/en-us/articles/32180011136653-Style-Reference —— 只借参考图的画风（颜色、媒介、质感、光），不借内容。
