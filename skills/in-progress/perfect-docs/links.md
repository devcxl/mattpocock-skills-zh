# 链接

各个章节之间都进行了严谨的 cross-link，每个链接也都会经过检查。

## 交叉链接规则

- **Learn 和 Guides 指向 Reference**：每处以 inline-code 形式提及 public export 时，都要链接到对应条目。每处提及都要链接，不只是第一次。
- **Guides 指向 Learn**：每个 Guide 所依赖的概念都要链接到 Learn 中对应的内容。
- **Reference 指向 Learn**：每个条目都要链接到至少一个 Learn heading。

cross-links 检查会在 Learn 或 Guide 中出现未链接的 export 提及时，以及条目没有链接到 Learn 时，使 build 失败。

## 链接检查

每个 internal link 都必须解析到存在的页面，每个 anchor 都必须指向存在的 heading。失效的链接或 anchor 都会导致 build 失败。

## URL 列表与 redirects

repo 会提交一份包含所有已发布 URL 的列表：每个页面及每个 heading anchor。build 会重新生成这份列表，因此重命名会在 review 中显示为 diff。

redirects 检查会将重新生成的列表与已提交的列表进行比较：

- 从列表中移除的页面需要 redirect 到新的位置。
- 从列表中移除的 anchor 需要在新 heading 上添加 alias。服务器无法重定向 fragment。
- 没有新位置的页面或 anchor（已删除的 export）会 redirect 到最近的父页面。

redirects 和 aliases 会一直保留。旧推文或回答中的链接仍然有效。
