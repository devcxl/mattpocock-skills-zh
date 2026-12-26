# mattpocock-skills

## 1.3.2

### 补丁变更

- [#1194](https://github.com/mattpocock/skills/pull/1194) [`b645f47`](https://github.com/mattpocock/skills/commit/b645f47de3e17ed3bf60586c9bebb8092e0f79fd) 感谢 [@mattpocock](https://github.com/mattpocock)! - `ask-matt` 现在会先阅读技能的 `SKILL.md`，再说明它的作用或建议跳过某一步，而不是相信自己的一行摘要（[#614](https://github.com/mattpocock/skills/issues/614)）。

- [#1304](https://github.com/mattpocock/skills/pull/1304) [`5beb35b`](https://github.com/mattpocock/skills/commit/5beb35b040e3de97e54fa9e386d7e42d15c295c2) 感谢 [@mattpocock](https://github.com/mattpocock)! - `chief-of-staff` 现在把记忆保存在一个 LLM wiki 中（一个 `index.md` 加上每个主题一个页面，通过 ingest、query 和 lint 维护），并以历史记录的方式书写：每条断言都标注日期，每条关于代码的断言都引用它成立时的 commit。

- [#1208](https://github.com/mattpocock/skills/pull/1208) [`3da8c01`](https://github.com/mattpocock/skills/commit/3da8c01116264675eeefbd6e9d59c734de9095cc) 感谢 [@mattpocock](https://github.com/mattpocock)! - `code-review` 现在会在仓库中搜索规范文件，并总是把 `CODING_STANDARDS.md` / `CONTRIBUTING.md` 交给 Standards 子代理（[#1065](https://github.com/mattpocock/skills/issues/1065)），两个子代理都在前台运行并使用它们返回的报告（[#1073](https://github.com/mattpocock/skills/issues/1073)），并通过提供的 tracker 文档解析 issue tracker，而不是使用硬编码路径（[#937](https://github.com/mattpocock/skills/issues/937)）。

- [#1209](https://github.com/mattpocock/skills/pull/1209) [`f3fc563`](https://github.com/mattpocock/skills/commit/f3fc5632f401156837ee3872f14fe33ccf1024ea) 感谢 [@mattpocock](https://github.com/mattpocock)! - `diagnosing-bugs` 的 Phase 5 现在会让 agent 把强制制造的变更先与干净副本做 `diff`，确认红灯确实来自这次变更，避免实际上什么都没改的编辑被误当成失败测试（[#955](https://github.com/mattpocock/skills/issues/955)）。

- [#1187](https://github.com/mattpocock/skills/pull/1187) [`e0efb6e`](https://github.com/mattpocock/skills/commit/e0efb6e7435ebb420d8a25d6816ed1ebaa2d23d2) 感谢 [@mattpocock](https://github.com/mattpocock)! - 修复 GitHub tracker 模板的外部 PR 列表在 `authorAssociation` 上失败的问题（[#468](https://github.com/mattpocock/skills/issues/468)，感谢 @lofi-coding）。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/issue-tracker.md`。

- [#1169](https://github.com/mattpocock/skills/pull/1169) [`59db609`](https://github.com/mattpocock/skills/commit/59db609eb1e18aaf59b63284d0e52255aff0c63c) 感谢 [@mattpocock](https://github.com/mattpocock)! - `setup-matt-pocock-skills` 写出的 GitHub issue tracker 模板现在告诉 agent 只能把 issue 提交到用户自己的仓库，绝不能提交到 `mattpocock/skills`，并在第一次运行 `gh issue create` 前检查目标仓库。在这个仓库的克隆或 fork 中工作的 agent 曾把 spec 和 ticket 提交到这里（[#541](https://github.com/mattpocock/skills/issues/541) 到 [#550](https://github.com/mattpocock/skills/issues/550)）。

- [#1193](https://github.com/mattpocock/skills/pull/1193) [`95249b0`](https://github.com/mattpocock/skills/commit/95249b0b49782349740fd9b8c6ce32b4e59e497a) 感谢 [@mattpocock](https://github.com/mattpocock)! - `grilling` 调整每个问题的措辞，让回答“是”代表接受推荐答案，同意推荐时不再需要回答“否”（[#706](https://github.com/mattpocock/skills/issues/706)）。

- [#1184](https://github.com/mattpocock/skills/pull/1184) [`4f4e943`](https://github.com/mattpocock/skills/commit/4f4e9433bbb7c4957ef33b1ea26686fb7c2a4cf4) 感谢 [@mattpocock](https://github.com/mattpocock)! - `handoff` 现在说明操作系统临时目录的位置（`$TMPDIR`，否则为 `/tmp`；Windows 上为 `%TEMP%`），agent 不必再猜（[#272](https://github.com/mattpocock/skills/issues/272)）。

- [#1189](https://github.com/mattpocock/skills/pull/1189) [`e48341a`](https://github.com/mattpocock/skills/commit/e48341a3d412cfeba4b9a79d3fd0331fc376ba82) 感谢 [@mattpocock](https://github.com/mattpocock)! - `implement` 现在调用 Skill 工具运行 `tdd` 和 `code-review`，不再使用裸 `/skill` 文本，与 [#878](https://github.com/mattpocock/skills/issues/878) 保持一致。

- [#1196](https://github.com/mattpocock/skills/pull/1196) [`6d6a5b9`](https://github.com/mattpocock/skills/commit/6d6a5b9072f47ee7ba1d972d8ce0ee98b7ed4394) 感谢 [@mattpocock](https://github.com/mattpocock)! - `implement` 会从 issue tracker 获取传入的 ticket 引用，并在开始前说明其标题；引用含糊时会先询问（[#700](https://github.com/mattpocock/skills/issues/700)）。

- [#1228](https://github.com/mattpocock/skills/pull/1228) [`ed0de59`](https://github.com/mattpocock/skills/commit/ed0de59eb5de8c2730a650cc69f588ffa64c1040) 感谢 [@mattpocock](https://github.com/mattpocock)! - `setup-matt-pocock-skills` 现在会在写出无法访问的 GitHub/GitLab tracker 之前先配置 git remote（[#1201](https://github.com/mattpocock/skills/issues/1201)），并主动提出用 `git mv` 把遗留的 `CONTEXT.md` / `CONTEXT-MAP.md` 迁移到 `GLOSSARY` 名称（[#1176](https://github.com/mattpocock/skills/issues/1176)）。GitHub 模板会在关闭 issue 前先评论（[#873](https://github.com/mattpocock/skills/issues/873)），既读取 PR 正文也读取评论（[#1138](https://github.com/mattpocock/skills/issues/1138)），使用原生 `gh` 参数把 **Blocking** 移入 Conventions（[#855](https://github.com/mattpocock/skills/issues/855)），并给出统计未关闭阻塞项的命令（[#1118](https://github.com/mattpocock/skills/issues/1118)）。GitLab 模板使用 `-O json` 列出 MR，并给出 frontier 查询命令（[#1143](https://github.com/mattpocock/skills/issues/1143)）。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/`。

- [#1197](https://github.com/mattpocock/skills/pull/1197) [`5b7cade`](https://github.com/mattpocock/skills/commit/5b7cade4d68947f34dae71326a0ce89f09e22c9c) 感谢 [@mattpocock](https://github.com/mattpocock)! - `setup-matt-pocock-skills` 现在会在 GitHub/GitLab 创建缺失的 triage 标签（[#616](https://github.com/mattpocock/skills/issues/616)），修复 GitLab 模板中的 `glab` 命令（[#635](https://github.com/mattpocock/skills/issues/635)），使用 `--json` 读取 GitHub issue 以获取标签和正文（[#733](https://github.com/mattpocock/skills/issues/733)），并指出 `triage-labels.md` 中的 "Label in our tracker" 列（[#801](https://github.com/mattpocock/skills/issues/801)）。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/`。

- [#1341](https://github.com/mattpocock/skills/pull/1341) [`7739eae`](https://github.com/mattpocock/skills/commit/7739eaed7f8f3915437a8def198a6d0d7206dbc7) 感谢 [@mattpocock](https://github.com/mattpocock)! - 会派发 subagent 的技能（`implement-spec`、`code-review`、`codebase-design`、`improve-codebase-architecture`、`wayfinder`、`research`、`grilling`、`chief-of-staff`）现在要求每个 subagent 都用全新的上下文窗口启动，而不是 fork 当前对话；有些 harness（例如 Codex）默认会 fork 当前对话，这会丢掉 subagent 本应拥有的干净上下文。

- [#1192](https://github.com/mattpocock/skills/pull/1192) [`3f59913`](https://github.com/mattpocock/skills/commit/3f599139104dfceabc7754eeb91319802f85e042) 感谢 [@mattpocock](https://github.com/mattpocock)! - `tdd` 现在会为每个提议的 seam 用一行说明它能捕获什么、会漏掉什么，选择 seam 不再靠猜（[#607](https://github.com/mattpocock/skills/issues/607)）。

- [#1183](https://github.com/mattpocock/skills/pull/1183) [`ad5400b`](https://github.com/mattpocock/skills/commit/ad5400b930b297b0c0cb231ff1ffe42a7da666aa) 感谢 [@mattpocock](https://github.com/mattpocock)! - `teach` 测验会变化正确答案所在的位置（[#611](https://github.com/mattpocock/skills/issues/611)）。

- [#1183](https://github.com/mattpocock/skills/pull/1183) [`ad5400b`](https://github.com/mattpocock/skills/commit/ad5400b930b297b0c0cb231ff1ffe42a7da666aa) 感谢 [@mattpocock](https://github.com/mattpocock)! - `teach` 会把工作区写到运行它的目录，而不是技能文件夹（[#377](https://github.com/mattpocock/skills/issues/377)）。

- [#1188](https://github.com/mattpocock/skills/pull/1188) [`cffab50`](https://github.com/mattpocock/skills/commit/cffab50350e3d96688f63f890f4d7ca0e6007cfe) 感谢 [@mattpocock](https://github.com/mattpocock)! - `to-tickets` 把每张 ticket 设为其来源 issue 的子 issue（GitHub tracker 模板现在给出对应命令），并在阻塞关系使用原生边时省略 `## Blocked by`。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/issue-tracker.md`。感谢 @richardwhatever（[#554](https://github.com/mattpocock/skills/issues/554)）和 @adamslowe（[#262](https://github.com/mattpocock/skills/issues/262)）。

- [#1181](https://github.com/mattpocock/skills/pull/1181) [`8295b8e`](https://github.com/mattpocock/skills/commit/8295b8e10d4cdb6cce772a56dda7b7c37075074d) 感谢 [@mattpocock](https://github.com/mattpocock)! - `wayfinder` 不再给地图或 ticket 添加 `ready-for-agent` 标签（[#518](https://github.com/mattpocock/skills/issues/518)），只使用真实的 issue id 写交叉引用（[#507](https://github.com/mattpocock/skills/issues/507)），research 分支不创建 PR（[#576](https://github.com/mattpocock/skills/issues/576)），并按标签所标示的类型解决每张 ticket（[#625](https://github.com/mattpocock/skills/issues/625)）。感谢 @jcwayne、@baob、@rynz 和 @sponge-b0b。

- [#1237](https://github.com/mattpocock/skills/pull/1237) [`49dd158`](https://github.com/mattpocock/skills/commit/49dd158d1076134a641b33efb035946536778336) 感谢 [@mattpocock](https://github.com/mattpocock)! - `wizard` 模板修复：`_existing` 会解码双引号包裹的 `.env` 值，按 Enter 保留当前值时不再把引号一起写入（[#1220](https://github.com/mattpocock/skills/issues/1220)）；各阶段在 `run_wizard` 内运行，运行中编辑脚本不会让流程中断（[#1142](https://github.com/mattpocock/skills/issues/1142)）；`_clear` 在 `tput clear` 失败时退回 ANSI 转义（[#1081](https://github.com/mattpocock/skills/issues/1081)）；`write_env` 也会设置 shell 变量（[#1041](https://github.com/mattpocock/skills/issues/1041)）；移除未使用的 `RED`（[#1003](https://github.com/mattpocock/skills/issues/1003)）。

- [#1198](https://github.com/mattpocock/skills/pull/1198) [`868c4cf`](https://github.com/mattpocock/skills/commit/868c4cf20cb7e08bc805c388ff1f305dbedd261a) 感谢 [@mattpocock](https://github.com/mattpocock)! - `wizard` 模板修复：`ask` 使用 Readline，方向键可以移动光标（[#741](https://github.com/mattpocock/skills/issues/741)）；`write_env` 给值加单引号，让空格、`#`、`$` 和引号经过 `source` 与 dotenv 后仍然保留（[#770](https://github.com/mattpocock/skills/issues/770)）；没有浏览器启动器时，`open_url` 会打印自行打开的提示（[#774](https://github.com/mattpocock/skills/issues/774)）；`write_env` 会通过符号链接写入 `.env` 并保留已有文件的权限模式（[#811](https://github.com/mattpocock/skills/issues/811)）；`ask` 和 `ask_secret` 在 EOF 时报错退出而不是循环（[#852](https://github.com/mattpocock/skills/issues/852)）。

## 1.3.1

### 补丁变更

- [#1121](https://github.com/mattpocock/skills/pull/1121) [`c5b9869`](https://github.com/mattpocock/skills/commit/c5b98691982c4f0d3a5e40ab09566b3b84721e00) 感谢 [@mattpocock](https://github.com/mattpocock)! - `ask-matt` 不再表示 `diagnosing-bugs` 会在事后复盘时交接给 `improve-codebase-architecture`，该步骤已被移除。修复完成后，它现在会指向 `/retro`，询问本可以怎样避免这个 bug；如果发现的是缺失的 seam，则指向 `/improve-codebase-architecture`。`diagnosing-bugs` 文档页也删除了同样过时的交接说明。感谢 @Ygilany 发现了这个问题（[#1117](https://github.com/mattpocock/skills/issues/1117)）。

## 1.3.0

### 次要变更

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`2aecca1`](https://github.com/mattpocock/skills/commit/2aecca12ea9ff047f76c8178cb64dfeafd192abe) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`implement-spec`** 晋升到 **Engineering** bucket，使它随 Claude Code 插件发布、拥有文档页，并在 `ask-matt` 中作为逐 ticket 的 `implement` 的并行替代方案。

  `implement-spec`（用户调用）一次运行实现整份 spec。它把 ticket 读作一张**任务图**，在就绪的 **frontier** 上跨独立 worktree 运行实现者子代理，把结果落到一条**集成分支**上，最后用 `code-review` 收尾。晋升前还做了以下调整：

  - 目标改为集成分支，而不是 PR。只有 issue tracker 通过 PR 关闭工作，或者你主动要求时，才会在第一次合并之后开 draft PR（还没有领先 main 的提交的分支无法开 PR）。没有 PR 时，按照 tracker 关闭工作流的方式解决 ticket。
  - 像它的同系列技能一样指向 issue tracker：没有提供 tracker 时告诉用户运行 `/setup-matt-pocock-skills`，而不是默默回退到 `gh`。
  - 每个实现者都要确认自己的 worktree 基于集成分支，用 `tdd` 构建自己的 ticket，并在报告完成前把集成分支最新提交合并进自己的分支，使每次合并都是 fast-forward。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`2aecca1`](https://github.com/mattpocock/skills/commit/2aecca12ea9ff047f76c8178cb64dfeafd192abe) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`pr`** 晋升到 **Engineering** bucket，使它随 Claude Code 插件发布、拥有文档页，并在 `ask-matt` 中作为 PR 正文收尾步骤被路由。

  `pr`（模型调用）规定了 pull request 正文应有的形态：摘要使用能让变更一目了然的最小可视化（伪代码、调用树、文件树、Mermaid、diff），提供变更前后有效的证据，并给出合并风险判断（单向门还是双向门，以及影响范围）。摘要可视化改编自 Dex Horthy 的 `show-me`，在技能的 `CREDITS.md` 中署名。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`2aecca1`](https://github.com/mattpocock/skills/commit/2aecca12ea9ff047f76c8178cb64dfeafd192abe) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`retro`** 晋升到 **Engineering** bucket，使它随 Claude Code 插件发布、拥有文档页，并在 `ask-matt` 中作为主流程在 `code-review` 之后的最后一步被路由。

  `retro`（用户调用）回顾一次编码会话，建议改 agent 的环境而不是代码：导航指针、自动检查、编码规范、引导文件、工具经济性、信息获取。它先对每条编码规范发现分类：机械性违规配一个确定性检查（linter 规则、pre-commit hook 或 CI job），`CODING_STANDARDS.md` 留给真正需要判断的调用。完全没有护栏的仓库本身就是一条发现。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`daa01d8`](https://github.com/mattpocock/skills/commit/daa01d8aa68ad5c61b68970ec2018d0ce9567be6) 感谢 [@mattpocock](https://github.com/mattpocock)! - 移除 **`resolving-merge-conflicts`** 技能。它不再需要，也没有替代技能：agent 在没有专门技能的情况下也能处理进行中的 merge 或 rebase 冲突。它从 Claude Code 插件、README 和 `ask-matt` 路由器中移除。其文档页 `https://aihero.dev/skills-resolving-merge-conflicts` 继续保留并标记为已归档。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`006a52b`](https://github.com/mattpocock/skills/commit/006a52be23e0178375e083e30535fa8224471f3e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把所有技能读写领域文档时使用的 `CONTEXT.md`/`CONTEXT-MAP.md` 约定统一重命名为 `GLOSSARY.md`/`GLOSSARY-MAP.md`（涉及 `domain-modeling`、`grill-with-docs`、`improve-codebase-architecture`、`setup-matt-pocock-skills`、`triage`、`tdd`、`diagnosing-bugs`、`ask-matt`、`codebase-design`、`wait-what`、`pr`），以及文档页和本仓库自己的根级术语表。

  如果你有此次变更之前创建的 `CONTEXT.md`（或 `CONTEXT-MAP.md`），请用 `git mv` 改到新名称：之后的技能只会查找 `GLOSSARY.md`/`GLOSSARY-MAP.md`。

### 补丁变更

- [#848](https://github.com/mattpocock/skills/pull/848) [`f02e2ed`](https://github.com/mattpocock/skills/commit/f02e2ed3624d031272f8547742d23bf6bca8b072) 感谢 [@mattpocock](https://github.com/mattpocock)! - `domain-modeling`：在讨论代码库术语、直接编写或编辑 GLOSSARY.md 或 ADR 时触发，替换更窄的“确定领域术语或统一语言”和“记录架构决策”表述。同时去掉“另一个技能需要维护领域模型”的限定，因为这是调用方技能明确说明的职责，不属于本描述。

- [#911](https://github.com/mattpocock/skills/pull/911) [`4f28947`](https://github.com/mattpocock/skills/commit/4f289474bad013fe2be8f8769d733f59d9103d6b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 给 `to-spec`、`code-review`、`setup-matt-pocock-skills`、`writing-fragments`、`writing-shape` 和 `wait-what` 的 `description` front matter 加上引号。[#905](https://github.com/mattpocock/skills/issues/905) 的 em-dash 清理留下了未加引号的冒号加空格，使这些块成为无效 YAML，导致 `skills.sh` 在发现阶段跳过全部六个技能，无法通过 `npx skills` 列出或安装。

- [#917](https://github.com/mattpocock/skills/pull/917) [`85f83d3`](https://github.com/mattpocock/skills/commit/85f83d3fde1d3a90d5c9a657f6998c79a6c37308) 感谢 [@mattpocock](https://github.com/mattpocock)! - `grilling`：更新每轮模板，用水平线（`---`）分隔连续的问题，而不是让它们挤在一起。

- [#879](https://github.com/mattpocock/skills/pull/879) [`d419977`](https://github.com/mattpocock/skills/commit/d419977fe07d9e1607d3523f3579310bbb076b93) 感谢 [@mattpocock](https://github.com/mattpocock)! - `grilling`：移除 `SKILL.md` 中的 em-dash，改用冒号和分号，让指令读起来是普通文本。

- [#905](https://github.com/mattpocock/skills/pull/905) [`e6e9577`](https://github.com/mattpocock/skills/commit/e6e957797d8cceb5b351c0dc840369523f9fb8fb) 感谢 [@mattpocock](https://github.com/mattpocock)! - 移除仓库散文中所有的 em-dash（文档、`SKILL.md`、ADR、`README.md`、脚本、JSON/YAML 元数据），逐句用逗号、冒号、句号、括号或连词改写，而不是机械替换字符。`CLAUDE.md`/`AGENTS.md` 现在要求不要重新引入 em-dash。

- [#878](https://github.com/mattpocock/skills/pull/878) [`e3e547b`](https://github.com/mattpocock/skills/commit/e3e547b57d549110a0aa6ff40fd7b871c01c76c9) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把跨技能调用统一为标准化的“调用 Skill 工具”指令，替换裸 `/skill` 文本，涉及 `code-review`、`diagnosing-bugs`、`grill-with-docs`、`grill-me`、`improve-codebase-architecture`、`tdd`、`to-spec`、`to-tickets`、`triage` 和 `wayfinder`。

  - 技能在散文中点名另一个技能（“运行 `/grilling` 技能”）并不能可靠地让它加载。这正是 `grill-with-docs` 被报告最多的问题背后的文档化痛点。直接点名工具（`Call the Skill tool with "grilling"`）旨在提高命中率。去掉开头的 `/` 也让指令对 harness 中立：它不再假设 Claude Code 的触发语法。
  - 需要多个技能的步骤现在写成多次调用（“Call the Skill tool twice, for `grilling` and `domain-modeling`”），而不是一次调用携带两个名称。
  - 在 `.agents/invocation.md` 中记录该约定，供后续技能遵循。

- [#880](https://github.com/mattpocock/skills/pull/880) [`1dab982`](https://github.com/mattpocock/skills/commit/1dab98299c3b81f560026c01b7ebf55ed5d91373) 感谢 [@mattpocock](https://github.com/mattpocock)! - 不再让技能通过 Skill 工具调用用户调用型技能：修复 `.agents/invocation.md` 中“其他技能不能调用它”不变量在 `to-spec`、`wayfinder`、`to-tickets`、`triage`、`code-review` 和 `diagnosing-bugs` 中的违反。

  - `to-spec`、`wayfinder`、`to-tickets`、`triage` 和 `code-review` 各自带有一条前置条件（“如果还没运行就运行 `/setup-matt-pocock-skills`”），PR [#878](https://github.com/mattpocock/skills/issues/878) 把它改写成了字面上的 `Call the Skill tool with "setup-matt-pocock-skills"` 指令。`setup-matt-pocock-skills` 是用户调用型，因此这些技能（无论用户调用还是模型调用）都不能调用它。五个技能全部改回让 agent 告诉人类去运行它的指令。
  - `diagnosing-bugs` 的 Phase 6 事后复盘向 `improve-codebase-architecture`（同样是用户调用型）的交接也一样，而且发生在自主、通常无人值守的修 bug 流程里，没有人类能接住失败的调用。直接移除这次交接而不是弱化，因为它在实际中很少触发。Phase 6 现在只剩 "Cleanup"；机械检查清单不受影响。
  - 给 `.agents/invocation.md` 的 "Dependencies between them" 小节增加一段例外说明：`Call the Skill tool with "name"` 约定只在被点名的技能是模型调用型时适用。这个小节是 PR [#878](https://github.com/mattpocock/skills/issues/878) 引入的，却没有与上方八行处的用户调用/模型调用不变量对齐；这个缺口正是这个 bug 扩散到六个调用点的主要原因。

  修复 [#453](https://github.com/mattpocock/skills/issues/453)。

- [#904](https://github.com/mattpocock/skills/pull/904) [`594f0f8`](https://github.com/mattpocock/skills/commit/594f0f83188921a60d45d63d6cdac509de20df2c) 感谢 [@mattpocock](https://github.com/mattpocock)! - `wait-what`：当仓库用 `GLOSSARY-MAP.md` 索引多个上下文、不保留单一根 `GLOSSARY.md` 时，跟随 `GLOSSARY-MAP.md` 找到正确的 `GLOSSARY.md`。

## 1.2.3

### 补丁变更

- [#779](https://github.com/mattpocock/skills/pull/779) [`efce423`](https://github.com/mattpocock/skills/commit/efce423018fc6468a3239621f1c1bcaacc723801) 感谢 [@mattpocock](https://github.com/mattpocock)! - 为 `diagnosing-bugs` 增加敏感信息脱敏。

  - 在 `SKILL.md` 中新增 **Redact** 小节。技能会让 agent 展示命令、输出和捕获的产物；该小节要求每一步都先脱敏：写 `<REDACTED>`，让循环从环境变量取值以把凭据留在环境里，只引用捕获产物中携带信号的行。
  - Phase 1 的完成标准原来写“粘贴调用及其输出”。现在改为展示脱敏后的内容，并且 Phase 1 要求用户提供**脱敏后**的捕获产物。
  - 在 `scripts/hitl-loop.template.sh` 中说明 `capture` 会把值回显到终端，因此用它获取观察结果，把登录留给 `step`。

- [#781](https://github.com/mattpocock/skills/pull/781) [`14bfbbd`](https://github.com/mattpocock/skills/commit/14bfbbd8654a8d2910299e1a004c19c1979687d8) 感谢 [@mattpocock](https://github.com/mattpocock)! - 从 `code-review`、`codebase-design` 和 `improve-codebase-architecture` 的子代理派发指令中移除 Claude Code 的工具名和 agent 类型名，让该步骤也能在 Codex 和其他 harness 上执行。

- [#783](https://github.com/mattpocock/skills/pull/783) [`c0fd1e9`](https://github.com/mattpocock/skills/commit/c0fd1e973e040347d424e09934099f1bd6c2dee0) 感谢 [@mattpocock](https://github.com/mattpocock)! - `wizard`：移除时间预估。模板去掉 `TOTAL_MINUTES` 和剩余时间显示，`stage` 只接受名称，进度按阶段计数。

## 1.2.2

### 补丁变更

- [#766](https://github.com/mattpocock/skills/pull/766) [`4aaccb5`](https://github.com/mattpocock/skills/commit/4aaccb58d40559d7e3c59a029b2290ae5ba538de) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 `writing-for-agents` 在 Codex 中重新可被模型调用。

  - 从 `agents/openai.yaml` 中移除 `policy.allow_implicit_invocation: false`。Codex 把这个技能从模型可见技能列表里过滤掉了，导致描述无法触发它，只有显式 `$writing-for-agents` 提及才有效。
  - 更新过时的 `interface.display_name` 和 `interface.short_description`，它们仍然指向旧的 `writing-great-skills` 技能。
  - 在 `README.md` 和 `skills/productivity/README.md` 中把该技能从 **User-invoked** 列表移到 **Model-invoked** 列表。

## 1.2.0

### 次要变更

- [#551](https://github.com/mattpocock/skills/pull/551) [`697d4ce`](https://github.com/mattpocock/skills/commit/697d4ce9742da558fd1ba6697c8e9775e2e302dd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 为每个技能的 Claude Code frontmatter 添加 Codex 元数据，让同一套技能在两种 harness 中无需生成副本即可工作。

  - 在每个 `SKILL.md` 旁添加 `agents/openai.yaml`，包含 Codex UI 元数据（`interface.display_name`、`interface.short_description`）。
  - 给每个用户调用技能标记 `policy.allow_implicit_invocation: false`，它是 `disable-model-invocation: true` 在 Codex 中的对应物，这样 Codex 会把它排除在隐式调用之外，同时显式 `$skill` 调用仍然有效。
  - 在 `.agents/invocation.md`、`CLAUDE.md` 和已推广 bucket 的 README 中记录双 harness 调用模型。
  - 添加指向 `CLAUDE.md` 的符号链接 `AGENTS.md`，让 Codex 读取同一份仓库指令。

- [#593](https://github.com/mattpocock/skills/pull/593) [`0f2bdbd`](https://github.com/mattpocock/skills/commit/0f2bdbdb06220d2df3718b8f0483157c6c8a8600) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`to-questionnaire`** 从 `in-progress/` 晋升到 **Productivity** bucket，使其随插件发布。它把一个你无法独自回答的决定变成一份给唯一能回答的人的 Markdown 问卷：可以异步填写，也可以在会议中一起完成。

  它的标志性动作是围绕**发送**而不是主题来盘问你：普通的 grilling 会审问主题本身，而这正是你在这里无法回答的，所以访谈只问你要把问卷发给谁、你需要什么回报，然后让每个问题都指向两者之间的差距。

  现在已接入为推广技能：插件条目、顶层与 Productivity README 的 **User-invoked** 列表、`docs/productivity/to-questionnaire.md` 文档页，以及 `ask-matt` 中的独立路由，把它定位为 `/grill-me` 的反面（盘问别人，而不是盘问自己）。

- [#680](https://github.com/mattpocock/skills/pull/680) [`b3376f8`](https://github.com/mattpocock/skills/commit/b3376f8d39848dd08572ec2667da4739a67c8c04) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`wizard`** 从 `in-progress/` 晋升到 **Engineering** bucket，使其随插件发布，并改为模型调用型。它生成一个交互式 bash 脚本，引导人类完成手动流程，例如第三方配置、一次性迁移、A→B 状态转换：打开每个 URL、说明点击哪里、捕获值并写入 `.env` 文件和 GitHub Actions secrets。

  令人愉悦的用户体验由随附的 `template.sh` 预先解决（带剩余时间的进度显示、确认门、跨平台打开 URL 含 WSL、隐藏输入 secret、幂等的 `.env` upsert、优雅降级的 `gh secret`/`gh variable` 写入、结束跳过摘要）。`STAGES` 标记以上的所有内容都是固定库，绝不手工编辑；技能只负责界定流程范围并编写它的各个**阶段**。

  归入 Engineering 而不是 Productivity：它会读取 `.env*`、`docker-compose*`、框架配置以及 `.github/workflows/` 中每一处 `secrets.*`/`vars.*` 引用来界定范围，写入 CI secrets，并用 `bash -n` 和 `shellcheck` 校验输出。

  因为是模型调用型，agent 在遇到只有人类能执行的步骤时可以立刻调用它，而不是把编号指令倒进聊天里指望用户照做。输入 `/wizard` 的体验与之前完全相同，模型调用只是**增加**了 agent 的触达范围。描述本身写明了何时触发的指针：它产出什么，四个触发分支（配置基础设施、设置凭据或 CI secrets、操作不熟悉的第三方控制台、一次性迁移或切换），以及明确的非触发条件：不要为 agent 自己能执行的步骤调用它。agent 能做的事就该由 agent 做；wizard 是给那些点击、审批和控制台操作准备的。在写入任何一行前确认阶段列表，现在也兼作 agent 在构建中途触发它时的提议。

  现在已接入为推广技能：插件条目、顶层与 Engineering README 的 **Model-invoked** 列表、`docs/engineering/wizard.md` 文档页，以及 `ask-matt` 中针对只有人类能执行的步骤的独立路由。模型调用也让它不再受 [#693](https://github.com/mattpocock/skills/issues/693) 的影响，该 issue 会从 Claude 桌面端和网页端的列表中丢弃用户调用型技能。

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 围绕两个想法重塑 **`prototype`** 技能：演示物是**单个可分享的 HTML 文件**，原型是**一手来源**。

  逻辑分支现在生成一个自包含文件（纯 HTML/CSS/JS，无构建，无服务器），不再是终端应用。非开发者可以双击打开，用自己领域的语言操作它：带标签的状态面板、始终可用的自由试验按钮，以及一组标签页式的**引导演练**，每个演练是一个场景，下方列出按顺序要点击的按钮。可移植的纯逻辑模块仍然会提升到真实代码中；HTML 外壳是一次性的。

  一次性不再意味着删除。原型回答完问题后不会直接移除，而是作为可运行的证据保存在从 main 拉出的临时分支（`prototype/<name>`）上，并在实现 issue 上留下指向它的上下文指针，这样 main 分支只保留经过验证的决定，探索过程仍然可找。答案（结论加问题）仍会持久记录在 issue、ADR 或 commit 中。

- [#536](https://github.com/mattpocock/skills/pull/536) [`42a5b70`](https://github.com/mattpocock/skills/commit/42a5b70fcacc7baff1977b13f3919fb2f63af14e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 以原生 **Claude Code 插件**形式发布技能集，并在 Claude Code 官方市场上架。现在你可以把推广技能作为受管理的只读 bundle 订阅，而不必复制可编辑文件：

  ```bash
  claude plugins install mattpocock-skills
  ```

  或者在会话中：

  ```
  /plugin install mattpocock-skills
  ```

  无需先添加 marketplace：官方 marketplace 默认已配置。

  `.claude-plugin/plugin.json` 携带完整插件元数据（version、description、author、license、keywords）以及显式的推广技能列表。`skills.sh` 仍然是通用安装器（也是目前 Codex 和其他 harness 的路径）；原生 Codex 插件暂缓，原因见 `.agents/adr/0002-ship-as-a-claude-code-plugin.md`。

- [#751](https://github.com/mattpocock/skills/pull/751) [`355fa74`](https://github.com/mattpocock/skills/commit/355fa7420b418af838998f7ec4365ceda1c8dfcc) 感谢 [@mattpocock](https://github.com/mattpocock)! - 添加 **`wait-what`**，一个针对模型啰嗦的一词纠正。消息没讲清楚时就输入它，agent 会重新解释：补充一点上下文，使用 ASD-STE100 简化技术英语，并使用你 `CONTEXT.md` 中的统一语言。用户调用，只有三行。

  机制就在名字里。简洁类技能会因为不断增长而失效（400 行的技能仍然会让模型啰嗦），所以这个技能只有一个精确的引导词，别的一概没有。描述*输出*的名字（`/tldr`、`/no-fluff`）只会让模型删词，反而让你更困惑；命名*听者*的状态则同时要求两半：更少的词**和**你缺失的上下文。它还复用你全局 `CLAUDE.md` 中已有的引导词，因此技能、`CLAUDE.md` 和每个 `CONTEXT.md` 都使用同一组词。

  它修复一条消息，不能预防下一条。术语的根治方法是提前用 `/grill-with-docs` 建立共享语言；当你还没有共享语言时，就用这个技能。

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 `/wayfinder` 的单位命名**决策 ticket**，并用子代理并行烧掉 research ticket。

  人们总是把 wayfinder ticket 当作普通的*实现* ticket，即构建工作的一个切片，而 wayfinder 实际上把它们当作**决策 ticket**：解答本身就是一个决策的问题。技能描述和开头行现在引入这个术语并说明它为什么成立，`ask-matt`、engineering README 的简介和文档页同步更新；术语确立之后，“ticket”仍作为日常用词保留。`CONTEXT.md` 把 **Decision ticket** 记录为领域术语，因此“避免使用 ticket”的指引不再与 wayfinder 有意使用这个词相矛盾。

  Research ticket 不再留到单独启动的会话处理。Research 仍然是真正的 ticket 类型，它是下游决策依赖的共享阻塞项，而 frontier 的阻塞边正是用来呈现这种依赖的。变化的是解决方式：因为 research 属于 AFK，制图不会停下来读它。创建 ticket 之后，制图会话会给每个 research ticket 启动一个 `/research` 子代理并行完成，把发现保存在临时 `research/<name>` 分支上并留下上下文指针。Research ticket 是*每个会话只处理一张 ticket* 规则的唯一例外。

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - **破坏性变更：**把 **`writing-great-skills`** 重命名为 **`writing-for-agents`**，重构内容，并增加一个新的引导词。

  这份参考现在覆盖 agent 消费的任何文档，包括技能、`AGENTS.md` / `CLAUDE.md`、通过指针到达的文档，而不仅仅是技能。`GLOSSARY.md` 并入 `SKILL.md`（每个术语只有一处权威说明；`_Avoid_` 同义词列表和独立的 Predictability 定义被移除）；仅与技能相关的机制（frontmatter、模型调用与用户调用、路由技能、调用维度的拆分）移到新的 `SKILL-MECHANICS.md`。技能现在是**模型调用型**：在创建或编辑技能或修改 `AGENTS.md`/`CLAUDE.md` 时触发。`ask-matt` 的指针也更新了。请按新名称重新安装；旧名称已消失，没有别名。

  精简小节增加了 **cache** 这个概念。单一事实来源现在越过文档延伸到环境：`package.json` 脚本、配置文件、目录布局、`--help` 输出本身就是权威，因此复述它们的文档只是查找结果的缓存，只有当查找本身昂贵时才值得加载。正向目标是缓存 agent 无法通过查看获得的内容（未写明的约定、某个选择背后的原因、配置不会透露的坑），把单文件、单命令就能查到的内容留给环境，这样它们不会过时。

- [#533](https://github.com/mattpocock/skills/pull/533) [`45afd80`](https://github.com/mattpocock/skills/commit/45afd8074a8b7de5fe073845d080fa9dd6c429fa) 感谢 [@mattpocock](https://github.com/mattpocock)! - 给 **`improve-codebase-architecture`** 技能的 Explore 步骤添加 YAGNI 范围过滤器。它不再均匀扫描整个仓库，而是聚焦到实际发生变更的地方：如果你指定了方向就按方向来，否则读取最近约 20 条 commit 消息，让探索偏向活跃开发的路径。没人碰的代码中的深化机会是永远不会兑现的重构，杠杆只在持续编辑的地方产生回报，因此报告不再整理仓库中休眠的角落。

### 补丁变更

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 强化 `/ask-matt`：路由器现在覆盖阶段边界、两个 wayfinder 常见错误，以及两个之前从未提及的技能。

  **阶段边界。**一个**阶段**是会话内的一块工作，例如 grilling、实现、QA；两个阶段之间的边界是你决定如何处理已积累上下文的地方。原来的两条 `Crossing sessions` 被替换成决策树，按顺序列出全部五个选项（**继续**、`/clear`、`/handoff`、**subagent**、`/compact`），推理过程披露在新的 `PHASE-BOUNDARIES.md`。随附三个修正：

  - **`/handoff` 被过度吹捧了。**它看起来像上下文窗口之间的通用桥梁，实际上范围很窄：只有当某些东西需要*跨越*时你才需要它，例如新的 harness、新的目录、同事，或者阶段中途分叉的支线任务。它买来的是可移植性。
  - **`/compact` 是默认项，不是第一选择。**它位于决策树底部，排在前面四个更便宜或更精确的问题之后。一上来就用它，会得到一场对摘要抹平的内容自信地犯错的会话。
  - **完全缺失的两个分支。****继续**是应该最先排除的选项，它是唯一能让对话保持为一手来源而不是摘要的移动；而 **subagent** 负责范围足够小、可以 AFK 执行的工作。

  上下文卫生的逃生口现在说 `/compact` 而不是 `/handoff`（相同 harness、相同目录、处于边界，handoff 条款不适用），smart zone 的数值从约 120k 更新为约 150k token。

  **Wayfinder 路由。**人们在使用最重、认知需求最高的流程时最常犯的两个错误：

  - **过度伸手。**它比单次 grill 更慢也更密集，因此被标记为最重的流程，只留给确实无法装进一个会话的想法；范围清晰的功能应该用 `/grill-with-docs`，不是这里。
  - **在交接处迷路。**地图清空后，wayfinder 交出结果而不是直接构建：汇入主流程的 `/to-spec`（把地图中已链接的决策折叠成可执行的计划），而不是让地图直接循环到 `/implement`。直接进入 `/implement` 只适用于最后发现确实很小的任务。

  **缺失的路由。**`/grilling` 和 `/resolving-merge-conflicts` 之前完全不在路由器中，现在已加入；`grill-me` 与 `grill-with-docs` 按你是否在某个工作目录中来区分。

- [#502](https://github.com/mattpocock/skills/pull/502) [`44eed54`](https://github.com/mattpocock/skills/commit/44eed545186ffd0263e8004867750b80cfddd215) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 `/setup-matt-pocock-skills` 更友好，并让本地 Markdown tracker 与当前规范一致。

  - **Triage 标签**只在安装了 `triage` 技能时才询问，并且是一个默认推荐“是”的问题（“保留默认 triage 标签吗？”），而不是审问式地要求覆盖。未安装 `triage` 时，这一节以及 `docs/agents/triage-labels.md` 会被跳过。
  - **外部 PR 作为请求入口**不再是设置问题。GitHub/GitLab 模板仍然带有该开关，默认关闭；用户稍后可以在 `docs/agents/issue-tracker.md` 中打开。
  - **领域文档**默认使用单上下文，不再询问；只有仓库呈现出 monorepo 信号时才提供多上下文选项。
  - **本地 Markdown ticket**现在每个 ticket 一个文件，放在 `.scratch/<feature>/issues/<NN>-<slug>.md` 下，绝不再用单一的 `tickets.md`。`/to-tickets` 与本地 issue tracker 模板现在一致，spec 文件名为 `spec.md`（不是 `PRD.md`）以匹配 `/to-spec`。

  `setup-matt-pocock-skills` 和 `to-tickets` 的文档页已重新同步。

- [#532](https://github.com/mattpocock/skills/pull/532) [`170ad48`](https://github.com/mattpocock/skills/commit/170ad48655825783d0193e850e31a9aac957bb95) 感谢 [@mattpocock](https://github.com/mattpocock)! - 重写 **`grilling`** 以适用于通用场景。它的描述和正文不再把访谈限定为软件计划：`"this plan"` 改为 `"this"`，`"enact the plan"` 改为 `"act on it"`，`"exploring the codebase"` 改为 `"exploring the environment"`。技术本身不变，现在读起来是对任何计划、决策或想法的压力测试。

- [#593](https://github.com/mattpocock/skills/pull/593) [`a4b2009`](https://github.com/mattpocock/skills/commit/a4b2009a1a3ac9575506c10b4c84f08f9bba7a38) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`grilling`** 从逐题提问改为按轮提问。它现在先画出决策树，在一轮编号问题中问完整个 **frontier**（所有前置条件已满足的问题），再根据用户回答重新计算 frontier 并进入下一轮。同样的 13 个问题从 13 轮压缩到约 3 轮。环境能回答的事实交给后台子代理处理，研究不会阻塞该轮：只有依赖进行中探索结果的问题才需要等待。frontier 为空时会话结束。

  每轮中的每个问题都以固定格式输出：`❓ **Q1** - **<title>**`，然后是正文（散文或选项），最后是单独一行 `➡️` 推荐答案。一轮读起来是可扫描的编号列表，每个推荐答案在视觉上与问题分开，你可以按编号回答而不是引用问题。

  `grill-me`、`grill-with-docs` 和 `triage` 也会一轮一轮运行 frontier；`triage` 的 grill 步骤和 `grilling` 的 Codex `short_description` 现在都如此描述，而不是旧节奏。逐题提问的退出选项（全局 `CLAUDE.md` 中的一行）保持不变。

- [#752](https://github.com/mattpocock/skills/pull/752) [`c66bdee`](https://github.com/mattpocock/skills/commit/c66bdeeee002d81e3f8b21403c07f9a0d7bea6da) 感谢 [@mattpocock](https://github.com/mattpocock)! - 从仓库移除六个技能。它们都不在 Claude Code 插件中，但都可以通过 [skills.sh](https://skills.sh/mattpocock/skills) 安装，而 skills.sh 会提供仓库中的每个技能，因此这次移除也改变了该列表，下面说明每个技能去了哪里。

  四个退役技能，各自已经被能更好完成工作的技能吸收：

  - **`ubiquitous-language`** → **`/domain-modeling`**，后者构建并维护整个领域模型，而不是从一次对话里倒出一份术语表。
  - **`design-an-interface`** → **`/codebase-design`**。没有丢失内容：“design it twice” 技巧（并行子代理生成截然不同的设计，源自 Ousterhout）作为 `DESIGN-IT-TWICE.md` 随该技能发布。
  - **`qa`** → **`/triage`** 和 **`/to-tickets`**。
  - **`request-refactor-plan`** → **`/to-spec`** 和 **`/improve-codebase-architecture`**。

  另外两个只属于作者本人、绑定在自己机器上且从未打算给别人用；`personal/` bucket 也随之移除：

  - **`edit-article`**
  - **`obsidian-vault`**，它硬编码了作者自己的 Obsidian vault 路径。

  `skills/deprecated/` 继续作为 bucket 存在，目前为空。`skills/in-progress/` 不变，现在按其本来面目描述：一个有意公开的 beta 通道，可通过 skills.sh 逐个安装。

- [#734](https://github.com/mattpocock/skills/pull/734) [`a2f9333`](https://github.com/mattpocock/skills/commit/a2f9333669ff53db762c87ecda5a15442060a3be) 感谢 [@mattpocock](https://github.com/mattpocock)! - 完成 `to-prd` → `to-spec` 改名：“spec” 现在是发布文本中唯一使用的术语。

  - **`to-spec`** 不再以“你可能知道这份文档叫 PRD”开头，该括号说明已从技能和文档页移除。本地 Markdown tracker 模板也去掉同样的含糊措辞。
  - **`code-review`** 在 frontmatter 描述、双轴摘要以及 spec 来源搜索顺序中，都改为谈论来源 issue/spec，而不是 issue/PRD。两个 README 都已重新同步。
  - **GitHub 和 GitLab tracker 模板**现在写“此仓库的 issue 和 spec 以 GitHub/GitLab issue 形式存在”，它们在更新本地模板时被遗漏在 “PRDs” 上，导致过时术语传播到每个写入的仓库。
  - **`docs/engineering/research.md`** 指向了 `https://aihero.dev/skills-to-prd`，这是改名后的技能的死链接；现在像其他十九个文档页一样链接到 `to-spec`。

  CHANGELOG 和现有 changeset 在记录改名本身时仍然使用 PRD，这是正确的。

## 1.1.0

### 次要变更

- [#406](https://github.com/mattpocock/skills/pull/406) [`930a450`](https://github.com/mattpocock/skills/commit/930a450089f77a49af09001d955db8452a4b867d) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 **`ask-matt`** 路由器跟上完整技能集。它现在覆盖之前缺失的五个技能：**`tdd`**（作为 `implement` 驱动的红绿引擎融入主流程）、**`diagnosing-bugs`**（新的 “Something's broken” 入口，之前 bug 没有路由）、**`domain-modeling`** 和 **`codebase-design`**（新的 “Vocabulary underneath” 小节），以及 **`grilling`**（共享的访谈原语）。`prototype` 作为独立技能被补充完整，描述从 “user-invoked skills” 扩展为 “the skills”。在 `CLAUDE.md` 中添加一条维护规则：未来任何技能新增、重命名、移除或流程变化都会触发 `ask-matt` 复查，与现有的文档页同步规则并列。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 晋升并加固 **`code-review`**。进行中的 **`review`** 技能重命名为 **`code-review`**，并从 `in-progress/` 移到 `engineering/`：现在随插件发布，列在顶层和 Engineering README 的模型调用列表中，并拥有文档页 `docs/engineering/code-review.md`。`/implement` 技能和文档都指向 `/code-review`。

  它还在 Standards 轴上新增常驻的 **Fowler 代码异味基线**：约 12 条高信号的 “Bad Smells in Code”（Mysterious Name、Duplicated Code、Feature Envy、Data Clumps、Primitive Obsession、Repeated Switches、Shotgun Surgery、Divergent Change、Speculative Generality、Message Chains、Middle Man、Refused Bequest），内联到 `SKILL.md` 中，作为仓库自身规范之外的固定基线，而不是第三条轴。两条约束规则保证安全：仓库文档化的规范优先于基线；每种异味都只报告为需要判断的建议，绝不作为硬性违规。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 从两个方向强化 **`grilling`**。

  **确认门。**在你确认已经达成共识之前，agent 不会执行计划，这把技能原有的“达成共识”完成标准变成了显式的停止门。`description` 还引入了预训练的 **`grill`** 引导词（“Grill the user relentlessly”）以提高调用命中率，文档页也已同步。

  **事实与决策。**Grilling 现在区分*事实*（查出来，即探索代码库）与*决策*（交给人类并等待回答）。原来那条笼统的话“如果一个问题能通过探索代码库回答，就去探索代码库”是为真人实时在场写的，但一旦另一个技能在解决 ticket 的框架中运行 grilling，它就会被理解为也可以自主回答*决策*。把两者分开可以阻止 grilling agent 抢跑并回答自己的问题。

- [#463](https://github.com/mattpocock/skills/pull/463) [`af6d692`](https://github.com/mattpocock/skills/commit/af6d6922c3e2b5288eef155346cbe319e4ed3bd0) 感谢 [@mattpocock](https://github.com/mattpocock)! - 给 **`writing-great-skills`** 添加两个相邻的引导失效模式，都关于你认为“关闭”的语言仍然在引导 agent。**否定（Negation）**，即*大象*，是用禁止来引导：点名不要做的事会把被禁止的行为拖进上下文，让它*更*容易被使用，而不是更不容易（不要想大象），所以解药是用**正面**方式提示。**负空间（Negative Space）**，即*虚空*，是对你*没有写*的内容所进行的引导视而不见：技能未做决定的每一项都委托给 agent 的先验，而不是保持中立，所以解药是阅读草稿中的沉默，并有意决定每一处省略（补上，或作为真实的**分支**敞开）。保留为两条而不是一条，因为它们有不同的诊断方式和不同的解药，每条都有完整的 `GLOSSARY.md` 条目和 `SKILL.md` 失效模式要点，与其他失效模式的承载方式一致。

- [`850873c`](https://github.com/mattpocock/skills/commit/850873cd73d5f81826ebf512ad35d2b1e113001f) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 **`prototype`** 技能可被模型调用，这样 agent 可以自主调用它（其他技能也可以）。它的描述围绕引导词 *prototype* 重写：回答设计问题的临时代码，每个分支一个触发条件（状态/逻辑合理性检查，或 UI 探索）。

- [#409](https://github.com/mattpocock/skills/pull/409) [`0d74d01`](https://github.com/mattpocock/skills/commit/0d74d01cbc64ca27778a49b38599f70c534e76a0) 感谢 [@mattpocock](https://github.com/mattpocock)! - 添加 **`research`** 技能：一个小型的模型调用技能，启动**后台 agent** 针对**一手来源**（官方文档、源码、规范、第一方 API）调查问题，然后把一份带引用的 Markdown 文件留在仓库保存此类笔记的位置。它是可委托的阅读体力活：你继续工作，它负责阅读，最后交给你一份文档用于 grilling、规划或设计。它列在顶层和 Engineering README 的模型调用列表中，加入 `.claude-plugin/plugin.json`，拥有文档页 `docs/engineering/research.md`，并在 `ask-matt` 中作为独立技能路由。

- [#469](https://github.com/mattpocock/skills/pull/469) [`a0329ba`](https://github.com/mattpocock/skills/commit/a0329ba95751f58566ed7ab484475917a68f1629) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`to-issues`** 技能拆成精简的 **Process** 和 **Reference** 两部分，并教它处理**大范围重构**：一项机械性变更（例如重命名一列）的**影响范围**横跨整个代码库，同时打断数千个调用点，导致没有任何垂直切片可以保持绿灯。起草步骤现在指向两个并置的参考块：用于普通 tracer bullet 的 **Vertical slice rules**，以及 **Wide refactors**。后者按 **expand-contract** 切分变更（在旧形式旁扩展新形式，按影响范围分批迁移调用点，然后收缩移除旧形式），让 CI 在每批之后都保持绿灯；如果做不到，则只在最后的集成验证 issue 上验证。issue 正文模板也移入 Reference。

- [#464](https://github.com/mattpocock/skills/pull/464) [`386d4ff`](https://github.com/mattpocock/skills/commit/386d4ff719a7c420ad1454232d0436b01f1b8c17) 感谢 [@mattpocock](https://github.com/mattpocock)! - 统一规划类技能。**`to-prd` 重命名为 `to-spec`**，“spec” 现在是唯一贯穿的术语（开头仍保留“你可能知道这份文档叫 PRD”以便发现）。**`to-plan` 和 `to-issues` 合并为 `to-tickets`，`to-issues` 被删除。**

  `to-tickets` 把计划、spec 或对话拆成一组 **ticket**：tracer-bullet 垂直切片，每个都声明自己的**阻塞边**。同一份产物会根据 `/setup-matt-pocock-skills` 配置的 tracker 有两种读法：**本地文件**（`tickets.md`）把阻塞边写成文本，你手工从上到下推进；**真实 tracker** 把它们写成原生阻塞链接，因此任何阻塞项已完成的 ticket 都在 frontier 上，多个 agent 可以同时运行。无论哪种方式，阻塞边都保存在 ticket 中；媒介只决定是否有东西并行处理它们。

  发布时优先使用 tracker 的**原生子 issue** 表示父级到切片的关系，在 tracker 支持时使用**原生阻塞边**表示 `Blocked by`，并把 `## Parent` / `## Blocked by` 正文小节作为回退。`"What to build"` 模板指向 `/prototype` 代码所在的位置，而不是内联一段代码。

  `ask-matt` 的主流程现在路由 `idea → /to-spec → /to-tickets → /implement`，并新增了面向人类的文档页 `docs/engineering/to-spec.md` 和 `docs/engineering/to-tickets.md`。

- [#464](https://github.com/mattpocock/skills/pull/464) [`0557d57`](https://github.com/mattpocock/skills/commit/0557d57579d9b3d39839fdaf8d4a6542b17539ce) 感谢 [@mattpocock](https://github.com/mattpocock)! - 确立 wayfinder 在文档中的位置：它是**情境入口**，不是新的主入口流程。以 grill 为主导的 *idea → ship* 链路仍是正门（把 wayfinder 加冕为默认主干是 v2 级别的动作，不是 1.1）。**`ask-matt`** 路由器现在点明 wayfinder 的具体触发场景（绿地项目，或大到一次会话装不下的功能构建），两个 grill 正门（**`grill-me`**、**`grill-with-docs`**）也会向上指向 wayfinder，处理一次会话装不下的大工程，让读者从实际起点就能发现这个入口。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 晋升并重新定位 **`wayfinder`**：用于规划超出一次 agent 会话容量的大块工作。它从 `in-progress/` 移到 `engineering/`，加入插件条目、顶层与 Engineering README 的 **User-invoked** 列表、文档页 `docs/engineering/wayfinder.md` 以及 `ask-matt` 路由，以成熟技能的身份落地。促成它的重命名和重新定位如下：

  - **`decision-mapping` 重命名为 `wayfinder`**，调用方式为 `/wayfinder`。“决策地图”既行话又不准确，只有一种 ticket 类型真正是决策。新的定位改为在迷雾问题中规划路线，给出一致的引导词框架（**战争迷雾**、**frontier**、**地图**），而不是在术语上再叠一个新发明。
  - **以目的地为引导词。**Wayfinding 是找到通往目的地的*道路*，而不是直接冲去构建。命名目的地是制图的第一步，它固定范围并塑造每张 ticket，因此地图新增 `## Destination` 字段，每次会话以此为基准，triage 在创建任何 ticket 之前先钉住它。
  - **规划，而不是执行。**地图产出**决策，而不是交付物**；当别人开始构建之前已经没有需要决定的事情时，它就完成了。具体工作可以在 Notes 中覆盖这一点。
  - **地图是索引，不是仓库。**一个决策只存在一个地方，即它的 ticket，因此地图只做摘要和链接，绝不重复；把迷雾转化为 ticket 时清除已经毕业的部分，不让内容同时留在两处。
  - **默认协作。**地图从本地 Markdown 文件移到仓库的 issue tracker：一个 `wayfinder:map` issue，其 ticket 是它的子 issue，整个团队可以关注同一个 URL。会话以低分辨率加载地图，按需放大到具体 ticket。Wayfinder 继续通过 `docs/agents/issue-tracker.md` 中的指针保持 tracker 无关（GitHub、GitLab、本地 Markdown），`setup-matt-pocock-skills` 会生成 "Wayfinding operations" 小节。
  - **通过指派认领，而不是标签。**会话通过把 ticket 指派给驱动开发者来认领它，被指派者*就是*认领，从而把标签词表释放给 `wayfinder:<type>`。
  - **原生阻塞。**阻塞关系优先使用 tracker 的原生依赖关系，它会在 tracker 自己的 UI 中可视化 frontier，人类无需打开地图就能看到哪些可以拿。GitHub 和 GitLab 模板都写明原生做法，并提供正文约定作为回退。
  - **区分迷雾与范围外。**地图有两个命名直白的小节：`## Not yet specified`（范围内的迷雾，随 frontier 推进而毕业）和 `## Out of scope`（超出目的地的工作，已关闭且永不毕业），这样超出目的地的工作不再看起来像可拿的 frontier。
  - **第四种 `task` ticket 类型。**用于阻塞决策的字面人工工作（开通访问权限、迁移数据、注册服务），这是唯一*执行*而不是决策的类型，价值在于解除某个决策的阻塞。
  - **HITL / AFK ticket 分类。**每种 ticket 要么是 **HITL**（human in the loop，人类在场：grilling、prototype），要么是 **AFK**（agent 独自执行：research；task 两者皆可）。HITL ticket 只能通过实时交流解决，因此“等待人类”自然从标签中得出，一个自己回答自己问题的 grilling agent 按定义就违反了 HITL。（这修复了学员报告的 `/wayfinder` 盘问*自己*而不是人类的问题。）
  - **恢复无迷雾早退。**如果开场的广度优先 grilling 没有发现迷雾，这段旅程小到一次会话就够，于是停下来询问你希望如何继续，而不是构建没人需要的地图。

### 补丁变更

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`tdd`** 重塑为纯参考型技能，并补上一个缺失的反模式。

  **纯参考。**红 → 绿 → 重构循环由模型已经掌握的引导词锚定，逐步的 Workflow 很大程度上是在复述这个循环。删除了 Workflow 和每轮检查清单，把它们唯一持久的想法（垂直切片与 tracer bullet）融入 Anti-patterns 小节和简短的 Rules-of-the-loop 列表。引入 **seam** 作为测试放置位置的引导词：只在事先约定的 seam 上测试，任何测试编写前都要与用户确认。同时移除重构阶段，TDD 现在只有红 → 绿；重构属于 review 阶段，因此重构规则和 `refactoring.md` 移到 `code-review`。

  **重言式测试。**新增 tautological-test 反模式：如果测试的断言按照与代码相同的方式重新计算，它就会构造性地通过，提供零信心，这与已经覆盖的实现耦合反模式不同。在同样的位置新增对等条目：一条 Philosophy 原则（期望值必须来自独立的真实来源）、一道检查清单门，以及 `tests.md` 中的一组 BAD/GOOD 示例。

- [`e00eadb`](https://github.com/mattpocock/skills/commit/e00eadb4bb32c3d5a631ead1a5ed5d6a7c5f74e2) 感谢 [@mattpocock](https://github.com/mattpocock)! - 扩展 **`triage`** 技能以分诊外部 pull request，把 PR 当作附带代码的 issue，走相同的角色和状态机。PR 与 issue 一起内联流转（由每个仓库的设置开关控制），发现阶段只暴露外部 PR，原来只针对 bug 的“复现”步骤泛化为“验证声明”步骤，冗余检查会把已经实现的请求解决为 `wontfix`，而不会污染越界知识库。`setup-matt-pocock-skills` 为 GitHub/GitLab 增加了“把 PR 当作请求入口”的开关。

- [#472](https://github.com/mattpocock/skills/pull/472) [`d869d45`](https://github.com/mattpocock/skills/commit/d869d45afc32beab1c2d1350f8de5e81589512cd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 修复 **`wayfinder`** 硬编码 issue tracker 文档路径的问题，它破坏了其余技能套件依赖的间接层。

  `to-issues`、`to-prd` 和 `triage` 从不写死路径：它们通过 `setup-matt-pocock-skills` 写入 `CLAUDE.md` / `AGENTS.md` 的 `### Issue tracker` 块解析 tracker，该块指向 tracker 文档所在位置。Wayfinder 却钉死了字面路径 `docs/agents/issue-tracker.md`，因此在把 agent 文档放在别处的仓库中，它会悄悄回退到本地 Markdown tracker，即使 `CLAUDE.md` 明确声明使用 GitHub issue。现在它通过同样的指针解析文档，并按名称读取其中的 "Wayfinding operations" 小节，让整个套件的间接层保持一致。

## 1.0.1

### 补丁变更

- [`d20ee26`](https://github.com/mattpocock/skills/commit/d20ee2684e2a9442698ac3c1e0f2c5b68c4cf296) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 **`teach`** 技能优先复用。课程现在由 `./assets/` 中可复用的**组件**构建，包括样式表、测验控件、模拟器、图表辅助工具。复用是默认行为：agent 在编写课程前先读取 `./assets/`，基于现有内容构建，并把任何新的可复用内容抽取为组件而不是内联。

## 1.0.0

### 主要变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 添加 **`ask-matt`** 技能：一个用户调用的路由器，根据你的情况指向合适的技能或流程。

  **破坏性变更：**`ask-matt` 在其他用户调用技能之上路由，因此它期望这些技能都已安装。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 添加共享设计技能，并把现有技能重新接到它们之上。

  - 新增 **`codebase-design`** 技能：深模块词汇（module、interface、depth、seam、adapter）以及把大量行为藏在小接口背后的原则。原来位于 `improve-codebase-architecture/LANGUAGE.md` 的语言现在在这里，并泛化为跨技能复用。
  - 新增 **`domain-modeling`** 技能：主动构建并打磨项目的领域模型，用术语表检验术语，并保持 `CONTEXT.md` 和 ADR 最新。
  - `improve-codebase-architecture` 现在从 `/codebase-design` 获取架构词汇，从 `/domain-modeling` 获取领域模型。
  - `tdd` 现在依赖 `/codebase-design` 提供接口设计指导，其内联的 `deep-modules.md` / `interface-design.md` 笔记被移除，改用共享技能。
  - `grill-with-docs` 现在通过 `/domain-modeling` 内联构建领域模型。

  **破坏性变更：**这些技能现在依赖新的 `codebase-design` / `domain-modeling` 技能，因此必须同时安装它们。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 移除 **`caveman`** 和 **`zoom-out`** 技能。

  - `caveman` 是作者测试的另一个技能的重复，从未打算公开。
  - `zoom-out` 在实际中没有被使用，因此从仓库移除。

  **破坏性变更：**两个技能都已移除。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`diagnose`** 技能重命名为 **`diagnosing-bugs`**。

  **破坏性变更：**调用方式改为 `/diagnosing-bugs`，旧的 `/diagnose` 名称不再存在。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 用 **`writing-great-skills`** 替换 **`write-a-skill`**。

  - 移除 `write-a-skill`。
  - 新增 `writing-great-skills`（及其 `GLOSSARY.md`）：编写和编辑高质量技能的参考，包含让技能可预测的词汇和原则，把无效内容追查到句子级别。
  - 将 `grilling` 暴露为模型调用技能：它是 `grill-me` 和 `grill-with-docs` 背后可复用的访谈循环。

  **破坏性变更：**`write-a-skill` 已移除，改用 `writing-great-skills`。

### 次要变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 添加 **`resolving-merge-conflicts`** 技能：处理进行中的 git merge 或 rebase 冲突的循环。独立使用，不依赖其他技能。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 在文档中把技能分类从 **Commands / Skills** 重命名为 **User-invoked / Model-invoked**，并添加 `docs/invocation.md` 定义两者的区别：用户调用技能只能通过手动输入触达，用于编排流程；模型调用技能可以在任务匹配时自动触达。用户调用技能可以调用模型调用技能，但不能调用另一个用户调用技能。

### 补丁变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 收紧 **`review`** 技能：fail-fast 引用检查、规则单一来源，以及删去无效内容。
