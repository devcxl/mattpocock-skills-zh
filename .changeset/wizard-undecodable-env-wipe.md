---
"mattpocock-skills": patch
---

`wizard` 在提示处按下回车时，不再用一个空值覆盖它无法解码的已保存 `.env` 值（例如 `"pa\$\$word"`）：它会给出警告，并要求重新输入该值（[#1500](https://github.com/mattpocock/skills/issues/1500)）。感谢 @shuhuNB515。
