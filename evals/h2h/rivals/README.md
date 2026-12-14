# 对手的元 prompt：自己下载

这里不放对手的原文：linshenkx 的模板是 AGPL-3.0，Lyra 的授权不明。要复现盲测，请把下面几个文件下载到这个文件夹，文件名照写。

| 组 | 文件名 | 来源（固定到某个版本） | 授权 |
|---|---|---|---|
| linshenkx | `user-prompt-professional.ts` | `https://raw.githubusercontent.com/linshenkx/prompt-optimizer/878f6fda44dc09fa094f89329fa2d55e5c818248/packages/core/src/services/template/default-templates/user-optimize/user-prompt-professional.ts`（「专业优化」模板，中文版） | AGPL-3.0 |
| lyra | `lyra.md` | `https://unpkg.com/@jasondark/proompt@0.1.0-alpha.7/dist/commands/lyra/proompt.md`（网上流传的 Lyra 元 prompt，一份打包好的版本） | 不明 |
| bolt | 不用下载 | `https://raw.githubusercontent.com/stackblitz/bolt.new/eda10b121221b30825a4c16eec5da1fd3eb1eb99/app/routes/api.enhancer.ts`：它的增强指令只有两句，`build-arms.mjs` 里照原文写了 | MIT |
| plain | 不用下载 | 对照组，只说「Improve this prompt so that it gets better results from an AI. Return the improved prompt.」 | — |

下载完，在 `evals/h2h/` 里依次跑：

1. `node build-arms.mjs <仓库根目录>`：生成 `inputs/<组>/NN.txt`。
2. 让同一个模型逐个回答，每个文件开一个全新对话，回答存成 `outputs/<组>/NN.md`。
3. `node build-judge.mjs <仓库根目录>`（第一轮）或 `node build-neutral.mjs <仓库根目录>`（第二轮）：生成盲评题。
4. 每个对手一个全新的裁判，读 `judge*/items-<对手>.md`，写出 `verdicts-<对手>.jsonl`。
5. `node tally.mjs judge` 或 `node tally.mjs judge2`：揭盲、计分。
