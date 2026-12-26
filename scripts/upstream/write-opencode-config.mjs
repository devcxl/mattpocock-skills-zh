#!/usr/bin/env node
// Writes a temporary OpenCode v1 config for a custom OpenAI-compatible provider.
// Secrets are referenced via {env:...} and never written to disk.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const outputPath = process.argv[2];
if (!outputPath) {
  console.error("Usage: node scripts/upstream/write-opencode-config.mjs <output-file>");
  process.exit(1);
}

const providerId = process.env.OPENCODE_PROVIDER_ID?.trim();
const modelId = process.env.OPENCODE_MODEL_ID?.trim();
const baseURL = process.env.OPENCODE_BASE_URL?.trim();
const providerNpm = process.env.OPENCODE_PROVIDER_NPM?.trim() || "@ai-sdk/openai-compatible";
const providerName = process.env.OPENCODE_PROVIDER_NAME?.trim() || providerId;
const modelName = process.env.OPENCODE_MODEL_NAME?.trim() || modelId;

const missing = [
  ["OPENCODE_PROVIDER_ID", providerId],
  ["OPENCODE_MODEL_ID", modelId],
  ["OPENCODE_BASE_URL", baseURL],
].filter(([, value]) => !value);

if (missing.length > 0) {
  console.error(
    `缺少必要配置：${missing.map(([name]) => name).join(", ")}。请在仓库 Variables 中设置对应的 OPENCODE_* 变量。`,
  );
  process.exit(1);
}

try {
  new URL(baseURL);
} catch {
  console.error(`OPENCODE_BASE_URL 不是合法 URL：${baseURL}`);
  process.exit(1);
}

const config = {
  $schema: "https://opencode.ai/config.json",
  model: `${providerId}/${modelId}`,
  provider: {
    [providerId]: {
      npm: providerNpm,
      name: providerName,
      options: {
        baseURL,
        apiKey: "{env:OPENCODE_API_KEY}",
      },
      models: {
        [modelId]: {
          name: modelName,
        },
      },
    },
  },
  permission: {
    edit: "allow",
    bash: "allow",
    webfetch: "allow",
    question: "deny",
  },
};

const destination = resolve(outputPath);
mkdirSync(dirname(destination), { recursive: true });
writeFileSync(destination, `${JSON.stringify(config, null, 2)}\n`);
console.log(`已生成 OpenCode 自定义 provider 配置：${providerId}/${modelId} -> ${baseURL}`);
