#!/usr/bin/env node
// Computes the next upstream batch to translate and writes inputs for the
// OpenCode agent into the ignored .sync/ directory.

import {
  cleanSyncDir,
  classifyPath,
  diffChanges,
  git,
  gitTrim,
  isAncestor,
  readPolicy,
  readState,
  safeJoinSync,
  writeGithubOutputs,
  writeStepSummary,
  writeText,
} from "./lib.mjs";

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}

function intFromEnv(name, fallback) {
  const value = Number.parseInt(process.env[name] ?? "", 10);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

const maxCommits = intFromEnv("MAX_COMMITS", 8);
const maxFiles = intFromEnv("MAX_FILES", 40);

const policy = readPolicy();
const state = readState();
const base = state.syncedCommit;

const upstreamHeadResult = git(["rev-parse", "--verify", "refs/remotes/upstream/main"]);
const upstreamHead = upstreamHeadResult.trim();
if (!upstreamHead) fail("找不到 refs/remotes/upstream/main，先执行 git fetch upstream main");

if (base === upstreamHead) {
  console.log(`上游无新 commit，当前已同步到 ${base}`);
  writeGithubOutputs({ has_changes: "false", has_translatable: "false" });
  process.exit(0);
}

if (!isAncestor(base, upstreamHead)) {
  fail(
    `状态文件里的 syncedCommit (${base}) 不是上游 main 的祖先，上游可能改写了历史，需要人工处理。`,
  );
}

const commitList = gitTrim(["rev-list", "--reverse", "--first-parent", `${base}..${upstreamHead}`])
  .split("\n")
  .filter(Boolean);
if (commitList.length === 0) fail("检测到上游有变化但 commit 列表为空，请检查 git 历史。");

function describeChanges(from, to) {
  return diffChanges(from, to).map((change) => {
    const paths = [change.path, ...(change.oldPath ? [change.oldPath] : [])];
    const classes = paths.map((path) => classifyPath(policy, path));
    let kind = classes[0];
    if (change.oldPath && classes.some((value) => value !== kind)) kind = "unknown";
    if (kind === undefined) kind = "unknown";
    return { ...change, kind };
  });
}

let target = commitList[0];
let targetChanges = describeChanges(base, target);
let targetCommitCount = 1;

for (let i = 1; i < commitList.length; i += 1) {
  const candidate = commitList[i];
  const changes = describeChanges(base, candidate);
  const translatableCount = changes.filter((change) => change.kind === "translate").length;
  if (i + 1 > maxCommits || translatableCount > maxFiles) break;
  target = candidate;
  targetChanges = changes;
  targetCommitCount = i + 1;
}

const firstTranslatable = targetChanges.filter((change) => change.kind === "translate").length;
if (firstTranslatable > maxFiles && targetCommitCount === 1) {
  console.warn(
    `::warning::单个上游 commit 就包含 ${firstTranslatable} 个待翻译文件，超过 MAX_FILES=${maxFiles}，仍作为独立批次处理。`,
  );
}

const selectedCommits = commitList.slice(0, targetCommitCount).map((sha) => {
  const subject = gitTrim(["show", "-s", "--format=%s", sha]);
  const date = gitTrim(["show", "-s", "--format=%cI", sha]);
  return { sha, subject, date };
});

const translatable = targetChanges.filter((change) => change.kind === "translate");
const local = targetChanges.filter((change) => change.kind === "local");
const unknown = targetChanges.filter((change) => change.kind === "unknown");
const ignored = targetChanges.filter((change) => change.kind === "ignore");
const hasTranslatable = translatable.length > 0;

cleanSyncDir();

const manifest = {
  baseCommit: base,
  targetCommit: target,
  upstreamHead,
  selectedCommitCount: targetCommitCount,
  remainingCommitCount: commitList.length - targetCommitCount,
  commits: selectedCommits,
  changes: targetChanges,
  translatable,
  local,
  unknown,
  ignored,
};
writeText(safeJoinSync("manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
writeText(
  safeJoinSync("commits.txt"),
  `${selectedCommits.map((commit) => `${commit.sha.slice(0, 12)} ${commit.subject}`).join("\n")}\n`,
);
writeText(
  safeJoinSync("translatable-files.txt"),
  `${translatable
    .map((change) => [change.status, change.path, change.oldPath].filter(Boolean).join("\t"))
    .join("\n")}\n`,
);

const reportLines = [
  "## 上游同步批次",
  "",
  `- 基线：\`${base}\``,
  `- 本轮目标：\`${target}\``,
  `- 上游当前 HEAD：\`${upstreamHead}\``,
  `- 本轮处理 ${selectedCommits.length} 个 commit，剩余 ${manifest.remainingCommitCount} 个`,
  `- 待翻译变更：${translatable.length}，本地维护变更：${local.length}，未知路径：${unknown.length}，忽略：${ignored.length}`,
  "",
  "### 本轮上游 commit",
  "",
  ...selectedCommits.map((commit) => `- \`${commit.sha.slice(0, 12)}\` ${commit.subject}`),
  "",
];

if (local.length > 0 || unknown.length > 0) {
  reportLines.push("### 需要人工评估的上游改动", "");
  for (const change of [...local, ...unknown]) {
    reportLines.push(`- \`${change.status}\` \`${change.path}\` (${change.kind})`);
  }
  reportLines.push("");
}

const localReport = reportLines.join("\n");
writeText(safeJoinSync("local-report.md"), localReport);

if (hasTranslatable) {
  for (const change of translatable) {
    if (change.status === "D") continue;
    const content = git(["show", `${target}:${change.path}`]);
    writeText(safeJoinSync("upstream", change.path), content);
  }

  const paths = translatable.flatMap((change) => [change.path, change.oldPath].filter(Boolean));
  const uniquePaths = [...new Set(paths)];
  if (uniquePaths.length > 0) {
    const patch = git(["diff", base, target, "--", ...uniquePaths]);
    writeText(safeJoinSync("upstream.patch"), patch);
  }
}

writeStepSummary(localReport);
writeGithubOutputs({
  has_changes: "true",
  has_translatable: String(hasTranslatable),
  base_commit: base,
  target_commit: target,
  upstream_head: upstreamHead,
  translatable_count: translatable.length,
  local_count: local.length,
  unknown_count: unknown.length,
  ignored_count: ignored.length,
  commit_count: selectedCommits.length,
});

console.log(localReport);
