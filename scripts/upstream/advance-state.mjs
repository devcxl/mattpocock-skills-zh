#!/usr/bin/env node
// Moves the sync cursor to the target commit when a batch has no translatable
// files (only local/unknown upstream changes).

import { readJson, repoRoot, syncDir, writeState } from "./lib.mjs";
import { join } from "node:path";

const manifest = readJson(join(syncDir, "manifest.json"));
if (!manifest.targetCommit) throw new Error("manifest.json is missing targetCommit");
const current = readJson(join(repoRoot, ".github/upstream-sync.json")).syncedCommit;
if (current === manifest.targetCommit) {
  console.log(`syncedCommit 已经是 ${manifest.targetCommit}`);
  process.exit(0);
}
if (current !== manifest.baseCommit) {
  throw new Error(
    `syncedCommit 在本轮运行期间发生变化（期望基线 ${manifest.baseCommit}，当前 ${current}），请重新运行同步任务。`,
  );
}
writeState(manifest.targetCommit);
console.log(`已把 syncedCommit 推进到 ${manifest.targetCommit}`);
