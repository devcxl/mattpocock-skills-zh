#!/usr/bin/env node
// Validates the release PR before it is auto-merged.

import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import {
  getBaseRef,
  git,
  gitTrim,
  parseNameStatus,
  promotedSkills,
  readJson,
  repoRoot,
  syncDir,
} from "./lib.mjs";

const baseRef = getBaseRef();
const release = readJson(join(syncDir, "release.json"));
const failures = [];
const allowed = new Set([
  "package.json",
  ".claude-plugin/plugin.json",
  ".claude-plugin/marketplace.json",
  "CHANGELOG.md",
]);

function fail(message) {
  failures.push(message);
}
function parseJsonAtRef(ref, path) {
  return JSON.parse(git(["show", `${ref}:${path}`]));
}
function parseJsonAtFile(path) {
  return JSON.parse(readFileSync(resolve(repoRoot, path), "utf8"));
}

const mergeBase = gitTrim(["merge-base", baseRef, "HEAD"]);
const changes = parseNameStatus(gitTrim(["diff", "--name-status", "-M", mergeBase, "HEAD"]));
const changedPaths = [...new Set(changes.flatMap((c) => [c.path, c.oldPath].filter(Boolean)))];
if (changedPaths.length === 0) fail("发布分支没有任何改动");
for (const path of changedPaths) {
  if (!allowed.has(path)) fail(`发布任务不允许修改该路径：${path}`);
}

const version = release.version;
const packageVersion = parseJsonAtFile("package.json").version;
const plugin = parseJsonAtFile(".claude-plugin/plugin.json");
const marketplace = parseJsonAtFile(".claude-plugin/marketplace.json");
const marketplaceVersion = marketplace.plugins?.[0]?.version;

if (packageVersion !== version) fail(`package.json 版本 ${packageVersion} != ${version}`);
if (plugin.version !== version)
  fail(`plugin.json 版本 ${plugin.version} != ${version}`);
if (marketplaceVersion !== version)
  fail(`marketplace.json 版本 ${marketplaceVersion} != ${version}`);

if (plugin.version !== packageVersion || marketplaceVersion !== packageVersion) {
  fail("版本文件彼此不一致");
}

const expectedSkills = promotedSkills("HEAD");
const actualSkills = [...(plugin.skills ?? [])].sort();
if (JSON.stringify(expectedSkills) !== JSON.stringify(actualSkills)) {
  fail("plugin.json 的 skills 数组与已推广技能目录不一致");
}

const changelog = readFileSync(resolve(repoRoot, "CHANGELOG.md"), "utf8");
const headings = changelog.split("\n").filter((line) => /^##\s+/.test(line));
if (headings.length === 0 || headings[0].trim() !== `## ${version}`) {
  fail(`CHANGELOG.md 顶部标题应为 "## ${version}"，实际为 ${headings[0] ?? "(无)"}`);
}
if (!changedPaths.includes("CHANGELOG.md")) fail("发布 PR 没有更新 CHANGELOG.md");

if (failures.length > 0) {
  console.error(`::error::发布校验失败（${failures.length} 项）：`);
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`✅ 发布校验通过：${release.tag}（${changedPaths.join(", ")}）`);
