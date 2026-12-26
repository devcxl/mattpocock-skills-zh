#!/usr/bin/env node
// Validates a completed translation branch before it is auto-merged.

import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  classifyPath,
  getBaseRef,
  git,
  gitTrim,
  isNonLocal,
  listTree,
  parseNameStatus,
  promotedSkills,
  readJson,
  readPolicy,
  readState,
  repoRoot,
  syncDir,
} from "./lib.mjs";

const baseRef = getBaseRef();
const manifest = readJson(join(syncDir, "manifest.json"));
const policy = readPolicy();
const state = readState();
const failures = [];

function fail(message) {
  failures.push(message);
}

function parseJsonAtRef(ref, path) {
  return JSON.parse(git(["show", `${ref}:${path}`]));
}

function parseJsonAtFile(path) {
  return JSON.parse(readFileSync(resolve(repoRoot, path), "utf8"));
}

if (state.syncedCommit !== manifest.targetCommit) {
  fail(
    `syncedCommit 没有更新到本轮 target：当前 ${state.syncedCommit}，期望 ${manifest.targetCommit}`,
  );
}

const mergeBase = gitTrim(["merge-base", baseRef, "HEAD"]);
const rawChanges = gitTrim(["diff", "--name-status", "-M", mergeBase, "HEAD"]);
const changed = parseNameStatus(rawChanges);
const changedPaths = changed.flatMap((change) => [change.path, change.oldPath].filter(Boolean));
const uniqueChanged = [...new Set(changedPaths)];

if (uniqueChanged.length === 0) {
  fail("分支没有任何改动");
}

const translatedChanged = [];
for (const path of uniqueChanged) {
  if (path === ".github/upstream-sync.json") continue;
  if (path === ".claude-plugin/plugin.json") continue;
  const kind = classifyPath(policy, path);
  if (kind === "translate") {
    translatedChanged.push(path);
    continue;
  }
  fail(`不允许同步任务修改该路径：${path}`);
}

if (translatedChanged.length === 0 && manifest.translatable.length > 0) {
  fail("manifest 有翻译变更，但分支没有改动任何翻译文件");
}

const pluginAfter = parseJsonAtFile(".claude-plugin/plugin.json");
const expectedSkills = promotedSkills("HEAD");
const actualSkills = [...(pluginAfter.skills ?? [])].sort();
if (JSON.stringify(expectedSkills) !== JSON.stringify(actualSkills)) {
  fail(
    `plugin.json 的 skills 数组与已推广技能目录不一致。期望：${expectedSkills.join(", ")}；实际：${actualSkills.join(", ")}`,
  );
}

if (uniqueChanged.includes(".claude-plugin/plugin.json")) {
  const beforeRaw = parseJsonAtRef(baseRef, ".claude-plugin/plugin.json");
  const afterRaw = pluginAfter;

  if (beforeRaw.version !== afterRaw.version) {
    fail("同步任务不能修改 plugin.json 的 version");
  }

  const withoutSkills = (value) => {
    const copy = { ...value };
    delete copy.skills;
    return JSON.stringify(copy);
  };
  if (withoutSkills(beforeRaw) !== withoutSkills(afterRaw)) {
    fail("同步任务只能修改 plugin.json 的 skills 数组");
  }
}

// All version manifests must stay consistent and unchanged during translation sync.
for (const [name, value] of Object.entries({
  "package.json": parseJsonAtRef("HEAD", "package.json").version,
  "plugin.json": parseJsonAtFile(".claude-plugin/plugin.json").version,
  "marketplace.json": parseJsonAtFile(".claude-plugin/marketplace.json").plugins[0].version,
})) {
  if (typeof value !== "string") fail(`${name} 缺少 version`);
}
const packageVersion = parseJsonAtRef("HEAD", "package.json").version;
const pluginVersion = parseJsonAtFile(".claude-plugin/plugin.json").version;
const marketplaceVersion = parseJsonAtFile(".claude-plugin/marketplace.json").plugins[0].version;
if (!(packageVersion === pluginVersion && pluginVersion === marketplaceVersion)) {
  fail(
    `版本文件不一致：package=${packageVersion}, plugin=${pluginVersion}, marketplace=${marketplaceVersion}`,
  );
}

// File tree coverage against the upstream target commit.
let upstreamFiles;
try {
  upstreamFiles = listTree(manifest.targetCommit);
} catch {
  fail(`本地对象库中找不到上游 target commit ${manifest.targetCommit}`);
  upstreamFiles = [];
}
const upstreamSet = new Set(upstreamFiles.filter((p) => isNonLocal(policy, p)));
const forkFiles = listTree("HEAD");
const forkSet = new Set(forkFiles.filter((p) => isNonLocal(policy, p)));
const missing = [...upstreamSet].filter((p) => !forkSet.has(p)).sort();
const extra = [...forkSet].filter((p) => !upstreamSet.has(p)).sort();
if (missing.length > 0) fail(`文件树缺失上游文件：\n${missing.join("\n")}`);
if (extra.length > 0) fail(`文件树多出上游没有的文件：\n${extra.join("\n")}`);

if (failures.length > 0) {
  console.error(`::error::同步校验失败（${failures.length} 项）：`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(
  `✅ 同步校验通过：${translatedChanged.length} 个翻译文件，target=${manifest.targetCommit.slice(0, 12)}，base=${mergeBase.slice(0, 12)}`,
);
