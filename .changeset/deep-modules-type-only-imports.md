---
"mattpocock-skills": patch
---

setup-ts-deep-modules：dependency-cruiser 配置现在也会识别 `import type`，因此仅类型的深路径导入不再能绕过边界规则，且仅类型的循环依赖不会被标记。verify 步骤还会说明扫描到 0 个模块的情况（这意味着 TypeScript 版本不受支持）。感谢 @trenddreamer。
