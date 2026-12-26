// Shared helpers for the upstream sync and release scripts.
// These scripts run both locally and inside GitHub Actions.

import { execFileSync, spawnSync } from "node:child_process";
import { appendFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
export const statePath = join(repoRoot, ".github/upstream-sync.json");
export const policyPath = join(repoRoot, ".github/upstream-policy.json");
export const syncDir = join(repoRoot, ".sync");

export function git(args, options = {}) {
  return execFileSync("git", args, {
    cwd: repoRoot,
    encoding: options.encoding ?? "utf8",
    maxBuffer: 128 * 1024 * 1024,
    stdio: ["ignore", "pipe", "pipe"],
  });
}

export function gitTrim(args) {
  return git(args).trim();
}

export function gitTry(args) {
  return spawnSync("git", args, {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 128 * 1024 * 1024,
  });
}

export function isAncestor(ancestor, descendant) {
  const result = gitTry(["merge-base", "--is-ancestor", ancestor, descendant]);
  if (result.status === 0) return true;
  if (result.status === 1) return false;
  throw new Error(`git merge-base failed: ${result.stderr.trim()}`);
}

export function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

export function writeJson(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

export function readState() {
  return readJson(statePath);
}

export function writeState(commit) {
  const state = readState();
  state.syncedCommit = commit;
  writeJson(statePath, state);
}

export function readPolicy() {
  const raw = readJson(policyPath);
  return {
    upstreamRepo: raw.upstreamRepo,
    translate: compileGlobs(raw.translate),
    local: compileGlobs(raw.local),
    ignore: compileGlobs(raw.ignore ?? []),
  };
}

function escapeRegExp(text) {
  return text.replace(/[.+^${}()|[\]\\]/g, "\\$&");
}

function compileGlobs(patterns) {
  return patterns.map((pattern) => {
    const token = "\u0000";
    const source = escapeRegExp(pattern)
      .replace(/\*\*/g, token)
      .replace(/\*/g, "[^/]*")
      .replace(/\?/g, "[^/]")
      .replaceAll(token, ".*");
    return { pattern, regex: new RegExp(`^${source}$`) };
  });
}

function matches(globs, path) {
  return globs.some(({ regex }) => regex.test(path));
}

export function classifyPath(policy, path) {
  if (matches(policy.translate, path)) return "translate";
  if (matches(policy.local, path)) return "local";
  if (matches(policy.ignore, path)) return "ignore";
  return "unknown";
}

export function isNonLocal(policy, path) {
  const kind = classifyPath(policy, path);
  return kind !== "local" && kind !== "ignore";
}

export function listTree(ref) {
  const out = gitTrim(["ls-tree", "-r", "--name-only", ref]);
  return out ? out.split("\n").filter(Boolean) : [];
}

export function parseNameStatus(text) {
  const changes = [];
  for (const line of text.split("\n")) {
    if (!line.trim()) continue;
    const [statusRaw, ...paths] = line.split("\t");
    const status = statusRaw[0];
    if (status === "R" || status === "C") {
      changes.push({ status, oldPath: paths[0], path: paths[1] });
    } else {
      changes.push({ status, path: paths[0] });
    }
  }
  return changes;
}

export function diffChanges(base, target) {
  const out = git(["diff", "--name-status", "-M", "-C", base, target, "--"]);
  return parseNameStatus(out);
}

export function cleanSyncDir() {
  // .sync is an ignored scratch directory at the repository root.
  rmSync(syncDir, { recursive: true, force: true });
  mkdirSync(syncDir, { recursive: true });
}

export function safeJoinSync(...parts) {
  const destination = resolve(syncDir, ...parts);
  const rel = relative(syncDir, destination);
  if (rel.startsWith("..") || rel.startsWith("/")) {
    throw new Error(`Refusing to write outside .sync: ${parts.join("/")}`);
  }
  return destination;
}

export function writeText(path, text) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, text);
}

export function writeGithubOutputs(values) {
  const outputFile = process.env.GITHUB_OUTPUT;
  if (!outputFile) return;
  for (const [key, value] of Object.entries(values)) {
    const flat = String(value).replace(/\r?\n/g, " ");
    appendFileSync(outputFile, `${key}=${flat}\n`);
  }
}

export function writeStepSummary(markdown) {
  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (!summaryFile) return;
  appendFileSync(summaryFile, `${markdown}\n`);
}

export function getBaseRef(args = process.argv.slice(2)) {
  const index = args.indexOf("--base-ref");
  if (index !== -1 && args[index + 1]) return args[index + 1];
  return "origin/main";
}

export function versionParts(version) {
  const match = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) return null;
  return match.slice(1).map(Number);
}

export function compareVersions(a, b) {
  const left = versionParts(a);
  const right = versionParts(b);
  if (!left || !right) throw new Error(`Invalid version comparison: ${a} vs ${b}`);
  for (let i = 0; i < 3; i += 1) {
    if (left[i] !== right[i]) return left[i] - right[i];
  }
  return 0;
}

export function promotedSkills(ref = "HEAD") {
  const files = listTree(ref);
  const skills = files
    .filter((file) => /^skills\/(engineering|productivity)\/[^/]+\/SKILL\.md$/.test(file))
    .map((file) => `./${file.replace(/\/SKILL\.md$/, "")}`)
    .sort();
  return skills;
}
