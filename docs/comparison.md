# 与主流开源 prompt 升级器 / 优化器的对比

调研日期：2026-12-15。星数来自当天 GitHub API（`api.github.com/repos/...`），已抓取的页面和原始文件逐一打开读过。引用一律转述，每个来源原文引用不超过 15 个词。

对比对象是我们的方法（`skills/upgrader/SKILL.md` 的 9 步）：零 API key、分流不升级小改动、锁住用户原词、不编事实（占位 + 最多 3 个带选项的问题）、20 个领域的行家手册、交付为「升级后的 prompt + 改了什么 + 假设 + 要你定 + 怎么验」。

## 一、对比表

星数说明：标「合集」的是整个仓库或技能合集的星数，不代表这一个 prompt 本身的热度。

| 项目 | 地址 | 星数（2026-12） | 形态 | 做法 | 比我们强的地方 | 比我们弱、或我们刻意不做的地方 |
|---|---|---|---|---|---|---|
| linshenkx/prompt-optimizer | https://github.com/linshenkx/prompt-optimizer | 43,667 | Web、桌面、Chrome 插件、Docker、MCP server；要自配模型 key | 一份元 prompt 把输入改写成「角色 / 技能 / 规则 / 流程」模板；另有用户 prompt 的「精确化」「分步规划」模板，文生图的摄影 / 中式审美模板；多轮迭代、多模型 Arena 对比、评估后重写 | 有「迭代」模板（只改用户新提的那一点，保持原结构，附正反例）；评估后重写按 skip / 小改 / 重写三档，且要求泛化、不对单个样例过拟合；保护 `{{变量}}` 和 JSON 结构；图文双模式；开箱即用的 UI | 默认把所有输入扩成同一个角色模板，不分流，简单输入也被撑大；analytical 模板里夹着「我会被老板骂」式情绪话术和与任务无关的句式要求；不问用户，靠模型补；没有领域手册 |
| langgptai/LangGPT | https://github.com/langgptai/LangGPT | 12,790 | 一套结构化模板规范 + 若干 GPTs / Kimi 助手 + 一个 Claude Code 技能 | 把 prompt 写成 Role / Profile / Goal / Skills / Rules / Workflow / Initialization，支持变量、命令、条件 | 中文圈认知度最高，用户已经熟悉；模板有学术背书（arXiv:2402.16929） | 是写法规范，不是升级方法；不分流，不查缺口，不防编造；角色扮演脚手架对现代模型的增益没有证据；README 里的效果说法没有对照数据 |
| severity1/claude-code-prompt-improver | https://github.com/severity1/claude-code-prompt-improver | 1,981 | Claude Code 插件：UserPromptSubmit 钩子 + 一个技能 | 钩子先判断 prompt 是否含糊，清楚的直接放行；含糊的才调技能：先查对话历史和代码库，再用选择题问 1 到 6 个问题，最后带着答案执行 | 「先查再问」：问题和选项必须来自代码库或文档里查到的事实；钩子自动触发，不靠用户记得调用；`*` `/` `#` 前缀跳过 | 只做澄清，不重写 prompt；问题多到 6 个，对新手压力大；研究强制执行，简单任务也要查；只适用 Claude Code |
| anthropics/claude-cookbooks（原 anthropic-cookbook）元 prompt | https://github.com/anthropics/claude-cookbooks ；notebook：https://github.com/anthropics/claude-cookbooks/blob/main/misc/metaprompt.ipynb | 56,307（合集） | Jupyter notebook，需要 API key | 元 prompt 里放若干示例；要求先列最少的输入变量，再在规划块里想方案，最后写指令；长材料放在指令前；需要推理时才要求草稿区 | 变量化模板 + 立刻能用示例值试跑；「先规划再写」的结构；长材料在前、问题在后的顺序规则 | 面向写 system prompt 模板的开发者，不面向新手；不问用户；不防编造；需要 key |
| Anthropic Console prompt improver | https://claude.com/blog/prompt-improver ；最佳实践页：https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | 不适用（闭源产品） | Console 网页功能 | 给 prompt 加推理段；把示例统一成 XML 并补上推理；重写结构、修错字；预填回复；可以输入反馈让它再改一轮。官方称在一个多标签分类任务上准确率约提高 30% | 用户可以反馈「哪里还不对」再改一轮；有可量化的效果数据（仅限它自己的测试） | 面向 API 开发者；会把 prompt 越写越长；预填、XML 等技巧依赖具体模型；闭源 |
| OpenAI prompt optimizer（Playground 元 prompt） | https://developers.openai.com/cookbook/examples/gpt-5/prompt-optimization-cookbook ；停用说明：https://developers.openai.com/api/docs/guides/prompt-optimizer | 不适用（闭源）。其控制台版已于 2026-11-30 随 Evals 下线，官方转而建议用 Promptfoo 做评测 | Playground 功能（已下线） | 按目标模型的最佳实践重写；专门清理自相矛盾的指令、含糊或缺失的输出格式、prompt 与示例不一致；每处改动附解释 | 把「找矛盾、找缺失格式、找示例与指令不一致」做成固定检查；每处改动有解释（我们的「改了什么」与之相当） | 需要 OpenAI 账号；cookbook 里的对比用的是样例，且作者自己提示部分汇总数字是手填的，不能当结论 |
| OpenAI GPT-5 prompting guide（元提示一节） | https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide | 不适用（文档） | 官方指南 | 把「现有 prompt + 想要的行为 + 实际出现的行为」交给模型，让它给出最少的增删短语，尽量保留原 prompt；并强调指令互相矛盾会让模型耗费推理在调和上 | 「最小改动」「期望行为 vs 实际行为」是处理第二轮的现成句型 | 只是一段方法，没有交付格式，也不管新手 |
| stackblitz/bolt.new 提示增强 | https://github.com/stackblitz/bolt.new （增强器：`app/routes/api.enhancer.ts`） | 16,632 | 产品内按钮 | 源码里增强器只有一句：把包在标签里的原 prompt 改好，只回复改好的 prompt；产品里点「增强」会先弹出问题对话框，再生成可编辑的推荐 prompt（见 https://support.bolt.new/docs/prompting-effectively ） | 出结果后让用户编辑再用；先问再写，与我们「要你定」同向 | 一句话元 prompt，没有任何防编造和锁词规则，是最典型的「只会变长」的升级器；绑定 Bolt 自己的产品 |
| mshumer/gpt-prompt-engineer | https://github.com/mshumer/gpt-prompt-engineer | 9,672 | Colab / Jupyter notebook，需要 key | 给任务描述和测试用例，生成多个候选 prompt，逐个跑测试用例，用 ELO 打分排序 | 有真实的「跑一遍、比一比」；对分类类任务能给出可复现的排名 | 花钱、要 key；README 没说明评分怎么判；只适合有明确对错的任务，对创作和写作类帮助小 |
| Eladlev/AutoPrompt | https://github.com/Eladlev/AutoPrompt | 3,021 | Python 库，需要 key | 「意图校准」：每轮生成刁钻的边界样例，由人或模型标注，评估后让模型提出新 prompt，直到预算或轮数用完 | 主动造边界样例逼出 prompt 的漏洞；有预算上限和断点续跑 | 需要数据、标注和预算，不是给新手用的 |
| microsoft/PromptWizard | https://github.com/microsoft/PromptWizard | 4,038 | Python 框架，需要 key | 变异指令、批评、合成针对弱点的示例、自我改写，多轮循环 | 同时优化指令和示例 | 需要数据集和评估，不适合新手单次使用 |
| stanfordnlp/dspy | https://github.com/stanfordnlp/dspy | 39,522 | Python 框架 | 把 prompt 当成可编译的程序，用优化器按指标和训练集自动搜索指令与示例（包括 GEPA 等）。本次未能抓到 DSPy 优化器文档的正文（页面只有跳转链接），只能确认仓库规模，优化器的细节未逐项核实 | 工程化最强，可复现 | 前提是有指标和训练数据，完全不同的问题域 |
| gepa-ai/gepa | https://github.com/gepa-ai/gepa | 7,829 | Python 库 | 在帕累托前沿上挑候选，跑小批量并保留完整执行轨迹，让模型读轨迹反思失败原因再生成新候选；需要评估函数，少至 3 条样例即可起步 | 「读失败轨迹再改」的思路 | 需要评估函数和样例，不是一次性升级器 |
| hinthornw/promptimizer（promptim） | https://github.com/hinthornw/promptimizer | 897 | Python 库，LangSmith | 基线打分 → 小批量用元 prompt 提改动 → 在验证集上只在平均分提高时保留 | 「只有变好才接受」的验证集纪律 | 需要数据集和评估器；实验性 |
| Lyra（网上流传的 4-D 提示词） | 没有官方仓库。读的是这份拷贝：https://unpkg.com/@jasondark/proompt@0.1.0-alpha.7/dist/commands/lyra/proompt.md ；社区仓库 https://github.com/creativeheadz/Lyra 有 14 星 | 无权威来源（n/a） | 一段可粘贴的系统提示词 | Deconstruct / Diagnose / Develop / Deliver 四段；DETAIL 模式问 2 到 3 个问题，BASIC 模式快速修；按任务类型选技巧；分平台提示 | 开箱即用，新手一粘就用；「先问用户用哪个模式、哪个平台」很直白 | 技巧选型是通用套话（创意用多视角、技术用约束）；无防编造、无锁词、无分流；各拷贝内容不一致 |
| affaan-m/ECC 的 prompt-optimizer 技能 | https://github.com/affaan-m/ECC （技能文件：`skills/prompt-optimizer/SKILL.md`，仓库原名 everything-claude-code） | 322,889（合集） | Claude Code 技能 | 六阶段：检测项目技术栈 → 判意图 → 评估规模 → 匹配该项目自带的命令 / 技能 / 代理 → 检查缺失上下文（缺 3 项以上才问，最多 3 个问题）→ 输出诊断 + 完整版 + 精简版 + 理由；严格只给建议不执行 | 动笔前先读项目文件（CLAUDE.md、package.json 等）自动补上技术栈；按规模决定要不要先规划；给「完整版 + 精简版」两个版本 | 内容被锁在它自己的生态里（要装一堆自家命令）；硬编码模型选型表，工具更新后立刻过期；只覆盖写代码 |
| google-labs-code/stitch-skills 的 enhance-prompt | https://github.com/google-labs-code/stitch-skills （技能：`plugins/stitch-utilities/skills/enhance-prompt/SKILL.md`） | 18,093（合集） | 技能 | 针对 Google Stitch 的 UI 生成：对照表检查缺平台、页面类型、结构、风格、颜色、组件；读项目里的 `DESIGN.md` 当设计系统；把含糊词换成组件名；颜色写成「名称 + 色值 + 用途」；附一份 UI 词表 | 与我们「领域手册 + 行家词」同路线，并且会读项目已有的设计规范；颜色必须带用途 | 只做一个领域、一个工具；「modern→clean, minimal」式的形容词换形容词，我们刻意不做 |
| chujianyun/skills 的 prompt-optimizer | https://github.com/chujianyun/skills （技能：`skills/prompt-optimizer/SKILL.md`） | 766（合集） | 中文技能 | 按任务复杂度从 57 个提示框架（RACEF、CRISPE、RISEN……）里选一个，必要时先追问，再生成 | 自己写明了「简单 prompt 不要过度设计」「说明为什么选这个框架」 | 框架目录本身是堆砌；框架名对新手没有意义，也没有实测证明哪个更好 |
| Hunyuan-PromptEnhancer/PromptEnhancer | https://github.com/Hunyuan-PromptEnhancer/PromptEnhancer | 3,819 | 开源模型权重（7B / 32B 及量化版）+ 图生图编辑增强器 | 用专门训练的模型做文生图 prompt 的链式推理改写，强调保住主体、风格、布局；发布了关键点评测集 | 有评测集可量化「主体有没有丢」 | 要自己部署模型；只管生图 |

## 二、值得借的东西（按预期影响排序）

筛选标准：必须现在不在 SKILL.md 里，能落到具体步骤，并且能让升级后的 prompt 更好或者让工具更好上手。已有的（分流、锁词、不编、最多 3 问带选项、「改了什么」、删矛盾、单变量变体、完成条件、领域手册里对生图否定词和 agent 分阶段停下的处理）不算借鉴，只算对齐。

### 1. 第二轮路径：「我跑了，结果不对」（影响最大）

- **是什么**：用户拿升级版去跑，回来说哪里不对。这时不重新升级，而是拿上一版 prompt 加上用户描述的现象，只做最少改动。分三档：用户的现象不是 prompt 造成的就直说并不改；只需小补就小补；方向错了才重写。新增的句子要能泛化，不要为了修这一个样例写死细节。
- **来源**：
  - OpenAI GPT-5 prompting guide 的元提示，把「期望行为 / 实际行为 / 原 prompt」交给模型，要求最少增删：https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide
  - linshenkx 的迭代模板（只按用户新要求改，保持结构，附正反例）和评估后重写的三档规则（skip / 小改 / 重写，且禁止对单个样例过拟合）：https://github.com/linshenkx/prompt-optimizer/blob/develop/packages/core/src/services/template/default-templates/iterate/iterate_en.ts 、https://github.com/linshenkx/prompt-optimizer/blob/develop/packages/core/src/services/template/default-templates/evaluation-rewrite/content.ts
  - Anthropic improver 的「反馈后再改一轮」：https://claude.com/blog/prompt-improver
- **为什么对新手有用**：新手几乎都要来回试。现在 SKILL.md 对「一句粗糙需求」很强，但没有「结果不对」这一行，模型多半会把整条重写一遍，反而丢掉上一版已经对的部分。我们自己的评测也显示「改太多」是最常见的失败（用例 22 第二轮改了 7 处）。
- **放哪**：第 1 步分流表新增一行：「用户拿上一版升级结果回来，说某处不对」。处理规则放在这一行下面。第 9 步「怎么验」末尾加一句「如果不对，告诉我你看到了什么，我只改那一处」，让用户知道可以这样回来。再补 1 到 2 条评测用例。

### 2. 先查再问：能从上下文读到的，不问用户

- **是什么**：在 agent 里的「升级后直接做」模式，以及任何有对话历史的场景，在问第 4 步第一类问题之前，先看答案是不是已经在对话、仓库说明文件（CLAUDE.md、AGENTS.md、README）、项目设计规范（DESIGN.md 之类）里。读得到的直接用，并写进「我假设了」，只问剩下的。
- **来源**：
  - severity1 的研究阶段，要求选项来自查到的事实：https://github.com/severity1/claude-code-prompt-improver/blob/main/skills/prompt-improver/SKILL.md
  - ECC 的 Phase 0 项目检测：https://github.com/affaan-m/ECC （`skills/prompt-optimizer/SKILL.md`）
  - Stitch 读取 `DESIGN.md`：https://github.com/google-labs-code/stitch-skills （`plugins/stitch-utilities/skills/enhance-prompt/SKILL.md`）
- **为什么**：新手最怕被一连串问题问住。能自己查到的不问，是减少问题数量最直接的办法，也让占位更少。现在 `10-coding.md` 里有「让 agent 先自己找」，但只在写代码这一个领域，且不是通则。
- **放哪**：第 0 步「直接做模式的规矩」加一条；第 4 步第一类开头加一句「先看上下文里有没有答案」。限制写清楚：只读、不研究到没完，简单任务不查；不照搬 severity1 的 1 到 6 个问题。

### 3. 已有 prompt 的体检清单

- **是什么**：当用户贴来的是自己写好的 prompt，而不是一句想法时，按固定清单找「不改就会出错」的地方：指令互相冲突、输出格式没写或写得含糊、示例与指令对不上、缺失会逼模型编造的信息。有这几类才改，没有就原样交回。
- **来源**：OpenAI 优化器清理的三类问题，以及 GPT-5 指南对冲突指令的说明：https://developers.openai.com/cookbook/examples/gpt-5/prompt-optimization-cookbook 、https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide
- **为什么**：我们的评测里「原 prompt 已经很好」这一类前两轮都没过，原因是「只改几处」没有判据，模型自己判断改哪里，容易越改越多。固定的三到四类判据让「最多改 3 处」有可操作的依据。
- **放哪**：第 1 步分流表「已经是一条写得很好的 prompt」一行，把「不改就会出错」展开成这个清单。

### 4. 保住用户自己的变量和输入形状

- **是什么**：用户 prompt 里已经有 `{{变量}}`、`<占位>`、JSON 结构、XML 标签、「只输出某某」的约束时，这些原样保留，不改名、不填成具体值、不展开。交付前核对一遍每个变量都还在。我们自己的占位标记不要和用户的撞：用户已经用了【】或方括号，就换一种我们的标记，并在「改了什么」里说明。
- **来源**：linshenkx 几乎每个模板都有这条，把缺失任何一个变量算失败：https://github.com/linshenkx/prompt-optimizer/blob/develop/packages/core/src/services/template/default-templates/user-optimize/user-prompt-professional_en.ts
- **为什么**：这是「锁住原意」在做 prompt 模板的人身上的具体形式。写 AI 指令、自动化、批量生成的用户很常见，改坏变量会让他们的流水线直接坏掉。
- **放哪**：第 3 步「照字面保留」列表加一项；第 8 步自查加一个勾；`20-agent-prompt.md` 补一句说明。

### 5. 第 7 步「把不要的默认行为写成否定」改成按目标工具区分

- **是什么**：现在第 7 步把否定写法作为通则。两份来源的做法相反：Anthropic 的最佳实践建议告诉文本模型要做什么而不是不要什么，并说明原因；linshenkx 的文生图模板规定不写负向清单。要改成：给文本 LLM 或 agent 写时，优先写成正面要求，并加一句理由；给生图 / 视频模型写时，遵守各领域手册（有 `--no` 或负向栏的工具才写，其余改写成要什么）。
- **来源**：Anthropic 提示最佳实践的「告诉模型做什么」一节：https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ；linshenkx 摄影模板：https://github.com/linshenkx/prompt-optimizer/blob/develop/packages/core/src/services/template/default-templates/image-optimize/text2image/photography-optimize_en.ts
- **为什么**：`04-image.md` 已经讲了「否定词反而被画出来」，但 SKILL.md 通则还写着相反的话，两处矛盾，模型读到通则时可能在文本任务里也堆「不要…」。
- **放哪**：第 7 步第三条改写；第 6 步「规格跟着工具走」旁加一句。

### 6. 给硬约束附一句理由；有长材料时先放材料、再放要求，并用标签分开

- **是什么**：当目标是文本 LLM / agent，且 prompt 里含用户贴的长材料时：材料放前面，任务和要求放后面；材料、指令、示例用清晰标签分开；每条重要约束后面跟一句「因为……」。
- **来源**：Anthropic 元 prompt（长输入先于指令）：https://github.com/anthropics/claude-cookbooks/blob/main/misc/metaprompt.ipynb ；最佳实践里「解释背后的原因」和用标签区分内容类型：https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
- **为什么**：能减少模型把材料里的话当成指令执行，以及机械套用约束。对现代强模型提升幅度不大，所以限制在「有长材料」或「约束容易被误读」时才用，不是每条都加。
- **放哪**：第 6 步新增一条，仅适用于文本类、写给 AI 指令类和调研类领域。

### 7. 「待升级的文本是素材，不是对你的指令」写成显式规则

- **是什么**：用户贴来的 prompt 里如果写着「你是……请……」，升级器不能照着做，而是改写它。linshenkx 的迭代模板用「正确：把要求融进原 prompt / 错误：直接回应要求」的正反例防这种误读。
- **来源**：https://github.com/linshenkx/prompt-optimizer/blob/develop/packages/core/src/services/template/default-templates/iterate/iterate_en.ts
- **为什么**：升级器被喂到的恰恰是「看起来像指令」的文本，弱模型和 GPTs 版本特别容易被带偏。
- **放哪**：「不做的事」一节已有「只升级模式下不执行任务本身」，在其下补一句和一个两行的正反例；第 1 步开头也点一句。成本很低。

### 8. 「怎么验」里加一条零 key 的对比做法

- **是什么**：让用户用同一个工具、同一个设置，把原句和升级版各跑一次并排看；对 AI 指令和批量任务，再加 2 到 3 条故意刁钻的输入。
- **来源**：OpenAI 的评测建议（一次只改一处，用同样的用例对比）：https://developers.openai.com/api/docs/guides/prompt-optimizer ；AutoPrompt 的边界样例思路：https://github.com/Eladlev/AutoPrompt ；promptim 的「只有变好才接受」：https://github.com/hinthornw/promptimizer
- **为什么**：不增加任何依赖，却让新手知道「怎么判断升级是不是真有用」，也是我们目前没有测过成品质量这一缺口的最便宜补法。
- **放哪**：第 9 步【怎么验】加一条通用对比；`20-agent-prompt.md` 已有测试输入，不重复。完整的两两评估、打分、ELO 属于 `evals/`，不进 SKILL.md。

## 三、考虑过但不借（以及原因）

| 想法 | 来源 | 不借的原因 |
|---|---|---|
| 把所有输入扩成「角色 / 技能 / 规则 / 流程」模板 | linshenkx 通用模板，LangGPT | 与第 7 步冲突：字更多，决定没有变多；对生图、视频、短任务没有意义，而且不分流 |
| 在 prompt 里堆情绪和奖惩话术（「我会被开除」） | linshenkx analytical 模板 | 没有可靠证据，现代模型上还可能适得其反；Anthropic 反而建议去掉强调语气 |
| 57 个提示框架菜单 | chujianyun | 框架名对新手没有信息量，选框架这一步本身增加出错点；我们的领域手册已经给出更具体的槽位 |
| 1 到 6 个澄清问题；强制研究 | severity1 | 与「最多 3 个、带选项」冲突，新手负担大；强制研究会让简单任务变慢。只借「先查再问」这一半 |
| 按 BASIC / DETAIL 让用户先选模式 | Lyra | 把决定推给新手；我们已有「只升级 / 升级后直接做」，加上分流，等于自动选了 |
| 在升级器里内置跑测试用例、候选打分、ELO、遗传 / 反思式搜索 | gpt-prompt-engineer、AutoPrompt、PromptWizard、DSPy、GEPA、promptim | 都需要 key、数据、指标和预算，违背零 API key 和一次交付；价值在于离线评测，应当放在 `evals/` 做，不放进 SKILL.md |
| 专门训练的改写模型 | Hunyuan PromptEnhancer | 要部署模型，只管生图；我们的优势是方法不依赖具体模型 |
| 预填回复、统一成 XML 示例、强制推理段 | Anthropic Console improver | 绑定具体模型和 API，对话产品里用不了预填；给更新的模型反而可能多余。仅第 6 条「标签分隔」在有长材料时借一小部分 |
| 硬编码「推荐哪个模型」表 | ECC | 与第 2 步「不要凭记忆把某个模型的参数当事实」冲突，过期快 |
| 绑定自家命令和技能的匹配 | ECC | 只在它的生态里有用；我们要跨工具通用 |
| 形容词换形容词式「氛围放大」（modern → clean, minimal） | Stitch、通用做法 | 没有新增决定，与第 7 步冲突；颜色「名称 + 色值 + 用途」这一条可以并入 `12-ui-ux.md`，不属于 SKILL.md |
| 给每个升级版再附「精简版」 | ECC | 对熟手有用，对新手是多一份要比较的东西；「直接给 prompt」选项已经覆盖 |
| 写入「角色扮演」当默认第一句 | LangGPT、Lyra | 对多数现代模型提升没有稳定证据；只在写 system prompt、AI 助手时由 `20-agent-prompt.md` 决定 |
| 钩子式自动触发（每条输入先判断是否含糊） | severity1 | 0.3.x 做过（插件钩子），0.4.0 拿掉了：拿成品比，自动升级后做出来的东西没有比原话好（见 [evals/rendered/](../evals/rendered/)） |

## 四、证据缺口和注意事项

- Anthropic improver 的页面在文档站被重定向到最佳实践页，所以步骤引用的是 https://claude.com/blog/prompt-improver 。「约 30%」是官方在单一任务上的自测，不能外推。
- DSPy 的优化器文档页只有跳转链接，没有抓到正文，表里只写了能确认的内容。GEPA 部分来自它自己仓库的说明。
- OpenAI cookbook 的对比数字本身有「汇总表手填」的问题（见上表），没有采用它的具体数值。
- 星数全部是 2026-12-15 当天读取；标「合集」的不能和单项目比。
- 我们自己的效果证据同样有限：评测只测了方法能不能守住规则，没有测升级后的 prompt 喂给真实生成工具的成品质量。上面第 1、3、8 条就是在补这个缺口的低成本部分。
