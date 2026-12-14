---
id: storyboard
name: 分镜与整片设计
name_en: Storyboard & full-film planning
keywords: [分镜, 分镜头, 分镜表, 分镜脚本, 故事板, 拍摄脚本, 镜头表, 整支片, 一支片, 短片, 微电影, 宣传片, 广告片, 预告片, MV, 短剧, 一集, 剧情片, 动态分镜, 脚本, 导演, 剪辑, storyboard, shot list, shot breakdown, animatic, previs, pre-visualization, trailer, commercial, music video, short film, director, scene breakdown, film plan, 好几个镜头, 多个镜头, 几个镜头, 一整支, multiple shots, several shots, plan the shots, 拆分镜, 拆镜头, 视频分镜, 短视频分镜]
---

# 分镜与整片设计

> **适用**：用户给一个主题或一句话，要的是**一整支片**，例如广告、宣传片、短剧一集、MV、预告片、讲解片、产品发布片。也适用于「帮我写分镜」「出镜头表」。
> **不适用**：
> - 只要一个镜头 → `01-video`。
> - 只要一段动效 → `02-animation`。
> - 只要口播稿（不管画面）→ `15-marketing`；只要剧本对白 → `16-story`。
>
> **衔接**：本文件只负责整片设计和分镜表。分镜表里每一镜的生成 prompt，回到 `01-video`（写实）或 `02-animation`（动画）去写；首帧静图按 `04-image` 写；产品镜头加看 `05-product-ad`。
>
> **没说工具时的默认**：按「AI 生成为主」来排：先用生图模型出每镜首帧，再图生视频。竖屏 9:16、30–60 秒。分镜表用中文写，每镜的生成 prompt 用英文。

## 1. 行家会写清的槽位

一支片是一个团队做的。升级器在这里要一个人当七个角色，每个角色交一样东西：

| 角色 | 交什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 编剧 | ① 一句话主线：观众以为 X，其实 Y；或「谁想要什么，遇到什么阻碍」② 节拍表：开头钩子 → 铺垫 → 转折 → 高潮 → 收尾，每拍一句 ③ 观众看完记住的那一句 | 广告默认「问题 → 产品出场 → 解决后的样子 → 产品定格」；故事片默认五拍 |
| 导演 | ① 画风锁：一句话 + 参照（片名或类型，不抄具体作品画面）② 视觉母题：全片反复出现的一样东西，首尾呼应 ③ 每场戏要观众感到什么（紧张、好笑、释放），不只写看到什么 | 画风往同类片的高级档猜 |
| 摄影 | 每镜：景别、机位（高度、角度、在主体哪边）、运镜起点到终点、光（光源和落点）、时长。每镜有一个用途（交代、动作、情绪、节奏）；相邻镜头的关系：同方向运动接、形状匹配接 | 景别交替，不连着三镜同一景别；不用另一个角度重复同一拍 |
| 剪辑 | ① 节奏：每镜几秒，哪里快切、哪里停下来让人看 ② 转场写在哪两镜之间（硬切、匹配剪、甩镜、J-cut）③ 卡点：音效和重拍落在哪个字、哪个动作 ④ 收尾：最后一帧是什么，停几秒 | 开头 2 秒内必须有画面信息；收尾停 1–2 秒 |
| 声音设计 | 环境声、拟音、音乐各一层，各自对到哪一镜；转折处人声空一拍，音乐压低，不必全静 | 至少一处环境声、一处拟音 |
| 美术与连贯性 | ① 色板、材质、字体一张表 ② 设定表：每个反复出现的角色、产品、场景一张参照图 + 一句固定描述，每镜都用同一句 ③ 逐镜检查同一个东西长得一样不一样 | 色板 3–5 色写进「我替你定了」 |
| 制片 | 每镜「怎么做」：AI 生成 / 实拍 / 素材库 / 代码动画 / 剪辑合成；粗估成本（生成次数或点数）；总时长对得上目标 ±10% | 能用剪辑和代码做的不用 AI 生成，省钱也更稳。镜头按「同场景、同光、同参照图」分组连着做，表里留一列状态（待做 / 已出 / 通过），像实拍的镜头表那样按 setup 排 |

## 2. 缺口：谁来补

- **片子要卖或要说的那件事**：产品是什么、卖点是什么（只能用用户给的）、要观众看完做什么。没给就请用户补，不编；只有「做个宣传片」没有产品时，写成不带具体卖点的版本。
- **台词、旁白、口播**：短剧和广告的灵魂。用户自己的东西（广告语、品牌口号、真人原话）没给，就留【台词】请用户补；只是还没想，就写一版贴着原话的草稿，标明是草稿。用户给的部分一字不改。
- **梗和反转**：搞笑片、爽剧没给梗，就挑一个最贴着原话的写进分镜，另 1–2 个放进「我替你定了」当备选。角色长相、场景这类没说的，也直接定下来写进设定表，不留空格。
- **真人、真品牌、真产品外观**：需要用户的参考图，请用户补；没有就只写外形，不编品牌细节。不点名不确定的 IP。
- **时长和平台**：直接决定镜头数。默认：竖屏 9:16、30 秒；用户说了平台就照平台的惯例改（广告 15–30 秒，预告片 30–60 秒，横屏平台用 16:9）。
- **预算和素材授权**：授权只有用户知道。默认：没说就当没有授权，不用名人、现成音乐和别人的素材，改成 AI 生成或代码动画；用户说有，再换实拍或素材库。

## 3. 模板

**整片设计单**（一页，按这个顺序交）：

```
片名（暂定）：
片型 / 平台 / 时长 / 比例：
一句话主线：观众以为 ____，其实 ____。
观众看完记住的一句：
画风锁：<一句话>；参照：<类型或片名>；色板：<3–5 色>
视觉母题：<一样东西>，出现在第 __ 镜和第 __ 镜（首尾呼应）
设定表：
  - 角色A：<外形固定描述，一字不改用于每镜>（参照图：有 / 待出）
  - 产品：<固定描述>（参照图：用户提供）
  - 场景：<固定描述>
节拍表：钩子(0–2s) → 铺垫 → 转折 → 高潮 → 收尾
```

**分镜主表**（一镜一行）。默认用轻量版，一眼能读完：

```
| 镜 | 秒 | 画面（发生什么） | 景别 · 运镜 | 声音 / 台词 |
|---|---|---|---|---|
| 1 | 0–2 | … | 特写 · 静止 | … |
```

用户说要自己拍、要做成片、要交给团队或 agent 逐镜生成时，才换成制作版，多出机位、动效、转场、「怎么做 · 成本」、参照、状态这几列：

```
| 镜 | 秒 | 旁白 / 台词 | 画面（发生什么） | 景别 · 机位 · 运镜 | 动效 | 转场到下一镜 | 声音（环境·拟音·音乐） | 怎么做 · 成本 | 参照 | 状态 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0–2 | … | … | 特写 · 平视 · 静止 | … | 硬切 | … | AI 图生视频 · 2 次 | 设定表·产品 | 待做 |
```

**制作顺序**（写进 prompt，让执行的人或 agent 照做）：

1. 写一句话主线和节拍表，用户点头。
2. 写分镜主表，时长加总等于目标 ±10%。
3. 出设定表：每个反复出现的东西各出一张参照图。
4. 做动态分镜（animatic）：每镜一张低清首帧，按秒数接起来，配上临时旁白和音乐，先看节奏。
5. 用户点头后，逐镜生成：每镜的 prompt 按 `01-video` / `02-animation` 写，都带上设定表里的固定描述。连贯性要求高的相邻 2–3 镜，可以用工具的多镜头功能一次出（见 §6）。
6. 剪辑、配乐、调色、加字幕；最后检查连贯性。

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| logline | 一句话说清这支片讲什么 | 动笔前第一件事；写不出说明还没想清楚 |
| beat sheet | 节拍表：故事每一步发生什么 | 排结构，检查有没有转折 |
| shot list | 镜头表：每一镜拍什么、怎么拍 | 分镜主表 |
| animatic | 动态分镜：草图按时间接起来配上声音 | 正式生成前看节奏，最省钱的一步 |
| establishing shot | 交代环境的大远景 | 新场景的第一镜 |
| coverage | 同一场戏拍几个角度备用 | 对话戏：全景 + 两个过肩 |
| match cut | 用形状或动作相似的两个画面接起来 | 时间跳跃、比喻（月亮接到盘子） |
| J-cut / L-cut | 下一镜的声音先进来 / 上一镜的声音延续到下一镜 | 让剪辑更顺，对话和转场常用 |
| 180-degree rule | 对话时摄影机不越过两人之间的轴线 | 两人对话，防止观众方向混乱 |
| continuity | 连贯性：同一个东西每镜长得一样、位置对得上 | AI 生成的头号难题，靠设定表管 |
| hero shot | 产品或主角最好看的那一镜 | 广告收尾 |
| motif | 母题：全片反复出现的意象 | 让片子有整体感，首尾呼应 |
| hook | 开头 1–2 秒抓住人的东西 | 短视频平台，第一帧就要有信息 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 主角每一镜长得都不一样 | 设定表一句固定描述，每镜 prompt 原样粘贴；先出参照图，用图生视频或参考图功能 |
| 产品包装每镜都变，字也乱 | 产品用用户的实拍图当参照；包装上的字后期加，不让 AI 画 |
| 场景忽明忽暗、季节乱跳 | 一场戏锁一套光：时段、光源、色调写进设定表；光线只在切到新场景时换 |
| 同一拍换个角度又拍一遍，凑镜头数 | 每镜写一个用途：交代、动作、情绪、节奏；两镜用途相同就合并 |
| 镜头一个比一个随机，像拼起来的 | 写相邻镜头的关系：上一镜往右走，下一镜继续往右；上一镜是圆盘，下一镜接圆形的东西 |
| 30 秒的片排了 25 个镜头 | 先定节奏：短视频一镜 1–3 秒，叙事片 2–5 秒；镜头数 ≈ 总时长 ÷ 平均镜长 |
| 开头慢慢铺垫，观众 2 秒就划走 | 第一镜就给最有信息量的画面或问题；背景介绍往后放 |
| 结尾总结一段道理 | 停在一个画面、一个动作或一句话上，停 1–2 秒；广告停在产品 |
| 每一镜都加转场特效 | 全片一种主要转场；大部分用硬切，特殊转场只用在时间跳跃或情绪转折 |
| 全片背景音乐一直一个音量 | 转折处人声空一拍，音乐压低再起，高潮处音乐和画面一起到顶 |
| 直接逐镜生成，做完才发现节奏不对 | 先做 animatic；花钱的生成放在用户看过节奏之后 |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **AI 视频模型一段通常只有几秒**：长片一定是很多段接起来的，所以连贯性要靠设定表和参照图，不能指望模型「记得」上一镜。
- **有「参考图 / 角色一致性」功能的模型**：把设定表里的参照图喂进去，比纯文字描述稳得多。
- **有多镜头功能的工具**（截至 2026-12，以官方为准）：
  - 可灵 VIDEO 3.0：一次最多 6 镜、总长 3–15 秒；有自动和自定义两种，自定义时每镜写时长、景别和视角、发生什么、运镜；给人物和产品挂参考素材，台词标说话人。
  - Veo 3.1：用时间戳把一次生成切成几段，每段写景别、动作、可选的音效和情绪。
  - Sora：每个镜头写成独立一块，一个机位、一个动作、一套光；反复出现的主体和光用同一句话。
  - Seedance 2.0：按「镜头 1、镜头 2」写事件顺序，不强卡秒数；素材用「图片N」指代，先写「将图片1中……定义为主体1」，之后都用这个标签。
  - 镜头多了先拆开生成，好控制。
- **首帧先用生图模型出**：生图模型对构图、光、产品细节的控制比视频模型强。先把首帧定好，再让视频模型只管「动」。
- **剪辑工具负责**：字幕、数字、logo、音乐卡点。别让生成模型做这些。

## 7. 示例

### 示例 1

**随手版**：「帮我做一个咖啡店开业的宣传短片」

**升级版**（整片设计单 + 5 列分镜表，中文；每镜生成时再按 01-video 写英文 prompt）：

```
片型：开业宣传短片｜平台：小红书、Instagram Reels｜时长：20 秒｜比例：9:16
一句话主线：观众以为这只是街角又一家咖啡店，其实它在等你推门进来。
观众看完记住的一句：【店名】，【开业日期】开门。
画风锁：温暖的写实电影感，清晨，低饱和暖色；色板：奶咖 #C8A27A、深木色 #4A3426、米白 #F4EDE4
视觉母题：门上挂的「OPEN」木牌，第 1 镜是背面（CLOSED），第 6 镜翻到正面
设定表（每镜同一句描述，一字不改）：
  - 店面：街角小店，木框玻璃门，门上挂一块手写的木牌
  - 咖啡杯：白色陶瓷杯，无 logo
  - 咖啡师：只拍手和围裙，不拍脸

| 镜 | 秒 | 画面 | 景别·运镜 | 声音·台词 |
|---|---|---|---|---|
| 1 | 0–2 | 清晨，店门紧闭，木牌是 CLOSED 那一面，晨光斜照在门上 | 中景·静止 | 街道清晨环境声；字幕：【开业日期】 |
| 2 | 2–5 | 咖啡豆倒进磨豆机，圆形豆仓里豆子弹起 | 特写·静止 | 磨豆声 |
| 3 | 5–9 | 奶泡缓缓倒进白色杯子（圆形杯口接上一镜的圆形豆仓），拉出一片叶子 | 大特写·俯拍·极缓推近 | 倒奶的细声 |
| 4 | 9–13 | 阳光照进空座位，桌上一杯拿铁冒着热气 | 中景·缓慢横移 | 轻吉他进入 |
| 5 | 13–17 | 咖啡师的手把杯子推向镜头 | 近景·静止 | 杯底碰桌「咔」，卡音乐重拍 |
| 6 | 17–20 | 木牌被一只手翻到 OPEN 那一面，门轻轻打开一条缝；停 1.5 秒 | 中景·静止 | 门铃「叮」，音乐收；字幕：【店名】 |

总时长 20 秒。第 3 镜拉花最难，生成时多留几次重试。
制作顺序：先出店面和杯子两张参照图 → 6 镜首帧拼成 animatic 配临时音乐看节奏 → 再逐镜生成 → 剪辑时加字幕和音乐。
完成条件：第 1 镜和第 6 镜同构图，只差木牌翻面；字幕里只有店名和开业日期两样文字。
```

**为什么这样写**：
- 店名、开业日期留了【占位】：这两样只有你知道，我不编。地址和优惠你没提，我没加。
- 门面、杯子、咖啡师、色板你没说，我直接定了，写进设定表，每镜用同一句。
- 用一块「OPEN」木牌做首尾呼应：开头关着、结尾翻开，20 秒的片有了一个完整的动作，比剪一堆咖啡镜头更像「开业」。
- 分镜表用 5 列轻量版：你没说要自己拍或交给团队，先给一眼能读完的；要做成片再展开成制作版（加机位、转场、成本、状态）。
- 第 2 镜到第 3 镜用圆形接圆形的匹配剪；第 3 镜（拉花）最难，提前标出来。
- 字幕全部后期加：AI 画的字会错。
- 先做 animatic 再花钱生成：节奏不对，在草图阶段改最便宜。

### 示例 2

**随手版**：「make a 30s trailer for my indie game about a lighthouse keeper」

**升级版**（English beat sheet + shot list for an AI-generated trailer）：

```
Format: mood trailer for an indie game, 30 s, 16:9, for YouTube and Steam. All shots are generated (image-to-video); the title card is added in the edit.
Logline: A lone keeper tends a failing lighthouse, and its beam is the only thing keeping something in the sea asleep.
Style lock: moody painterly look, heavy fog, deep teal and slate with one warm amber light (the beam and the keeper's lantern). Folk-horror mood, no gore.
Keeper (this exact sentence in every shot): an old man with a grey beard, a yellow oilskin coat and a brass lantern in his left hand.
Motif: the lighthouse beam. In the first shot it sweeps calmly; in the last shot it flickers and almost dies.

Beats: hook (0–3 s) → the routine (3–10 s) → something is wrong (10–18 s) → escalation, fastest cuts (18–26 s) → title card + release date (26–30 s).

| # | Time | Picture | Shot · move | Sound |
|---|---|---|---|---|
| 1 | 0–3 | The beam sweeps across a black sea; one shape in the water blinks back | Extreme wide, static | Low drone, a single foghorn |
| 2 | 3–6 | The keeper's hands wind the lamp mechanism | Close-up, static | Ratchet clicks |
| 3 | 6–10 | The keeper walks the spiral stairs with his lantern (match cut: spiral stairs to whirlpool in shot 4) | Low angle, slow tilt up | Footsteps on iron, wind |
| 4 | 10–14 | A whirlpool opens under the beam where the shape was | Wide, slow push-in | Music drops out, water rumble |
| 5 | 14–18 | The lamp flickers; the keeper turns toward the window | Medium, static | One heartbeat-like thud |
| 6 | 18–22 | Three quick moments, 1.3 s each: the keeper oils the gears, swaps a cracked lens, bolts the storm shutters | Close-ups, hard cuts on the beat | Percussion builds |
| 7 | 22–26 | The beam swings straight at the camera | Close-up on the lens, static; flash to black | Music peaks |
| 8 | 26–30 | Title card over the dark lighthouse: [GAME TITLE] and [RELEASE DATE] | Static | Music hits and stops |

Production order: lock the logline → animatic with stills at the exact timings → only then generate the shots → add the title card text in the edit (no AI-rendered text).
Done when: the keeper looks the same in every shot; the only text on screen is the title and the date; total runtime 30 s ± 3 s.
```

**为什么这样写**：
- 核心设定你没说，我定了一个：灯塔的光压着海里的东西。预告片卖的是这个钩子，想换（比如光正在熄灭），改 logline 和第 4、5 镜就行。
- 画风你没给，我定成雾、青灰加一点琥珀光，守塔人的外形写成一句话，每镜原样复用。
- 没有实机画面可用，全部镜头按生成来排；有实机画面时，把第 2、3、6 镜换成实机。
- 节拍表按预告片惯例排：越往后切得越快，最后一下音乐重拍接标题。
- 游戏名和发售日期只有你知道，留了两个【占位】；标题卡在剪辑里加，AI 画的字会错。

## 8. 怎么验

- 把所有镜头的秒数加起来：等于目标时长 ±10%。
- 任挑两镜里同一个角色或产品：外形、颜色、标记对得上。
- 只看第一镜的前 2 秒：有没有让人想看下去的信息。
- 只看首尾两镜：有没有呼应，结尾停住的那一帧是不是用户最想让人记住的东西。
- 所有字幕、品牌信息都来自用户，没有一条是编的。
- 生成的镜头按状态列逐个标「通过」，没通过的不进剪辑。

## 参考

- Google Cloud · Video generation prompt guide：https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide —— 景别、机位、运镜的标准词表，分镜主表的「景别 · 机位 · 运镜」一栏照这套词写。
- 可灵 · Kling VIDEO 3.0 Multi-Shot 指南：https://kling.ai/blog/kling-video-3-multi-shot-guide —— 自动与自定义多镜头、最多 6 镜、每镜写什么、用参考素材保持一致。
- Google Cloud Blog · Veo 3.1 提示指南：https://cloud.google.com/blog/products/ai-machine-learning/ultimate-prompting-guide-for-veo-3-1 —— 时间戳多镜头写法、Ingredients to Video 保持人物和场景一致。
- OpenAI · Sora 2 Prompting Guide：https://developers.openai.com/cookbook/examples/sora/sora2_prompting_guide —— 一镜一块、复用同一句描述保持连贯。
- 火山方舟 · Seedance 2.0 提示词指南：https://docs.volcengine.com/docs/82379/1587797 —— 「镜头 N」写法和素材引用。
- StudioBinder · Shot list template：https://www.studiobinder.com/blog/shot-list-template/ —— 专业镜头表的列、按 setup 分组的拍摄顺序、状态列。
- Google DeepMind · Veo prompt guide：https://deepmind.google/models/veo/prompt-guide/ —— 单镜头怎么写，分镜表落到每一镜生成时用。
