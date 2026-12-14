---
id: 3d-game
name: 3D 模型与游戏美术
name_en: 3D models & game art
keywords: [3D, 3d模型, 建模, 模型, 文生3D, 图生3D, 手办, 3D打印, 游戏美术, 游戏素材, 游戏角色, 角色设定, 三视图, 设定图, 场景概念, 道具, 武器, 贴图, 材质, 纹理, 像素画, 像素风, 精灵图, 低多边形, 等距, 2.5D, 3d model, text to 3d, image to 3d, game asset, game art, character sheet, turnaround, concept art, prop, texture, pbr, tileable, pixel art, sprite sheet, low poly, isometric, unity, unreal, godot, blender, meshy, tripo, rodin, hunyuan3d, game, 游戏, 关卡, level design]
---

# 3D 模型与游戏美术

> **适用**：
> - 文生 3D / 图生 3D 模型：道具、角色、家具、手办、3D 打印件。
> - 游戏美术：角色设定图和三视图、场景概念图、道具图、贴图和材质、像素画和 sprite sheet、UI 图标。
>
> **不适用**：
> - 一张普通插画或海报主视觉 → `04-image`。
> - 让角色动起来 → `02-animation`。
> - 做游戏的代码和玩法 → `11-app-build`。
> - 游戏界面布局 → `12-ui-ux`。
>
> **没说工具时的默认**：
> - 要 3D 模型：先用生图模型出一张「正面、居中、纯色背景」的设定图，再用图生 3D；英文。
> - 要 2D 游戏素材：按 `04-image` 的长描述写，再加本文件的游戏规格（透视、尺寸、帧数、透明背景）。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 资产类型 | 角色 / 道具 / 场景 / 贴图 / 图标 / 像素 sprite / 3D 打印件 | 从上下文判断 |
| 用在哪 | 哪个游戏引擎、什么平台（手机、PC）、什么视角（第一人称、俯视、横版、等距） | 默认：3D 资产用正面四分之三视角，引擎通用 glTF / FBX；2D 素材横版游戏用侧视、俯视游戏用 45° 俯视；用户说了引擎或视角就照用户的 |
| 主体 | 照字面；外形、比例（几头身）、轮廓特征 | — |
| 风格 | 写实 / 手绘风 / 卡通 / 低多边形 low poly / 像素 / 赛璐璐；跟游戏已有美术一致 | 有已有美术（截图、参考图）就必须对齐；没提就当新游戏，默认：手绘风格化（stylized hand-painted），写进「我替你定了」，可改 |
| 形状语言 | 圆润（友善）/ 尖锐（危险）/ 方正（稳重）；轮廓一眼认得出 | 按角色性格选 |
| 材质 | 具体材料：scratched iron、oak with visible grain、worn leather；一件东西 2–3 种材质 | 按设定补 |
| 技术约束 | 面数预算、贴图尺寸（1024 / 2048）、PBR 贴图套件、四边面还是三角面、是否 game-ready。这些在工具的设置里选（见 §6），prompt 里只写 game-ready、clean edges 当提示 | 手机游戏偏低面数（默认约 3,000 面），写进「我替你定了」，可改 |
| 设定图规格 | 一张图只放一个主体；三视图（正、侧、背）或四分之三视角；A-pose / T-pose；纯色背景；居中、全身入画。看不到背面时给 2–4 张同一物体的多视图 | 角色默认 A-pose 正面全身 |
| 2D 规格 | 像素尺寸（32×32、64×64）、调色板颜色数、帧数、每帧排列方式、透明背景 | 默认：32×32 像素、12 色调色板、行走循环 8 帧（待机 4 帧）、横排一行、透明背景；用户说了就照用户的 |
| 3D 打印 | 实际长宽高（先设尺寸再查薄壁）、实心、无悬空部件、最薄处多厚、能不能免支撑 | 默认：摆件，最长边约 8 cm，壁厚不低于 2 mm；要配合真实物件（手机、螺丝、底座）的尺寸，请用户补，不编 |

## 2. 缺口：谁来补

- **游戏已有的美术风格**：新资产要跟游戏里其他东西放在一起。用户给了截图或参考图就对齐；说了「跟我的游戏一致」却没给图，请用户补图，同时先按手绘风格化做一版并写明是默认；什么都没提就当新游戏，直接用默认风格。
- **视角和尺寸**：等距、俯视、横版画出来完全不同；像素尺寸和帧数决定能不能直接用。没说就按 §1 的默认定，写进「我替你定了」。
- **技术规格**：引擎、面数、贴图尺寸、文件格式，影响能不能导入。用户不知道就给通用默认并说明。
- **角色设定**：原创角色已有的名字、性格、阵营、关键道具，只有用户知道，请用户补，不编；没给就只按外形需要定，不写背景故事。
- **现有 IP**：不复刻别的游戏的角色和道具；只学风格特点，不点名照抄。
- **3D 打印的用途**：要不要受力、要配合多大的真实物件，决定结构怎么做。默认按不受力的摆件做；要受力或要配合真实物件，请用户补尺寸和用途。

## 3. 模板

**A. 先出设定图，再转 3D**（最稳的流程）：

```
Step 1 · 设定图（给生图模型）：
<资产类型> concept for a 3D model: <主体外形，照字面>, <风格>, <形状语言>.
Materials: <材质 1>, <材质 2>.
View: front view, full object in frame, centered, neutral A-pose (for characters), plain light-grey background, even soft lighting with no strong shadows, no text.

Step 2 · 图生 3D（把设定图喂给 3D 工具）：
<资产类型>, <风格>, <材质>, game-ready, clean edges.
```

面数、四边面 / 三角面、PBR、A-pose / T-pose、贴图尺寸，在工具的设置里选，不写进文字。多视图输入：2–4 张，姿势、比例、背景、光保持一致，先给正面和侧面。

**B. 文生 3D**（一句话，重要的放最前面）：

```
<主体> with <材质和表面细节>, <风格>, <技术约束：low-poly / game-ready / watertight / printable>
（排除项写短句：no background elements, no text）
```

**C. 角色设定图 / 三视图**：

```
Character turnaround sheet of <角色外形，照字面>, <风格>, <几头身>.
Three views side by side at the same scale: front, side, back. Neutral A-pose, arms slightly away from the body, full body visible, feet included.
Plain white background, flat even lighting, consistent colors across all three views. <关键道具和标志性特征>. No text, no background scenery.
```

**D. 像素画 / sprite sheet**：

```
Pixel art sprite sheet of <主体>, <动作：walk cycle / idle / attack>, <帧数> frames in one horizontal row, each frame <宽>×<高> pixels, <透视：side view / top-down / isometric>.
Limited palette of <N> colors, 1-pixel dark outline, no anti-aliasing, no dithering on the character.
Transparent background, the character stays the same size and position across frames.
```

**E. 可平铺贴图**：

```
Seamless tileable texture of <材质>, <风格>, top-down flat view, even lighting with no shadows or highlights baked in, <尺寸> pixels, no visible seams when repeated. 
（PBR 需要时）Also provide matching normal, roughness and ambient occlusion maps.
```

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| game-ready | 能直接放进游戏引擎用的模型 | 文生 3D 时加，提示工具做干净的拓扑 |
| low poly / poly budget | 低面数 / 面数预算 | 手机游戏、风格化游戏 |
| topology | 拓扑：模型的面是怎么连接的 | 角色要做动画，拓扑要干净 |
| PBR | 一套模拟真实材质的贴图（颜色、粗糙度、金属度、法线） | 写实和半写实游戏 |
| tileable / seamless | 可平铺：贴图重复铺开看不出接缝 | 地面、墙面、布料 |
| turnaround | 三视图：同一角色正、侧、背 | 交给 3D 建模或图生 3D 之前 |
| A-pose / T-pose | 手臂斜下 / 手臂平伸的标准站姿 | 角色设定，方便绑骨骼 |
| silhouette | 剪影：只看轮廓能不能认出来 | 判断角色和道具设计好不好 |
| shape language | 形状语言：圆、方、尖传达不同性格 | 设计角色和道具 |
| isometric | 等距视角：45 度俯视，没有透视变形 | 策略、模拟经营、像素小场景 |
| sprite sheet | 精灵图：一个动作的所有帧排在一张图上 | 2D 游戏动画 |
| watertight | 封闭无破洞的模型 | 3D 打印 |
| texel density | 贴图精度：每单位面积有多少像素 | 同一场景里资产清晰度一致 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 写了一堆形容词「超酷的剑」，出来很普通 | 写主体 + 材质 + 风格 + 技术约束四段；最重要的放最前面 |
| 图生 3D 的结果背面一团糟，或认错了主体 | 设定图用正面或四分之三视角、全身入画、纯色背景、柔和平光；背面缺失就补 2–4 张一致的多视图；认错主体就裁近、去背景杂物；物体粘一起就用分割功能拆 |
| 设定图光影太重，3D 工具把阴影当成了颜色 | even soft lighting with no strong shadows；贴图写 no lighting baked in |
| 材质写了五六种，模型很乱 | 一件东西 2–3 种材质 |
| 三视图三张比例不一样 | three views side by side at the same scale, consistent colors |
| 像素画边缘发糊 | no anti-aliasing, 1-pixel outline, limited palette of N colors |
| 每帧角色大小和位置在跳 | the character stays the same size and position across frames；帧数和每帧尺寸写死 |
| 贴图铺开后看得到接缝 | seamless tileable, no visible seams；生成后铺 2×2 检查 |
| 3D 打印出来断了、塌了 | solid, watertight, no floating parts, minimum wall thickness <N> mm, printable without supports |
| 新资产跟游戏原有美术不搭 | 附游戏已有截图当风格参考；色板和描边粗细照原有的写 |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **文生 3D 工具**（Meshy、Tripo、Rodin、Hunyuan3D 等）：官方指南普遍建议「主体 + 材质 + 风格 + 技术约束」，重要细节放前面，避免空洞形容词和互相矛盾的材质；游戏资产加 game-ready，打印件加 watertight、无悬空。长度：Meshy 的 prompt 上限是 800 字符，并说长不等于好；第三方聚合平台 3D AI Studio 建议 5–20 词、一次只生成一个物体。
- **图生 3D**：输入图的质量决定结果。Tripo 官方文档：一个主体居中、背景简单、光线均匀，建议至少 512×512，要绑骨骼的角色用 T-pose 或 A-pose；「最佳质量」出细节多的三角面，「干净拓扑」出可编辑的四边面。
- **设置里的参数**（Meshy API，截至 2026-12，以官方为准）：拓扑 quad / triangle、目标面数（范围随模型版本而异，超出会报错）、pose_mode（a-pose / t-pose）、enable_pbr（默认关）、texture_prompt（上限 800 字符）；游戏资产用 Smart Topology。
- **生图模型出 2D 游戏素材**：擅长概念图和道具图；像素画、精确帧数和尺寸要后期在像素软件里修整，别指望一次出可用的 sprite sheet。
- **导出格式**（Tripo 文档）：FBX 保留四边面、骨骼和动画；GLB 给网页和实时预览；STL 只有几何、用于打印，3MF 可带颜色。比例单位、贴图套件以目标引擎文档为准。

## 7. 示例

### 示例 1

**随手版**：「帮我生成一个 3D 的宝箱，放在我的手机游戏里」

**升级版**（两步：先出设定图，再图生 3D；英文，面数和贴图在工具设置里选）：

```
Step 1 · Concept image:
Treasure chest concept for a 3D game asset: a small wooden chest with a domed lid, reinforced with dark iron bands and corner caps, a chunky round iron lock on the front, stylized hand-painted look, slightly exaggerated chunky proportions with rounded edges.
Materials: warm oak wood with visible grain, dark scratched iron.
View: three-quarter front view, the whole chest in frame, centered, lid closed, plain light-grey background, even soft lighting with no strong shadows, no text.

Step 2 · Image-to-3D:
Stylized hand-painted treasure chest, oak wood and dark iron, game-ready, clean edges, minimal geometry.
```

工具设置，默认：目标面数约 3,000（手机游戏常见预算，可改）、贴图 1024、需要 PBR 就打开。

**为什么这样写**：
- 分两步：先出一张干净的设定图再转 3D。图生 3D 比文生 3D 更可控，背面也更规整。
- 风格你没说，我按手机游戏最常见的风格化手绘定了，直接写进 prompt。宝箱要跟你游戏里其他东西放在一起，有游戏截图的话，把截图一起喂给生图模型，并把 Step 1 里的风格词换成截图的样子。
- 材质只用两种（橡木 + 旧铁）：材质越多模型越乱，手机屏幕上也看不出来。
- 面数和贴图尺寸放进设置：手机游戏要控制性能，这两个数决定能不能直接放进游戏；写在文字里只是暗示，设置里的才是硬指标。
- 设定图要平光、无强阴影：阴影会被 3D 工具当成颜色烤进贴图。

### 示例 2

**随手版**：「我要一个像素小人走路的动画素材」

**升级版**（像素 sprite sheet，英文）：

```
Pixel art sprite sheet of a small adventurer character with a red scarf and a brown backpack, walk cycle, 8 frames in one horizontal row, each frame 32×32 pixels, side view facing right.
Limited palette of 12 colors, 1-pixel dark outline, no anti-aliasing, no dithering on the character.
Transparent background; the character's feet stay on the same baseline and the body stays the same size across all frames; frame 8 loops back smoothly into frame 1.
```

另附：生成后在像素软件里逐帧检查和修整，再导入引擎。

**为什么这样写**：
- 写死了帧数（8 帧）和每帧尺寸（32×32）：这两个数不对，素材就放不进游戏。
- 视角我定成横版侧视：这是像素小人走路最常见的情形。横版和俯视的走路动画完全不同，你的游戏是俯视，就把 side view facing right 换成 top-down view。
- 限定调色板、不要抗锯齿：像素画最怕边缘发糊。
- 脚踩同一条基线、最后一帧接回第一帧：走路循环才不会抖。
- 小人的外形（红围巾、棕背包）是补的辨识特征，没有改变「像素小人走路」这件事；你有自己的角色就换成你的。

## 8. 怎么验

- 3D 模型：转一圈看背面和底面；导入引擎看比例、面数、贴图有没有错位。
- 设定图和三视图：三张比例、颜色一致吗？只看剪影能认出来吗？
- Sprite sheet：按帧播放一遍，角色有没有跳动；放大看边缘是不是硬边。
- 贴图：铺成 2×2，看得到接缝吗？
- 3D 打印：切片软件里检查有没有破洞、悬空和太薄的地方。

## 参考

- Meshy · 3D Prompting Guide：https://docs.meshy.ai/en/webapp/guides/prompting —— 主体 + 材质 + 风格 + 技术约束四段式；重要的放前面；游戏资产写 game-ready、clean edges，3D 打印写 solid、watertight、no floating parts；避免空洞形容词和太多材质。
- Meshy · Text to 3D API：https://docs.meshy.ai/en/api/text-to-3d —— prompt 上限 800 字符，拓扑、面数、pose、PBR 参数。
- Meshy · Image to 3D API：https://docs.meshy.ai/en/api/image-to-3d —— 输入图格式和大小要求。
- Tripo · Image to 3D 指南：https://www.tripo3d.ai/product-doc/model-generation/image-to-3d —— 输入图准备、多视图、导出格式、打印检查。
- 3D AI Studio · Prompt tips（第三方平台）：https://docs.3daistudio.com/3d-generation/prompt-tips —— 5–20 词、一次一个物体。
- OpenAI · Image prompting：https://developers.openai.com/api/docs/guides/image-prompting —— 出设定图时写清用途、构图和限制，例如全身入画、纯色背景。
