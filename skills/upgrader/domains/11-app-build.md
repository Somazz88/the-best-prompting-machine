---
id: app-build
name: 从零做 App / 网站 / 小工具
name_en: Building an app, site or tool from scratch (vibe coding)
keywords: [做个App, 做个网站, 做个小工具, 小程序, 网页, 网站, 应用, 原型, prototype, MVP, 记账, 待办, 预约, 后台, 管理系统, 小游戏, 游戏原型, vibe coding, 氛围编程, Lovable, Bolt, v0, Replit, Replit Agent, Claude Code, Cursor, Windsurf, Base44, Firebase Studio, 全栈, 登录, 注册, 数据库, 部署, 上线, web app, SaaS, PWA, build an app, build a, an app, app, 做一个网页, 从零做, widget, 小组件, 桌面小组件, 浏览器插件, chrome插件, chrome 插件, 浏览器扩展, browser extension, chrome extension, 油猴脚本, userscript]
---

# 从零做 App / 网站 / 小工具

> **适用**：什么都还没有，要做出一个能用的东西：App、网站、网页小工具、小游戏原型。很多读者是第一次用 AI 写程序。
> **不适用**：
> - 代码已经有了，要加功能、修 bug、重构 → `10-coding`。
> - 只要页面或组件的视觉设计，不要做出能用的程序 → `12-ui-ux`。
> - 只要做表格、公式、图表 → `13-data`。
> - 要做一个会对话的 AI 角色或 agent → `20-agent-prompt`。
>
> **没说工具时的默认**：
> - 写成「一页产品说明」，工具无关，用户的语言写；技术栈只写默认建议和理由，不写具体版本号。
> - 目标是「第一版能点通的最小版本」，不是完整产品。
> - 平台默认做网页（手机和电脑浏览器都能打开），除非用户明说要上架应用商店。

## 1. 行家会写清的槽位

| 槽 | 写什么（要具体到能判对错） | 用户没给时 |
|---|---|---|
| 给谁用 | 一类具体的人和场景：「自己，每天晚上睡前记账」「我的瑜伽班学员，用手机」 | 用户说了就照写；没说，默认：只有用户自己用，主要在手机上，并写明可改。猜错会让登录和隐私都不同，所以补一句：每条记录留一个「所属人」字段，以后加人不用重做 |
| 解决什么问题 | 一句话：现在怎么做、哪里不方便 | 从用户那句话里提炼；提炼不出来，默认写这类产品最常见的痛点，并写明可改 |
| 核心流程 | 3–5 步，从打开到完成一件事：「打开 → 点加号 → 输金额和分类 → 保存 → 首页看到本月总额」 | 按这类产品最常见的一条主线写，并写进「我替你定了」 |
| 页面清单 | 每页一行：名称 + 这页只做什么。第一版 ≤5 页 | 按核心流程倒推出必需的页 |
| 数据 | 要存什么，每项的字段和类型：「一笔账：金额（数字）、分类（选一个）、日期、备注（可空）」 | 按核心流程倒推；字段名用户没给就用最直白的 |
| 第一版做 / 不做 | 两张清单。「不做」同样重要：多币种、分享、统计图、导出…… | 默认只做核心流程；其余全进「不做」，等第一版看过再加 |
| 账号登录 | 要不要；要的话用什么方式 | 默认不要登录（自己用 / 先做原型）。别人要各自看到各自的数据才要 |
| 数据存哪、联不联网 | 只存在这台设备，还是多设备同步，还是多人共享 | 默认存在浏览器本机；要同步或多人，再加后端。写明理由 |
| 平台 | 网页 / 手机浏览器 / 要不要像 App 一样装到桌面 | 默认网页，手机优先 |
| 视觉方向 | 一两个参照 + 一个主色 + 字体气质（不是「简洁好看」）。细节转 `12-ui-ux` | 给一个克制的默认：浅色、一个主色（先用深青绿）、无衬线字体，并写明可改；用户已有品牌色，请用户补，不编「品牌色」；不写「现代简洁」，AI 会交出千篇一律的模板脸（白底紫渐变那种） |
| 完成条件 | 一个新用户能做到什么：「1 分钟内记下第一笔账，并在首页看到本月总额」 | 必须写；从核心流程直接改写 |
| 分阶段 | 先做什么、看过再加什么 | 默认三步：①能点通的骨架（假数据）②真的存取数据 ③再加功能 |
| 怎么用起来 | 做好以后，用户怎么打开、怎么在手机上用、怎么发给别人 | 用户说不会编程、或没说工具：默认做成一个 HTML 文件，双击就能在浏览器打开，不装任何东西，不用联网；要求工具最后附三步新手说明：怎么存成文件、怎么打开、怎么发到手机或发给别人。用 Lovable、Bolt 一类托管工具时，改成怎么发布、拿到链接 |
| 出错时怎么办 | 某一步坏了，是接着让它修，还是退回上一个能用的版本 | 默认：同一个问题连续两次没修好就停，让它先找原因、列出已试过的做法；仍不行就退回上一个能用的版本，再换个说法 |

## 2. 缺口：谁来补

- **给谁用、为什么要用**：用户没说，默认「只有他自己用」，写明可改，并让数据结构留好以后加人的口子。「做个记账 App」是给自己、给家人、还是做来卖？不同答案，登录、隐私、界面都不同，所以这条一定要写成「默认……，可改」，不能悄悄定死。
- **业务规则**：怎么分类、预约能不能取消、超时多久释放座位、折扣怎么算。不编；请用户补，写成【规则：待你补】。第一版不依赖它的，先放进「不做」，不挡住开工。
- **价格和付款**：不编价格、套餐名、币种、税。要收钱，用现成的支付服务，让用户自己去开账号；不写「假装收款」的代码当成真的。
- **真实品牌、logo、他人 IP**：不编品牌名、不抄现有产品的名字和图标。没给名字，默认用描述性的暂定名（如「我的记账本」），不冒用现有品牌；用户有真实品牌名，请用户补。
- **真实用户数据**：不编用户的姓名、邮箱、订单当作真实数据。界面里的示例数据要明显是示例（例如「示例：午餐 32.00」），并且只存在假数据里。
- **法律与合规文案**：隐私政策、用户协议、医疗 / 金融 / 儿童相关的声明，不编，留【待律师或你确认】。
- **密钥和账号**：API key、数据库密码、支付密钥只有用户有。不让用户把密钥发进聊天，不写进前端代码。
- **规模和预期用户数**：影响架构。默认：几个到几十个用户，并写明可改。

## 3. 模板

**A. 一页产品说明（给 Lovable、Bolt、v0、Replit 等「说一段话就生成」的工具）**

```
做一个叫「<描述性的暂定名>」的应用：<一句话说明它是什么>。

给谁用：<具体的人 + 使用场景 + 设备>。
解决的问题：<现在怎么做，哪里不方便>。

核心流程（用户从打开到完成一件事）：
1. …  2. …  3. …  4. …

页面（第一版只有这些）：
- <页面名>：<只做什么>

数据（每条记录有这些字段）：
- <名称>：<字段：类型，可空与否>

第一版做：<清单>
第一版不做：<清单>

账号：<不需要登录 / 需要，方式>。数据存在：<浏览器本机 / 云端>。
平台：<手机优先的网页>。
视觉：<参照 + 主色 + 字体气质>。文案用真实内容，不用 lorem ipsum。
示例数据：放 <N> 条明显是示例的假数据，方便看效果。

安全底线：密钥不放前端；不公开用户数据；不保存没必要保存的个人信息。

完成条件：<一个新用户能在多久内做到什么>。

先做第一阶段：能点通的版本，数据先用假数据。做完停下，让我看过再继续。
开工前不用问我。你做的假设写在第一阶段的交付里，我看了再改。
```

**B. 给编程 agent（Claude Code、Cursor 等，能读写文件、跑命令）**

在 A 的基础上加：

```
技术栈：<默认建议 + 一句理由；用户有偏好就用用户的>。
工程要求：
- 新建项目，README 写清「怎么装、怎么跑、怎么测」三条命令。
- 每个阶段结束时：应用能启动，主流程能走通，贴出你运行的命令和结果。
- 不要写用不到的功能、不要提前搭「以后可能用到」的结构。要改的地方说清「改哪里、哪些保持不变」。
- 出错先看控制台和日志里的原文再动手；同一处连续两次没修好就停下，写出试过什么，不要叠第三次。
- 密钥只从环境变量读；提供 .env.example（只写变量名）；.env 加进 .gitignore。
- 用到第三方库前，确认它真实存在并看过它的用法，不凭记忆写参数。
```

**C. 默认技术栈建议（用户不知道时，别让他做选择题）**
- 自己用 / 原型：网页应用，数据存浏览器本机。理由：不用注册服务、不用部署后端，最快能点通。
- 多设备同步 / 多人共享 / 要登录：用一个带登录和数据库的托管服务（目前多数 vibe coding 工具内置了这类能力），数据按用户隔离。理由：自己写登录和存密码最容易出安全问题。
- 小游戏：单个网页，用浏览器自带的画布，不用游戏引擎。理由：打开就能玩，最容易分享。
- 在 prompt 里只写「用你擅长的主流方案」也可以。能力会变，以工具官方文档为准。

## 4. 行家词

| 词 | 白话 | 什么时候用 |
|---|---|---|
| MVP（最小可用版本） | 只做核心流程、能让真人用起来的第一版 | 所有从零做的任务，用来砍功能 |
| 核心流程（core flow / user journey） | 用户从打开到完成一件事的几步 | 决定页面和数据 |
| 不做清单（non-goals） | 明确这一版不做什么 | 防止 AI 到处加功能 |
| 空状态 / 加载 / 错误（empty / loading / error states） | 没数据、等待中、出错时界面显示什么 | 第一版就要有，否则看起来是坏的 |
| 假数据（mock data / seed data） | 先放几条示例，界面才看得出效果 | 第一阶段 |
| 本地存储（localStorage） | 数据存在这个浏览器里，换设备就没了 | 自己用的原型 |
| 后端 / 数据库（backend / database） | 把数据存在服务器上，多设备、多人能共享 | 需要同步或多人时 |
| 认证（auth） | 登录注册，证明你是谁 | 数据要分用户时 |
| 行级权限（row-level security / per-user data） | 每个用户只能读写自己的数据 | 有登录 + 云端数据库时必须 |
| 环境变量（env var） | 把密钥放在代码之外的地方 | 任何要用 API key 的时候 |
| 响应式（responsive） | 手机和电脑上都排得下 | 默认写「手机优先」 |
| PWA | 网页能像 App 一样装到手机桌面 | 想要 App 的感觉但不上架 |
| 部署（deploy） | 把做好的东西放到网上，别人能用链接打开 | 做完后；公开前先查「安全底线」 |

## 5. 常见坑 → 怎么写

| 坑 | 怎么写 |
|---|---|
| 一句话丢进去，AI 做出一大堆没人要的功能 | 写「第一版不做」清单，并写「不要添加清单之外的页面和功能」 |
| 一次做完全部，出错后不知道哪里坏的 | 分阶段：「先做第一阶段，做完停下，让我看过再继续」 |
| 一直用 Lorem ipsum 和「Item 1」 | 「用真实的中文文案和 N 条看得出是示例的数据」 |
| 不会编程的人拿到代码，不知道怎么打开 | 「做成一个 HTML 文件，双击就能打开，不需要安装和联网；最后用三步告诉我怎么保存、怎么打开、怎么发到手机上」 |
| 做出来没有空状态，新用户打开是一片白 | 「每个列表页写没数据时显示什么，并带一个引导按钮」 |
| 登录是假的，或者所有人看到同一份数据 | 需要登录就写「每个用户只能看到自己的数据，在数据层面限制，不只是前端隐藏」 |
| API key 写在前端代码里，被别人看到 | 「密钥只放在服务端或环境变量里；前端代码和仓库里不出现真实密钥」 |
| 付款是摆设 | 「用现成的支付服务，先用它的测试模式；金额和订单状态以服务端为准，不信前端传来的价格」 |
| 手机上排版乱 | 「手机优先，宽度 375px 下不出现横向滚动条，按钮高度 ≥44px」 |
| AI 说「已完成」但根本跑不起来 | 「每个阶段结束要能启动；写出我该点哪几步来验证」 |
| 改一处，别处坏了 | 之后改动用「这一处改成…，其余保持不变」的写法，一次只改一件事（转 `10-coding`）；每个能用的阶段存一个版本，坏了能退回去 |
| 出错后一遍遍说「再修一下」，越修越乱 | 贴症状、位置、期望和实际、控制台原文，补一句「以前是好的」；问它「为什么会出这个错」。两次没好就退回上一个能用的版本，换个说法重来 |
| 上线前没查谁能读写数据，也没查密钥 | 「上线前列出每张表谁能读、谁能写；任何人都能读写的要告诉我。密钥只在服务端或工具的密钥管理里。自动扫描只能当参考，涉及个人信息的，请人再审一遍」 |
| 新手不懂技术，被问一堆选择题 | 给默认并说理由（见 §3C）；只有价格、品牌名、业务规则这类只有他知道的事实，才请他补，≤3 个 |
| 把别人的产品当模板整个抄 | 参照只借「流程和气质」，名字、图标、文案、配色自己的 |

## 6. 工具差异

> 能力会变，以官方文档为准。下面是写法上的差异，不是参数表。

- **Lovable、Bolt、v0、Replit Agent 这类「对话生成整个应用」的工具**：目前多数希望你先说清产品、受众、核心动作，再一块一块加；官方建议里常见「先规划、按组件逐个做、用真实内容、说清要改什么和不要动什么」。第一条 prompt 像一份简报，后面的每条是一个小改动。可以在最后写「开始前先把你的假设列出来」，让它把缺口摆出来。
- **Lovable**：官方文档有「计划模式」，适合先讨论要做什么、出错时先查根因，不改代码；一次只改一件事；用版本历史当退路；把选定的设计关键词存进项目说明，后面的页面风格才一致。有登录和数据库时，官方强调上线前要自己查每张表的访问规则和密钥放在哪，自动检查不能代替人审。
- **Replit Agent**：官方建议先把功能和流程列出来、分阶段一次做一段，每段成功后存检查点（Checkpoint），不对就回滚；不相关的新任务另开对话；报错时把原文、出错的文件和试过的做法一起给它；用正面写法，不写一串「别……」。
- **v0**：官方文章把好 prompt 拆成三块：产品具体包含哪些组件和数据（surface）、谁在什么场合用（context of use）、风格设备布局等约束。「手机上能用」常得到缩小的电脑版，要明说手机优先。颜色间距这类小视觉改动，通常用它的设计模式点选，比重新写 prompt 省。
- **Claude Code、Cursor、Codex 等编程 agent**：能创建文件、装依赖、跑命令。要写清「怎么启动、怎么验证」，并要求每阶段贴出运行结果；有浏览器自动化工具时，让它自己打开页面看一眼再汇报。可以让它先采访你、写成规格文件，再按规格做。Anthropic 的文档提到，这类模型没有风格指引时容易做出千篇一律的界面，要在 prompt 里点名字体、配色、一处有特点的细节。多轮长任务让它把进度写进文件、用 git 提交留检查点。
- **有内置后端和登录的工具**：「需要登录」「存云端」常常一句话就能开。重点转到「每人只看自己的数据」和「密钥别暴露」。
- **工具的免费额度和积分**：长 prompt 反复重做会消耗额度。第一条写扎实，之后小步改。

## 7. 示例

### 示例 1

**随手版**：「帮我做个记账 App」

**升级版**（写给 Lovable / Bolt 这类对话生成工具，中文）：

```
做一个叫「我的记账本」的记账网页应用：让我每天花十几秒记下一笔开销，月底看到花在哪。

给谁用：只有我自己，主要在手机上用，每天晚上或花钱后顺手记。这是默认，可改。每条账留一个「记账人」字段（现在都是我），以后要让别人用时不用重做数据。
解决的问题：钱花出去就忘了，想随手记下，月底能看到花在哪。

核心流程：
1. 打开首页，看到本月总支出和最近几笔。
2. 点右下角「+」。
3. 输入金额，选分类，（可选）写备注，日期默认今天。
4. 点保存，回到首页，总额立刻更新。

页面（第一版只有这三页）：
- 首页：本月总支出（大字）+ 最近记录列表。
- 添加页：金额、分类、日期、备注。
- 本月明细：按日期倒序的完整列表，可删除一条。

数据（一笔账）：金额（数字，两位小数）、分类（单选）、日期、备注（可空）。
分类：餐饮、交通、购物、住房、其他（默认，可改）。

第一版做：以上三页；列表为空时显示一句引导和一个「记第一笔」按钮；手机优先。
第一版不做：登录、多币种、预算、统计图、导出、多设备同步、分享。

账号：不需要。数据先存在这台设备的浏览器里（理由：不用服务器，最快能用；换设备数据不会跟过去，这一点我接受）。
视觉：浅色背景，一个主色（深青绿，可改）只用在「+」按钮和保存按钮上；金额用大号数字，其他文字小一档；文案用中文。放 8 条看得出是示例的假数据。

完成条件：一个新用户打开后，1 分钟内能记下第一笔账，并在首页看到本月总额；刷新页面后数据还在。

先做第一阶段：三页能点通，用假数据。做完停下，我看过再让你接真正的保存。
开工前不用问我。你做的假设写在第一阶段的交付里，我看了再改。
```

**为什么这样写**：
- 补了「给谁用」，按「只有我自己」写成默认并标明可改：这是最常见的情况，它决定了不做登录；猜错会影响登录和隐私，所以另补一句，数据里留「记账人」字段，以后加人不用重做。
- 「解决的问题」只从「记账」两个字提炼，没编用户现在的记法。
- 核心流程写成 4 步：AI 照流程生成页面，不会做出一堆你没要的页。
- 写了「第一版不做」清单：防止 AI 自作主张加预算、图表、登录。
- 数据存本机并写明代价：新手不用在「后端还是前端」之间选，但知道换设备会丢。
- 主色只用在两个按钮：这是让界面不像模板的一个具体办法；颜色没给，默认深青绿，可改。分类同样直接定好。
- 名字用描述性的「我的记账本」，不留占位：自己用的工具，名字只是工作名。
- 去掉「开工前先问我」：缺口都已经定了默认，不让用户先答题。
- 完成条件是一个新用户 1 分钟能做到的事：用户自己能打开试，不用懂代码。
- 分阶段并让它做完停下：先看能点通的，再接数据，出问题好定位。

### 示例 2

**随手版**：「Build me a site where my yoga students can sign up for classes」

**升级版**（写给 Claude Code，英文）：

```
Build a small web app where my yoga students can reserve a spot in a class, and I can see who's coming.

Users: (1) students on their phones, (2) me, the teacher, on a laptop. Expect a few dozen students at most.
Problem: sign-ups currently happen over messages and I lose track of who is in which class.

Core flow (student):
1. Open the link, see the upcoming classes (date, time, spots left).
2. Tap a class, enter name and email, confirm.
3. See a confirmation page with the class details.
Core flow (teacher): open /teacher, sign in, see each class with its attendee list.

Pages: class list, sign-up form, confirmation, teacher dashboard (login required). Nothing else in v1.

Data:
- Class: title, start time, capacity (number), location text.
- Booking: class, student name, student email, created time.
Rules I have not decided: cancellation policy and waitlist. Do not invent them. Capacity is a per-class field the teacher types in; there is no default capacity. Store times in UTC and show them in the viewer's browser time zone.

v1 does: the pages above; a full class shows "Full" and can't be booked; the teacher can add and edit classes.
v1 does NOT: payments, reminders by email, student accounts, student cancellation, waitlist, recurring classes. The teacher can delete a booking from the dashboard.

Auth/data: only the teacher has an account. Student emails are personal data: only the teacher can read bookings; never expose them on public pages or in client-visible API responses. Store data in a mainstream hosted database that includes auth and row-level security (default; name the one you pick and give one line of reasoning in the README).

Visual: calm, light, one accent color used only on the "Reserve" button and the teacher's primary actions. Plain readable sans-serif, big tap targets (≥44px). Use realistic sample classes ("Morning Flow, Tue 07:30") — marked as sample data.

Engineering: README with install/run/test commands. Secrets only via env vars; provide .env.example with names only. Before using any third-party library, check it exists and read its usage; don't guess parameters. Don't add features outside the list.

Phases: (1) clickable UI with sample data, no backend — stop and show me. (2) real database and teacher login. (3) stop after phase 2 and list suggested next steps without building them.

Done when (phase 2): a new student can book a class in under a minute on a phone; the teacher sees that booking on the dashboard; a booking on a full class is rejected by the server, not just hidden in the UI; student emails are not visible when logged out. Paste the commands you ran and what they printed.
```

**为什么这样写**：
- 把「sign up」拆成两类用户：学员和老师要的页面完全不同，这样 agent 不会做成一个什么都混在一起的页。
- 取消和候补是老师的规则，不编：第一版不做，老师能在后台删预约。容量是每节课老师自己填的字段，不设默认值。时区按浏览器显示、存 UTC。agent 编了规则会直接做进产品。
- 人数规模按「几十个学员」写成默认，不留占位。
- 学员邮箱写成个人数据，限定谁能读：新手最容易漏的隐私底线，也要求在服务端拒绝而不只是在界面隐藏。
- 技术栈写成默认（带登录和行级权限的托管数据库）并要它写明选了哪个、一句理由：新手不用选；不给理由的选择无法评判。
- 分三阶段，第一阶段先不接后端，第三阶段只列建议不动手：先看界面对不对，改起来最便宜。
- 完成条件写了可验证的行为（满员由服务器拒绝）：这类 bug 只靠看界面发现不了。

## 8. 怎么验

- 自己当新用户，照「完成条件」的那一句走一遍，计时。能做到才算过。
- 刷新页面、关掉再打开：数据还在吗（符合你选的存储方式）？
- 清空数据后打开：每个列表页有没有空状态，而不是白屏。
- 用手机或浏览器的手机模式打开：有没有横向滚动条、按钮好不好点。
- 在代码里搜 `key`、`secret`、`password`：有没有真实密钥写在代码里。有登录的，换一个账号看，能不能看到别人的数据。
- 看「不做清单」：有没有被偷偷做进去。
- 上线前：让它列出每张表谁能读、谁能写，自己挑一张看一眼对不对；换一个账号试，看不到别人的数据才算过。

## 参考

- Lovable · Prompting 最佳实践：https://docs.lovable.dev/prompting/prompting-one —— 先规划产品、受众和关键动作，按组件逐个做，用真实内容，说清要改什么和不要动什么，让它先提问。
- Vercel · How to prompt v0：https://vercel.com/blog/how-to-prompt-v0 —— 好 prompt 要写清产品具体有哪些组件和数据、谁在什么场合用、风格设备等约束。
- Lovable · 调试指南：https://docs.lovable.dev/prompting/prompting-debugging —— 先试一两次自动修复；不行就切到计划模式查根因；贴症状、位置、控制台原文；乱了就回到旧版本。
- Lovable · 安全：https://docs.lovable.dev/features/security —— 行级权限要上线前自己查；密钥不放浏览器端代码；自动检查不能保证安全。
- Replit · Effective prompting：https://docs.replit.com/tutorials/effective-prompting —— 分阶段、检查点回滚、计划模式、报错时给全信息、用正面写法。
- Anthropic · Prompting best practices：https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices —— 防「千篇一律」界面的写法；长任务用进度文件和 git；先读再答。
- Claude Code · Best practices：https://code.claude.com/docs/en/best-practices —— 让它先采访你再写规格；给它一个能跑出对错的检查；要它贴命令和输出作证据。
- Figma Make · credit 效率：https://help.figma.com/hc/en-us/articles/40097793879191 —— 第一条 prompt 定好范围、约束和终态；复杂任务先出计划；小的视觉改动用点选而不是 prompt。
