#!/usr/bin/env node
// File-tree coverage check between the fork and the upstream commit recorded
// in .github/upstream-sync.json. Local-only paths are ignored by policy.

import {
  isNonLocal,
  listTree,
  readPolicy,
  readState,
} from "./lib.mjs";

const policy = readPolicy();
const state = readState();
const upstreamCommit = state.syncedCommit;

if (!upstreamCommit) {
  console.error("::error::.github/upstream-sync.json 缺少 syncedCommit");
  process.exit(1);
}

let upstreamFiles;
try {
  upstreamFiles = listTree(upstreamCommit);
} catch {
  console.error(
    `::error::本地对象库中找不到上游 commit ${upstreamCommit}。请先执行 git fetch upstream main。`,
  );
  process.exit(1);
}

const forkFiles = listTree("HEAD");
const upstreamSet = new Set(upstreamFiles.filter((path) => isNonLocal(policy, path)));
const forkSet = new Set(forkFiles.filter((path) => isNonLocal(policy, path)));

const missing = [...upstreamSet].filter((path) => !forkSet.has(path)).sort();
const extra = [...forkSet].filter((path) => !upstreamSet.has(path)).sort();

if (missing.length > 0 || extra.length > 0) {
  console.error("::error::文件树未对齐上游 syncedCommit，请补齐或清理后重新同步");
  if (missing.length > 0) {
    console.error("--- 缺失（上游有，中文版没有）:");
    console.error(missing.join("\n"));
  }
  if (extra.length > 0) {
    console.error("--- 多余（中文版有，上游没有）:");
    console.error(extra.join("\n"));
  }
  process.exit(1);
}

console.log(
  `✅ 文件树与上游 ${upstreamCommit.slice(0, 12)} 对齐（${upstreamSet.size} 个翻译范围文件）`,
);
