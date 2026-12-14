---
id: slides
name: 方案与演示文稿
name_en: Slides, proposals and decks
keywords: [PPT, 幻灯片, 演示文稿, 汇报, 述职, 方案, 提案, 商业计划书, 计划书, BP, 路演, 融资, 立项, 申请预算, 季度复盘, 周报汇报, 大纲, 每页, 演讲备注, 讲稿, 汇报材料, deck, slides, slide deck, pitch deck, pitch, proposal, business plan, presentation, keynote, PowerPoint, Google Slides, Gamma, Beautiful.ai, Canva, Copilot, speaker notes, SCQA, pyramid principle, action title, appendix]
---

# 方案与演示文稿

> **适用**：要在一群人面前讲、或发给一群人看的「一页一页」的东西。商业方案、计划书、汇报、提案、路演 deck、立项申请、复盘。
> **不适用**：
> - 一整份要连续读的长文档、报告、白皮书 → `14-writing`。同一个内容既要报告又要 PPT，先用 `14-writing` 把结论写清，再回来拆页。
> - 先要把资料查清楚、核对数据 → `17-research`；查完把结论带来这里。
> - 只是一张图、一张海报、一张封面 → `07-graphic-design`。
> - 要把图表做出来（数据清洗、公式、图表类型）→ `13-data`；这里只管图表放在哪一页、要表达什么。
> - 给 AI 写长期使用的指令（例如「PPT 助手」机器人）→ `20-agent-prompt`。
> - 学一个东西讲给自己听 → `18-learning`。
>
> **没说工具时的默认**：
> - 先交一份「大纲 + 每页内容」，不直接出视觉设计；写成可以粘贴进 Gamma、Claude、ChatGPT 或 PowerPoint / Google Slides 里的 AI 的文本。
> - 用户的语言写。页数默认按时长算：每页约 1–2 分钟，10 分钟约 5–8 页正文。
> - 用户没给的数据一律留【占位】。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 给谁看 | 具体的人和他们的立场：老板、投资人、客户、评审、全组同事；他们已经知道什么、最担心什么 | 必问。至少问「谁听、他们是内行还是外行」 |
| 要他们做什么决定 | 一句话，动词开头：批准预算、同意试点、投资、选方案 A。这是整份 deck 的目的 | 必问。没有决定的汇报，写成「同步信息」并说明 |
| 一句话主张 | 整份 deck 的结论，一句话，别人听完能复述（例：「先在两个门店试点，8 周后看数据再决定是否推广」） | 用户给了材料就从材料里提炼，让用户确认；没材料就留【主张】 |
| 故事线 | 二选一：SCQA（情境 → 冲突 → 问题 → 答案），适合说服人、讲变化；金字塔原理（结论先行，再分 3 条论据，每条下面有证据），适合汇报和决策 | 汇报、申请资源用金字塔；讲为什么要变用 SCQA |
| 页数和时长 | 总页数、讲多久、是现场讲还是发出去自己读 | 时长必问；页数按每页 1–2 分钟推。自己读的 deck 每页可以更满 |
| 每页一个信息 | 每页只回答一个问题。标题写成结论句（action title），不写话题词；标题一般不超过两行，带数字更好。标题里要用「并且」才讲得完，就拆成两页 | 默认这样做，不用问 |
| 用户提供的数据 | 逐条列出：数字、来源、口径、时间。AI 只能用这些 | 用户没贴就一律留【占位】，见 §2 |
| 每页的证据形式 | 用什么证明标题：图表（折线看趋势、柱状比大小）、表格、对比、一个案例、一句引语。每页正文围绕一个图或表，不写成大段文字 | 按标题要说的话选，写进每页的「证据」一行 |
| 来源与脚注 | 每个数字的出处、口径、时间，放在该页底部的脚注里；加页码，方便会上被问到「这是哪来的」 | 用户给了材料就按材料写；没出处的数字不放，留【占位】 |
| 视觉方向 | 风格关键词 + 配色 + 字体气质 + 图表风格；品牌色和 logo 以用户给的为准。通常最多两种字体、三四种有固定含义的颜色，不用 3D 图、剪贴画 | 默认：浅底、深色字、一个强调色、一页一张图；品牌色必问（有品牌时） |
| 演讲者备注 | 要不要。要的话：每页 2–4 句口语讲稿 + 预计用时 | 现场讲的 deck 默认要；发出去读的不要 |
| 附录放什么 | 正文里放不下的细节：假设、明细表、方法、备选方案、常见问答 | 默认放：数据来源与口径、关键假设、被否决的方案、可能被问的问题 |
| 语气 | 老板汇报：直接、简短；投资人：有判断、有数字；客户：对方的收益优先 | 按受众写，不加夸张形容词 |

## 2. 不能编，缺了就问

下面这些只有用户知道，AI 编出来就是在造假。缺了一律留【占位】，并在「要你定」里问。

- **数据**：营收、增长率、用户数、转化率、成本、调研结果。不写「增长约 30%」这种凭空的数。留【数据：XX 指标，来源：XX，时间：XX】。
- **市场规模**（TAM / SAM / SOM）、行业数据、竞品数据：需要用户提供有出处的数，或交给 `17-research` 去查并带来源。不给就留【市场规模：待补】。
- **客户名、合作方、案例、客户评价**：不编名字，不写「某头部企业」。没有就留【客户案例】。
- **财务预测、估值、融资额、回报周期**：只用用户给的数；假设条件要写在页上或附录。没有就留【财务预测：待补】。
- **团队成员、头衔、履历、获奖**：不编。留【团队介绍】。
- **时间表、里程碑、负责人**：用户没给就留，不排一个看起来合理的日期。
- **竞争对手的缺点**：不写没有依据的批评。
- **公司或产品的定位和品牌色**：用户的。没给就问。

没有数据的那一页，保留标题和结构，把证据位置写成【占位：这里放 XX 的折线图，数据来自 XX】。这样用户一眼知道要补什么。

## 3. 模板

**A. 先出大纲，用户确认，再出每页内容。** 多数情况下一次到位容易偏，两步走更稳：

```
我要做一份给 <具体听众> 看的 <汇报 / 提案 / 路演> deck，目的是让他们 <做出什么决定>。
一句话主张：<…>【没有就先根据我的材料提炼，让我确认】
时长与形式：<讲多久，现场讲 / 发出去读>。 页数：<N>（不含封面和附录）。
故事线：<SCQA / 金字塔>。
材料：<我给的资料、数据、文档，放在这里>
规则：
- 先只给大纲：每页一行，写成结论句标题。我确认后再展开。
- 每页只有一个信息。
- 我没给的数据、客户名、市场规模、财务预测、团队信息一律写【占位】，不要编，也不要「合理估计」。
```

**B. 展开每一页**（写给聊天 AI，输出可直接粘进工具）：

```
第 <n> 页
标题（结论句）：<…>
要点（最多 3 条，每条一行）：<…>
证据：<图表类型 + 用我给的哪组数据 / 【占位：…】>
来源（页底脚注）：<数字出处和时间；没有就【占位】>
视觉：<一句话：版式、图的位置>
演讲备注：<2–4 句口语，预计 <秒数>>【不要备注就删这一行】
```

**C. 写给「一句话生成整份 deck」的工具**（Gamma 这类）：把 A 里的主张、听众、页数、语气、视觉方向压成一段文字，再把「我确认过的大纲」逐页粘进去，要求工具「严格按我的大纲，不自行增加数据」。这类工具通常有页数、文字量的设置，以工具界面为准。

**D. 写给 PowerPoint / Google Slides 里的 AI 助手**：只写这一份 deck 的目的、听众、页数和已有文件；附上你确认的大纲。助手能读哪些文件、能不能套公司模板，以官方说明为准。

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| action title（结论句标题） | 标题是一句完整的判断，不是话题词。「Q3 成本下降了 12%」，不是「成本情况」 | 每一页，最改变质量的一条 |
| SCQA | 情境（大家都认同的现状）→ 冲突（出了什么问题）→ 问题（所以要回答什么）→ 答案（我们的建议） | 讲为什么要变、说服不熟悉的人 |
| 金字塔原理（Pyramid Principle） | 结论放最前，下面分 2–4 条并列的理由，每条再接证据 | 给老板汇报、要拍板的场合 |
| ghost deck | 先只写结论句标题、再画出每页图表位置的骨架，不填内容 | 先对齐结构，避免白做；行业博客的经验是故事线要花掉相当一部分工夫，别一上来就做页面 |
| storyboard（故事板） | 把整份 deck 的标题按顺序铺开看故事是否顺 | 大纲阶段，只读标题能不能读出完整论证 |
| one idea per slide | 一页一个想法 | 页面太满时 |
| the ask（要求） | 最后明确要听众做什么：批准什么、给多少、什么时候 | 最后一页正文 |
| appendix（附录） | 放细节，正文不放 | 假设、明细、方法、备选 |
| 假设（assumption） | 预测背后的前提 | 任何带数字的预测，写在页上或附录 |
| 数据口径 | 这个数怎么算出来的、时间范围是什么 | 图表脚注 |
| speaker notes | 演讲者备注，听众看不到 | 现场讲的 deck |
| 信息图 / 对比页 / 时间线页 | 常见版式 | 视觉方向里指定版式，而不是写「好看」 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 标题是话题词（「市场分析」「团队介绍」），读标题读不出论证 | 「每页标题写成一个完整的结论句；只读标题就能复述整份 deck」 |
| 一页塞了五个观点和一大段字，字号越缩越小 | 「每页一个信息；正文最多 3 条，每条一行；放不下就删到只剩证明标题的内容，或拆页，多的放附录；不缩字号」 |
| AI 编数据、编客户、编市场规模；数字没有出处，会上被问倒 | 「只使用我提供的数字；没提供的写【占位：…】，不要估计，不要写『约』。每个数字所在的页底写来源和时间」 |
| 听了半天不知道要我们做什么 | 「最后一页正文是 the ask：要听众做什么决定、给多少、什么时候」 |
| 上来先讲公司历史 | 「第一页正文就是结论或冲突；公司背景放附录，除非听众不认识我们」 |
| 图表类型随便选 | 「趋势用折线，比大小用柱状，占比不超过 5 项才用饼图；每张图标题写它要证明什么」 |
| 视觉描述全是「大气、高级、简洁」 | 「浅底深字，一个强调色 <色值或品牌色>，一页一张图，字号大，留白多」 |
| 页数不对时长 | 「讲 10 分钟，正文 6 页，不含封面和附录」 |
| 预测数字没有前提 | 「每个预测页写出 2–3 条假设；没有假设的数字不放」 |
| 自己读的 deck 做成了只有大字的演讲稿 | 「这份是发出去读的：每页可以有一句解释，图表带脚注和数据来源」 |
| 演讲备注写成念稿，书面腔 | 「备注用口语，每页 2–4 句，一句只说一件事，标预计用时」 |
| 一次让 AI 生成 30 页，后半段空洞 | 「分两步：先大纲，我确认后再每 3–5 页一批展开」 |
| 改一页，别的页也被动了 | 「先改结构（顺序、增删页），再改单页；每次写明只改第几页、哪些内容保持原样」 |
| 空洞的通用稿，读起来像谁都能用 | 「按我附的资料写，不是按主题泛泛写。资料没覆盖到的页标『待补』」 |

## 6. 工具差异

> 能力会变，以官方文档为准。下面是写法上的差异。

- **一句话生成整份 deck 的工具**：Gamma 官方指南的做法是三个入口各有用处：从一句话生成（还没有材料时）、粘贴文字（已有笔记或大纲）、导入文件（Word、PDF、表格、旧 PPT、网页）。它建议 prompt 写清目标、听众、内容、语气、版式五项，页数和每页要点数写成数字，并附上真材料；生成后先用内置的助手调整整份的结构（顺序、增删页、语气），再改单页，每次限定「只改第 6 页」这类范围；第一版不会是成品。要求它「不要自己添加数据」。
- **聊天 AI（Claude、ChatGPT 等）**：擅长出大纲、标题、每页文案和演讲备注，不一定直接出 .pptx。能否出文件取决于产品，以官方说明为准。可以让它按 B 模板逐页输出，再粘进你用的工具。
- **PowerPoint 里的 Copilot**：官方页面说明，可以用文字描述、或从一份 Word 文档生成；先选组织的模板和品牌设置，它会沿用主题和版式；它可能追问听众、长度、模板和配图，回答它比让它自己猜更准。Word 文档里把标题、小节用「样式」排好，它更容易按结构分页；文件大小等限制以官方为准。页面没有细讲怎么写 prompt，所以大纲和约束仍要自己写清。Google Slides 里的 AI 助手能做什么、读什么文件，以官方说明为准。
- **长资料**：把你的原始材料（数据表、会议纪要、旧 deck）放在 prompt 前面，把「要做什么」放在后面。
- **多语言 deck**：先定一种语言写完，再翻译；数字和专有名词不译。
- **图表**：多数工具能画图表，但数字需要你给；让 AI 自己填数字的图表不可信。

## 7. 示例

### 示例 1

**随手版**：「帮我做个融资路演的 PPT，我们是做宠物食品的」

**升级版**（写给聊天 AI，中文；先出大纲）：

```
我要做一份融资路演 deck，公司做宠物食品。
听众：【请问我：是哪类投资人？早期还是后期？对宠物行业熟不熟？】
他们要做的决定：【请问我：是约下一次会面，还是直接投？】
一句话主张：【我还没想好；请先根据我下面给的材料提炼一句，让我确认】
时长与形式：【请问我：现场讲几分钟，还是发邮件给投资人自己读？】
故事线：金字塔原理，结论先行。
材料：
<这里贴我的资料：产品介绍、数据、团队、融资计划。没有的我会写「暂无」>

步骤一，先只给大纲：
- 每页一行，标题写成结论句，不写话题词。
- 按这个顺序列：问题 / 我们的方案 / 产品 / 市场 / 增长或验证数据 / 商业模式 / 团队 / 融资需求与用途（the ask）。没有材料支撑的页，也保留，标记「待补」。
- 每页末尾用括号标出需要我提供的东西。
步骤二，我确认大纲后，再每 3–5 页一批展开。

规则：
- 每页一个信息，正文最多 3 条，每条一行。
- 营收、增长率、用户数、市场规模、竞品数据、客户名、估值、融资额、团队成员，凡是我没给的，一律写【占位：…】。不要估计，不要写「约」或「预计」。
- 任何预测数字旁边写出假设条件。
```

**改了什么**：
- 听众、决定、时长全部留成问题：投资人是谁、要他们做什么，决定整份 deck 的重心，只有用户知道。
- 选了金字塔原理：路演要的是先给结论、再给证据，投资人没耐心等故事铺完。
- 分两步，先大纲：一次生成整份容易整份跑偏；先对标题，改起来最便宜。
- 把「编数字」点名禁止：融资 deck 里最危险的就是看起来像真的假数据，市场规模、增长率、客户名一律占位。
- 每页只一个信息、标题写成结论句：投资人常常只扫标题，标题要能独立讲完故事。
- 没给的页保留结构并标「待补」：用户看到缺什么，比拿到一份看似完整的假稿有用。

### 示例 2

**随手版**：「Make a deck to convince my manager to approve a new analytics tool. Use Claude.」

**升级版**（写给 Claude，英文；输出逐页文案 + 备注）：

```
Task: Draft a slide deck that asks my manager to approve a purchase of a new analytics tool.

<audience>
My manager, [name and role: not given]. [Ask me: how much do they already know about the problem? What worries them most: cost, time to adopt, or risk?]
</audience>
<decision>
Approve [budget amount: not given] for [tool name: not given] for [period: not given].
</decision>
<format>
Presented in a meeting of [minutes: not given]. Body slides: 5 plus a title slide and an appendix. Storyline: SCQA (situation, complication, question, answer), then the ask.
</format>
<materials>
[Paste here: current workflow, the pain, any quotes or numbers, vendor pricing page. If I paste nothing, tell me exactly what you need.]
</materials>

Do this in two steps. Step 1: give me only the slide titles as full-sentence conclusions, one per line, and list what I must provide for each slide. Wait for my confirmation. Step 2: write each slide in this shape:
Title (a claim) / up to 3 bullets, one line each / evidence (chart type and which of my numbers, or a [placeholder: ...]) / speaker notes (2-4 spoken sentences, with an estimated time).

Rules:
- Use only the numbers and facts I give you. Anything else becomes a [placeholder: ...]. Do not estimate savings, adoption rates, or ROI, and do not invent vendor features or customer names.
- The appendix holds: data sources and definitions, assumptions behind any estimate, alternatives I considered, likely questions with short answers.
- The last body slide is the ask: what I need approved, the cost, the timeline, and the first step after approval.
```

**改了什么**：
- 把「说服老板」拆成可检查的东西：对谁、要批什么、多少钱、多久。这四样用户没给，就留成方括号，不让 AI 替他编预算。
- 用 XML 标签把听众、决定、格式、材料分开，材料放在指令前面：Claude 读标签清楚，混在一段话里容易漏。
- 禁止估算节省金额和 ROI：说服老板最常见的造假就是「预计节省 30%」。没有数据就占位，等用户补。
- 加了 ask 页和附录：老板最先问的是「要我做什么、多少钱」和「你凭什么这么说」，前者放正文，后者放附录。
- 分两步：先对标题，再展开；也给了备注，因为是现场讲。

## 8. 怎么验

- 只读所有标题，能不能复述出整份 deck 的论证和要求。读不通就改标题。
- 每个数字都能指到用户给的来源；找不到来源的数字，要么删，要么改成【占位】。
- 抽三页看：是不是一页一个信息、正文不超过 3 条。
- 最后一页正文明确写了要听众做什么、什么时候。
- 照时长算：页数 × 1–2 分钟，和你要讲的时间对得上。
- 没有凭空多出的客户名、团队成员、市场规模、预测。

## 参考

- [Anthropic：Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)：长资料放前面、问题放后面；用 XML 标签分隔指令、材料、示例；说清要什么而不是不要什么。
- [OpenAI：Prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering)：把 prompt 分成身份、指令、示例、上下文几块，用 Markdown 标题和 XML 标签分隔。
- [Google：Gemini prompting strategies](https://aistudio.google.com/docs/prompting-strategies)：提供材料并要求只依据材料作答；限制长度和格式；长输入问题放最后。
- [Microsoft：Create a new presentation with Copilot in PowerPoint](https://support.microsoft.com/office/create-a-new-presentation-with-copilot-in-powerpoint-3222ee03-f5a4-4d27-8642-9c387ab4854d)：可从提示或 Word 文档生成；沿用组织模板和品牌设置；会追问听众、长度；Word 里用标题样式有助于分页。
- [Gamma：The Ultimate Guide to AI Presentation Prompts](https://gamma.app/explore/content/guides/the-ultimate-guide-to-ai-presentation-prompts-how-to-get-better-slides-from-gamma)：目标、听众、内容、语气、版式五项；Generate / Paste / Import 三种入口；先调结构再调单页；用数字限定页数和要点数。
- [ocor.ai：Consulting slide standards](https://ocor.ai/blog/consulting-slide-standards)：咨询行业的做法（行业博客，不是正式标准）：结论句标题、一页一个信息、金字塔结构、每个数字带来源脚注、先写只有标题的骨架（ghost deck）、不缩字号硬塞。
