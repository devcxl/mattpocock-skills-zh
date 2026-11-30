---
"mattpocock-skills": patch
---

`setup-matt-pocock-skills` 的 GitHub frontier 查询现在会通过 API 读取 map 的子 issue，而不再使用 `gh issue list`；该命令无法按 map 筛选，且最多只返回 30 个 issue（[#1490](https://github.com/mattpocock/skills/issues/1490)）。感谢 @mfroembgen。
