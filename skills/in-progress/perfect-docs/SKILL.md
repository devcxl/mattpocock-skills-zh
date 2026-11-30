---
name: perfect-docs
description: "The target state for a library's documentation site: quick starts, Learn, Guides and Reference, one home per fact, concepts taught in learning-graph order, every code example checked against the source, every export covered, rigorous cross-links, redirects for every moved URL. Use when writing, restructuring or auditing a docs site, deciding where a piece of documentation belongs, or adding a check that keeps docs true to the code."
---

# Perfect Docs

将文档站点与这一目标对照：每个差距都是一项发现，而每项改动都会让站点更接近目标。无论使用哪种语言或文档工具，这个目标都适用。下文的每项 **automated check** 都说明它必须保证什么；项目自行选择工具。

## 术语

以下词语各自仅表示这里定义的含义，请始终按此使用。

- **Learn**：读者初次学习这个 library 的过程。它先说明 library 解决的问题，再按 **learning-graph** 顺序讲解每个 **concept**。
- **Quick start**：针对一种 **mode**，从安装到运行代码的最短路径。
- **Mode**：使用 library 的一种独立方式，例如 CLI 与 library API，或多个 framework 中的一种。
- **Guide**：介绍一项任务的内容，标题采用开发者会搜索的说法。
- **Reference**：为每个 public export 手工编写一个 **entry**。
- **Concept**：读者使用 library 必须理解的一个概念。它的 **home** 是 Learn 中的一个标题。
- **Learning graph**：以 concept 为节点；当 B 只有在理解 A 后才有意义时，就从 A 到 B 连一条边。它没有环。
- **Forward mention**：在阅读顺序中，某个 concept 的 home 之前就提及它。这会在 learning graph 中形成一个环。
- **Home**：事实唯一归属的位置。其他所有位置都链接到这里。
- **Entry**：Reference 中对应一个 export 的标题。其锚点就是 export 的名称。
- **Aside**：Learn 中可折叠的内容块，用来放置初次阅读者可以跳过的深入内容。
- **Fold**：代码示例中默认隐藏、读者展开后才显示的行。

想到“topic”或“idea”时，请用 **concept**；想到“API doc”时，请用 **entry**。

## 各部分

站点分为三个部分，每部分只负责一种事实：

| 部分      | 负责内容                                                   | 链接至                                    |
| --------- | ---------------------------------------------------------- | ----------------------------------------- |
| Learn     | 每个 concept 是什么、为何存在，以及学习顺序                 | Reference；每次提及 export 时都链接到这里 |
| Guides    | 一项任务的步骤与选择                                         | concept 链至 Learn，export 链至 Reference  |
| Reference | 每个 export 的作用                                           | 链至其背后的 concept 所在的 Learn          |

每项事实只在一个 home 中维护。其他需要它的页面都链接到那里，最多附上一行简要说明。这样，行为变更只需在一处修改，站点内容也不会自相矛盾。

每个站点都为每种使用 mode 提供一个 quick start，并将其放在导航中 Learn 之前。Quick start 采用 Guide 的形式（见 [`guides.md`](guides.md)）：以可运行且经过检查的代码收尾，不讲授任何内容；因此，每个 concept 都链接到 Learn 中的 home，每个 export 都链接到对应的 entry。

Quick start、Learn 和 Reference 的内容都必须完整：每种 mode 都有 quick start，Learn 中每个 concept 都有 home，Reference 中每个 public export 都有 entry。Guides 是额外内容，不影响完整性。

## 主题文件

当工作涉及某个领域时，请阅读对应的主题文件。

- [`learn.md`](learn.md)：如何把 learning graph 转化为阅读顺序，安排广度与深度，构建以问题开篇的叙事脉络，以及编写 asides。
- [`guides.md`](guides.md)：如何选择 Guide 主题，以及 Guide 的组织形式。
- [`reference.md`](reference.md)：entry 的组织形式，以及 coverage check。
- [`examples.md`](examples.md)：简洁示例、folds，以及 examples check。
- [`links.md`](links.md)：cross-link 规则、link check、URL 清单和 redirects。
- [`style.md`](style.md)：文风、术语表用词以及 style review。

## 自动化检查

每项检查都会在 CI 中运行；发现违规时，构建失败。

1. **Examples**：每个 code block 都由项目的 compiler 或 type checker 根据当前 source 进行检查。参见 [`examples.md`](examples.md)。
2. **Coverage**：每个 public export 都有一个 entry，且每个 entry 都以一个 public export 命名。参见 [`reference.md`](reference.md)。
3. **Cross-links**：Learn 和 Guides 中每次提及 export 时都链接到它的 entry；每个 entry 都链接到 Learn。参见 [`links.md`](links.md)。
4. **Links**：每个内部链接和锚点都能解析。参见 [`links.md`](links.md)。
5. **Redirects**：任何离开 URL 清单的页面或锚点都有 redirect 或 alias。参见 [`links.md`](links.md)。

自动检查无法判断的事项（阅读顺序、各部分开篇提出的问题，以及文风），由 [`style.md`](style.md) 中的 **style review** 负责。