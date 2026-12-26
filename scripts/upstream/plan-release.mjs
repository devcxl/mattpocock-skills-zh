#!/usr/bin/env node
// Finds the next upstream release tag that is covered by syncedCommit and
// prepares the release inputs for the OpenCode agent (or a tag-only recovery).

import {
  cleanSyncDir,
  compareVersions,
  git,
  gitTrim,
  isAncestor,
  readState,
  repoRoot,
  safeJoinSync,
  versionParts,
  writeGithubOutputs,
  writeStepSummary,
  writeText,
} from "./lib.mjs";
import { join } from "node:path";
import { readFileSync } from "node:fs";

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}

const state = readState();
const pkg = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8"));
const currentVersion = pkg.version;

const localTags = new Set(
  gitTrim(["tag", "--list", "v*"])
    .split("\n")
    .filter(Boolean),
);

const upstreamTagRefs = gitTrim([
  "for-each-ref",
  "--format=%(refname)",
  "refs/upstream-tags",
])
  .split("\n")
  .filter(Boolean);

const candidates = [];
for (const ref of upstreamTagRefs) {
  const tag = ref.replace(/^refs\/upstream-tags\//, "");
  if (!versionParts(tag)) continue;
  let commit;
  try {
    commit = gitTrim(["rev-parse", `${ref}^{commit}`]);
  } catch {
    console.warn(`跳过无法解析的上游 tag ${tag}`);
    continue;
  }
  candidates.push({ tag, commit });
}
candidates.sort((a, b) => compareVersions(a.tag, b.tag));

let selected = null;
for (const candidate of candidates) {
  const comparison = compareVersions(candidate.tag, currentVersion);
  if (comparison < 0) continue;
  if (localTags.has(candidate.tag)) {
    if (comparison > 0) {
      fail(
        `本仓库已存在旧 tag ${candidate.tag}，当前版本为 ${currentVersion}。这通常是旧的本地发版 tag 冲突，请先执行 bash scripts/upstream/migrate-legacy-tags.sh --apply。`,
      );
    }
    continue;
  }
  if (!isAncestor(candidate.commit, state.syncedCommit)) {
    // An older tag that is not covered means newer tags are not covered either,
    // but continue defensively in case tags were created out of order.
    console.log(
      `等待翻译覆盖上游 tag ${candidate.tag} (${candidate.commit.slice(0, 12)})，syncedCommit=${state.syncedCommit.slice(0, 12)}`,
    );
    continue;
  }
  selected = { ...candidate, mode: comparison === 0 ? "tag_only" : "prepare" };
  break;
}

if (!selected) {
  console.log(
    `没有可发布的同步版本（当前版本 ${currentVersion}，syncedCommit ${state.syncedCommit.slice(0, 12)}）`,
  );
  writeGithubOutputs({ has_release: "false" });
  process.exit(0);
}

const version = selected.tag.replace(/^v/, "");
let changelogSection = "";
if (selected.mode === "prepare") {
  let upstreamChangelog = "";
  try {
    upstreamChangelog = git(["show", `${selected.commit}:CHANGELOG.md`]);
  } catch {
    fail(`上游 tag ${selected.tag} 的 commit 中没有 CHANGELOG.md`);
  }
  const lines = upstreamChangelog.split("\n");
  const start = lines.findIndex((line) => line.trim() === `## ${version}`);
  if (start === -1) {
    fail(`上游 CHANGELOG.md 中找不到版本 ${version} 的段落`);
  }
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    if (/^#{1,2}\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  changelogSection = lines.slice(start, end).join("\n").trimEnd() + "\n";
}

cleanSyncDir();
const release = {
  tag: selected.tag,
  version,
  mode: selected.mode,
  upstreamTagCommit: selected.commit,
  syncedCommit: state.syncedCommit,
  currentVersion,
};
writeText(safeJoinSync("release.json"), `${JSON.stringify(release, null, 2)}\n`);
if (changelogSection) {
  writeText(safeJoinSync("upstream-changelog.md"), changelogSection);
}

const summary = [
  "## 上游版本同步",
  "",
  `- 上游 tag：\`${selected.tag}\``,
  `- 当前版本：\`${currentVersion}\``,
  `- 模式：\`${selected.mode}\``,
  `- tag commit：\`${selected.commit}\``,
  `- syncedCommit：\`${state.syncedCommit}\``,
  "",
];
writeText(safeJoinSync("release-report.md"), summary.join("\n"));
writeStepSummary(summary.join("\n"));
writeGithubOutputs({
  has_release: "true",
  mode: selected.mode,
  tag: selected.tag,
  version,
  tag_commit: selected.commit,
});

console.log(summary.join("\n"));
