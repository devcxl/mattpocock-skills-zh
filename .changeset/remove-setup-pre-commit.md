---
"mattpocock-skills": patch
---

移除 **`setup-pre-commit`** 技能。它被冻结在 `misc/` 中，最后一步还会暂存并提交所有已更改文件，把无关的进行中工作一并提交。感谢 @kashman001 报告此问题（[#1597](https://github.com/mattpocock/skills/issues/1597)）。没有替代技能。可以直接让 agent 设置 Husky 和 lint-staged，或继续使用已安装的副本。