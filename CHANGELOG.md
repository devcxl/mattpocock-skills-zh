# mattpocock-skills

## 1.4.10

### Patch Changes

- GitLab 模板：改用 `glab mr note create` 给合并请求写评论，因为 glab 已弃用裸 `glab mr note` 上的 `--message`。感谢 @akunzai。

- domain-modeling: 当一个泛称名词在同一语境下会有两种含义时，用拥有它的概念来**限定**它（**Message Action**，而不是 **Action**）。

- `setup-matt-pocock-skills` 不再指示 agent 通过符号链接的 `CLAUDE.md` 或 `AGENTS.md` 进行编辑，这可能会修改仓库之外的文件。感谢 @deniskern 报告此问题。

- `wayfinder`: 当不再有前沿 ticket 时，agent 会询问用户如何把**尚未明确**转化为 ticket；地图只有在**尚未明确**为空时才算完成。感谢 @guywal 报告此问题。

- `wayfinder`: research ticket 总是会阻塞讨论其发现的 grilling ticket，因此发现绝不会被记录为用户并未做出的决策。感谢 @adamslowe 报告此问题。

- `wizard` 在提示处按下回车时，不再用一个空值覆盖它无法解码的已保存 `.env` 值（例如 `"pa\$\$word"`）：它会给出警告，并要求重新输入该值（[#1500](https://github.com/mattpocock/skills/issues/1500)）。感谢 @shuhuNB515。

## 1.4.9

### Patch Changes

- 实现：让 code-review 审查本次会话中产生的所有提交，这样审查范围就明确了，它也不会停下来询问要审查哪些提交。感谢 @Tsury ([#1606](https://github.com/mattpocock/skills/issues/1606))。

- 将正在开发的 **`chief-of-staff`** skill 重命名为 **`ea`**。它的定位围绕你能获得的价值重新设计：一位可以接手你交办的任何事情的 executive assistant，并会记住它学到的内容，因此你永远不必管理它的 context。它通过委派给 subagents 来保持 context 清晰。它的 Delegate、Remember 和 After friction 部分保持不变。通过 `/ea` 调用它。

## 1.4.8

### Patch Changes

- code-review：移除 Standards 和 Spec 子 agent 简述中的“400 字以内”限制；该限制会在大型 diff 中悄然遗漏发现项。感谢 @kashman001（[#1594](https://github.com/mattpocock/skills/issues/1594)）。

- improve-codebase-architecture：直接以名称引用 `codebase-design` 技能，而不是将其称为 `/codebase-design` 斜杠命令，因为没有这类命令的 harness 无法执行。感谢 @kashman001（[#1595](https://github.com/mattpocock/skills/issues/1595)）。

- 移除 **`setup-pre-commit`** 技能。它被冻结在 `misc/` 中，最后一步还会暂存并提交所有已更改文件，把无关的进行中工作一并提交。感谢 @kashman001 报告此问题（[#1597](https://github.com/mattpocock/skills/issues/1597)）。没有替代技能。可以直接让 agent 设置 Husky 和 lint-staged，或继续使用已安装的副本。

- setup-matt-pocock-skills：只有当 `CONTEXT.md` 是领域术语表时才提议重命名；如果 `CLAUDE.md`/`AGENTS.md` 是符号链接，则通过其目标文件进行编辑。感谢 @kashman001。

- teach：仅引用本次会话中已打开的 URL，这样课程就不会再链接到失效页面或虚构的锚点。感谢 @mxr576（[#1599](https://github.com/mattpocock/skills/issues/1599)）。

- `wayfinder` 会将每项已解决的决策添加到地图的“Decisions so far”标题下，而不是追加到地图末尾，以免内容落在“Out of scope”之下。`setup-matt-pocock-skills` 编写的跟踪器文档也作了相同说明。感谢 @lucasmsoares96。

## 1.4.7

### Patch Changes

- README：展示如何在固定提交上安装单个技能。感谢 @docdownunder。

## 1.4.6

### Patch Changes

- `wayfinder` 会将每项已解决的决策添加到地图的“Decisions so far”标题下，而不是追加到地图末尾，导致它出现在“Out of scope”之下。`setup-matt-pocock-skills` 编写的跟踪器文档也作了相同说明。感谢 @lucasmsoares96。

## 1.4.5

### Patch Changes

- grilling：只有查明所有事实后，会话才算结束，因此 agent 不能再把未经核实的事实搁在“未核实”列表中就草草结束。感谢 @jwross24。

- `tdd` 将第三种反模式命名为 mock drift：边界 mock 表现出真实依赖不可能有的行为。感谢 @FrankTub。

## 1.4.4

### Patch Changes

- `ask-matt` 现在表示有三条入口路径汇入主流程，与其 On-ramps 列表一致。

## 1.4.3

### Patch Changes

- grilling：只有每项事实都查明后，会话才算结束，因此代理不能再把尚未查证的事实搁置在“未验证”列表中，以此结束会话。感谢 [@jwross24]。

- 该插件的 marketplace 条目现已声明其版本，并在每次发布时与 `package.json` 保持同步，因此会比较版本的 marketplace 客户端（例如 Oh My Pi 的 auto-update）可以发现新版本。感谢 @mrpops2ko。

## 1.4.2

### Patch Changes

- setup-ts-deep-modules：dependency-cruiser 配置现在也会识别 `import type`，因此仅类型的深路径导入不再能绕过边界规则，且仅类型的循环依赖不会被标记。verify 步骤还会说明扫描到 0 个模块的情况（这意味着 TypeScript 版本不受支持）。感谢 @trenddreamer。

- setup-matt-pocock-skills：PR-request-surface 标志说明中删去了“不要主动提起这个选项”这层措辞。行为保持不变，措辞也不再触发 skills.sh 上 Snyk 的 prompt-injection 检查。

## 1.4.1

### Patch Changes

- `teach`：删除了技能中没有任何内容引用的孤立文件 `GLOSSARY-FORMAT.md`。感谢 [@hiwigiwi]。

## 1.4.0

### Minor Changes

- `grilling` 不再要求智能体在其子智能体仍在探索时提问。那些过早提出的问题可能会在你回答期间发生变化，也可能分批追加。感谢 @itsramiel。

### Patch Changes

- `improve-codebase-architecture` 现在会在 grilling loop 开始时加载 `domain-modeling`，让 agent 知道何时值得提出 ADR。感谢 @JayYa。

- `domain-modeling` 和 `setup-matt-pocock-skills` 现在会链接到 Martin Fowler 对 bounded context 的说明。

- `handoff` 文档现在会以编写日期和时间开头，并提醒下一个智能体在对分支、PR 和 issue 采取行动前先检查它们。感谢 @nbost130 和 @OrenSegal。

- `implement` 现在会在获取 ticket 时一并获取它的 spec，因此能看到 `to-spec` 中约定的测试接缝。感谢 @fabiandistler。

- implement-spec：父智能体会将所有动手工作（包括调试）都委派给子智能体，使自身上下文能够贯穿整个规范的执行过程。感谢 @jvdijk。

- `implement-spec` 现在会在将 PR 标记为 ready 之前重写 PR 正文，而不是留下创建 PR 时的占位内容。感谢 @JayYa。

- `prototype`：构建前现在必须先读取对应分支的文件（`LOGIC.md` 或 `UI.md`）。此前它会根据一句话摘要开始构建。感谢 @MLazolatorre。

- `retro` 现在说明 `writing-for-agents` 风格指南适用于引导文件，因此它给你的报告会保持为易读的散文。感谢 @Elemand3D。

- `setup-matt-pocock-skills` 现在会在仓库存在多个限界上下文时提供 `GLOSSARY-MAP.md`。此前它会查找 JavaScript workspace 文件。感谢 @max-lancaster。

- `wayfinder`：`prototype` 类型的 ticket 现在会按 `prototype` 技能流程处理。此前 agent 会直接根据 wayfinder 自己的摘要构建。感谢 @MLazolatorre 和 @VladimirMarko。

- `wizard`：在不支持 dim 样式的 macOS 终端中，脚本现在不会在输出任何内容前退出。感谢 @the-kwisatz-haderach。

## 1.3.9

### Patch Changes

- `code-review` 现在也会审查未提交的工作：暂存的变更、未暂存的变更和新文件。感谢 @sorcerai。

- `implement-spec` 现在会在将 PR 标记为 ready 之前，先在 PR 上评论 code review 的报告。感谢 @palonsorodriguez。

- `setup-matt-pocock-skills` 不再以列出哪些技能会读取配置文件作为结尾。Agent 之前会猜测这个列表。感谢 @mrclrchtr。

- `setup-matt-pocock-skills` 现在会告诉 GitLab 仓库中的 agent 使用 `pr` 技能撰写合并请求描述。感谢 @CVogel。

## 1.3.8

### Patch Changes

- `domain-modeling` 现在说明代码演进后 ADR 应如何处理：代码仍是应用行为的事实来源；如果要推翻某项决定，则新建一份 ADR，注明被放弃的方案，并删除旧 ADR。可选的 Status 字段已移除，因为它会过时（[#822](https://github.com/mattpocock/skills/issues/822)）。感谢 @iKon85。

- `implement` 现在会在调用 `code-review` 前提交代码，而 `code-review` 只会对比已提交的变更。审查修复则会作为后续提交。

- `perfect-docs` 现在要求每种使用模式都提供快速入门，首先将其放入导航中，并采用 Guide 的形式。

- 新增 `perfect-docs`，这是一个仍在开发中的、由模型调用的 skill，旨在为任意语言和文档工具下的库文档站点定义目标状态。Learn、Guides 和 Reference 各自负责一种事实；Learn 按学习图谱的顺序讲解概念，并以问题为先展开内容；Reference 由人工编写，每个公开导出项对应一个条目；自动化检查则覆盖代码示例、导出项覆盖率、交叉链接、链接和重定向。

- `setup-matt-pocock-skills` 的 GitHub frontier 查询现在会通过 API 读取 map 的子 issue，而不再使用 `gh issue list`；该命令无法按 map 筛选，且最多只返回 30 个 issue（[#1490](https://github.com/mattpocock/skills/issues/1490)）。感谢 @mfroembgen。

## 1.3.7

### Patch Changes

- `to-tickets` 会将 ticket 的 Parent 部分设为可选，因此来自独立 spec 或对话、没有父 issue 的 ticket 可以省略该部分（[#1501](https://github.com/mattpocock/skills/issues/1501)）。感谢 @t4sh。

## 1.3.6

### Patch Changes

- `to-tickets` 现在会在 ticket 的 Parent 部分中先写出父 issue 的标题，再写其引用，例如 `Spec title #1`，这样无需点击就能知道 ticket 属于什么（[#1494](https://github.com/mattpocock/skills/issues/1494)）。感谢 @Haltarys。

## 1.3.5

### Patch Changes

- `domain-modeling` 术语表现在会在定义中展示术语之间的关联：当某个定义提到另一个术语表中的术语时，会将该术语加粗，并在句子中说明这两个术语之间的关系。感谢 @stefaneg。

## 1.3.4

### Patch Changes

- `chief-of-staff` 现在聚焦于两项工作：将每项任务委派给一个全新的 subagent，并用 context pointers 为其提供背景，再用 2 到 4 行转述每项结果；将它学到的内容记入带日期、引用 commit 的 wiki。改善环境会在每项任务之后成为一种习惯，而不再是每条消息的第一步；schedules 部分和 tactical/strategic framing 也已移除。

- `chief-of-staff` 汇报时会先说明结果，以及用户必须作出的决定；只有在补充细节会影响用户接下来采取的行动时才添加细节，而不是遵循固定的行数。环境习惯现在会在任务遇到阻碍后运行，并作为一个选项提供给用户。它委派的是具体工作，而不是把每项任务（包括任务描述和开场白）都交出去：subagents 负责执行工作，而问题、访谈和与用户的跟进沟通则留在 main session 中。

## 1.3.3

### Patch Changes

- `software-factory` 现在可以通过 `npx skills add` 安装：它的描述字段加了引号，因此严格的 YAML 解析器不再会将其中的冒号误读为嵌套映射，进而跳过该技能。

## 1.3.7

### Patch Changes

- `chief-of-staff` 现在会在启动自己的 wiki 之前先查找共享 wiki。它还会在大约五分之一的子代理会话中运行 `retro`，具体是那些一开始就出了问题的会话，并自行根据发现采取行动；对于较大的工作块，它还会运行 `to-spec`、`to-tickets` 和 `implement-spec`，通过相对路径读取每项技能，以便这些技能仍由用户主动调用。

- 新增 `software-factory`，这是一个正在开发中的、由用户主动调用的参考技能：包含用于设计软件工厂的术语表（任务、运行、运行器、触发器，以及它们接入的服务）、按所解决的问题分组的示例任务、各类产品概览（工单跟踪器、Git 托管平台、运行器、可观测性平台），以及完成设计所需回答的问题。可与一轮深入追问配合使用。

## 1.3.6

### Patch Changes

- `implement-spec` 现在会为每张 ticket 和 `code-review` 修复任务分别使用全新的实施者子代理，而不再复用之前的实施者。

## 1.3.5

### Patch Changes

- 现在，`setup-matt-pocock-skills` 写入的 GitHub issue tracker 模板会要求 agent 只在用户自己的 repo 中创建 issue，绝不创建到 `mattpocock/skills`，并在首次运行 `gh issue create` 前检查目标仓库。在本仓库的 clone 或 fork 中工作的 agent 曾把 spec 和 ticket 发到了这里（#541 到 #550）。

- 现在，`setup-matt-pocock-skills` 会先配置 Git remote，再写入 GitHub/GitLab 跟踪器配置，确保其指向可访问的仓库（#1201）；发现旧版 `CONTEXT.md` / `CONTEXT-MAP.md` 时，也会询问是否用 `git mv` 将它们改为对应的 `GLOSSARY` 名称（#1176）。GitHub 模板会在关闭 issue 前先发表评论（#873），读取 PR 时会同时读取正文和评论（#1138），将 **阻塞** 移到约定部分并采用原生 `gh` 标志（#855），还会列出统计未关闭阻塞项的命令（#1118）。GitLab 模板改用 `-O json` 列出 MR，并列出前沿查询的命令（#1143）。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/`。

## 1.3.4

### Patch Changes

- `chief-of-staff` 现在会将记忆保存在一个 LLM wiki 中（包含一个 `index.md` 和每个主题对应的一个页面，并通过 ingest、query 和 lint 进行维护），并将其作为历史记录来撰写：每条说法都标注日期，每条涉及代码的说法都引用其成立时对应的 commit。

## 1.3.3

### Patch Changes

- `wizard` 模板修复：`_existing` 会解析双引号包裹的 `.env` 值，因此按 Enter 保留当前值时不再把引号一并写入（#1220）；各阶段现由 `run_wizard` 执行，因此运行过程中编辑脚本不会导致它中断（#1142）；`_clear` 在 `tput clear` 失败时改用 ANSI 转义序列（#1081）；`write_env` 也会设置 shell 变量（#1041）；移除了未使用的 `RED`（#1003）。

## 1.3.2

### 补丁变更

- `ask-matt` 现在会先读取技能的 `SKILL.md`，再说明该技能的作用或建议跳过某个步骤，而不是依赖自己的一行摘要（#614）。

- `code-review` 现在会在仓库中搜索规范文件，并始终将 `CODING_STANDARDS.md` / `CONTRIBUTING.md` 交给 Standards 子代理（#1065）；两个子代理都在前台运行，并使用其返回的报告（#1073）；同时通过提供的 tracker 文档解析 issue 跟踪器，而不再使用硬编码路径（#937）。

- `diagnosing-bugs` 的 Phase 5 现在会让 agent 将强制制造的变更 `diff` 与干净副本比较，确认变更确实生效后才相信红灯测试，避免实际上什么都没改的编辑被误当成失败测试（#955）。

- 修复 GitHub tracker 模板中的外部 PR 列表：原实现会在 `authorAssociation` 处失败（#468，感谢 @lofi-coding）。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/issue-tracker.md`。

- `grilling` 现在会调整每个问题的措辞，使回答“是”就代表接受推荐答案；同意推荐时不再需要回答“否”（#706）。

- `handoff` 现在会说明操作系统临时目录的位置（`$TMPDIR`，否则为 `/tmp`；Windows 上为 `%TEMP%`），避免 agent 自行猜测（#272）。

- `implement` 现在会调用 Skill 工具来运行 `tdd` 和 `code-review`，不再只写裸 `/skill` 形式的文字，与 #878 保持一致。

- `implement` 收到 ticket 引用时会先从 issue 跟踪器获取 ticket，并在开始前说明其标题；引用含糊时会先询问（#700）。

- `setup-matt-pocock-skills` 现在会在 GitHub/GitLab 创建缺失的 triage 标签（#616），修复 GitLab 模板中的 `glab` 命令（#635），使用 `--json` 读取 GitHub issue，以便获取标签和正文（#733），并明确指出 `triage-labels.md` 中的 “Label in our tracker” 列（#801）。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/`。

- [#1341](https://github.com/mattpocock/skills/pull/1341) [`7739eae`](https://github.com/mattpocock/skills/commit/7739eaed7f8f3915437a8def198a6d0d7206dbc7) 感谢 [@mattpocock](https://github.com/mattpocock)! - 会派发 sub-agents 的 skills（`implement-spec`、`code-review`、`codebase-design`、`improve-codebase-architecture`、`wayfinder`、`research`、`grilling`、`chief-of-staff`）现在会要求每个 sub-agent 从全新的 context window 开始，而不是 fork 当前对话；某些 harnesses（如 Codex）默认会 fork 当前对话，这会丢弃 sub-agent 原本应有的干净 context。

- `tdd` 现在会为每个建议的 seam 附上一行说明，指出它能捕获什么、会漏掉什么，选择 seam 时不必再靠猜（#607）。

- `teach` 测验现在会改变正确答案所在的位置（#611）。

- `teach` 现在会把工作区写入你运行它时所在的目录，而不是技能文件夹（#377）。

- `to-tickets` 现在会将每张 ticket 设为其来源 issue 的子 issue（GitHub tracker 模板现已给出相应命令）；若阻塞关系使用原生链接，则省略 `## Blocked by`。重新运行 `/setup-matt-pocock-skills` 以刷新 `docs/agents/issue-tracker.md`。感谢 @richardwhatever（#554）和 @adamslowe（#262）。

- `wayfinder` 不再给地图或 ticket 添加 `ready-for-agent` 标签（#518）；只有存在真实 issue ID 时才写入交叉引用（#507）；research 分支不再创建 PR（#576）；并按 ticket 标签所标示的类型解决 ticket（#625）。感谢 @jcwayne、@baob、@rynz 和 @sponge-b0b。

- `wizard` 模板修复：`ask` 使用 Readline，让方向键可以移动光标（#741）；`write_env` 为值加单引号，让空格、`#`、`$` 和引号经 `source` 与 dotenv 读取后仍能保留（#770）；没有浏览器启动器时，`open_url` 会打印手动打开警告（#774）；`write_env` 会通过符号链接写入 `.env`，并保留已有文件的权限模式（#811）；`ask` 和 `ask_secret` 在遇到 EOF 时会报错退出，不再无限循环（#852）。

## 1.3.1

### 补丁变更

- [#1121](https://github.com/mattpocock/skills/pull/1121) [`c5b9869`](https://github.com/mattpocock/skills/commit/c5b98691982c4f0d3a5e40ab09566b3b84721e00) 感谢 [@mattpocock](https://github.com/mattpocock)！ - `ask-matt` 不再表示 `diagnosing-bugs` 会在事后复盘中将工作交接给 `improve-codebase-architecture`，该步骤已移除。修复完成后，它现在会引导你使用 `/retro`，询问怎样做才能避免这个 bug；如果发现的问题是缺少一个衔接点，则会引导你使用 `/improve-codebase-architecture`。`diagnosing-bugs` 文档页面也删除了同样过时的交接说明。感谢 @Ygilany 发现了这个问题（[#1117](https://github.com/mattpocock/skills/issues/1117)）。

## 1.3.0

### 次要变更

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`2aecca1`](https://github.com/mattpocock/skills/commit/2aecca12ea9ff047f76c8178cb64dfeafd192abe) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 把 **`implement-spec`** 毕业进 **Engineering** bucket：随 Claude Code 插件发布、拥有文档页，并由 `ask-matt` 路由，作为逐 ticket `implement` 的并行替代方案。

`implement-spec`（用户调用）一次运行实现整份 spec。它把 ticket 读成一张**任务图**，在可领取的**前沿**上并行运行各自 worktree 里的实施者子智能体，把一切落到一条**集成分支**，最后以 `code-review` 收尾。毕业前的调整：

- 目标现在是集成分支，而不是 PR。只有当 issue 跟踪器通过 PR 关闭工作、或你主动要求时，draft PR 才会打开，而且在第一次合并之后才开（一个在 main 之上没有 commit 的分支开不了 PR）。没有 PR 时，ticket 按跟踪器关闭工作的方式解决。
- 它像同族技能一样指向 issue 跟踪器：没有提供跟踪器时告诉你运行 `/setup-matt-pocock-skills`，而不是悄悄默认用 `gh`。
- 每个实施者先确认自己的 worktree 基于集成分支，用 `tdd` 构建 ticket，并在报告完成之前把集成分支的顶部合并进自己的分支，这样每次合并都是 fast-forward。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`2aecca1`](https://github.com/mattpocock/skills/commit/2aecca12ea9ff047f76c8178cb64dfeafd192abe) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 把 **`pr`** 毕业进 **Engineering** bucket：随 Claude Code 插件发布、拥有文档页，并由 `ask-matt` 路由为 PR body 的收尾环节。

`pr`（模型调用）是 PR body 应有的形状：以能说清变更的最小可视化做摘要（伪代码、调用树、文件树、Mermaid、diff），加上证明其可行的 before/after 证据，再加上合并风险判断（单向门或双向门，外加爆炸半径）。Summary 的视图菜单改编自 Dex Horthy 的 `show-me`，署名见技能的 `CREDITS.md`。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`2aecca1`](https://github.com/mattpocock/skills/commit/2aecca12ea9ff047f76c8178cb64dfeafd192abe) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 把 **`retro`** 毕业进 **Engineering** bucket：随 Claude Code 插件发布、拥有文档页，并由 `ask-matt` 路由为主流程的最后一步（`code-review` 之后）。

`retro`（用户调用）回顾一次编码会话，为 agent 的**环境**而非代码提出改动建议：导航指针、自动化检查、编码规范、引导文件、工具经济性、信息获取。它先给每条编码规范类发现分类：机械性违规配一个确定性检查（linter 规则、pre-commit 钩子或 CI job），`CODING_STANDARDS.md` 则留给真正的判断题。一个完全没有任何护栏的仓库，本身就是一条发现。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`daa01d8`](https://github.com/mattpocock/skills/commit/daa01d8aa68ad5c61b68970ec2018d0ce9567be6) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 移除 **`resolving-merge-conflicts`** 技能。它不再需要，也没有替代品：agent 会在没有专用技能的情况下处理进行中的 merge 或 rebase 冲突。它退出 Claude Code 插件、README 与 `ask-matt` 路由器。其文档页 https://aihero.dev/skills-resolving-merge-conflicts 保留，并标记为归档。

- [#1120](https://github.com/mattpocock/skills/pull/1120) [`006a52b`](https://github.com/mattpocock/skills/commit/006a52be23e0178375e083e30535fa8224471f3e) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 将 `CONTEXT.md`/`CONTEXT-MAP.md` 领域文档约定重命名为 `GLOSSARY.md`/`GLOSSARY-MAP.md`，覆盖所有读写它的技能（`domain-modeling`、`grill-with-docs`、`improve-codebase-architecture`、`setup-matt-pocock-skills`、`triage`、`tdd`、`diagnosing-bugs`、`ask-matt`、`codebase-design`、`wait-what`、`pr`），以及文档页和本仓库自己的根术语表。

如果你在此变更之前已有 `CONTEXT.md`（或 `CONTEXT-MAP.md`），用 `git mv` 改成新名字：技能从此只认 `GLOSSARY.md`/`GLOSSARY-MAP.md`。

### 补丁变更

- [#848](https://github.com/mattpocock/skills/pull/848) [`f02e2ed`](https://github.com/mattpocock/skills/commit/f02e2ed3624d031272f8547742d23bf6bca8b072) 感谢 [@mattpocock](https://github.com/mattpocock)！ - domain-modeling：触发条件改为讨论代码库术语、以及直接编写或编辑 GLOSSARY.md 或 ADR，取代此前更窄的"钉住领域术语或统一语言"/"记录架构决策"措辞。同时去掉"另一个技能需要维护领域模型"的注意事项，因为那是调用方技能的职责明说，而不该由本描述承担。

- [#911](https://github.com/mattpocock/skills/pull/911) [`4f28947`](https://github.com/mattpocock/skills/commit/4f289474bad013fe2be8f8769d733f59d9103d6b) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 为 `to-spec`、`code-review`、`setup-matt-pocock-skills`、`writing-fragments`、`writing-shape` 与 `wait-what` 的 `description` front matter 加引号。[#905](https://github.com/mattpocock/skills/issues/905) 的破折号清扫遗留了未加引号的冒号-空格，使这六段成为无效 YAML，导致 `skills.sh` 在发现阶段跳过它们，无法被 `npx skills` 列出或安装。

- [#917](https://github.com/mattpocock/skills/pull/917) [`85f83d3`](https://github.com/mattpocock/skills/commit/85f83d3fde1d3a90d5c9a657f6998c79a6c37308) 感谢 [@mattpocock](https://github.com/mattpocock)！ - grilling：更新轮次模板，让连续问题之间用水平分隔线（`---`）隔开，而不是连成一片。

- [#879](https://github.com/mattpocock/skills/pull/879) [`d419977`](https://github.com/mattpocock/skills/commit/d419977fe07d9e1607d3523f3579310bbb076b93) 感谢 [@mattpocock](https://github.com/mattpocock)！ - grilling：从 `SKILL.md` 中移除破折号，改用冒号与分号替代，让说明读起来像纯文本。

- [#905](https://github.com/mattpocock/skills/pull/905) [`e6e9577`](https://github.com/mattpocock/skills/commit/e6e957797d8cceb5b351c0dc840369523f9fb8fb) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 移除仓库散文中的所有破折号（docs、`SKILL.md` 文件、ADR、`README.md`、脚本、JSON/YAML 元数据），逐句用手写方式改用逗号、冒号、句号、括号或连词，而不是机械替换字符。`CLAUDE.md`/`AGENTS.md` 现在写明不得重新引入。

- [#878](https://github.com/mattpocock/skills/pull/878) [`e3e547b`](https://github.com/mattpocock/skills/commit/e3e547b57d549110a0aa6ff40fd7b871c01c76c9) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 把跨技能调用统一为显式的"调用 Skill 工具"指令，替代裸 `/技能` 式散文，覆盖 `code-review`、`diagnosing-bugs`、`grill-with-docs`、`grill-me`、`improve-codebase-architecture`、`tdd`、`to-spec`、`to-tickets`、`triage` 与 `wayfinder`。

- 一个技能在散文里点名另一个技能（"run the `/grilling` skill"）并不能可靠地让它加载。这是 `grill-with-docs` 报告最多的问题背后的已知粗糙边缘。直接点名工具（`Call the Skill tool with "grilling"`）意在提高命中率。去掉前导 `/` 也让指令对 harness 中立而非更弱：它不再假设 Claude Code 的触发语法。
- 需要多个技能的步骤现在写成多次调用（"Call the Skill tool twice, for `grilling` and `domain-modeling`"），而不是一次调用携带两个名字。
- 在 `.agents/invocation.md` 中记录该约定，供未来技能遵循。

- [#880](https://github.com/mattpocock/skills/pull/880) [`1dab982`](https://github.com/mattpocock/skills/commit/1dab98299c3b81f560026c01b7ebf55ed5d91373) 感谢 [@mattpocock](https://github.com/mattpocock)！ - 阻止技能试图通过 Skill 工具触达用户调用型技能：修复 `to-spec`、`wayfinder`、`to-tickets`、`triage`、`code-review` 与 `diagnosing-bugs` 中违反 `.agents/invocation.md` 里"没有其他技能能调用它"不变式的跨技能引用。

- `to-spec`、`wayfinder`、`to-tickets`、`triage` 与 `code-review` 各自带有一个前置条件（"...run `/setup-matt-pocock-skills` if not"），PR [#878](https://github.com/mattpocock/skills/issues/878) 把它改写成了字面的 `Call the Skill tool with "setup-matt-pocock-skills"` 指令。`setup-matt-pocock-skills` 是用户调用型，所以这些技能（无论用户调用还是模型调用）都不能调用它。五处全部改写为让 agent 告诉人类去运行它。
- `diagnosing-bugs` 的 Phase 6 post-mortem 以同样方式移交给 `improve-codebase-architecture`（也是用户调用型），而且发生在一个自治、通常无人值守的 bug 修复流程中，没有人有机会接住失败调用。直接移除该移交而非软化它，因为它在实践中很少触发。Phase 6 现在只剩"Cleanup"；机械性检查清单未动。
- 在 `.agents/invocation.md` 的 "Dependencies between them" 一节新增一段例外说明：`Call the Skill tool with "name"` 约定只在被点名技能是模型调用型时适用。这正是 PR [#878](https://github.com/mattpocock/skills/issues/878) 引入该节时未与上方八行处陈述的用户调用/模型调用不变式对齐的缺口；这个缺口也是该 bug 蔓延到六个调用点的主因。

Fixes [#453](https://github.com/mattpocock/skills/issues/453).

- [#904](https://github.com/mattpocock/skills/pull/904) [`594f0f8`](https://github.com/mattpocock/skills/commit/594f0f83188921a60d45d63d6cdac509de20df2c) 感谢 [@mattpocock](https://github.com/mattpocock)！ - wait-what：当仓库以多上下文方式索引时，跟随 `GLOSSARY-MAP.md` 找到正确的 `GLOSSARY.md`，而不是保留单一的根 `GLOSSARY.md`。

## 1.2.3

### 补丁变更

- [#779](https://github.com/mattpocock/skills/pull/779) [`efce423`](https://github.com/mattpocock/skills/commit/efce423018fc6468a3239621f1c1bcaacc723801) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 `diagnosing-bugs` 对敏感信息打码。

  - 在 `SKILL.md` 中新增 **Redact**（打码）小节。该技能会让智能体展示命令、输出与捕获的工件；这一节把"打码"作为第一步：写入 `<REDACTED>`、让循环依赖环境变量（凭证保留在环境里），并且只引用捕获工件中真正承载信号的行。
  - Phase 1 的完成标准原本是"粘贴调用命令及其输出"，现在改为"展示脱敏后的内容"，并且 Phase 1 会向用户索取一份**已脱敏**的捕获工件。
  - 在 `scripts/hitl-loop.template.sh` 中注明 `capture` 会把其值回显到终端，所以在保持登录步骤仍是 `step` 的同时，让它负责采集观察值。

- [#781](https://github.com/mattpocock/skills/pull/781) [`14bfbbd`](https://github.com/mattpocock/skills/commit/14bfbbd8654a8d2910299e1a004c19c1979687d8) 感谢 [@mattpocock](https://github.com/mattpocock)! - 从 `code-review`、`codebase-design` 与 `improve-codebase-architecture` 的子智能体调度说明中去掉 Claude Code 的工具名与智能体类型名，以便该步骤在 Codex 与其他 harness 上同样可执行。

- [#783](https://github.com/mattpocock/skills/pull/783) [`c0fd1e9`](https://github.com/mattpocock/skills/commit/c0fd1e973e040347d424e09934099f1bd6c2dee0) 感谢 [@mattpocock](https://github.com/mattpocock)! - wizard：移除时间估算。模板删掉 `TOTAL_MINUTES` 与剩余时间显示，`stage` 仅接收一个名称，进度按阶段数计算。

## 1.2.2

### 补丁变更

- [#766](https://github.com/mattpocock/skills/pull/766) [`4aaccb5`](https://github.com/mattpocock/skills/commit/4aaccb58d40559d7e3c59a029b2290ae5ba538de) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 `writing-for-agents` 在 Codex 中可被模型调用。

  - 从 `agents/openai.yaml` 中移除 `policy.allow_implicit_invocation: false`。Codex 会据此把该技能从模型可见技能列表中筛掉，导致描述无法触发它：只有显式 `$writing-for-agents` 才生效。
  - 更新过期的 `interface.display_name` 与 `interface.short_description`，二者仍沿用旧的 `writing-great-skills` 名称。
  - 在 `README.md` 与 `skills/productivity/README.md` 中将该技能从 **User-invoked**（用户调用）列表移至 **Model-invoked**（模型调用）列表。

## 1.2.0

### 次要变更

- [#551](https://github.com/mattpocock/skills/pull/551) [`697d4ce`](https://github.com/mattpocock/skills/commit/697d4ce9742da558fd1ba6697c8e9775e2e302dd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 在每个技能的 Claude Code frontmatter 之外补齐 Codex 元数据，使整套技能无需生成额外副本即可在两个 harness 上工作。

  - 在每个 `SKILL.md` 旁新增 `agents/openai.yaml`，提供 Codex UI 元数据（`interface.display_name`、`interface.short_description`）。
  - 为所有用户调用型技能标记 `policy.allow_implicit_invocation: false`，这是 Codex 中对应 `disable-model-invocation: true` 的开关；Codex 据此排除隐式调用，而显式 `$skill` 调用照常工作。
  - 在 `.agents/invocation.md`、`CLAUDE.md` 以及晋升桶 README 中记录双 harness 调用模型。
  - 新增 `AGENTS.md` 作为 `CLAUDE.md` 的符号链接，让 Codex 读取同一份仓库说明。

- [#593](https://github.com/mattpocock/skills/pull/593) [`0f2bdbd`](https://github.com/mattpocock/skills/commit/0f2bdbdb06220d2df3718b8f0483157c6c8a8600) 感谢 [@mattpocock](https://github.com/mattpocock)! - 将 **`to-questionnaire`** 从 `in-progress/` 毕业至 **Productivity** 桶，正式随插件发布。它把"你独自答不上来的决定"转化为一份 Markdown 问卷，发给唯一能答的那个人：异步填写或在会议中一起过完。

  它的标志性手法是拷问**发送对象**，而非主题本身：常规的 grilling 会盘问主题，而这恰恰是你在此答不上来的；因此它只问"问卷发给谁"以及"你需要对方回什么"，再把所有问题对准两者之间的鸿沟。

  现在作为晋升技能接入：插件条目、顶层与 Productivity README 中加入 **User-invoked**，文档页 `docs/productivity/to-questionnaire.md`，并在 `ask-matt` 中设为 Standalone 路由：定位为 `/grill-me` 的反向操作（盘问他人，而非自己）。

- [#680](https://github.com/mattpocock/skills/pull/680) [`b3376f8`](https://github.com/mattpocock/skills/commit/b3376f8d39848dd08572ec2667da4739a67c8c04) 感谢 [@mattpocock](https://github.com/mattpocock)! - 将 **`wizard`** 从 `in-progress/` 毕业至 **Engineering** 桶，正式随插件发布，并改为模型调用型。它生成一个交互式 bash 脚本，引导人类完成一项手动流程：第三方账号开通、一次性迁移、A→B 状态切换：自动打开每个 URL、提示点击位置、采集值，并写入 `.env` 文件与 GitHub Actions secrets。

  良好体验由自带的 `template.sh` 预先解决（带剩余时间的进度、确认门、含 WSL 的跨平台 URL 打开、隐蔽的密钥输入、幂等的 `.env` upsert、带降级处理的 `gh secret`/`gh variable` 写入、收尾的跳过汇总）。`STAGES` 标记以上的内容是固定库，绝不手改：该技能的工作只是界定流程范围并撰写其 **stages**。

  归入 Engineering 而非 Productivity 的原因：它会读取 `.env*`、`docker-compose*`、框架配置以及 `.github/workflows/` 中所有 `secrets.*`/`vars.*` 引用来自我界定范围，写入 CI secrets，并用 `bash -n` 与 `shellcheck` 校验输出。

  改为模型调用型后，智能体在遇到只有人类能执行的步骤时即可立刻调用它，而不再把编号步骤甩到聊天里等你照做。手动输入 `/wizard` 行为不变：模型调用只会**增加**智能体的触达范围。描述以"何时触发"的指针形式书写：它产出的内容、四条触发分支（基础设施预置、配置凭据或 CI secrets、引导陌生的第三方控制台、一次性迁移或切换）、以及一条明确的非触发：不要在智能体能自己完成的步骤上调用它。智能体能做的，就该让智能体做；wizard 留给那些你不愿交给智能体的点击、授权与控制台操作。写入前对阶段列表的确认，现在在中途触发时也作为提案使用。

  现在作为晋升技能接入：插件条目、顶层与 Engineering README 中加入 **Model-invoked**，文档页 `docs/engineering/wizard.md`，并在 `ask-matt` 中为"只有人类能完成的步骤"设立 Standalone 路由。模型调用还使它免受 [#693](https://github.com/mattpocock/skills/issues/693) 影响：后者将用户调用型技能从 Claude 桌面与 Web 界面清单中移除。

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 用两个理念重塑 **`prototype`** 技能：演示稿是**一份可分享的 HTML 文件**，原型本身是**第一手来源**。

  逻辑分支现在产出一个自包含文件（纯 HTML/CSS/JS，无构建、无服务器），而非终端应用：非开发者双击即可打开，并用自己的领域语言驱动它：一个带标签的状态面板、常驻的自由操作按钮，以及一组标签页式的**引导式走查**，每个走查是一个场景，下方列出应按顺序点击的按钮。可移植的纯逻辑模块仍可提入正式代码；HTML 外壳是"用完即弃"的。

  "用完即弃"不再意味着删除。原型不再在回答完问题后即被删除，而是作为可运行证据留在一条 `prototype/<name>` 分支（基于 main），并在实施 issue 上留下指向它的上下文指针：main 只保留已验证的决策。

  四个随原型一起移动的子流程：

  - **逻辑原型**仍然是"代码回答一个问题"：抛出一个 TypeScript 模块、一个 Node REPL 入口、或一份自包含 HTML：按所提问题的形态而定。问题回答后，原型文件合并进主代码或丢弃；HTML 原型被保留为证据。
  - **UI 原型**采用两种新形态之一：**变体**，一组风格截然不同的版本，作为分支路线挂在一个共享的着陆页上；或**走查**，一份带标签的脚本化演示，沿一条剧情走完按键、状态与文案。
  - **收尾问卷**已删除：其作用被保留的原型证据取代。
  - **重新打回原型的场景**已被吸收进原型的判定："有 UI 时是否走到代码"，"是否保留原型的可运行证据"：原来属于收尾问卷的门槛，原型现在自己问。

  此外：[grill-me](https://aihero.dev/skills-grill-me) 在遇到 UI/感觉类问题时，被链接到 prototype 作为推荐的下一步：它原本就该指向那里。

- [#536](https://github.com/mattpocock/skills/pull/536) [`42a5b70`](https://github.com/mattpocock/skills/commit/42a5b70fcacc7baff1977b13f3919fb2f63af14e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把这套技能作为原生 **Claude Code 插件**发布，并列入 Claude Code 官方市场。你现在可以把已推广的技能作为一个受管的只读包来订阅，而不必复制可编辑的文件：

  ```bash
  claude plugins install mattpocock-skills
  ```

  或者在会话内：

  ```
  /plugin install mattpocock-skills
  ```

  无需先添加市场：官方市场默认已配置。

  `.claude-plugin/plugin.json` 携带完整的插件元数据（版本、描述、作者、许可证、关键词）以及已推广技能的显式清单。`skills.sh` 仍是通用安装器（也是当下 Codex 与其他 harness 的路径）；原生 Codex 插件延后，原因见 `.agents/adr/0002-ship-as-a-claude-code-plugin.md`。

- [#751](https://github.com/mattpocock/skills/pull/751) [`355fa74`](https://github.com/mattpocock/skills/commit/355fa7420b418af838998f7ec4365ceda1c8dfcc) 感谢 [@mattpocock](https://github.com/mattpocock)! - 新增 **`wait-what`**：用一个词纠正模型啰嗦。当一条消息没被接住的瞬间输入它，agent 会重新讲一遍：一点上下文、ASD-STE100 简化技术英语，以及你 `GLOSSARY.md` 里的通用语言。用户调用，仅三行。

  机制就在名字里。简洁类技能失败于膨胀：一个 400 行的技能仍然让模型啰嗦，所以这个技能只是一个精确的引导词，别无其他。描述*输出*的名字（`/tldr`、`/no-fluff`）会让模型剪掉词语、反而让你更迷糊；命名*听者*的状态则一次要到两半：既更少的词，**也**有你缺失的上下文。它还复用了你全局 `CLAUDE.md` 里已有的引导词，于是这个技能、`CLAUDE.md` 与每一份 `GLOSSARY.md` 都抓同一批 token。

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 `/wayfinder` 的单位命名为**决策 ticket**（decision ticket），并用子智能体并行烧掉 research ticket。

  人们倾向于把一张 wayfinder ticket 读作普通的*实现* ticket：一块要执行的构建切片：而 wayfinder 把它们当作**决策 ticket**：其解答即决策的问题。技能的描述和它的开头现在引入该术语（并说明是什么让它成为决策 ticket），`ask-matt`/Engineering README 的简介和文档页与之同步：一旦该术语确立，"ticket"就作为日常用语保留下来。`CONTEXT.md` 将 **Decision ticket** 记为领域术语，因此"避免：ticket"的指引不再与 wayfinder 故意使用这个词相矛盾。

  Research ticket 不再被搁置、留到单独启动的会话里处理。Research 仍然是真正的 ticket 类型：它是一个真正的共享阻塞点，下游决策挂靠于此，这一依赖正是 frontier 的阻塞边存在的意义。变化的是它的解决方式：因为 research 是 AFK 的，绘图的不会停下来读它。创建 ticket 后，绘图会话会为每张 research ticket 派一个 `/research` 子智能体并行地把它烧掉，把发现捕获到一条临时的 `research/<name>` 分支上并附上上下文指针。Research ticket 是"一张 ticket 一个会话"规则之外唯一的例外。

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - **破坏性变更：**将 **`writing-great-skills`** 重命名为 **`writing-for-agents`**，重组它，并新增一个引导词。

  参考现在覆盖 agent 读取的任何文档：技能、`AGENTS.md` / `CLAUDE.md`、通过指针触达的文档：而不只是技能。`GLOSSARY.md` 被合并到 `SKILL.md`（每个词条只有一份权威论述；`_Avoid_` 同义词列表与独立的 Predictability 定义被移除）；技能专属的机制（frontmatter、模型调用 vs 用户调用、路由器技能、拆分的调用分支）披露到一份新的 `SKILL-MECHANICS.md`。该技能现在是**模型调用**型：在创建或编辑技能，或修改 `AGENTS.md`/`CLAUDE.md` 时触发。`ask-matt` 的指针已更新。请以新名字重装；旧名字已不存在（无别名）。

  修剪小节新增 **cache**。单一事实来源现在延伸到环境：`package.json` 脚本、配置文件、目录布局、`--help` 输出本身都是权威的，所以一份复述它们的文档就是一种查找的缓存，只有当该查找代价高昂时才值得承载。正向目标：缓存 agent 自己找不到的东西（未成文的约定、某个选择背后的理由、没有任何配置承认的坑），把一条命令一次文件就能查到的留到环境里，让它不会过时。

- [#533](https://github.com/mattpocock/skills/pull/533) [`45afd80`](https://github.com/mattpocock/skills/commit/45afd8074a8b7de5fe073845d080fa9dd6c429fa) 感谢 [@mattpocock](https://github.com/mattpocock)! - 给 **`improve-codebase-architecture`** 技能的 Explore 步骤加入 YAGNI 范围筛选。技能不再均匀扫描整个仓库，而是把范围限定在实际改动落点附近：如果你指明一个方向它就采用，否则它读取最近约 20 条 commit 信息，把探索偏向仍在积极开发的路径。没人触碰的代码中的深化机会是一笔你永远不会兑现的重构：杠杆只在你持续编辑的地方生效：所以报告不再整理仓库中沉睡的角落。

### 补丁变更

- [#763](https://github.com/mattpocock/skills/pull/763) [`77d207e`](https://github.com/mattpocock/skills/commit/77d207ef03219cc603e2832e1159cbdd1c91818e) 感谢 [@mattpocock](https://github.com/mattpocock)! - 锐化 `/ask-matt`：路由器现在覆盖阶段边界、两个 wayfinder 误区，以及两个它从未提及的技能。

  **阶段边界。** 一个**阶段（phase）**是 session 内的一块工作：盘问、实施、QA：两者之间的边界就是你要决定如何处置你已经构建的 context 的地方。两点的 `Crossing sessions` 小节被一棵决策树替代，依次承载全部五种选项（**continue**（继续）、`/clear`、`/handoff`、**subagent**（子智能体）、`/compact`），并把推理披露到一份新的 `PHASE-BOUNDARIES.md`。随之有三处修复：

  - **`/handoff` 卖过头了。** 它原本被读成"context 窗口之间的通用桥梁"。它其实很窄：你只在有东西要*搬运*的时候才需要它：新 harness、新目录、同事、或阶段中间分叉出的支线任务。它换来的是便携性。
  - **`/compact` 是默认，而不是首先拿起的选项。** 它在树的底部，位于上面四个更便宜或更精准的选项之后。从那里起步会产生一个 session，它对被摘要压平的一切都自信地错下去。
  - **两个分支完全缺失。** **Continue** 是第一个要排除的：它是唯一一项把对话保留为第一手来源而不是其摘要的移动：而 **subagent** 处理任何范围足够紧凑、可以 AFK 跑的事。

  Context hygiene 的逃生通道现在说 `/compact` 而不是 `/handoff`（同一 harness、同一目录、位于边界处：handoff 那条不适用），smart zone 数字从 ~120k 更新到 ~150k tokens。

  **Wayfinder 路由。** 关于最重、最吃认知的流程，人们最常犯的两个错误：

  - **过度拿它当首选。** 它比一次盘问更慢、更密，所以被打上最重流程的标记，留给真正装不进一次会话的想法：一个范围合适的特性属于 `/grill-with-docs`，而不是这里。
  - **在交接时迷失方向。** 地图清空时，wayfinder 是交接而不是构建：在主流程的 `/to-spec` 处合流（它把地图上的链式决策压缩为可构建的计划），而不是把地图直接循环进 `/implement`。直接到 `/implement` 只适用于最终确实很小的工程。

  **缺失的路由。** `/grilling` 与 `/resolving-merge-conflicts` 在路由器里完全缺席，现已加入；`grill-me` 与 `grill-with-docs` 按你是否在某个工作目录里来分流。

- [#502](https://github.com/mattpocock/skills/pull/502) [`44eed54`](https://github.com/mattpocock/skills/commit/44eed545186ffd0263e8004867750b80cfddd215) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 `/setup-matt-pocock-skills` 更友好，并把本地 Markdown 跟踪器对齐到当前的规格。

  - **Triage 标签**只有在 `triage` 技能已安装时才会被问到，并且以一道"推荐选是"的问题（"是否保留默认的 triage 标签？"）替代原先的覆盖式追问。当 `triage` 未安装时，这一节：以及 `docs/agents/triage-labels.md`：被略过。
  - **外部 PR 作为请求面**不再是 setup 问题。GitHub/GitLab 模板仍保留这个开关，默认为关；用户可以在之后于 `docs/agents/issue-tracker.md` 中翻转它。
  - **领域文档**默认单 context，不问；只在仓库呈现 monorepo 信号时才提供多 context 选项。
  - **本地 Markdown ticket**现在每张 ticket 一个文件，位于 `.scratch/<feature>/issues/<NN>-<slug>.md`：再也不合并为一张 `tickets.md`。`/to-tickets` 与本地 issue 跟踪器模板现在一致，规格文件为 `spec.md`（而非 `PRD.md`），以与 `/to-spec` 对齐。

  `setup-matt-pocock-skills` 与 `to-tickets` 的文档页已重新同步。

- [#532](https://github.com/mattpocock/skills/pull/532) [`170ad48`](https://github.com/mattpocock/skills/commit/170ad48655825783d0193e850e31a9aac957bb95) 感谢 [@mattpocock](https://github.com/mattpocock)! - 改写 **`grilling`** 以便通用。它的描述和正文不再把访谈范围限定在软件计划上："this plan" → "this"，"enact the plan" → "act on it"，"exploring the codebase" → "exploring the environment"。技巧不变；它现在被读作对任何计划、决策或想法的压力测试。

- [#593](https://github.com/mattpocock/skills/pull/593) [`a4b2009`](https://github.com/mattpocock/skills/commit/a4b2009a1a3ac9575506c10b4c84f08f9bba7a38) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`grilling`** 从"一次一个问题"重塑为"逐轮提问"。它现在绘制决策树，在一轮编号中问出整个**前沿**：所有前提已确定的问题：然后根据用户的回答重算前沿，再问下一轮。13 个问题同样落在约 3 轮而不是 13 轮。环境能答的事实被派给后台子智能体，所以研究不会阻塞一轮：只有依赖某次进行中的探查的问题在等它。session 在前沿为空时结束。

  一轮中的每个问题都以同一固定格式发出：`❓ **Q1** - **<标题>**`，然后是正文（散文或多选），然后是推荐答案独占一行的 `➡️`。一轮读作一份可扫视的编号列表，每条推荐答案在视觉上与问题分离，于是你可以按编号作答而不是把问题原文抄回。

  `grill-me`、`grill-with-docs` 与 `triage` 也按轮运行 frontier：`triage` 的 grill 步骤和 `grilling` 的 Codex `short_description` 现在都明示这一点，而非描述旧的节奏。一次性一个问题的退出方式（你全局 `CLAUDE.md` 中的一行）保持不变。

- [#752](https://github.com/mattpocock/skills/pull/752) [`c66bdee`](https://github.com/mattpocock/skills/commit/c66bdeeee002d81e3f8b21403c07f9a0d7bea6da) 感谢 [@mattpocock](https://github.com/mattpocock)! - 从仓库中移除六个技能。它们都不在 Claude Code 插件中，但都可以通过 [skills.sh](https://skills.sh/mattpocock/skills) 安装（它服务于仓库中的每个技能）：所以这就是该清单上少掉的内容，以及每个技能的归宿。

  四个已退休的技能，每一个都已被一个做得更好的技能吸收：

  - **`ubiquitous-language`** → **`/domain-modeling`**，后者构建并维护整个领域模型，而不是从一次对话里倒出一份词汇表。
  - **`design-an-interface`** → **`/codebase-design`**。毫无损失："设计两次"技巧：并行子智能体产出截然不同的设计，源自 Ousterhout：作为 `DESIGN-IT-TWICE.md` 落入那个技能。
  - **`qa`** → **`/triage`** 与 **`/to-tickets`**。
  - **`request-refactor-plan`** → **`/to-spec`** 与 **`/improve-codebase-architecture`**。

  还有两个从一开始只属于我自己：绑在我自己的机器上，从未打算给别人。`personal/` 桶与它们一起退出：

  - **`edit-article`**
  - **`obsidian-vault`**，它把路径硬编码到我自己那座 Obsidian vault。

  `skills/deprecated/` 作为桶保留，现已为空。`skills/in-progress/` 未变，并被改写为它实际的样子：一个 beta 频道，刻意发布，可以通过 skills.sh 一次装一个技能。

- [#734](https://github.com/mattpocock/skills/pull/734) [`a2f9333`](https://github.com/mattpocock/skills/commit/a2f9333669ff53db762c87ecda5a15442060a3be) 感谢 [@mattpocock](https://github.com/mattpocock)! - 完成 `to-prd` → `to-spec` 重命名："spec" 现在是已发布文本中唯一的术语。

  - **`to-spec`** 不再以"你可能把这文档叫做 PRD"开头：这句括注从该技能和它的文档页中被删除。本地 Markdown 跟踪器模板也删掉了同样的对冲。
  - **`code-review`** 在 frontmatter 描述、它的两轴摘要以及规格来源检索顺序中谈论的是"原始 issue/spec"而非"issue/PRD"。两份 README 重新同步。
  - **GitHub 与 GitLab 跟踪器模板**现在写的是"该仓库的 issue 与 spec 存放在 GitHub/GitLab issues 中"：本地模板更新时它们还停留在"PRD"，因此过时的术语就传入了它们所写入的每个仓库。
  - **`docs/engineering/research.md`** 曾指向 `https://aihero.dev/skills-to-prd`：一个重命名后的死路径；现在它与其他十九份文档页一样，链接到 `to-spec`。

  CHANGELOG 与现有 changeset 仍然在记录重命名本身时使用"PRD"，这是正确的。

## 1.1.0

### 次要变更

- [#406](https://github.com/mattpocock/skills/pull/406) [`930a450`](https://github.com/mattpocock/skills/commit/930a450089f77a49af09001d955db8452a4b867d) 感谢 [@mattpocock](https://github.com/mattpocock)! - 让 **`ask-matt`** 路由器跟上完整技能集。它现在映射了五个之前遗漏的技能：**`tdd`**（作为 `implement` 所驱动的红绿引擎织入主流程）、**`diagnosing-bugs`**（新的"什么东西坏了"入口：之前没有 bug 的路由）、**`domain-modeling`** 与 **`codebase-design`**（新加的"底层词汇"小节）、**`grilling`**（共享的访谈原语）。`prototype` 被充实为独立技能，描述从"用户调用型技能"扩展为"这些技能"。在 `CLAUDE.md` 中加了一条维护规则，以便任何新增/重命名/移除技能或流程变更触发对 `ask-matt` 的复核，与既有的"重新同步文档页"规则并列。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 晋升并加固 **`code-review`**。in-progress 中的 **`review`** 被重命名为 **`code-review`** 并从 `in-progress/` 迁入 `engineering/`：它现在随插件发布，列于顶层与 Engineering README（Model-invoked）中，并在 `docs/engineering/code-review.md` 设有文档页。`/implement` 技能及其文档指向 `/code-review`。

  它的 Standards 轴上还获得一项常开的 **Fowler 异味基线**：一份精心挑选的约 12 条高信号"代码异味"（神秘命名、重复代码、依恋情结、数据团、基本类型偏执、重复 switch、霰弹式手术、发散式变化、投机性泛化、消息链、中间人、拒绝遗赠），与仓库文档并列地内联进 `SKILL.md` 作为固定基线，而不是新增的第三轴。两条约束规则保障其安全：仓库已有的规范覆盖基线，以及每条异味都以判断式呈现而非硬性违反。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 在两个方向上锐化 **`grilling`**。

  **确认门。** 智能体在你确认已达成共识之前不会执行计划：把该技能既有的"达成共识"完成条件变成一道明确的关停门。`description` 也召募了预训练过的 **`grill`** 引导词（"Grill the user relentlessly"）以锐化触发，文档页重新同步。

  **事实 vs 决策。** grilling 现在把*事实*（查一查：探索代码库）与*决策*（把每一项摆给人类并等待他的回答）拆开。原先那条笼统的话："如果一个问题能通过探索代码库来回答，那就去探索代码库"：是为真人场景写的，但一旦另一个技能在"解决这张 ticket"的框架里跑 grilling，它就同样被读成自主回答*决策*的许可证。把两者分开能避免 grilling 智能体抢着回答自己的问题。

- [#463](https://github.com/mattpocock/skills/pull/463) [`af6d692`](https://github.com/mattpocock/skills/commit/af6d6922c3e2b5288eef155346cbe319e4ed3bd0) 感谢 [@mattpocock](https://github.com/mattpocock)! - 为 **`writing-great-skills`** 新增两个相邻的"引导失灵"模式，都关于你以为是"关掉"的语言仍会引导智能体这件事。**Negation**：那只*大象*：是用禁令做引导：点出*不要做什么*，会把被禁的行为拉进 context 并让它*更*可用（"不要想大象"），所以治法是提示**正向**。**Negative Space**：那片空白：是对"留白做了什么引导"的盲视：一份技能放弃的每一项决策都被委托给智能体的先验而不是保持中立，所以治法是按沉默读一遍草稿，并刻意决定每一处省略（补上，或作为真正的**分支**留着）。两者分两条而非合并：它们携带不同的诊断与不同的治法：每一条都是一份完整的 `GLOSSARY.md` 条目加一条 `SKILL.md` 失败模式要点，与其他失败模式的承载方式一致。

- [`850873c`](https://github.com/mattpocock/skills/commit/850873cd73d5f81826ebf512ad35d2b1e113001f) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`prototype`** 改为模型调用型，让智能体（以及其他技能）可以自主拿起来。描述以引导词 _prototype_：回答设计问题的可丢弃代码：重写，每个分支（状态/逻辑健全性检查，或 UI 探索）配一个触发点。

- [#409](https://github.com/mattpocock/skills/pull/409) [`0d74d01`](https://github.com/mattpocock/skills/commit/0d74d01cbc64ca27778a49b38599f70c534e76a0) 感谢 [@mattpocock](https://github.com/mattpocock)! - 新增 **`research`** 技能：一个小型、模型调用型的技能，启动一个**后台智能体**针对**原始来源**（官方文档、源代码、spec、一手 API）调查一个问题，然后留下一份带引用的 Markdown 文件到仓库保存此类笔记的地方。它是可委托的阅读外勤：你继续工作，它在读；最后拿到一份文档，你可以对它进行盘问、规划或设计。已列入顶层与 Engineering README（Model-invoked），加入 `.claude-plugin/plugin.json`，在 `docs/engineering/research.md` 设有文档页，并在 `ask-matt` 中作为独立路由。

- [#469](https://github.com/mattpocock/skills/pull/469) [`a0329ba`](https://github.com/mattpocock/skills/commit/a0329ba95751f58566ed7ab484475917a68f1629) 感谢 [@mattpocock](https://github.com/mattpocock)! - 将 **`to-issues`** 技能拆成精炼的**流程**与**参考**两节，并教它处理**大型重构**：一项单一的机械变更（例如重命名一列），其**爆炸半径**横跨整个代码库，一次性打破上千处调用点，所以没有哪条纵向切片能落绿。起草步骤现在指向两份并列的参考块：**纵向切片规则**（普通 tracer bullet），以及**大型重构**：按**展开-收缩**（expand–contract）切分（在新形态旁边展开旧形态，按爆炸半径成批迁移调用点，再收缩掉旧形态），使 CI 一批批保持绿：或者当无法保持时，只在最后一条"集成并验证"的 issue 上同时呈现。Issue 正文模板也迁入参考。

- [#464](https://github.com/mattpocock/skills/pull/464) [`386d4ff`](https://github.com/mattpocock/skills/commit/386d4ff719a7c420ad1454232d0436b01f1b8c17) 感谢 [@mattpocock](https://github.com/mattpocock)! - 统一规划类技能。**`to-prd` 重命名为 `to-spec`**："spec" 现在是贯穿全文的术语（它仍以"你可能把这文档叫做 PRD"开头，以利发现）。**`to-plan` 与 `to-issues` 合并为一个 `to-tickets` 技能，`to-issues` 被删除**。

  `to-tickets` 把计划、规格或对话拆成一组**tickets**：tracer-bullet 纵向切片，每条声明其**阻塞边**。这张工件按 `/setup-matt-pocock-skills` 配置的跟踪器分两种读法：**本地文件**（`tickets.md`）把阻塞边写成文本，你手工自顶向下推进；**真实跟踪器**把阻塞边写成原生阻塞链接，于是任何阻塞者已完成的 ticket 都在前沿上，多个智能体可以并行跑。无论哪种媒介，阻塞边都活在 ticket 里：媒介只决定是否真的有人并行执行。

  发布优先使用跟踪器的**原生 sub-issues**表示父 → 切片，**原生阻塞边**表示 `Blocked by`（跟踪器支持时），把 `## Parent` / `## Blocked by` 正文小节留作回退。"What to build" 模板指向 `/prototype` 代码所在的地址，而不是从其中内联片段。

  `ask-matt` 的主流程现在路由 `idea → /to-spec → /to-tickets → /implement`，并在 `docs/engineering/to-spec.md` 与 `docs/engineering/to-tickets.md` 设有面向人类的文档页。

- [#464](https://github.com/mattpocock/skills/pull/464) [`0557d57`](https://github.com/mattpocock/skills/commit/0557d57579d9b3d39839fdaf8d4a6542b17539ce) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 wayfinder 在文档中的角色定为**情境化入口**，而非新的主入口流程：以 grilling 引领的 _idea → ship_ 链仍是前门（把 wayfinder 立为默认脊柱是 v2 规模的举措，不是 1.1）。**`ask-matt`** 路由器现在点明 wayfinder 的具体触发：一个绿地项目或一项巨大的功能构建，大到一次会话装不下：以及两个 grilling 前门（**`grill-me`**、**`grill-with-docs`**）为"大到装不下一次会话"的工程向上指向 wayfinder，于是入口在读者实际开始的位置可被发现。

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 毕业并重新框定 **`wayfinder`**：用于规划一项远大于一次 agent 会话能装下的工作的技能。它从 `in-progress/` 迁入 `engineering/`（插件条目、顶层与 Engineering README **User-invoked** 之下的简介、`docs/engineering/wayfinder.md` 中的文档页、以及 `ask-matt` 中的一条路由），作为一项成熟的技能落地。帮助它走到这一步的重命名与重新框定：

  - **`decision-mapping` 重命名为 `wayfinder`**，调用方式 `/wayfinder`。"Decision map" 既行话化又不准确：只有一种 ticket 类型真的是决策。重新框定为"在迷雾般的问题中绘出通路"，给出一组连贯的引导词框：**fog of war**（迷雾）、**frontier**（前沿）、**the map**（地图）：而不是在一个自造术语上再叠一层。
  - **目的地作为引导词。** Wayfinding 寻找通往目的地的*路*；它不冲向构建它。命名目的地是绘出通路的第一步：它固定范围并塑形每一张 ticket：所以地图获得每个 session 都对齐的 `## Destination` 字段，而 triage 在任何 ticket 出现之前就钉下它。
  - **规划，而非执行。** 地图产出**决策，而非交付物**；当构建该事物的人已经无需再做决策时，它就完成了。一项工程可以在其备注中覆盖这一规则。
  - **地图是索引，不是仓库。** 一项决策恰好存在于一个地方：它的 ticket：所以地图只做摘要与链接，从不复述；把迷雾毕业到 ticket 时，把毕业出去的那一片清空，让它不滞留于两处。
  - **默认协作。** 地图从本地 Markdown 文件迁到仓库的 issue 跟踪器上：一张 `wayfinder:map` issue，其 ticket 是它的子 issue：一个团队可以观察的共享 URL。Session 以低分辨率加载地图，按需放大到 ticket。Wayfinder 在 `docs/agents/issue-tracker.md` 中通过指针保持跟踪器无关（GitHub、GitLab、本地 Markdown），`setup-matt-pocock-skills` 埋下 "Wayfinding operations" 那一节。
  - **凭分配认领，而非标签。** 一个 session 通过把 ticket 分配给驱动开发的你来认领：被分配的人*就是*认领人：把标签词汇释放到只剩 `wayfinder:<type>`。
  - **原生阻塞。** 阻塞优先使用跟踪器的原生依赖关系，这会在跟踪器自己的 UI 中可视化地渲染 frontier，于是人能看到哪些是可拿起的，而不必打开地图。GitHub 与 GitLab 模板明列原生写法，并提供正文约定作为回退。
  - **迷雾 vs 范围外，拆开。** 两个命名直白的地图小节：`## Not yet specified`（范围内但仍在迷雾中的，随前沿推进毕业）与 `## Out of scope`（已被划在目的地之外的工作，已关闭，永不毕业）：于是超出目的地的工作不再被读作可领取的前沿。
  - **第四种 `task` ticket 类型。** 用于阻塞决策的字面手工工作（开通访问、迁移数据、注册服务）：*执行*而非*决策*的那一种，凭解锁一项决策而获得一席之地。
  - **HITL / AFK ticket 分类。** 每种 ticket 类型都是 **HITL**（人在回路：grilling、prototype）或 **AFK**（智能体单独：research；task 两种都是）。HITL ticket 只能通过现场交互解决，所以"等待人类"自然落到标签上：一个自己回答自己问题的 grilling 智能体，按定义，已破坏了 HITL。（这修复了学员反馈的 `/wayfinder` 自己盘问*自己*而非盘问人类。）
  - **无迷雾早退出恢复。** 如果开场广度优先的 grilling 没浮出迷雾，说明工作小到可以在一次会话内完成：它就此停下，询问你希望如何推进，而不是造一张谁都不需要的地图。

### 补丁变更

- [#464](https://github.com/mattpocock/skills/pull/464) [`639df6e`](https://github.com/mattpocock/skills/commit/639df6e7386dfddc739b2aecdeff37a876f2483b) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`tdd`** 重塑为"仅作参考"的技能，并补齐一项缺失的反模式。

  **仅作参考。** 红 → 绿 → 重构的循环由模型已经掌握的引导词锚定，原本的"Workflow"小节基本是在复述循环本身。删除 Workflow 与每周期清单；把其中一条耐用的思想：纵向切片 / 追踪子弹：并入 Anti-patterns 小节与一份简短的 Rules-of-the-loop 清单。引入 **seam** 作为"测试落在何处"的引导词：只在事先约定的 seam 处写测试，且必须在写测试前与用户确认。同时删去"重构"阶段：TDD 现在就是红 → 绿；重构属于 review 阶段，所以重构规则与 `refactoring.md` 一并迁出（归宿是 `code-review`）。

  **同义反复的测试。** 新增"同义反复测试"反模式：断言按与代码相同方式重算的测试，由构造上必通过、零信心：区别于既有"实现耦合"反模式。新增位置与其他反模式一致：Philosophy 中一条原则（期望值必须来自独立的事实来源）、清单中一道门、`tests.md` 中一组 BAD/GOOD 对照。

- [`e00eadb`](https://github.com/mattpocock/skills/commit/e00eadb4bb32c3d5a631ead1a5ed5d6a7c5f74e2) 感谢 [@mattpocock](https://github.com/mattpocock)! - 扩展 **`triage`** 技能以分诊外部 PR，把 PR 视为一份附带代码、按相同角色与状态机运行的 issue。PR 与 issue 内联流转（由每仓库 setup 开关控制），发现阶段仅展示外部 PR，原本仅针对 bug 的"reproduce"步骤被泛化为统一的"verify the claim"步骤，并由冗余检查将已实现的请求归为 `wontfix`，避免污染"out-of-scope"知识库。`setup-matt-pocock-skills` 新增"PRs-as-a-request-surface"开关，针对 GitHub/GitLab。

- [#472](https://github.com/mattpocock/skills/pull/472) [`d869d45`](https://github.com/mattpocock/skills/commit/d869d45afc32beab1c2d1350f8de5e81589512cd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 修复 **`wayfinder`** 硬编码 issue 跟踪器文档路径的问题：这破坏了其他技能所依赖的间接寻址。

  `to-issues`、`to-prd` 与 `triage` 从不指定路径：它们通过 `setup-matt-pocock-skills` 写入 `CLAUDE.md`/`AGENTS.md` 的 `### Issue tracker` 区块解析跟踪器，该区块指向跟踪器文档的实际存放处。Wayfinder 反倒钉死了字面量 `docs/agents/issue-tracker.md`，因此在将智能体文档放在别处的仓库里，它会静默回退到本地 Markdown 跟踪器：即便该仓库的 `CLAUDE.md` 明确声明使用 GitHub issues。它现在改为通过同一指针解析文档，并按名称读取其中的"Wayfinding operations"小节，让整套技能的间接寻址保持一致。

## 1.0.1

### 补丁变更

- [`d20ee26`](https://github.com/mattpocock/skills/commit/d20ee2684e2a9442698ac3c1e0f2c5b68c4cf296) 感谢 [@mattpocock](https://github.com/mattpocock)! - 把 **`teach`** 技能改为"先复用"模式。课程现在基于 `./assets/` 中可复用的**组件**构建：样式表、测验小组件、模拟器、图表助手。复用是默认：智能体在编写课程前先读 `./assets/`，基于已有内容构建，并把任何新的、可复用的部分抽成组件，而不是内联进课程。

## 1.0.0

### 主要变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 新增 **`ask-matt`** 技能：一个用户调用型路由器，为你的情境指向合适的技能或流程。

  **破坏性变更：** `ask-matt` 路由覆盖本仓库中其他用户调用型技能，因此它期望这些技能已被安装。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 新增共享的设计技能，并将既有技能重新挂接其上。

  - 新增 **`codebase-design`** 技能：深层模块的词汇（module、interface、depth、seam、adapter）以及"在小接口背后堆叠大量行为"的原则。此前散落在 `improve-codebase-architecture/LANGUAGE.md` 中的措辞现统一于此，供跨技能复用。
  - 新增 **`domain-modeling`** 技能：主动构建并打磨项目的领域模型，对照词汇表压力测试各术语，并保持 `CONTEXT.md` 与 ADR 的最新状态。
  - `improve-codebase-architecture` 现在从 `/codebase-design` 取得架构词汇，从 `/domain-modeling` 取得领域模型。
  - `tdd` 现在依赖 `/codebase-design` 提供接口设计指引：其内联的 `deep-modules.md` / `interface-design.md` 笔记已删除，改由共享技能承载。
  - `grill-with-docs` 现在通过 `/domain-modeling` 内联构建领域模型。

  **破坏性变更：** 这些技能现在依赖新增的 `codebase-design` / `domain-modeling` 技能，因此你必须一并安装。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 移除 **`caveman`** 与 **`zoom-out`** 技能。

  - `caveman` 是我在测的另一个技能的副本，本就无意公开发布。
  - `zoom-out` 实际中无人使用，已从仓库移除。

  **破坏性变更：** 两个技能均已移除。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 将 **`diagnose`** 技能重命名为 **`diagnosing-bugs`**。

  **破坏性变更：** 调用方式为 `/diagnosing-bugs`：旧的 `/diagnose` 名称不再存在。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 用 **`writing-great-skills`** 替换 **`write-a-skill`**。

  - 删除 `write-a-skill`。
  - 新增 `writing-great-skills`（及其 `GLOSSARY.md`）：一份关于如何写好/改好技能的参考：让技能可预测的词汇与原则，逐句排查修。
  - 暴露 `grilling` 为模型调用型技能：`grill-me` 与 `grill-with-docs` 背后可复用的访谈循环。

  **破坏性变更：** `write-a-skill` 已移除；请改用 `writing-great-skills`。

### 次要变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 新增 **`resolving-merge-conflicts`** 技能：用于解决进行中的 git merge 或 rebase 冲突的循环。独立可用，不依赖其他技能。

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 将技能分类法从 **Commands / Skills** 更名为 **User-invoked / Model-invoked**，跨文档生效，并新增 `docs/invocation.md` 厘清这一划分：用户调用型技能只有在被你显式敲出时才可达，专用于编排；模型调用型技能当任务契合时也会被自动触发。用户调用型技能可以调用模型调用型技能，但绝不调用另一个用户调用型技能。

### 补丁变更

- [`47bde84`](https://github.com/mattpocock/skills/commit/47bde84da032afb2e5058f997f3bbca47d321dbd) 感谢 [@mattpocock](https://github.com/mattpocock)! - 收紧 **`review`** 技能：fail-fast 的 ref 检查、单一来源的规则、以及 no-op 修剪。
