#!/usr/bin/env node
// Creates and pushes the fork tag after the release commit is on main.
// Idempotent when the remote tag already exists.

import { join } from "node:path";
import { git, gitTrim, gitTry, isAncestor, readJson, readState, syncDir } from "./lib.mjs";

function fail(message) {
  console.error(`::error::${message}`);
  process.exit(1);
}

const release = readJson(join(syncDir, "release.json"));
const tag = release.tag;
const version = release.version;
const state = readState();

git(["fetch", "--no-tags", "origin", "+refs/heads/main:refs/remotes/origin/main"]);

const existing = gitTry(["ls-remote", "--tags", "origin", `refs/tags/${tag}`]);
if (existing.status !== 0) fail(`查询远端 tag 失败：${existing.stderr.trim()}`);
if (existing.stdout.trim()) {
  console.log(`远端 tag ${tag} 已存在，无需重复创建`);
  process.exit(0);
}

if (!isAncestor(release.upstreamTagCommit, state.syncedCommit)) {
  fail(`上游 tag ${tag} 的 commit 尚未被 syncedCommit 覆盖`);
}

const originMain = gitTrim(["rev-parse", "refs/remotes/origin/main"]);
const pkg = JSON.parse(git(["show", `${originMain}:package.json`]));
const plugin = JSON.parse(git(["show", `${originMain}:.claude-plugin/plugin.json`]));
const marketplace = JSON.parse(git(["show", `${originMain}:.claude-plugin/marketplace.json`]));
const changelog = git(["show", `${originMain}:CHANGELOG.md`]);
const firstHeading = changelog
  .split("\n")
  .find((line) => /^##\s+/.test(line));

if (pkg.version !== version) fail(`origin/main 的 package.json 版本不是 ${version}`);
if (plugin.version !== version) fail(`origin/main 的 plugin.json 版本不是 ${version}`);
if (marketplace.plugins?.[0]?.version !== version) {
  fail(`origin/main 的 marketplace.json 版本不是 ${version}`);
}
if (!firstHeading || firstHeading.trim() !== `## ${version}`) {
  fail(`origin/main 的 CHANGELOG.md 顶部不是 ## ${version}`);
}

const localExisting = gitTry(["rev-parse", "--verify", `refs/tags/${tag}`]);
if (localExisting.status === 0) {
  const localCommit = gitTrim(["rev-list", "-n", "1", `refs/tags/${tag}`]);
  if (localCommit !== originMain) {
    fail(
      `本地已存在 tag ${tag} 指向 ${localCommit}，与 origin/main ${originMain} 不一致；请先迁移旧 tag。`,
    );
  }
} else {
  git(["tag", tag, originMain]);
}

git(["push", "origin", `refs/tags/${tag}`]);
console.log(`✅ 已创建并推送 tag ${tag} -> ${originMain.slice(0, 12)}`);
