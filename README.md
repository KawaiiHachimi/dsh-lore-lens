# 内核透镜 · Lore Lens

一个 DeepSeek Harness（DSH）插件：在左侧栏打开「内核透镜」，浏览 Linux 上游邮件列表、讨论串、补丁系列和代码差异。

## 功能

- **本地优先的邮件阅读器**：订阅 [lore.kernel.org](https://lore.kernel.org) 归档，邮件缓存在本地；支持已读/未读、未读筛选、全部标记已读、关注讨论或补丁系列的新动态、讨论主题/逐封邮件浏览、紧凑与详细密度切换，以及 J/K、方向键和 Enter 键盘操作；设置中可查看数据目录和缓存占用并清理缓存。
- **搜索、筛选与视图**：本地搜索、远程归档搜索、搜索历史、可取消远程搜索、按作者/时间/类型筛选和高级表达式；可保存自己的视图。
- **补丁与版本**：阅读补丁系列和作者修订说明，汇总系列各补丁的 Reviewed-by / Acked-by / Tested-by 评审状态，对比不同版本；支持单列/双列 Diff、自动换行、改动块导航、点击行号复制引用、补丁导出和 EML 导出，邮件头部可直接复制 Message-ID 和 Lore 链接。
- **讨论与引用**：按讨论串阅读回复，展开评审中引用的代码；支持收藏、补全讨论串和跳转到对应 Lore 原信。
- **AI 解读**：复用 DSH 模型生成摘要、解释补丁影响、翻译正文和讨论、回答追问，并支持按时间范围查找关联邮件；AI 解读与翻译可分别配置模型和思考强度（默认低档以加快响应）；设置中可自定义推荐追问、控制显示隐藏和增删预设。可跳到引用原文核对。
- **内核开发工具**：正文工具入口可复制 `b4 mbox` / `b4 am` / `b4 shazam` / `b4 diff` 命令、导出讨论串或补丁系列 mbox、展示 `base-commit` 等基线信息；在指定本地仓库中受控运行白名单 b4 命令（am/shazam 需确认且工作树须干净），并可用临时 Git 索引检查补丁系列能否干净应用。

## 安装

在 DSH 的「插件」页面点击「添加插件」，填入：

```text
https://github.com/KawaiiHachimi/dsh-lore-lens
```

也可以在本地选择本仓库目录安装（已包含构建好的 `dist/`），启用后刷新页面即可。

插件包名为 `dsh-lore-lens`，默认数据目录为 `~/.dsh/lore-lens`。

界面入口位于左侧栏「内核透镜 / Lore Lens」。

## 开发

```bash
npm ci
npm run build
npm run check
npm test
```

修改 Host 代码后需要重新加载插件；修改 Client 代码并重新构建后刷新页面。数据默认保存在本地，可通过插件配置 `dataDir` 修改目录。

## 许可与致谢

[MIT License](./LICENSE)

界面图标来自 [Solar](https://icon-sets.iconify.design/solar/)（CC BY 4.0）。

[![](https://img.shields.io/badge/powered_by-dsh-4D6BFE?style=flat-square&logo=deepseek&logoColor=white)](https://github.com/deepseek-ai/deepseek-harness)
