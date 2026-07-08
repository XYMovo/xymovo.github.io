---
title: "我的开发环境配置"
pubDatetime: 2025-07-03
description: "分享一下我日常使用的开发工具和环境配置"
tags: ["开发工具", "效率"]
draft: false
---

## 编辑器

我使用 Neovim 作为主力编辑器，配合以下插件：

- **lazy.nvim** — 插件管理器
- **telescope** — 模糊搜索
- **nvim-treesitter** — 语法高亮
- **lsp-zero** — LSP 配置

## 终端

Windows 终端 + Git Bash 的组合。日常操作在终端中完成，减少鼠标依赖。

## 版本控制

Git 配合 GitHub。我的工作流是：

1. 每个功能/修复开一个新分支
2. 提交信息遵循 Conventional Commits 规范
3. 功能完成后 squash merge 回主分支
