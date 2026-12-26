# 上游版本同步任务

你在本仓库中执行一次版本发布准备。上游已经打了新 tag，且对应 commit 已经完成中文同步。只做本次发布所需的最小改动。

## 输入文件

- `.sync/release.json`：包含 `tag`、`version`、`mode`、`upstreamTagCommit`、`syncedCommit`。
- `.sync/upstream-changelog.md`：上游 `CHANGELOG.md` 中该版本的英文段落。
- 必读：`AGENTS.md`、`.agents/install-block.md`、当前 `CHANGELOG.md` 的文风。

## 允许修改的文件

1. `package.json`：将 `version` 改为 `release.json` 中的 `version`。
2. 运行 `node scripts/sync-plugin-version.mjs`，把同一版本号写入 `.claude-plugin/plugin.json` 与 `.claude-plugin/marketplace.json`，不要手工改这两个文件的其他字段。
3. `CHANGELOG.md`：在 `# mattpocock-skills` 标题之后、现有第一个 `##` 版本标题之前插入新段落：
   - 标题必须是 `## <version>`；
   - 正文翻译 `.sync/upstream-changelog.md` 中该版本的条目，保持 `### Patch Changes` / `### Minor Changes` 等结构与列表项；
   - 沿用本仓库现有中文 CHANGELOG 的措辞和标点风格，中文散文不新增 em-dash；
   - 保留 issue/PR 链接和 `@username`。

不得修改上述四个文件之外的任何路径，不要改 `.github/upstream-sync.json`、skills 内容或文档。

## 完成后检查

- 确认 `package.json`、`.claude-plugin/plugin.json`、`.claude-plugin/marketplace.json` 的 `version` 都等于 `release.json` 的 `version`。
- 确认 `CHANGELOG.md` 的第一个 `##` 标题是 `## <version>`。
- 不要执行 `git commit` 或 `git push`，由 workflow 负责提交、开 PR、合并和打 tag。

## 最终回复格式

第一行写建议的 PR 标题：`release: 同步上游 <tag>`。随后简要列出更新后的版本号和 CHANGELOG 摘要。
