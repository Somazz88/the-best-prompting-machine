# 基准对照：14 写作 / 15 营销 / 16 故事 / 17 调研 / 18 学习

对照日期：2026-12-15。只记录实际打开读过的页面。每条基准只用自己的话概括，没有粘贴原 prompt。
没打开成功的来源（DeepSeek 官方提示库两个路径 404；Sudowrite、NovelAI 文档首页只有目录；FTC 指南页 404；广告法全文站点握手失败）不算基准，也没有用来写任何事实。所以本轮没有中文生态的官方提示库基准，是缺口。

## 14 写作

基准：
- Anthropic 提示词最佳实践（https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices ）：给指令加原因，让模型举一反三；用正向写法控格式；prompt 自己的风格会影响输出风格；长文档先摘原句。
- OpenAI 日常工作提示指南（https://developers.openai.com/cookbook/examples/chatgpt/chatgpt_prompt_guide/chatgpt_prompt_guide ）：一个 prompt 一个成品；失败后先找原因；要求标出不确定的说法和假设；对照清单自查；总结时缺的信息写「未说明」。
- Google Gemini 提示词策略（https://aistudio.google.com/docs/prompting-strategies ）：只依据提供的材料、材料里没有就说没有；上下文放在问题前。

改动：
- 模板 A 输出加「我做的假设」清单：基准都强调让模型把假设摊出来，我们原来只列待补信息。
- 常见坑加「只写不要 X」一行（附原因的写法）：来自 Anthropic 的「给出动机」。
- 工具差异：格式倾向补「你的 prompt 少用列表和加粗，输出也会少」；新增「一次一个成品」，失败后先找原因。
- 怎么验加「让模型对照素材自查」。
- 总体：本模块原本已和基准基本一致，改动小。

## 15 营销

基准：
- Google Ads 响应式搜索广告说明（https://support.google.com/google-ads/answer/7684791 ）：最多 15 标题（30 字符）、4 描述（90 字符），中日韩一字算 2 字符；资产被随机拼装，只有首条标题和首条描述稳定出现；固定位置一般不建议，必须出现的声明才固定；关键词放在同一条标题里。
- Google Ads 编辑与专业要求（https://support.google.com/adspolicy/answer/6021546 ）：大小写、标点、重复、广告文字里不放电话号码等。
- FTC 禁止虚假评价和证言的最终规定新闻稿（https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials ）：编造评价（含 AI 生成）违规。

改动：
- 工具差异：把原来「先问平台当前上限」的泛泛说法换成 Google 搜索广告的具体数字，并指出中文标题约 15 字、描述约 45 字（以官方为准）。
- 新增模板 C（搜索广告）：每条能单独成立、分角度、关键词不拆、只有必须出现的声明固定位置。原来的 3 变体默认不适用这类平台。
- 常见坑：新增拼装式广告读不通、全大写和堆词两行；标题截断一行补上「字数 vs 字符」。
- 行家词：用「拼装式广告」换掉价值不高的「话题标签」一行。
- 不能编：评价一条补 FTC 规定（只说美国，其他地区以当地为准）。
- 《广告法》第九条原有说法未能重新打开核对，保持原样，没有新增。

## 16 故事

基准：
- Sudowrite 故事圣经（https://docs.sudowrite.com/using-sudowrite/1ow1qkGqof9rtcyGnrWUBS/what-is-story-bible/jmWepHcQdJetNrE991fjJC ）：随手想法 → 类型 → 梗概 → 人物 → 世界观 → 大纲 → 分场 → 正文，逐级喂给下一步；场景和正文只会用到被明确提到的人物和设定。
- NovelAI 故事设置（https://docs.novelai.net/en/text/editor/storysettings ）：记忆放长期事实；作者备注更靠近生成位置、影响更强，宜写短句，写接下来该发生什么。
- Anthropic 提示词最佳实践（同上）：正向写法、给原因。

改动：
- 模板 D 从「角色/世界设定」改成「设定集 / 故事圣经」：分步确认、只依据已确认内容、每章附前情提要、写正文时点名当前用到的设定。
- 模板 C（角色扮演）加「当前走向」一两句短指引，对应 Author's Note 的做法。
- 行家词：用「固定设定 vs 当前指引」换掉「第四面墙」一行。
- 常见坑：把「忘了设定」和长篇前后矛盾合并，写出重贴设定和点名的写法。
- 工具差异新增小说写作工具一条。

## 17 调研

基准：
- OpenAI deep research 指南（https://developers.openai.com/api/docs/guides/deep-research ）：按问题大小选做法；依赖最新信息时强制搜索；行内引用与完整来源列表；域名限制、调用次数上限用参数设；公开与私有检索分开。
- OpenAI deep research API 示例（https://developers.openai.com/cookbook/examples/deep_research_api/introduction_to_deep_research_api ）：API 不会反问，先澄清再发；把简短请求改写成完整指令，保留用户细节、未说的维度留开放、不编偏好；来源偏好。
- Gemini Deep Research（https://aistudio.google.com/docs/deep-research ）：先出研究计划，确认或修改后才开始；写明报告结构和读者；点名网址或文件。
- Perplexity 提示指南（https://docs.perplexity.ai/docs/grounded-llm/prompting/prompt-guide ）：问题写具体；列表给数量；允许「没找到」；要求指出相近项；硬限制用参数；网址取自结构化来源而不是模型打字。
- Anthropic 多智能体调研系统（https://www.anthropic.com/engineering/multi-agent-research-system ）：偏好权威来源而非内容农场；子任务说明写清目标、格式、来源、边界；先宽后窄。
- Anthropic 提示词最佳实践的调研一节：成功标准、多来源验证、竞争假设、记录把握程度（原模块已吸收）。

改动：
- 修正过时的参考：原来写「原 deep research 页面已并到 Web search 页」，现在 deep research 指南有独立页面，已替换。
- §2 新增「发给 deep research 之前先补齐」：这类 API 不反问。
- 模板 A：排除内容农场、先宽后窄、先出计划再确认、查不到时列相近项、来源清单分「引用的 / 读过没引的」。
- 常见坑新增 2 行：转载页当依据；查不到只回没有、漏掉相近项。
- 工具差异：重写第一条（按问题大小选做法、强制搜索、参数而非口头限制），新增 Gemini 和 Perplexity 两条，子任务说明补写法。
- 参考由 4 条增为 8 条。

## 18 学习

基准：
- OpenAI study mode（https://openai.com/index/chatgpt-study-mode/ ）：Socratic 提问、提示、自我反思；分块呈现；摸底并按水平调整；小测与反馈；靠系统指令实现，表现可能不一致。
- Khan Academy 的 Khanmigo 七步提示工程（https://blog.khanacademy.org/khan-academys-7-step-approach-to-prompt-engineering-for-khanmigo ）：从理想辅导出发；扎根学习科学；给学习者上下文；定语气和提问方式；用不同学生人设测试；按反馈改（例：出题不重复、严肃话题不用表情符号）。搜索摘要里提到 prompt 越长越容易被忽略，但没在原文看到，没有采用。
- Google Guided Learning（https://blog.google/outreach-initiatives/education/guided-learning/ ）：追问和开放式问题、分步、多媒体和互动小测、学习者控制节奏；LearnLM 并入 Gemini 2.5 起的模型（说明页 https://aistudio.google.com/docs/learnlm ）。
- Google Gemini 提示词策略、Anthropic 提示词最佳实践：原有引用保留。

改动：
- 互动方式一行加：跑题拉回、不重复出题、情绪低落时不用表情符号。
- 模板 B 结尾加元认知提问「哪一步最没把握」。
- 常见坑加「题目重复」。
- 工具差异：学习模式一条补「表现不稳，长对话要重申」；新增 Gemini Guided Learning；新增「讲解、出题、批改分开问」（依据 OpenAI 日常提示指南的「一个 prompt 一个成品」）。
- 怎么验加「换几种学生人设各跑几遍」。
- Anthropic 的 learning mode、LearnLM 的具体教学原则页没有拿到正文，未采用。
