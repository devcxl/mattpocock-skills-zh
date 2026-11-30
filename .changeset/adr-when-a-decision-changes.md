---
"mattpocock-skills": patch
---

`domain-modeling` 现在说明代码演进后 ADR 应如何处理：代码仍是应用行为的事实来源；如果要推翻某项决定，则新建一份 ADR，注明被放弃的方案，并删除旧 ADR。可选的 Status 字段已移除，因为它会过时（[#822](https://github.com/mattpocock/skills/issues/822)）。感谢 @iKon85。
