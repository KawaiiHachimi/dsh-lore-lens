# AGENTS.md — 内核透镜 · Lore Lens

本文件约束在本仓库中进行的开发、构建、测试和提交行为。

## 项目定位

- 包名：`dsh-lore-lens`
- 显示名：内核透镜 / Lore Lens
- 类型：DeepSeek Harness（DSH）Host + Client 插件
- 默认数据目录：`~/.dsh/lore-lens`
- 旧数据目录：`~/.dsh/lore-radar`（需要保持只读迁移兼容）

## 常用命令

```bash
npm ci
npm run build
npm run check
npm test
```

- 修改 `src/` 后必须重新构建，因为插件入口和客户端资源都从 `dist/` 加载。
- 提交前至少运行 `npm run check` 和 `npm test`。
- `dist/` 属于仓库产物，需要和源码一起提交；不要提交 `node_modules/`。

## 代码结构

- `src/host/`：Host 插件、RPC、Store、Provider、同步引擎和 AI 服务。
- `src/client/`：React 客户端，由 esbuild 打包到 `dist/client/index.js`。
- `src/shared/`：Host/Client 共用类型和纯逻辑。
- `test/`：Node 测试，测试用例加载 `dist/` 产物。
- `locale/`、`docs/DETAIL.md`：插件管理页元数据和详情文档。

## 编码约定

- TypeScript 严格模式；Host 使用 NodeNext，Client 使用 Bundler。
- 不引入不必要的新依赖；新功能优先复用现有模块和类型。
- Host RPC 新增或修改参数必须做输入校验、长度/数量限制，并返回统一错误码。
- 文件写入使用现有原子写入方式；Store 数据结构变更要考虑旧数据兼容和迁移。
- 用户可见文案使用现有 `t('中文', 'English')` 方式，不在业务逻辑里硬编码单语错误。
- UI 图标只使用 `src/client/inbox/solar-icons.ts` 中的 Solar Linear 图标，统一 `viewBox 0 0 24 24`、`1.5` 描边和 `currentColor`。
- 不使用 `innerHTML` 渲染外部内容；邮件 HTML 继续通过 sanitize allowlist。
- 保留现有键盘可访问性、ARIA 标签和 DSH 主题 token，避免硬编码颜色。
- 网络请求必须支持 `AbortSignal` 和响应大小限制，归档请求遵循限流配置。
- 不要在日志、错误消息或提交中出现设备 token、访问令牌或其他凭据。

## 测试约定

- Host 逻辑、解析器、Store、Provider、查询和同步改动需要补对应单元测试。
- UI 交互改动至少保证类型检查和构建通过；涉及核心交互时增加可测试的纯逻辑。
- 修改数据格式时同时测试重启加载和旧数据兼容。

## Git 约定

- 一个提交只做一件事；提交信息使用 `feat:`、`fix:`、`docs:`、`refactor:`、`test:` 等前缀。
- 源码和对应重建后的 `dist/` 放在同一个提交中。
- 不执行 `git push --force`、不改写已推送历史，除非用户明确要求。
- 提交前检查 `git status`，不要误提交临时文件、下载文件或 HTML 预览文件。
