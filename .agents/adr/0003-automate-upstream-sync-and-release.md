# 用 GitHub Actions 自动同步上游与版本

本仓库是 `mattpocock/skills` 的第三方简体中文汉化版。过去的同步靠人工或本地 agent 提交 `sync:` commit，版本号由 changesets 自行递增；上游最新 tag 是 `v1.3.2`，本仓库却发到了 `v1.4.10`，既占用了上游未来的版本号，也无法在客户端侧保持连续的自动更新语义。

决定改为两条独立的 GitHub Actions 流水线，并让本仓库版本号严格等于上游 release tag。

## 决策

### 同步翻译

- `.github/workflows/translate-upstream.yml` 每天北京时间 12:00（UTC 04:00）运行，也可手动触发。
- `.github/upstream-sync.json` 记录已翻译到的上游 commit（初始为 `688f28b`，覆盖当时已完成的全部翻译）。
- 测试前脚本按 `.github/upstream-policy.json` 把上游变更分为 `translate`、`local`、`unknown`；一次最多处理若干 commit 或翻译文件，超出则推进到更早的 commit，下一轮继续。
- 已删除的 `.changeset` 不再同步；`CHANGELOG.md` 在翻译范围内，上游更新版本段落时由同步任务翻译；翻译范围外的本地维护文件只生成报告或 issue，不自动覆盖。
- 翻译通过 `opencode github run` 执行。OpenCode v2 已移除 `github` 子命令，因此 workflow 固定安装 v1.19.6 并直接调用该命令，由 OpenCode 创建 `opencode/...` 分支与 PR。
- 校验通过后自动 squash 合并 PR。校验包含 frontmatter、文件树对齐、禁止路径、状态游标、plugin 清单与版本一致性。
- 存在打开的 OpenCode PR 时跳过，避免重复开 PR。

### 版本发布

- `.github/workflows/sync-upstream-release.yml` 每天北京时间 13:00（UTC 05:00）运行，也可手动触发。
- 只处理满足以下条件的上游 tag：本地还没有这个 tag，且 tag 对应 commit 已被 `syncedCommit` 覆盖。
- 发布交易由 OpenCode 开 PR：把 `package.json` 改为上游版本号，运行 `scripts/sync-plugin-version.mjs` 同步 plugin 与 marketplace 清单，并翻译上游 CHANGELOG 对应段落，随后自动合并并打同名 tag。
- 不再使用 changesets 自增版本；原有 changesets 配置、依赖与 `release.yml` 已移除。

### 版本号重置

- 当前版本从 `1.4.10` 重置为上游最新 tag `1.3.2`，之后跟随上游 tag。
- `CHANGELOG.md` 是上游 `CHANGELOG.md` 的简体中文翻译版，处于翻译范围；后续上游更新由同步任务翻译，发布任务只在缺失版本段落时兜底补写。此前误建的 `CHANGELOG-legacy.md` 已删除。
- 已自行发布的 `v1.3.3` 到 `v1.4.10` 占用上游未来版本号；用 `scripts/upstream/migrate-legacy-tags.sh --apply` 归档为 `archive/zh-<tag>` 后删除远端旧 tag。该操作需要人工执行。
- 已安装 1.4.10 的客户端不会自动降级到 1.3.x，需要一次手动重装或强制刷新。

### 自定义 provider 与凭证

- 翻译和版本发布共用 `.github/actions/opencode-github-run` 组合动作。
- 仓库 Variables：`OPENCODE_PROVIDER_ID`、`OPENCODE_MODEL_ID`、`OPENCODE_BASE_URL`，可选 `OPENCODE_PROVIDER_NPM`、`OPENCODE_PROVIDER_NAME`、`OPENCODE_MODEL_NAME`。
- 仓库 Secrets：`OPENCODE_API_KEY`（自定义 provider 的 API key）与 `SYNC_TOKEN`（细粒度 PAT：Contents、Pull requests、Issues 读写；未配置时回退到 `GITHUB_TOKEN`，但创建的 PR 不会触发其他 workflow）。
- provider 配置只在运行时生成到 `$RUNNER_TEMP/opencode-ci.json`，密钥通过 `{env:OPENCODE_API_KEY}` 引用，不写入仓库。
