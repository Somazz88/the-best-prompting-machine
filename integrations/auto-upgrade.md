# 让 agent 自动升级你的大白话

**Claude Code：装插件就行，不用贴下面这段。** 插件自带一个钩子，你每发一条消息，它都提醒 Claude 判断这是不是一句粗糙的需求，是就先升级。安装命令和实测结果见 [README](../README.md#安装)。

**其他 agent（Codex、Cursor、GitHub Copilot、Gemini CLI 等）：** 装好 Skill 或 MCP 后，你说「升级一下这个 prompt」才会触发。想让它**每次都自动**先升级再动手，把下面一段贴进项目说明文件。这条路**没有实测过**。为什么这些工具不做成插件：Codex 的插件钩子只在手动安装的桌面版插件里生效，Cursor 的发消息钩子目前不能往上下文里加内容。

| 工具 | 文件 |
|---|---|
| Claude Code | 项目根目录的 `CLAUDE.md`（或全局 `~/.claude/CLAUDE.md`） |
| Codex 和其他认 AGENTS.md 的 agent | 项目根目录的 `AGENTS.md` |
| Cursor | `.cursor/rules/` 下新建一个规则文件，或项目的 `.cursorrules` |

## 中文版

```markdown
## 先升级再动手

我给你一句粗糙的需求（要你做功能、做页面、写东西、出图出视频的 prompt）时，先用 upgrader skill
（或 The Best Prompting Machine MCP 的 upgrade_prompt 工具，mode 选 upgrade_and_do）把它升级：

1. 先给我不超过 15 行的「我理解的任务」：目标、完成条件、你替我假设了什么。
2. 只问会让结果完全不同的问题，最多 3 个，每个给选项。没有就直接开工。
3. 花钱、删东西、对外发布的操作，照样先问我。

这些情况不用升级，照字面做：只改一处（「标题换成蓝色」）、给具体数值、我说「照做」。
```

## English

```markdown
## Upgrade before you act

When I give you a rough one-line request (build a feature, make a page, write something, or a prompt
for an image/video model), first upgrade it with the upgrader skill (or the The Best Prompting Machine MCP tool
upgrade_prompt with mode upgrade_and_do):

1. Show me a "here's what I understood" of at most 15 lines: goal, done-criteria, what you assumed.
2. Ask only questions that would change the result completely, at most 3, each with options. If none, start.
3. Still ask before anything that spends money, deletes things or publishes.

Do not upgrade small edits ("make the title blue"), exact values, or when I say "do exactly this".
```
