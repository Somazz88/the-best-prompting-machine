# The Best Prompting Machine

**一个开源的 prompt 升级器：把你随口说的一句话，写成行家写法的 prompt。**

你怎么说都行：大白话、错别字、语音转文字、中英夹杂、粤语、一句「快点！！」。它把这句话写成行家写法的 prompt：光从哪来、镜头停在哪、做到什么程度算完成，都替你写清。

20 个领域，一套方法。你说「升级」它才动手，不会在你没开口时改写你的话。能装成 Claude Code 插件、Agent Skill、MCP 服务器，也能直接贴进 GPTs、Gemini Gems、Claude Projects。开源，不需要 API key。

[English](README.en.md)

> **先说实测结论（2026-12）。**只比 prompt 文字，它在和别家升级器比的六轮盲测里赢多输少，对手包括 Lyra、linshenkx/prompt-optimizer。但把原话和升级版分别交给 AI（Opus）做成代码动画，再比做出来的东西，升级版没有一组比原话好，有几组更差。所以用 Claude 这类强模型时，它写出来的 prompt 更完整，但不保证做出来的东西更好。别家升级器做出来的东西我们没比过。细节见[实测](#实测)。

> **0.4.0（2026-12-16）关掉了自动升级。**0.3.2 及更早的 Claude Code 插件，会把你发的每一条需求自动升级。我们把原话和升级版分别交给 AI 做成动画再比，升级版没有做得更好（见[为什么关掉自动升级](#为什么关掉自动升级)）。装过旧版的，在终端运行 `claude plugin marketplace update somazz88`，再运行 `claude plugin update the-best-prompting-machine@somazz88`，然后重启 Claude Code。暂时不更新的，先运行 `claude plugin disable the-best-prompting-machine@somazz88`。

```
你说：  做一个显卡在桌上慢慢旋转的视频，要有科技感
```

```
STYLE: Photoreal product film, cool-toned, precise and high-tech. One continuous shot, 8 seconds, 16:9.
SUBJECT: A modern triple-fan graphics card with a matte black shroud and a brushed-aluminum backplate,
  lying flat on a dark desk with a subtle satin sheen.
ACTION: The graphics card turns slowly in place around its vertical axis, like on a turntable, about
  90 degrees over the 8 seconds at a constant gentle speed. As it turns, a thin band of light slides
  along the edge of the shroud. The card stays on the same spot on the desk.
CAMERA: Medium close-up, low angle about 20 degrees above the desk, static, 85mm look, shallow depth of field.
LIGHTING: A large softbox above and to the left falls on the shroud; a cyan rim light from behind-right
  outlines the card's edges and the metal fins; near-black shadows.
AVOID: no readable text, no logos, no watermark; the card stays rigid; no cuts, no camera shake.
```

后面还会附上：替你定了什么（每条都能换，比如显卡的外观：想拍你自己那张卡，附一张照片改成图生视频）、只有你知道要补的事、拿到成品后怎么验。完整输出见 [evals/outputs/01.md](evals/outputs/01.md)。

## 为什么是它

市面上大多数 prompt 优化器干的是同一件事：把你的话写长，塞进「你是一位资深专家」「8k、杰作、高质量」「请一步一步思考」，然后管这叫优化。模型读完，该猜的还是得猜。

我们不干这个。

**不是把 prompt 写长，是把决定做全。**行家的 prompt 赢在写清了外行想不到的决定：光从哪来、镜头停在哪、验收标准是什么、读者是谁。「科技感」「高质量」「8k」这种词模型只能猜，The Best Prompting Machine 把它们换成具体的决定。

**你写了的不换，事实不编，拿去就能用。**你说「显卡」，它不会变成「GPU 芯片」。数字、品牌、价格、业务规则这类只有你知道的事实，它一个都不替你编：缺了就留【占位】，在最后问你，最多 3 个。画幅、光、长相、结构、预算区间这类品味和惯例，它按行家做法替你定好、写进 prompt，再告诉你定了什么、还能换成什么。

**每个领域一份行家手册。**同一句「做个 logo」，写给 Midjourney 和写给设计师是两条 prompt。每份手册都有：行家会写清的槽位、不能编缺了就问、模板、行家词（附白话）、常见坑、工具差异、示例、怎么验，以及官方文档出处。

**手册对照过各行的标杆。**每份手册都拿该领域打得开的官方提示指南和标杆写法对过一遍（Veo、Sora、可灵、Seedance、GPT Image、Gemini、FLUX、Ideogram、ElevenLabs、Meshy、Lovable、v0、Google Ads……），过时的说法换掉了；打不开的几家（如 Suno、Recraft）没有据此改动，都记在 [docs/benchmarks/](docs/benchmarks/)。也和 19 个有名的升级器、优化器做了横评（大多是 GitHub 开源项目，也有 Anthropic、OpenAI 的官方优化器和网上流传的 Lyra），借了 8 条，不借的也写了原因：[docs/comparison.md](docs/comparison.md)。

**该不升级的时候不升级。**「把标题改成蓝色」「价格改成 99」照字面做。原 prompt 已经写得很好，就只查四类不改就会出错的问题（指令打架、输出格式不清、示例和指令对不上、会逼模型编造的缺口）。你自己 prompt 里的 `{{变量}}`、JSON 格式原样保留。

**跑完不对，回来说一句。**告诉它你看到了什么（「猫的花色每次都不一样」），它只改那一处，不把整条重写。

**两种模式。**只交出升级后的 prompt，拿去别的工具用；或者在 Claude Code、Cursor 这类 agent 里，升级完直接去做。

## 你怎么说都行

不用学怎么写 prompt。下面这些原话，升级器都接住了（0.3.2 自动升级时在 Claude Code 里实测，每条跑一次。测的时候开着计划模式，所以右边是它定下的做法，还没真做出来）：

| 你这样说 | 它怎么接 |
|---|---|
| yo can u make me a lil widget that shows how many days till my bday lol | 计划做成一个单文件的生日倒数小组件，双击就能打开 |
| 嗯 那个 我想做个视频啊 就是 呃 我家猫 它每天早上都会 跳到我床上 踩我脸 ……大概十几秒吧 哦不对 二十秒 | 直接交出 20 秒抖音竖屏分镜，带拍摄备注；猫是你家的真猫，所以按手机实拍写，不让 AI 瞎画 |
| 帮我搞個app 記數用嘅 要靚 我唔識寫code | 全程用粤语回你；计划做成一个双击就能用的计数器，手机优先，数字关掉再开还在 |
| make me a logo for my bakery its called Sunny Crumbs idk anything about design pls 🙏🙏 | 店名一个字母不改；配色、字形、图形替你定好，计划直接画成 SVG |
| 这破PPT老板明天就要 讲Q3销售的 帮我弄一下 快 | 定好 8–10 页、结论先行的汇报结构；没有数据，一个数字都不编，先问你要 |

当时 10 条这样说的需求，10 条都自动升级；5 条这样说、但不该升级的（「lol thx bro」「牛逼 就这样」「这个报错啥意思啊」），0 条被误升级（这组是改名前测的。0.3.0 改名后提醒里的 Skill 名变了，复测时该升级的 7 次触发 6 次，不该升级的 2 次没有误触发。）原话和结果在 [evals/auto-trigger/](evals/auto-trigger/)。0.4.0 起要你先说「升级」，这组没有重测。

## 和别的升级器比

- **做法不同。**别家多是一条通用模板管所有事。这里是 20 本分领域的行家手册：视频、分镜、生图、做 App、改代码、调研、学习、PPT、给 AI 写指令……每一行按每一行的规矩写。
- **只比 prompt 文字时，赢多输少。**六轮盲测（后四轮预登记，先公开规则和题目指纹再答题），逐题对比 [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer)（GitHub 4 万多星）、Lyra、bolt.new 的「增强」、pstack 的 `/sharpen`。每一家都是我们赢多输少。不是每家都比满六轮：Lyra 轮轮都在，linshenkx 比了第 1、2、5 轮，bolt 第 1 到 4 轮，`/sharpen` 只比了第 5 轮。输掉的每一题、每位裁判的原话，全部公开在 [evals/](evals/)。
- **但这些比的是 prompt 文字，不是做出来的东西。**裁判读两份 prompt，挑写得更好的那份。拿做出来的东西比时，我们自己的升级版没赢过原话（见[实测](#实测)），别家升级器做出来的东西没比过。所以「比别家写得好」不等于「装了它，做出来的东西更好」。

## 20 个领域

| | 领域 | 例子 |
|---|---|---|
| 01 | 视频生成（单镜头） | 做一个咖啡倒进杯子的慢动作视频 |
| 02 | 动画与动效 | 把 logo 做成 3 秒片头动画 |
| 03 | 分镜与整片设计 | 20 秒的猫咪搞笑短视频分镜 |
| 04 | 图像生成 | 画一只坐在窗台上的橘猫 |
| 05 | 商品图与广告素材 | 给保温杯做电商主图 |
| 06 | 改图与参考图编辑 | 把背景换成海边，人不要变 |
| 07 | 平面设计：Logo / 海报 / 封面 | 奶茶店 logo、海报、YouTube 缩略图 |
| 08 | 音乐、配音与音效 | 用 Suno 写一首夏天的歌 |
| 09 | 3D 模型与游戏美术 | 低多边形宝剑模型 |
| 10 | 现有代码库里改代码 | 登录页报错 500，帮我修 |
| 11 | 从零做 App / 网站 / 小工具 | 我想做一个记账 App |
| 12 | 界面与体验设计 | 设计一个设置页，要好看 |
| 13 | 数据分析、表格与图表 | 分析这个月的销售数据 |
| 14 | 写作、改稿、翻译、总结 | 写封邮件给老板说项目要延期 |
| 15 | 营销文案与社媒内容 | 新品的 Instagram 文案 |
| 16 | 小说、故事与剧本 | 给 5 岁小孩的睡前故事 |
| 17 | 查资料与调研 | 入门无人机哪款值得买 |
| 18 | 学习与讲解 | 教我什么是复利 |
| 19 | 方案与演示文稿 | 年终总结 PPT 给老板看 |
| 20 | 给 AI 写指令（system prompt / agent / 自动化） | 健身问答助手的 system prompt |

为什么是这 20 个，依据和来源见 [docs/sources.md](docs/sources.md)。表外的需求（比如旅行规划）也能升级，只是不套领域手册。

## 安装

| 你在用 | 装这个 | 什么时候升级 |
|---|---|---|
| Claude Code | **插件**（第 1 种） | 你说「升级」时。0.4.0 起不再自动升级，原因见下 |
| Codex、Cursor、GitHub Copilot、Gemini CLI 等支持 Skill 的 agent | Skill（第 2 种） | 你说「升级」时 |
| Claude Desktop、Windsurf 等支持 MCP 的客户端 | MCP 服务器（第 3 种） | 看客户端，没实测 |
| ChatGPT、Gemini、Claude 的网页聊天 | 系统提示（第 4 种）或网页版（第 5 种） | 专门建一个 GPT、Gem 或 Project 给它用，就每次都会 |

### 1. Claude Code 插件（推荐）

在 Claude Code 里输入：

```
/plugin install the-best-prompting-machine --marketplace Somazz88/the-best-prompting-machine
```

一步装好需要 Claude Code 2.1.275 以上。旧版本分两步：先 `/plugin marketplace add Somazz88/the-best-prompting-machine`，再 `/plugin install the-best-prompting-machine@somazz88`。不需要装 Node.js。0.3.0 之前用旧名 `prompt-upgrader` 装过的：先 `/plugin uninstall prompt-upgrader`，再按上面重新装，以后才收得到更新。

装好后，想升级时说「升级一下这个 prompt：……」，它交回升级后的 prompt，拿去别的工具用。也可以输入 `/the-best-prompting-machine:upgrader` 再跟上一句要它做的事（比如「做一个海边日落的动画」）：这时它会先升级，再接着动手做（实测一次是这样）。只要 prompt，就用前一种说法。

#### 为什么关掉自动升级

0.3.2 及更早的插件带一个钩子：你每发一条消息，它都提醒 Claude 先升级再动手。之前七轮盲测，裁判读的都是 prompt 本身。2026-12 我们换了比法：把同一句原话和它的升级版分别交给 AI 写成代码动画，录下来比成品。

- **第一次（火箭、雨窗、小猫）**：三组看下来都是升级版更差（这次没请裁判）。一部分原因在测试：「竖屏播放」只告诉了做动画的 AI，没告诉升级器。另一部分在升级器：它写了用户没要的禁令（「全程不出现文字」「只用这 7 个色」），把画布定死成 1920×1080，主体放得很小。
- **第二次（烟花、海边日落、小狗摇尾巴、太阳系）**：去掉禁令和固定画布再比，两位裁判盲评，A/B 位置对调各判一次：升级版 0 组更好、2 组更差、2 组平。更差的两组，升级版把姿势、配色、云的形状这些美术细节写死了，AI 照着画，反而不如它自己发挥。这次试改的版本没有发布。
- 更早两次用 Higgsfield 出视频和图、做网页（没做盲评），也没看出升级版更好。

所以在找到稳定赢过原话的写法之前，0.4.0 拿掉了钩子：插件不会在你没开口时改写你的话。两次动画比较的升级稿、做动画用的输入、成品 HTML 和裁判原话都在 [evals/rendered/](evals/rendered/)。

0.4.0 发版前在 Claude Code 里实测（Sonnet，每条跑一次）：4 条以前会被自动升级的随口需求，0 条加载升级器；2 条明说要升级 prompt 的，2 条都加载了；用斜杠命令的那条也加载了，然后接着去规划怎么做动画。

**0.3.2 及更早的自动触发实测**（只作记录。Claude Code 2.1.329，Sonnet，每条跑一次，不读个人设置；脚本和每次运行的结果在 [evals/auto-trigger/](evals/auto-trigger/)）：
- 6 条改提醒时从没用过的新需求，5 条自动调用了升级器。
- 8 条不该升级的，0 次误触发；8 个多轮场景里，7 轮不该升级的全没升级，5 轮该升级的升级了 4 轮。
- 只装 Skill、不装钩子：4 条里 0 条自动调用。

### 2. Agent Skill（Codex、Cursor、GitHub Copilot、Gemini CLI 等）

```
npx skills add Somazz88/the-best-prompting-machine
```

实测过一次（2026-12-15，Windows，Node 24），跑的是不用回答提问的写法 `npx skills add Somazz88/the-best-prompting-machine -p -s upgrader -a codex cursor -y --copy`：它从 GitHub 找到 upgrader，装进当前项目的 `.agents/skills/upgrader/`，skills CLI 说 Codex 和 Cursor 都读这个目录。上面不带参数的写法会一步步问你装给哪些工具，这个交互过程我们没跑过。装到全局，加 `-g`。我们没在 Codex 或 Cursor 里实际用过它。装不上就用后面的手动方法。需要 Node.js 22.20 以上（[skills CLI](https://github.com/vercel-labs/skills) 的要求）。也可以手动装：把 `skills/upgrader` 整个文件夹复制到 `~/.claude/skills/`（Claude Code）或你的 agent 读取 skills 的目录。

装好后说「升级一下这个 prompt：……」。

### 3. MCP 服务器（Claude Desktop、Cursor、Windsurf 等）

Claude Code：

```
claude mcp add the-best-prompting-machine -- npx -y github:Somazz88/the-best-prompting-machine
```

Claude Desktop（`claude_desktop_config.json`）、Cursor（`.cursor/mcp.json`）等：

```json
{
  "mcpServers": {
    "the-best-prompting-machine": {
      "command": "npx",
      "args": ["-y", "github:Somazz88/the-best-prompting-machine"]
    }
  }
}
```

需要 Node.js 20 以上。服务器不调用任何模型，所以不需要 API key：它把方法、对应的领域手册和你的原话交给你正在用的那个 AI，由它来写升级版。

| 提供的东西 | 用途 |
|---|---|
| 工具 `upgrade_prompt` | 参数：`prompt`（原话）、`domain`（可选，不填自动判断）、`target_tool`（可选，例如 Midjourney）、`mode`（`upgrade_only` 或 `upgrade_and_do`） |
| 工具 `list_domains` | 列出 20 个领域 |
| 工具 `get_domain_guide` | 读某个领域的完整手册 |
| 工具 `check_upgrade` | 交付前用代码检查升级稿（不靠模型）：`{{变量}}`、标签、引号里的原话、数字有没有丢，有没有留「A 或 B」给用户选，占位是不是太多，有没有「杰作」「8k」这类空词 |
| 提示词 `upgrade` | 支持 prompts 的客户端里可以直接选 |
| 资源 `upgrader://method`、`upgrader://domains/{id}` | 方法和手册原文 |

### 4. GPTs、Gemini Gems、Claude Projects

- 把 [dist/system-prompt.md](dist/system-prompt.md) 贴进说明框（7,500 字左右，放得进 GPTs 的 8,000 字上限）。
- 把 [dist/upgrader-full.md](dist/upgrader-full.md) 上传为知识文件。

只有一个普通聊天窗口？先贴 `dist/system-prompt.md`，再贴 [skills/upgrader/domains/](skills/upgrader/domains/) 里对应领域的那一份（8,000–16,000 字），然后说你的需求。`dist/upgrader-full.md` 有近 20 万字，一次贴不进大多数聊天窗口，只适合当知识文件上传。或者直接用下面的网页版，它会自动挑手册。

### 5. 网页版

`web/index.html` 是一个单文件网页，什么都不用装：输入一句话，复制完整指令，粘到任何 AI 聊天里。在 Claude 里打开时，可以直接点「直接升级」。

## 实测

全部在 [evals/](evals/)：题目、每一组的输入输出、裁判理由、计分脚本，都可以自己重跑。有两种比法，结论不一样。

### 拿做出来的东西比（2026-12 起）

- **升级器本身（代码动画）**：把原话和升级版分别交给 AI（Opus）做成动画，录下来比。第一次三组看下来都是升级版更差（没请裁判）；去掉禁令和固定画布后，第二次四组由两位裁判盲评，升级版 0 组更好、2 组更差、2 组平（第二次用的是去掉禁令的试改版，没有发布）。所以 0.4.0 关掉了自动升级。见 [evals/rendered/](evals/rendered/)。
- **更早两次**（Higgsfield 出视频和图、做网页，没做盲评）：也没看出升级版更好，有的组原话版更好看。
- **真交给 agent 去做**：修 bug、算订单数据两道题，原话和升级后的版本都做对了，打平。题对强 agent 太容易，没分出高下。
- **后续试验，用的不是升级器本身**（见 [evals/rendered/](evals/rendered/)）：
  - 一份 30 行的极简提示，只补模型猜不到的事，再加一句「画面要丰富耐看」：3 道一句话的题都比原话好；3 道带着一串要求的题没赢，其中 1 题更差。功劳很可能在「要丰富耐看」那一句。
  - 不改 prompt，做完先看一眼成品、只改毛病再交：两轮 18 题，改了 7 题，0 题变差，2 题两位裁判都看得出变好。按事先定的标准，算「无害但没证明」。
- **没测的**：生图、视频、音乐工具上的盲评；别家升级器做出来的东西；能力弱一些的模型。做东西和当裁判的都是 Opus 这一家族的模型。

### 只比 prompt 文字（第一到第七轮）

裁判读两份 prompt，挑写得更好的那份，不看做出来的东西。

- **最新一轮（第七轮，预登记，答题前推到 GitHub）：0.3.2 对 0.3.1。**0.3.2 把能直接给的成品直接交出来：分镜表、PPT 分页框架、修图的手机调法。在这些改动针对的五个领域 20 道新题上 11 胜 5 负 4 平，符号检验 p = 0.105，按事先定的规则：在这 20 题上没测出差别，0.3.2 的改动仍算只自查过；其他十个领域 10 题 0 胜 1 负 9 平，没测出退步。按领域拆开看（事后看的，不算检验）：分镜、修图、PPT 合计 10 胜 1 负 1 平，分镜四题裁判的理由全是「新版交了整张镜头表，旧版还要再跑一遍」；界面和学习合计 1 胜 4 负 3 平。新版的回复也更长，裁判偏好长回答这个因素分不开。
- **第六轮（预登记，答题前推到 GitHub，20 道新题，每题换位置判两次）**：对 Lyra 17 胜 2 负 1 平（第四、五轮是 15 胜和 14 胜）。同一轮还拿 0.3.1 和第五轮的 0.2.1，在改过的四个领域（视频、分镜、界面、学习）正面比了 16 题：6 胜 6 负 4 平，按事先定的规则算没测出进步。所以对 Lyra 多赢的几题，更可能是题目不同，不能算 0.3.x 的功劳。新版赢在「讲讲」直接讲完、自己的学校和产品按实拍写；输在能直接交的东西有时只交了「让 AI 去做」的 prompt。输给 Lyra 的 2 题也是这样：狗照片太暗，没给手机相册、Lightroom 的现成调法；答辩 PPT 要先贴论文材料才出框架，Lyra 直接给了 15 页框架表。
- **第五轮**：对 Lyra 14 胜 2 负 4 平；对 linshenkx 18 胜 0 负 2 平；对 pstack 的 `/sharpen` 20 胜 0 负。`/sharpen` 是一条 12 行的通用命令，不是带领域手册的升级器：裁判说它交回的多是「先研究、做小样」的流程型 prompt，生图、写作拿到手没法直接用。所以 20:0 只说明在普通人的需求上我们的 prompt 更好用，不说明比它的作者更会做事。这一轮输的 2 题（毕业季宣传片分镜默认成 AI 生成的竖屏片；「给我讲讲通货膨胀」写成了先问问题的家教流程）促成了 0.3.0 的修改，结果见上一条。
- **和其他升级器盲比（第三轮，预登记，20 道新题，每题换位置判两次）**：对 bolt.new 的「增强」18 胜 0 负 2 平，对 Lyra 12 胜 5 负 3 平。输给 Lyra 的 5 题里，4 题能追到我们的方法：给小学生的动画用了竖屏、「怎么改」的问题直接出设计稿、学习计划只细排第 1 周、改一句请假消息没顺手给成品。另 1 题（吉卜力风生图）路由没给手册，是不是因此输的没测。照着改了手册之后，又用一套新写的 20 题跑了**第四轮**（同样预登记、正反各判）：对 Lyra 15 胜 2 负 3 平，对 bolt 17 胜 2 负 1 平。第四轮输的 3 题（修脚本没给聊天窗口版、给不会编程的人建站没说怎么打开、Etsy 描述没给标题和标签）在 0.2.1 里改了，结果见上一条。
- **代码检查器**：在第三轮新题上，我们的回答 0 处硬伤，Lyra 有 2 处把「二选一」留给了用户。检查器查的是我们自己定的规矩，所以这只说明我们守住了自己的规矩。

### 其他

- **说怎么都行（0.3.2 自动升级时，Claude Code 插件）**：10 条用口语、语音稿、粤语、表情、错字写的需求，10 条都自动升级；5 条同样口吻、但不该升级的，0 条误触发。每条只跑一次，样本小；这是改名前测的，改名后复测该升级的 7 次触发 6 次，不该升级的 2 次 0 次误触发。见 [evals/auto-trigger/](evals/auto-trigger/)。
- **自动判断领域**：在没见过的说法上，第一批 32 条对 25 条（78%），第三轮 20 条对 17 条（85%），第四轮 20 条只对 12 条（60%），第五轮 20 条对 13 条（65%），第六轮 20 条对 14 条（70%），第七轮改动领域 20 条对 15 条（75%）、其他领域 10 条只对 4 条。界面设计的说法最容易被当成「做应用」，修图的说法（「帮我修」「修复」）会被当成编程。关键词路由不可靠。所以 MCP 优先让宿主 AI 自己选领域，关键词只兜底；网页上的判断可以手动改。
- **装了插件会不会自动升级（0.3.2 及更早；0.4.0 已拿掉钩子）**：6 条从没用来调提醒的新需求里，5 条自动调用了升级器；8 条不该升级的，0 次误触发；多轮对话里 7 轮不该升级的也全没升级；只装 Skill 不装钩子是 0/4。自动模式是「升级后直接做」，做出来的东西比较见上面「拿做出来的东西比」。详见 [evals/auto-trigger/](evals/auto-trigger/)。

## 说明

- 方法和领域手册用中文写成，升级器会用你的语言回复；写给生图、视频模型的 prompt 会按那个工具最吃的语言写（多半是英文）。
- 工具说明（时长、字数上限、参数）来自各家官方文档，链接在每份手册的「参考」里。工具更新很快，以官方最新说明为准。
- 升级器只改写 prompt，不替你核实事实。调研、数据类的 prompt 会要求下游 AI 给来源、对账，但最后还是要你看。

## 开发

```
npm install
npm test          # 路由、检查器、插件文件、MCP 端到端测试
npm run build     # 从 skills/ 重新生成 dist/ 和 web/index.html
```

```
skills/upgrader/SKILL.md        方法（9 步）
skills/upgrader/domains/        20 份领域手册 + 模板
.claude-plugin/                 Claude Code 插件和 marketplace 清单
mcp/                            MCP 服务器（core.js 是纯函数，网页版也用它）
dist/                           生成的 GPTs / Gems / Projects 文件
web/                            网页版模板和生成结果
evals/                          实测
docs/sources.md                 为什么是这 20 个领域
docs/benchmarks/                各领域对照官方指南和标杆写法的记录
docs/comparison.md              和 GitHub 上 19 个升级器 / 优化器的横评
```

加领域、改手册，见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 致谢

- 最核心的几条规矩来自作者自己做视频时用的升级器（未公开）和它的实测：只有你知道的事实不编；梗和结尾贴着你的原话写；不加戏；主题名词照字面留；视频只写模型真能出的秒数，步骤跟着砍。
- 第 5 步「锐化四问」受 Lauren Tan（[@poteto](https://x.com/poteto)）开源的 [pstack](https://github.com/cursor/plugins/tree/main/pstack) 里 `/sharpen` 的启发：动手前先问清楚行家会多做什么、什么能证明做对了。本项目没有复制它的内容。
- 第二轮最小改动、保留用户变量、先查再问、已有 prompt 的体检清单等几条，借鉴了 [linshenkx/prompt-optimizer](https://github.com/linshenkx/prompt-optimizer)、[severity1/claude-code-prompt-improver](https://github.com/severity1/claude-code-prompt-improver)、OpenAI 的 GPT-5 提示指南和 prompt optimizer，逐条出处见 [docs/comparison.md](docs/comparison.md)。
- 各领域的工具说明参考了 OpenAI、Anthropic、Google、Midjourney、Runway、可灵、火山方舟、ElevenLabs、Ideogram、Meshy、Lovable、Replit 等的官方文档，出处见各手册。

## License

[MIT](LICENSE)
