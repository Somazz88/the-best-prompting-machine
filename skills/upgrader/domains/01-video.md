---
id: video
name: 视频生成（单镜头）
name_en: Video generation (single shot)
keywords: [视频, 镜头, 运镜, 文生视频, 图生视频, 首尾帧, 短片, 片段, 一镜到底, 慢动作, 航拍, 特写, 短剧, video, clip, shot, footage, text-to-video, image-to-video, cinematic, b-roll, veo, sora, kling, 可灵, seedance, 即梦, runway, hailuo, 海螺, pika, luma, wan, 万相, hunyuan, 混元, higgsfield]
---

# 视频生成（单镜头）

> **适用**：一个连续镜头，包括文生视频、图生视频、首尾帧。
> **不适用**：
> - 多个镜头、整支片、要剪辑节奏 → 先用 `03-storyboard`，再每镜回到本文件。
> - 卡通、MG、讲解动画、2D 角色动画 → `02-animation`。
> - 只要一张静图 → `04-image`。
>
> **没说工具时的默认**：
> - 写英文 prompt，按「主流长 prompt 视频模型」写。
> - 时长取工具实际能选的、最接近 6 秒的值（见 §6），一镜到底，不写对白音轨。
> - 画幅看片子在哪放：抖音、小红书、Reels、TikTok 这类竖屏平台 → 9:16；YouTube、B 站、官网、横版广告、活动大屏 → 16:9。没说平台，按这类片子最常放的地方定（宠物、搞笑、生活随拍多发竖屏；风景、产品展示、电影感短片多用横屏），写进「我替你定了」。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 画法 / 片型 | 先叫出名字：电影感写实、纪录片、手机自拍 UGC、黑色电影、定格黏土、tilt-shift 微缩、赛璐璐动画、胶片颗粒港片…… | 往同一种画法的高级档猜。拿不准是真人还是动画，先猜真人电影感，写进「我替你定了」，附一句「要动画可改」 |
| 主体 | 是谁、是什么，外形用一句话写死：年龄、发型、衣服、颜色、材质。多镜头时这一句一字不改 | 用户的名词照字面；外形细节按题材补 |
| 动作 / 事件 | 写发生了什么事和因果（「一只手伸进画面拿走手机，小猫开始哭」），不写姿势。几秒钟只写 2–3 拍 | 只补完成动作所需的最少步骤 |
| 情绪 | 写成看得见的动作：呼吸、视线、肩膀、手停住、吞口水 | 不写 sad、dramatic 这种词 |
| 镜头 | 景别 + 机位（高度、角度、在主体哪一边）+ **一个**运镜（起点 → 终点景别）+ 焦段 | 按目的选：揭示大场面用 crane up，紧张用 slow push-in，喜剧快节奏用 whip pan / snap zoom |
| 光 | 光源是场景里的什么东西 → 打在哪 → 亮部色 / 暗部色 → 视频里光的一拍变化 | 用题材最常见的时段；不为了气氛改时段 |
| 环境里在动的东西 | 风、烟、雨、人群、车流、屏幕闪烁 | 补一样，让画面不死 |
| 声音 | 只写给会出声的模型：对白原文、环境声、拟音、音乐 | 对白不编，留【台词】 |
| 规格 | 时长（工具真能出的值）、画幅比例、一镜到底 / 有无剪辑、速度（正常 / 慢动作） | 见上面的默认 |
| 限制 | 先把想要的状态写成肯定句（杯子保持硬挺），再留 2–3 条硬限制：字幕、水印、logo、多余人物 | 见 §5，按题材选 |

## 2. 缺口：谁来补

- **台词、旁白、歌词**：对白片、广告、短剧、纪录片的灵魂。
  - 用户自己的东西（广告语、品牌口号、真人原话、他已经想好的台词）没给，就留【台词】【旁白】，请用户补，不编。
  - 用户只是还没想，就写一版贴着原话的草稿放进 prompt，在「我替你定了」里标明是草稿。
  - 用户只给了一部分台词，给的部分一字不改；剩下的留格或写草稿，按上面两条判断。
- **笑点、梗、反转**：搞笑片和爽剧的看点。没给梗，就挑一个最贴着用户原话的写进 prompt（「猫总想偷吃」，梗就围着偷吃转），不写平淡的；另 1–2 个放进「我替你定了」当备选。
- **真实的人、品牌、产品外观**：要用真人或真产品，需要用户提供参考图或准确描述。不确定是哪个 IP 角色，就写外形，不点名。
- **结尾**：没给时用题材最常见的收法。
  - 广告收在产品 hero shot。
  - 搞笑片在梗之后多一拍「以为没事了，其实……」的小反转，只加一拍，不加新人物。
  - 神话、名著有固定结局，照原作收。

## 3. 模板

**A. 长 prompt（多数写实 / 电影感模型）**，按段写，顺序固定：

```
STYLE: <画法名 + 一句调性>. One continuous shot, <N> seconds, <比例>.
SUBJECT: <主体外形一句，写死>.
ACTION: <拍 1>. <拍 2>. <拍 3（可选）>.   ← 写事件和因果，不写姿势
CAMERA: <景别>, <机位高度和角度>, <一个运镜：从…到…，终点景别>, <焦段>.
LIGHTING: <光源是什么> from <方向>, falling on <落点>; <亮部色> highlights, <暗部色> shadows; <一拍光的变化>.
ENVIRONMENT: <背景里在动的东西>.
SOUND: <对白：说话人 + 引号里的原文 / SFX: 拟音 / Ambient noise: 环境声>.   ← 只给会出声的模型
CONSTRAINTS: <想要的状态写成肯定句，如 the cup stays rigid>. <最多 2–3 条硬限制，如 no readable text, no logos>.
```

**B. 短 prompt（有自动扩写的工具，或 40 词以内效果更好的模型）**：

```
<画法名> + <主体> + <一件事> + <一个镜头花招>
```

**C. 图生视频 / 首尾帧**：
- 画面已经由图决定，**不写跟图矛盾的运镜**。
- 写中间怎么变：一样一样「慢慢」变，写明变化克制。
- 写哪些东西全程不动。

```
From the reference frame: <要发生的变化，2 拍以内>. <哪些东西保持不动>. <运镜，或 camera holds still>. No new objects appear. One continuous shot.
```

**D. 中文模型（可灵、即梦 / Seedance、海螺等中文原生工具）**，用中文分镜脚本。火山方舟的 Seedance 2.0 官方指南说，模型对精确秒数（如「0–3 秒」）支持不稳定，强行卡秒可能出错，所以按「镜头 1、镜头 2」写事件顺序，每镜只用一种运镜；Veo 3.1 则支持时间戳分段，按工具选：

```
风格：<画法名>，<比例>，<一句调性>，全程保持<风格一句话>
镜头1：<景别 + 一个运镜>。画面：<发生什么>。光：<光源与落点>。台词：<原文或【台词】>。音效：<…>
镜头2：……
要求：<物理约束写成肯定句；字幕、水印、logo 可直接写「不要」>
```

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| dolly in / push-in | 摄影机整个往前移，前后景有视差 | 要「靠近」的感觉，紧张、聚焦 |
| zoom in | 变焦放大，没有视差 | 要「被盯上」的突兀感；别和 dolly 混用 |
| tracking shot | 摄影机跟着主体走 | 跟拍走路、奔跑、车；写清在主体哪一边 |
| crane up / reveal | 摇臂升起，揭示大场面 | 结尾揭示城堡、城市、人群 |
| orbit | 绕主体转圈 | 产品、英雄镜头；写半径、等高、转多少度 |
| handheld micro-drift | 长焦手持的轻微呼吸感晃动 | 写实情绪特写，看起来「静」但不死 |
| whip pan / snap zoom | 甩镜、急推 | 喜剧、快节奏 |
| rack focus | 焦点从前景换到后景 | 揭示第二个主体 |
| motivated lighting | 光来自画面里真实存在的光源 | 所有写实片；防止模型乱造光 |
| rim light | 轮廓光，勾出边缘 | 把主体从暗背景里分出来 |
| golden hour / blue hour | 日落前的暖光 / 日落后的蓝光 | 指定时段和色调 |
| shallow depth of field | 浅景深，背景虚 | 人像、产品特写 |
| tilt-shift | 移轴，像微缩模型 | 「像玩具一样的城市」 |
| one continuous take | 一镜到底，不剪 | 防止模型自己加剪辑 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 排除项拆到一个工具没有的「负向提示词」栏里，或者列一长串排除词 | 先看工具有没有这一栏。可灵 3.0、4.0 的 API 只有一个 prompt 字段，正向和负向都写在里面；排除项只写和这一镜有关的几条。可灵 4.0 指南提醒：默认可能自带字幕和背景音乐，不要就明写 no subtitles、no background music |
| 写了五步变化，模型只做了头尾，中间跳掉 | 几秒的镜头最多 2–3 拍。要更多步，拆成几段分别生成，剪辑时接起来 |
| 写 sad、angry，出来是夸张表情 | 写成肌肉和动作：lips press into a thin line, a visible swallow, eyes stay on the screen without blinking |
| 只写 cinematic，画面很普通 | 先叫出画法名：desert noir、90s Hong Kong action film、tilt-shift miniature |
| 只写 moody、soft glow，模型自己造了一个光源 | 写光源和落点：the only light is the laptop screen, lighting her face from below |
| 手指融化、杯子变形、东西穿模 | 写约束：five separate fingers; the cup stays rigid and keeps its shape; nothing passes through the table |
| 画面里冒出乱码字、假 logo、字幕 | 写 no readable text, no logos, no watermarks（Seedance 指南写「保持无字幕」「不要生成水印」，并说横屏出字幕的概率比竖屏低）；要字就后期加 |
| 写实人像像塑料、磨皮 | real skin texture, visible pores, no smoothing, not CGI-looking |
| 金属、玻璃表面一片彩虹油膜 | crisp hard reflections；不要写 rainbow |
| 写「不要 X」，X 反而出现 | Google 和 Runway 的指南都建议写想看到的状态：用 a desolate landscape with no buildings，不写 no man-made structures；用 smooth, stable camera，不写 no shake |
| 「打 15 次、每次不一样」 | 判成剪辑活：生成一次，剪辑重复 15 次，每次叠不同的元素 |
| 图生视频写了运镜，模型没动 | 写清终点（push in until her eyes fill the frame），或改用首尾帧让两张图定机位 |
| 主体被换成「更专业」的东西（显卡变成芯片） | 主题名词照字面留，只升级周围的光、镜头、材质 |

## 6. 工具差异

> 能力会变，以官方文档为准。下面是写法上的差异，不是参数表。

- **时长（截至 2026-12，以官方为准）**：Veo 3.1 一段 4、6 或 8 秒；可灵 VIDEO 3.0 一段 3–15 秒，可在一次里排最多 6 镜；可灵 4.0 一段 3–30 秒，不写时长默认 10 秒；Sora 的时长和画幅由 API 参数 seconds、size 设，写在 prompt 里不生效，它的指南还说两段 4 秒拼起来常比一段 8 秒稳；Runway 建议每条 10 秒内。prompt 里的秒数要等于这次实际生成的秒数，动作拍数跟着砍。
- **一条 prompt 一个运镜、一件事**：Runway、Sora、Seedance 的官方指南都这样要求，每条要能独立成立，不写「然后」。简单镜头写短（Sora 指南：短 prompt 给模型发挥空间），长而细的只用在要严格连贯的镜头。
- **会出声的模型**：能写对白、环境声、音效。对白写原文加说话方式（whispers、shouts）。各家写法不同：Veo 用引号包对白，加 SFX:、Ambient noise: 标签；Sora 把对白放在画面描述下单独一块，4 秒的镜头只放一两句；可灵每句台词标说话人；Seedance 指南用不同括号区分台词、音效、配乐、字幕，符号以官方为准。不出声的模型别写声音。
- **自动扩写开关**（prompt enhance / optimizer）：开着的时候，写短而准的四件事就够了：谁在做什么、镜头固定还是在动、说什么话、在哪里。
- **图生视频**：图里已经定了构图和光，prompt 只写运动和变化；跟图矛盾的描述会被忽略。Sora 要求参考图尺寸和输出尺寸一致。
- **中文原生模型**：中文 prompt 通常更好；重要的数字和文字仍建议后期加。

## 7. 示例

### 示例 1

**随手版**：「一只猫把桌上的杯子推下去，要搞笑一点」

**升级版**（写给长 prompt 写实模型，英文，8 秒）：

```
STYLE: Photoreal home-video comedy, natural and slightly candid. One continuous shot, 8 seconds, vertical 9:16.
SUBJECT: A fluffy orange tabby cat sitting on a light wooden kitchen table next to a full glass of water.
ACTION: The cat stares straight into the camera, then slowly extends one paw and pushes the glass, never breaking eye contact. The glass tips off the edge and drops out of frame with a splash sound. The cat keeps staring for a beat, then calmly licks its paw as if nothing happened.
CAMERA: Static medium shot at table height, camera on the cat's front-left side, 35mm, shallow depth of field.
LIGHTING: Soft morning window light from the left, warm highlights on the fur, cool grey shadows in the kitchen behind.
ENVIRONMENT: Dust specks drift in the window light.
SOUND: Quiet room tone, the glass sliding on wood, a splash off-screen.
CONSTRAINTS: the cat keeps four legs and one tail; exactly one glass is on the table throughout; the kitchen holds only the cat; no readable text; no cuts.
```

**为什么这样写**：
- 笑点写成「盯着镜头、慢慢推」：这是这类搞笑片的标准梗，给猫一个可见的态度，不是随便推。
- 加了结尾小反转（舔爪装没事）：搞笑片在梗之后多一拍反应。只加一拍，没加新人物。
- 镜头固定在桌子高度：喜剧靠演员动作，固定机位也最不容易出错。
- 杯子掉出画面只留声音：避开最难生成的水花和碎片。
- 竖屏 9:16：用户没说发在哪；猫的搞笑片最常发在竖屏短视频平台，所以这样定，并写进「我替你定了」。
- 限制写成肯定句（桌上始终只有一个杯子、猫保持四条腿）。

### 示例 2

**随手版**：「一个女生在雨夜等公交，很孤独的感觉，用可灵」

**升级版**（写给中文原生模型，中文分秒脚本，6 秒）：

```
风格：写实电影感，都市夜景，冷色调，竖屏 9:16，一镜到底，全程保持写实质感，约 6 秒
镜头1：公交站侧面中景，镜头极缓慢推近。画面：一个二十出头的女生，短发，灰色长风衣，一个人站在站牌下，雨打在站台的玻璃顶上。光：站牌灯箱的冷白光从左侧打在她半边脸上，另一半落进暗处。
镜头2：继续推近到胸口以上的近景后停住。画面：一辆亮着灯的公交车从她身后驶过，没有停；她看着车开走，轻轻呼出一口白气，把手插回口袋。光：车灯的暖光从她脸上扫过一次，然后回到冷白。音效：雨声、远处车流、公交驶过的低沉风声。
要求：人物外形全程不变，手指自然，站台上只有她一个人；保持无字幕，不要出现可读的文字和车牌。
```

**为什么这样写**：
- 「孤独」写成三个看得见的事：一个人、车没停、呼一口白气。模型演不出「孤独」这个词，但演得出这几个动作。
- 光有了来源：站牌灯箱和车灯。车灯扫过脸是光的一拍变化，暖光过去又回到冷光，比写「孤独的氛围」有力。
- 一个运镜贯穿两镜：极缓慢推近，终点写成「胸口以上的近景」，模型知道停在哪。
- 用中文分镜脚本、不卡精确秒数：可灵、Seedance 这类中文原生模型吃这种格式；总长写「约 6 秒」。
- 竖屏 9:16：用户没说发在哪；这种一个人的氛围短片最常发在抖音、小红书，所以这样定，并写进「我替你定了」。

## 8. 怎么验

- 抽首、中、尾三帧看：主体还是不是用户说的那个东西？运镜停在写的那个景别了吗？
- 写的 2–3 拍动作都发生了，没有跳步、没有多出 prompt 没写的人和物。
- 画面里没有乱码文字、没有变形的手和物体。
- 情绪片：静音看一遍，光看动作，能不能读出那个情绪。

## 参考

- Google DeepMind · Veo prompt guide：https://deepmind.google/models/veo/prompt-guide/ —— 镜头、主体、动作、风格、声音各怎么写。
- Google Cloud · Video generation prompt guide：https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide —— 机位和运镜的标准词表（dolly、truck、pedestal、arc、whip pan），以及对白、音效、环境声分句写的建议。
- Google Cloud Blog · Ultimate prompting guide for Veo 3.1：https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1 —— 五段公式：镜头 + 主体 + 动作 + 场景 + 风格与氛围；时间戳分段；对白和音效标签；一段 4、6 或 8 秒。
- OpenAI · Sora 2 Prompting Guide：https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide —— 时长和画幅用 API 参数设；一镜一个运镜一个动作；对白单独一块。
- Runway · AI video prompting guide：https://runway.com/resources/ai-video-prompting-guide —— 一条一个动作，正向描述想要的效果。
- 可灵 4.0 API · 文生视频：https://kling.ai/document-api/api/video/4-0/text-to-video —— 只有一个 prompt 字段，「可包含正向和负向描述」；时长 3–30 秒，不写默认 10 秒；画幅默认 16:9。
- 可灵 4.0 使用手册：https://kling.ai/document-api/api/usage-guide/kling-4-0 —— 先写想要的；模型可能默认加字幕和背景音乐，不要就明写；排除项别写成一长串。
- 可灵 · Kling AI prompt guide：https://kling.ai/blog/kling-ai-prompt-guide —— 主体、动作、场景、镜头、光、情绪；台词标说话人。
- 火山方舟 · Doubao-Seedance-2.0 提示词指南：https://docs.volcengine.com/docs/82379/1587797 —— 按「镜头 N」写、不强卡秒数、每镜一种运镜、约束词避免字幕水印。
