---
title: "Astro 学习笔记 — Content Collections"
pubDatetime: 2025-07-05
description: "学习 Astro Content Collections 的心得与笔记"
tags: ["Astro", "前端"]
draft: false
---

## 什么是 Content Collections

Astro 的 Content Collections 是一个类型安全的内容管理方案。你可以在 `src/content/` 下组织文章，通过 Zod schema 定义 frontmatter 的格式，Astro 会在构建时自动校验。

## 核心概念

### 定义集合

使用 `defineCollection` + `glob` loader 来加载 Markdown 文件：

```ts
const posts = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,mdx}", base: "./src/content/posts" }),
  schema: z.object({
    title: z.string(),
    pubDatetime: z.date(),
    description: z.string(),
  }),
});
```

### 查询文章

在页面中通过 `getCollection` 函数获取所有文章，可以按字段筛选和排序。

### 为什么它比传统方案好

- **类型安全** — frontmatter 字段在编译时校验，不会出现漏写或写错
- **自动生成类型** — Astro 会根据 schema 生成 `.astro/types.d.ts`
- **灵活加载** — 支持 `glob`、`file`、`custom` 等多种 loader

Content Collections 让博客的内容管理变得简单而可靠。
