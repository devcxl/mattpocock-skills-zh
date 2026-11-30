# Reference

Reference 描述每个 public export 的作用，面向已经理解该 library 的读者。内容由人工撰写，作为文档站点中的原生页面：页面之间可以自由交叉链接，并采用最适合读者的形式。内容绝不根据 doc comments 生成。

## 条目

每个 public export 恰好有一个 **entry**：一个以该 export 名称为 anchor 的 heading。每个 entry 包含：

1. **signature**，以经过校验的 code block 形式呈现（参见 [`examples.md`](examples.md)）。signature 发生变化时，build 会失败，直到更新该 entry。
2. **作用**：parameters、return value 以及它会抛出的 errors。
3. **指向 Learn 的链接**：至少一个，链接到该 export 背后的概念。

entry 负责描述。背后的原因和教学内容放在 Learn 中，并通过链接引导读者查看。

没有 export 的内容（configuration files、CLI flags、environment variables）也要手写 entry。每项都需要针对其选项定义的位置进行 coverage check。

## coverage check

该检查会从两个方向进行：

- 它会使用该语言自带的工具（compiler、module graph），从 package 的 entry points 列出其 public exports。每个没有对应 entry 的 export 都会导致检查失败。
- 它会列出每个 entry。名称不是 public export 的 entry 都会导致检查失败，因此重命名或删除 export 不会留下过时的 entry。

“Public”指 package 向用户公开的内容，而不是 source 中的每个 symbol。检查会读取代码的 exports，绝不读取 comments。
