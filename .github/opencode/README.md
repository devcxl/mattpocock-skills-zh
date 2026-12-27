# 上游同步与发布 workflow 配置

两条定时 workflow：

- `.github/workflows/translate-upstream.yml`：每天北京时间 12:00 运行，检测上游 `main` 的新 commit，通过 `opencode github run` 翻译，校验后自动合并 PR。
- `.github/workflows/sync-upstream-release.yml`：每天北京时间 13:00 运行，检测上游新 tag；只有对应 commit 已被翻译同步覆盖后，才更新版本号和清单版本并打同名 tag。`CHANGELOG.md` 在翻译范围内，通常已由同步任务翻译，发布任务只在缺失版本段落时兜底补写。

时间按 UTC 写在 cron 中：北京时间 12:00 对应 `0 4 * * *`，13:00 对应 `0 5 * * *`。

## 必需配置

在仓库 Settings → Secrets and variables → Actions 中设置：

### Secrets

| 名称 | 用途 |
| --- | --- |
| `OPENCODE_API_KEY` | 自定义 provider 的 API key；配置通过 `{env:OPENCODE_API_KEY}` 引用它 |
| `SYNC_TOKEN` | 可选但推荐。细粒度 PAT，需要 Contents、Pull requests、Issues 读写权限，用于 checkout、push、创建 PR、自动合并和打 tag。未设置时回退到 `GITHUB_TOKEN`，但用它创建的事件不会触发其他 workflow |

### Variables

| 名称 | 必填 | 说明 |
| --- | --- | --- |
| `OPENCODE_PROVIDER_ID` | 是 | 自定义 provider ID，例如 `mygateway` |
| `OPENCODE_MODEL_ID` | 是 | 模型 ID，例如 `qwen3-coder` |
| `OPENCODE_BASE_URL` | 是 | OpenAI 兼容的 API base URL，例如 `https://gateway.example.com/v1` |
| `OPENCODE_PROVIDER_NPM` | 否 | provider 运行包，默认 `@ai-sdk/openai-compatible` |
| `OPENCODE_PROVIDER_NAME` | 否 | provider 显示名，默认等于 provider ID |
| `OPENCODE_MODEL_NAME` | 否 | 模型显示名，默认等于模型 ID |

运行时 `scripts/upstream/write-opencode-config.mjs` 会把这些值生成到 `$RUNNER_TEMP/opencode-ci.json`，作为 OpenCode v1 的 `OPENCODE_CONFIG`。`opencode github run` 使用的模型由 `MODEL=${OPENCODE_PROVIDER_ID}/${OPENCODE_MODEL_ID}` 传入。provider 配置不会提交到仓库，密钥也不会写入文件。

当前 workflow 固定安装 OpenCode v1.19.6，因为 OpenCode v2 已移除 `opencode github run` 子命令。

## 一次性版本迁移

当前仓库版本已经重置为上游最新 tag `v1.3.2`。旧的 `v1.3.3` 到 `v1.4.10` tag 会占用上游未来的版本号，需要归档并删除：

```bash
bash scripts/upstream/migrate-legacy-tags.sh           # 先预览
bash scripts/upstream/migrate-legacy-tags.sh --apply   # 确认后执行并推送
```

已安装 1.4.10 的客户端不会自动降级到 1.3.x，需要一次手动重装或强制刷新。

## 手动触发

- `translate-upstream`：支持 `dry_run`、`max_commits` 和 `auto_merge` 输入。dry-run 只生成 `.sync/manifest.json` 和 `.sync/local-report.md`；关闭 `auto_merge` 只创建 PR 供检查。
- `sync-upstream-release`：支持 `dry_run` 输入，只检查下一个可发布的上游 tag。

存在任何打开的 `opencode/...` 分支 PR 时，两条 workflow 都会跳过本轮，避免重复开 PR，先手动处理该 PR。
