---
id: animation
name: 动画与动效
name_en: Animation & motion graphics
keywords: [动画, 动效, 动画片, 卡通, MG, MG动画, 讲解动画, 科普动画, 解说动画, 文字动画, 字幕动画, 片头, 转场动画, 循环动画, 角色动画, 让图动起来, 二维动画, 三维动画, 定格, 黏土, 皮克斯, 吉卜力, 赛璐璐, animation, animate, animated, motion graphics, motion design, explainer, kinetic typography, logo animation, lottie, after effects, remotion, rive, loop, cartoon, anime, 2d animation, 3d animation, stop motion, claymation]
---

# 动画与动效

> **适用**：让东西「按设计好的方式动起来」的需求。包括角色动画、MG 动效、讲解 / 科普动画、文字动效、logo 演绎、循环动画、UI 动效，也包括用 AI 视频模型生成「动画风格」的镜头。
> **不适用**：
> - 写实的真人或实拍风格镜头 → `01-video`。
> - 一整支片要分镜、节奏、剪辑 → 先用 `03-storyboard` 排整片，再回来写每一段的动效。
> - 只要一张卡通静图 → `04-image`。
> - 网页、App 里按钮和页面切换的交互动效，作为界面的一部分 → `12-ui-ux`。
>
> **没说工具时的默认**：先判断目标是哪一类工具（见 §3）。判断不了就问一句「用 AI 视频模型生成，还是用 AE / 代码做？」；同时先按 AI 视频模型写一版，英文，5–8 秒。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 画法 | 叫出名字：2D 扁平矢量、赛璐璐日式动画、手绘水彩、黏土定格、剪纸、3D 卡通渲染、像素、线条极简、等距 isometric | 往同一种画法的高级档猜；讲解动画默认扁平矢量 + 有限色板 |
| 色板与造型 | 3–5 个颜色（写色值或色名），线条粗细，圆角还是硬角，角色比例（几头身） | 给一套具体色板，写进「我替你定了」 |
| 主体与设定 | 角色或物件的外形一句写死，多段之间一字不改；最好有一张设定图当参照 | 用户的名词照字面 |
| 动作节拍 | 每一拍发生什么、多长：预备 → 主动作 → 跟随 → 停住 | 几秒钟最多 2–3 拍 |
| 运动质感 | 缓动（ease-out 进场、ease-in 出场）、冲过头再回弹、跟随动作、元素错开进场 | 默认：进场 ease-out，元素错开约 0.1 秒，主动作后停 0.3–0.5 秒让人看清；给小孩看的再慢一倍，一次只动一样东西，不用顿帧、甩尾这类炫技动效 |
| 镜头 | 二维动画也有镜头：推近、拉远、平移、视差分层（前景快后景慢） | 讲解动画默认用推近和拉远串场，少硬切 |
| 文字与数字 | 要上屏的字一字不改写出来；字体气质；出现方式（逐字、逐词、整句） | 字和数字交给后期或代码做，不让 AI 视频模型画 |
| 声音卡点 | 哪个动作对上哪个音效、哪个字 | 没有旁白时不写 |
| 规格 | 时长、帧率（24 / 30 / 60）、画幅、是否无缝循环、导出格式（MP4、透明背景 MOV、.lottie、GIF）、播放环境（谁来播、是否要点击响应） | 按在哪播定画幅：课堂投影、电视、网页里 16:9，手机刷的短视频 9:16；没说在哪播就看观众，给学生、同事看默认 16:9；帧率默认 30fps；循环动画首尾帧相同；网页和 App 的矢量动画优先 .lottie，只有旧播放器才用 JSON |

## 2. 缺口：谁来补

- **旁白和上屏文字**：讲解动画的骨架是旁白，没有稿就排不了节奏。主题是常识（红绿灯、四季、刷牙、复利这一级），就替用户写一版旁白草稿放进 prompt，标「草稿，可改」，不留空；讲的是用户自己的产品、数据、课件，才留【旁白】请用户给或确认。
- **要讲清的那个知识点和数据**：科普和讲解片里的事实、数字、步骤，只能用用户给的或用户确认过的来源。
- **品牌元素**：logo 原文件、品牌色、字体。logo 演绎必须用用户的原始 logo，不重画。
- **角色设定**：用户已有角色（吉祥物、IP），要他提供设定图；没有就写外形，不点名任何现有 IP 角色。
- **结尾落在哪**：用户没说时，讲解动画回到开头的画面、只换一个状态；logo 演绎停在完整 logo 上至少 1 秒。

## 3. 模板

先判断目标工具，三类写法完全不同。

**A. AI 视频模型生成「动画风格」的镜头**（Veo、Kling、Seedance、Sora、Hailuo 等），顺序：

```
STYLE: <画法名>, <色板 3–5 色>, <线条和造型特征>. One continuous shot, <N> seconds, <比例>.
SUBJECT: <角色或物件外形，一句写死>.
ACTION: <拍 1：预备动作>. <拍 2：主动作，带缓动和力度>. <拍 3：跟随动作和停住>.
CAMERA: <二维镜头运动：slow push-in / parallax pan / static>.
CONSTRAINTS: keep the flat 2D style from first to last frame; consistent line weight; only the characters listed above appear; no readable text.
```

**B. 图生视频，让一张已有的插画或角色图动起来**：

```
Animate the reference image in its exact art style. <要动的部分和动作，2 拍以内>. <哪些部分保持不动>. Keep line weight, colors and proportions identical to the reference. Camera holds still. Loop seamlessly: the last frame matches the first.
```

**C. 交给动画师或代码 / 软件做**（After Effects、Rive、Lottie、Remotion、CSS / GSAP），写成动效说明，一拍一行：

```
总时长：<秒>，<帧率>，<画幅>，<循环或不循环>，导出：<格式>，播放环境：<…>，交互：<无 / 有，写状态和触发>
色板：<色值>　字体：<字体>　
| 时间 | 元素 | 动作 | 缓动 / 时长 | 卡点 |
|---|---|---|---|---|
| 0.0–0.4s | 标题 | 从下方 24px 上移并淡入 | ease-out，0.4s | 「叮」 |
| 0.3–0.7s | 图标 ×3 | 依次放大进场，每个错开 0.1s | overshoot 到 105% 再回 100% | — |
| …… |
图层命名：短、小写、连字符，方便程序按名字找。写代码动画时，时间同时给秒和帧（秒 × 帧率）。
完成条件：<抽某一帧应该看到什么>
```

**D. 讲解 / 科普动画**：每一句旁白配一拍画面，写成「旁白念到 → 画面上发生」：

```
旁白：「<原文>」→ 画面：<念到哪个词，哪个元素在那一秒出现>；<动效>；<停多久>
```

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| ease-out / ease-in | 进场先快后慢、出场先慢后快，不匀速 | 几乎所有动效；匀速运动看起来像机器 |
| anticipation | 动之前先往反方向收一下，蓄力 | 跳、出拳、弹出，让动作有力量 |
| overshoot & settle | 冲过头一点再回到位置 | 弹出、放大、落位，显得有弹性 |
| follow-through | 主体停了，头发、衣角、尾巴还在晃一下 | 角色动画，防止「突然冻住」 |
| stagger | 一组元素错开时间依次进场 | 列表、图标、文字，比一起蹦出来高级 |
| squash & stretch | 压扁和拉长 | 卡通弹跳、撞击，表现柔软和重量 |
| hitstop | 打中的那一下画面停 2–3 帧 | 打击感、按下按钮、关键数字落地 |
| impact frame | 动作最猛那一刻插 1–3 帧高对比画面 | 爆发、撞击、转折点 |
| smear frame | 快速运动时把形状拉成一道残影 | 很快的挥动、转身 |
| parallax | 前景动得快、背景动得慢，分层 | 二维画面做出纵深 |
| morph / shape tween | 一个形状变成另一个形状 | 讲解动画里用比喻串场（硬币变成柱状图） |
| loop | 首尾帧相同，无缝循环 | 社媒动图、背景动画、加载动画 |
| kinetic typography | 文字跟着念的节奏逐词动起来 | 口播字幕、金句 |
| animatic | 动态分镜：低清草图按时间接起来配上声音 | 正式做之前先看节奏，见 `03-storyboard` |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 所有东西匀速滑进来，看起来廉价 | 写明缓动：ease-out 进场；主元素加 overshoot；一组元素 stagger 0.05–0.15 秒 |
| 动作软绵绵，没有力量 | 加预备动作和命中停顿：anticipation → 快速主动作 → hitstop 2–3 帧 |
| 角色一停就像冻住 | 写跟随动作：头发、衣服、尾巴在主体停下后再晃一下才停 |
| AI 视频模型把卡通画成了写实，或越到后面越 3D | 画法写最前面，结尾再锁一次：keep the flat 2D style throughout, no realistic textures, no 3D shading |
| 线条粗细和颜色在镜头里漂移 | consistent line weight, exact same color palette；有设定图就用图生视频 |
| AI 画出乱码字和错的数字 | AI 只做画面；字和数字交给后期或代码，prompt 里写 no readable text |
| 讲解动画画面一直不变，很闷 | 画面内容每 2–4 秒变一次：新元素进场、推近、形变、颜色变化，不一定要硬切 |
| 讲解动画堆满转场、粒子、光效 | 一种转场方式贯穿全片；特效只给最重要的一拍 |
| 旁白念到了，画面还没出来（或早了好几秒） | 写成「念到哪个词，哪个元素就在那一秒出现」；画面可以早 0–0.3 秒，不能晚 |
| 数字一闪就过，观众没看清 | 数字做成独立物件，一屏一个，落地后停至少 1 秒 |
| 示意图被当成真实比例 | 画面上直接写口径：「示意」「已放大」「非实际比例」 |
| 循环动画接缝处跳一下 | 首尾帧相同，运动在接缝处速度连续：the last frame matches the first, seamless loop |

## 6. 工具差异

> 能力会变，以官方文档为准。

- **AI 视频模型**：擅长「画风 + 一段动作」，不擅长精确的时间点、文字、数字、一致的设定。适合氛围镜头、角色表演；精确的 MG 动效交给软件或代码。
- **图生视频**：先用生图模型画好设定和首帧，再让它动，画风最稳。很多模型支持首尾帧，循环动画可以首尾放同一张图。
- **After Effects / Rive / Lottie**：给动效说明表（模板 C），标时间、缓动和卡点，动画师照表做。Lottie 适合 App 和网页里的轻量矢量动画。LottieFiles 文档（以官方为准）：交接时写清文件格式（首选 .lottie，旧播放器才用 JSON）、播放器和是否交互；表达式要先烘成关键帧，调整图层、摄像机、灯光图层和大部分特效不会导出；嵌入位图是文件变大的主因，能用矢量就不用位图；帧率 24 文件最小，30 是网页和 App 的默认，60 约为 30 的两倍体积，够看就取低的。
- **代码动画**（Remotion、GSAP、CSS、Manim）：写成时间轴和参数，模型能直接产出可运行的代码。Remotion 的官方 system prompt 要求：时间以帧为单位，默认 30fps、1920×1080；interpolate 两端加 clamp，防止数值越界；要随机用带种子的 random()，不用 Math.random，保证每次渲染一样；元素何时出现由 Sequence 的 from 决定。完成条件写成「第 N 秒截一帧应该看到什么」，方便自动检查。
- **定格 / 黏土风**：AI 模型写 claymation / stop-motion，并加 slightly jittery frame rate, visible fingerprints on clay，质感更像。

## 7. 示例

### 示例 1

**随手版**：「做个动画解释什么是复利，给小学生看」

**升级版**（讲解动画分镜说明，中文，可交给动画师或代码动画工具；AI 视频模型只用来出画面）：

```
片型：讲解动画，扁平 2D 矢量，横屏 16:9（教室投影和电视都能放），约 30 秒，30fps
色板：奶油底 #FFF6E5、主色橙 #FF8A3D（只给「钱变多」）、深蓝 #1E3A5F（文字和线条）、浅绿 #8BD3A0（时间）
造型：圆角、粗描边 3px、角色两头身；主角是一颗会长大的金币，每次出现外形相同
旁白：下表是一版草稿，语速放慢，每句不超过 15 个字

| 秒 | 旁白（草稿） | 画面 | 动效 |
|---|---|---|---|
| 0–3 | 「你放进存钱罐的钱，自己会长大吗？」 | 存钱罐居中，一枚金币掉进去 | 金币先往上弹一下（预备），落下，罐子轻轻压扁再回弹；落地「叮」，停 1 秒让孩子看清 |
| 3–10 | 「第一年，钱多了一点点，这叫利息。」 | 金币旁边冒出一枚小金币 | 小金币从 0 慢慢放大到 100%；只有它用橙色 |
| 10–20 | 「第二年，利息也会再生出利息。」 | 两枚金币各冒出一枚更小的 | 一枚冒完再冒下一枚，间隔 0.5 秒；画面慢慢拉远，留出空间 |
| 20–27 | 「越往后，钱长得越快。」 | 金币堆成一条向上弯的曲线 | 曲线从左往右画出，先慢后快（ease-in）；时间轴用浅绿 |
| 27–30 | 「这就叫复利：钱生钱。」 | 回到开头的存钱罐，罐子已经装满 | 跟第一拍同构图，只换「满了」这一个状态；停 1.5 秒 |

要求：画面上的数字和「复利」两个字由后期或代码加，不让 AI 画；每 2–4 秒画面有一次新变化；示意图上标「示意」。
完成条件：静音只看画面，能看出「钱生钱，越生越快」；第 3、10、20、27 秒各截一帧，每帧只有一个新元素。
```

**为什么这样写**：
- 旁白先写了一版草稿：复利是常识，不用等你写稿；每句不超过 15 个字，小学生跟得上。讲的要是你自己的课件或数据，才会留【旁白】让你给。
- 横屏 16:9：给小学生看，多半在教室投影或电视上放，不是手机刷。
- 一个主角从头用到尾（会长大的金币），观众只盯一样东西，比换很多图标好懂。
- 橙色只给「钱变多」：颜色代表状态，小学生不用读数字也看得懂。
- 每一拍写了动效：预备、回弹、错开、先慢后快。这是动画显得「贵」和显得「廉价」的分界。
- 结尾回到开头的存钱罐，只换一个状态：首尾呼应，比结尾讲道理更好记。

### 示例 2

**随手版**：「让我画的这只小狐狸眨眼摇尾巴，做成循环动图」

**升级版**（图生视频，英文，附上用户的插画当首帧）：

```
Animate the reference illustration in its exact art style: soft watercolor texture, thin brown outlines, muted autumn palette. The fox sits still in the same pose. Beat 1: it blinks once, slowly. Beat 2: its tail sways left and right once, with a slight lag at the tip (follow-through). The background leaves stay still. Keep line weight, colors and proportions identical to the reference; no new objects, no text. Camera holds still. 4 seconds, seamless loop: the last frame matches the first.
```

**为什么这样写**：
- 画法照参考图写死，并写 keep … identical：图生视频最常见的问题是越动越不像原画。
- 只写两拍：眨眼、摇尾巴。4 秒装得下，不会跳步。
- 尾巴尖加了延迟（跟随动作）：这是「活的」和「机械摆动」的差别。
- 背景和镜头写死不动，循环时接缝才不会跳。

## 8. 怎么验

- 抽开始、中间、结束三帧：画风、线条、颜色三帧一致吗？
- 慢放看主要动作：能看出预备、缓动和停住，而不是匀速滑动。
- 讲解动画：静音看一遍，光看画面能不能懂一半；再开声音，念到的东西是不是在那一秒出现。
- 循环动画：连播三遍，接缝处看不出跳动。

## 参考

- Google DeepMind · Veo prompt guide：https://deepmind.google/models/veo/prompt-guide/ —— 包括动画风格（cartoon、claymation 等）的写法和风格关键词。
- LottieFiles · Preparing comps for Lottie：https://docs.lottiefiles.com/en/integrations/after-effects/04_preparing-comps —— AE 导出前的准备：不支持的功能、位图、帧率、图层命名。
- LottieFiles · Developer handoff：https://docs.lottiefiles.com/en/integrations/figma/05_export-and-handoff/developer-handoff —— 交接要写清文件、格式、播放器、是否交互。
- Remotion · System prompt：https://www.remotion.dev/docs/ai/system-prompt —— 让 AI 写 Remotion 代码时要遵守的规则：帧计时、clamp、确定性。
- Google Cloud · Video generation prompt guide：https://docs.cloud.google.com/gemini/platform/models/video/video-gen-prompt-guide —— 镜头和运动的标准词，二维动画的推拉摇移也照这套词写。
