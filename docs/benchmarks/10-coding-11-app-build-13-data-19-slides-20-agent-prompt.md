# 基准对照：写代码、做 App、数据、方案 PPT、给 AI 写指令

对照日期：2026-12-15。下面只写实际打开读过的页面。官方页面都按「用自己的话概括技术」处理，不抄原文；泄露类 prompt 合集只看写法思路，不引用原文，真伪和时效不保证。

没打开、因此没有采用的来源：DeepSeek 提示库（页面 404，只看到第三方转述）、Julius 社区指南（跳转到 Slack 邀请页）、OpenAI《A practical guide to building agents》PDF（读不出文本）、managementconsulted.com 的咨询 deck 文章（403）。所以中文生态这一块（DeepSeek 提示库）这次没有补上；Kimi 官方的提示词最佳实践页（https://platform.kimi.com/docs/guide/prompt-best-practice）打开了，但内容与已有的通用做法一致（说清细节、分隔符、给参考文本、拆任务、少量示例），没有新增改动。

## 10-coding 现有代码库里改代码

对照的基准：
- Claude Code Best practices，https://code.claude.com/docs/en/best-practices ：官方；核心是「给它一个能跑出通过 / 失败的检查」，并把检查分成 prompt 内、目标条件、Stop hook 三档；CLAUDE.md 只放读代码读不出来的东西；两次纠正没用就清空重来。
- Anthropic Prompting best practices，https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ：官方；有专门段落讲「说建议只会得到建议」「过度设计」「为过测试硬编码」「先读再答」「破坏性操作先确认」「长任务用进度文件和 git」。
- OpenAI Codex Prompting Guide，https://developers.openai.com/cookbook/examples/gpt-5/codex_prompting_guide ：官方；端到端做完、合理假设、没进展就停下总结、不还原不是自己做的改动、先读够再改。
- OpenAI GPT-5 Prompting Guide，https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide ：官方；用「少探索 / 多坚持」控制 agent 积极程度、Cursor 的使用经验。（对「自主程度」槽的设计有帮助，手册正文没有单独引用。）

改了什么、为什么：
- 加「自主程度」槽，模板 B 里「一律先等我点头」改成按改动大小分：各家基准对这件事方向相反（Codex、Cursor 倾向做完再汇报；先计划等确认只在大改动或高风险时才值得），固定写死会和「直接做」模式冲突。
- 「风险动作」补上「不可逆、别人也看得到」，并说明本地可撤销操作不用问。
- 常见坑新增或并入 6 类：只给建议不动手、为过测试写死、顺手多做、原地打转（两次没修好就停）、用破坏性办法绕过阻碍、没读就断言。原因：这些都是官方文档明确点名的 agent 失败模式。
- 工具差异：原来「agent 默认做最小的事」说得太绝对，改成「因工具和模型而异」；补上检查三档（以官方为准）和 CLAUDE.md 该放什么；补长任务用文件和 git 留状态。
- 为控制篇幅：删掉用处小的行家词（feature flag、副作用）和「性能凭感觉优化」一条坑（§3D 模板已写）；库选型那条并进「一次改太多」；坑的行数合并到 14 行。

## 11-app-build 从零做 App / 网站 / 小工具

对照的基准：
- Lovable 提示指南，https://docs.lovable.dev/prompting/prompting-one ；调试指南，https://docs.lovable.dev/prompting/prompting-debugging ；安全，https://docs.lovable.dev/features/security ：官方；先规划、按组件做、真实文案、一次一件事、用版本历史退回；出错先试一两次，再切计划模式查根因；上线前自己查行级权限和密钥。
- Replit Effective prompting，https://docs.replit.com/tutorials/effective-prompting ：官方；分阶段、检查点回滚、计划模式、报错给全信息、用正面写法。
- Vercel How to prompt v0，https://vercel.com/blog/how-to-prompt-v0 ：官方博客；surface / 使用场景 / 约束三块，手机优先要明说，小视觉改动用设计模式。
- Anthropic Prompting best practices，https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices （前端设计一节）：官方；没有指引时容易交出千篇一律的界面。
- OpenAI GPT-5 Prompting Guide，https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide （零到一应用、前端默认技术栈）：官方；看过，但它推荐的技术栈和 Anthropic 对字体的建议互相矛盾（前者列了 Inter，后者点名要避开），所以没把任何具体技术栈或字体写进手册。

改了什么、为什么：
- 新增槽「出错时怎么办」和对应的坑：Lovable、Replit 官方都把「出错后别一遍遍重试」当成核心经验，原手册只有「改一处别处坏了」。
- 新增「上线前没查数据访问规则和密钥」的坑，和 §8 的上线前检查：原手册的「安全底线」只在 prompt 里写，没有上线前人工核对这一步；Lovable 官方也明说自动检查不能保证安全。
- 视觉方向的默认值去掉「系统字体」，改成让用户定字体气质，并点出「模板脸」：Anthropic 文档提醒默认值会导致千篇一律。
- 工具差异拆出 Lovable、Replit Agent、v0 各一条，补计划模式、检查点、手机优先要明说；编程 agent 一条补「有浏览器工具就让它自己打开看」。

## 13-data 数据分析、表格与图表

对照的基准：
- Microsoft Copilot in Excel tips，https://support.microsoft.com/en-us/excel/copilot/copilot-in-excel-tips ：官方；具体、点名列、先宽后细；直接改工作簿，可撤销、看历史、先关自动保存试。
- Anthropic Claude for Excel，https://claude.com/docs/office-agents/excel ：官方；单元格级出处、改假设时保持公式关系、先用可信副本、已知限制（数据表、宏）、外来文件的注入风险、不建议未经核对用于审计级计算。
- OpenAI Data analysis with ChatGPT，https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt ：官方；能读哪些文件、大文件可能读不全、先看代码和假设、图类型要写明、分析环境不联网、不要从扫描图里读精确数字。

这一模块原本已经很扎实（先读后算、口径写死、先报告不删、核对），改动较少：
- 新增槽「改动范围」，「核对」槽加上「每个数字能指到单元格或步骤」：表格内 AI 会直接改文件，原手册没写这个风险。
- 「不能编」加「文件是否可信」：Claude for Excel 官方把外来表格的指令注入列为风险。
- 常见坑新增 2 条（只读了一部分却像读完；工具自己挑图和算法、图片里的数字读错）。
- 工具差异补 Copilot in Excel、Claude for Excel、ChatGPT 三家的官方说明，并写「以官方为准」。
- 没动 §3D 图表规则和示例：基准页面没有与它冲突或更好的内容。Julius 没能打开，所以没有采用它的建议。

## 19-slides 方案与演示文稿

这是五个模块里基准最薄的一个：官方可读的只有 Microsoft 创建页和 Gamma 的提示指南，咨询 deck 标准只读到一篇行业博客（不是正式标准）。

对照的基准：
- Microsoft Create a new presentation with Copilot in PowerPoint，https://support.microsoft.com/office/create-a-new-presentation-with-copilot-in-powerpoint-3222ee03-f5a4-4d27-8642-9c387ab4854d ：官方；文字或 Word 文档生成，沿用组织模板和品牌设置，会追问听众和长度，Word 标题样式有助于分页。
- Gamma The Ultimate Guide to AI Presentation Prompts，https://gamma.app/explore/content/guides/the-ultimate-guide-to-ai-presentation-prompts-how-to-get-better-slides-from-gamma ：官方；目标、听众、内容、语气、版式；Generate / Paste / Import；先调整整份结构再调单页；用数字限定。这是产品方的营销性指南，只借它的流程。
- ocor.ai Consulting slide standards，https://ocor.ai/blog/consulting-slide-standards ：行业博客；结论句标题、一页一个信息、每个数字带来源脚注、ghost deck、不缩字号。其中的具体数字（标题字数、工夫占比）没有采用为标准，只写成「一般不超过两行」。

改了什么、为什么：
- 新增槽「来源与脚注」，常见坑新增 2 条并并入 2 条（缩字号、无出处并入原有条目；改一页动别页、泛泛通用稿新增）：这是咨询做法和手册里「不编数据」原则一致的延伸。
- 视觉方向、action title、ghost deck 各补一句具体规格。
- 工具差异里原来写「官方文档没有细讲怎么写 prompt」，打开页面后发现 Microsoft 的创建页有模板、Word 样式、追问三条具体建议，改写；Gamma 条换成官方指南的三入口和分层调整流程。
- 没有采用：Microsoft 欢迎页（讲的「Organize this presentation」已被官方标明下线）。

## 20-agent-prompt 给 AI 写指令

对照的基准：
- Anthropic Building effective agents，https://www.anthropic.com/engineering/building-effective-agents ：官方；workflow 与 agent 的区别、先用最简单的、停止条件和人工检查点、工具接口要像产品一样设计。
- Anthropic Effective context engineering for AI agents，https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents ：官方；system prompt 要在太死和太空之间，先写最短版本再按失败补；压缩、结构化笔记、子 agent。
- Anthropic Writing effective tools for agents，https://www.anthropic.com/engineering/writing-tools-for-agents ：官方；工具描述像给新人交接、参数名清楚、错误信息可操作、用真实任务评测。
- Anthropic Prompting best practices，https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ：官方；agent 部分（不可逆操作先确认、不因上下文担忧提前收工、子 agent 用多、跨多轮的状态管理）。
- OpenAI GPT-4.1 Prompting Guide，https://developers.openai.com/cookbook/examples/gpt4-1_prompting_guide ：官方；agent 三条提醒、工具定义、长上下文指令位置、冲突指令。
- OpenAI GPT-5 Prompting Guide，https://developers.openai.com/cookbook/examples/gpt-5/gpt-5_prompting_guide ：官方；积极程度的两个调节方向、按工具风险定确认门槛。
- OpenAI GPT-5.1 Prompting Guide，https://developers.openai.com/cookbook/examples/gpt-5/gpt-5-1_prompting_guide ：官方；持续做到完成、计划工具写法、控制啰嗦、用元提示调试 prompt。

改了什么、为什么：
- 新增槽「自主程度与停止条件」，模板 A 加对应小节：原手册只讲转人工，没写 agent 何时可以自己做完、何时必须停、失败几次求助。
- 工具槽加上缺参数先问不编、描述像交接；新增常见坑：什么都做成 agent、没有停止条件、工具重叠、长任务靠对话记忆、子 agent 乱开、规则写得太死或太空。
- 行家词里换掉 temperature 一行，加 workflow vs agent 和停止条件。
- 工具差异：OpenAI 一条补 GPT-5 系列调积极程度的办法；Claude 一条补 agent 相关建议；怎么验补「用元提示调试 prompt」和「评工具」。
- 为控制篇幅删了一条示例后的解释；Agent Skill 的数值限制和规范原样保留。

## 篇幅

按字符数（不是字节）计，对比改前：10-coding +14.1%，11-app-build +13.9%，13-data +11.0%，19-slides +11.8%，20-agent-prompt +15.2%。
