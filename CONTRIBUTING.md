# 贡献指南（Contributing to Lilishop UI）

感谢你关注并参与 **Lilishop Web 前端（`lilishop-ui`）** 的共建！本仓库采用 pnpm Workspaces 管理 `buyer`、`seller`、`manager`、`im`、`shared` 与 `e2e` 六个子包。

## 1. 开发环境准备

- **Node.js 18+**（推荐 20 / 22 LTS）
- **pnpm 9+**（推荐 `pnpm@9.11.0`，可通过 `corepack enable` 启用）
- 配套运行中的后端服务（`buyer-api :8888`、`manager-api :8887`、`im-api :8885`，参见 [`docker`](https://gitee.com/beijing_hongye_huicheng/docker) 仓库一键联调）

## 2. 本地开发与验证

```bash
# 1. 仓库根目录安装全部工作区依赖
pnpm install

# 2. 按需启动对应端开发服务
pnpm dev:buyer    # http://127.0.0.1:10000
pnpm dev:seller   # http://127.0.0.1:10002
pnpm dev:manager  # http://127.0.0.1:10003
pnpm dev:im       # http://127.0.0.1:8000

# 3. 完整校验（单元测试、类型检查、规范检查与生产构建）
pnpm test
pnpm typecheck
pnpm lint
pnpm build
```

- **OpenAPI 类型同步**：如后端接口契约有变更，可执行 `pnpm gen:types` 更新类型定义。
- **本地联调覆盖**：在 `buyer` / `seller` / `manager` 下可通过已 gitignore 的 `public/config.local.js` 覆盖开发态接口地址（生产构建会自动剔除），切勿把临时内网地址提交到 `public/config.js`。

## 3. 代码与安全约定

1. **优先复用 `@lilishop/shared` 与已有公共组件**：
   - 认证 Token 处理、XSS 清洗、金额格式化与共享 Vite 插件统一维护在 `shared/`，修改公共组件时请确保兼容所有调用方的单选/多选、回显、取消与确认行为。
2. **前端安全基线**：
   - 渲染富文本或外部 HTML 前必须经由安全清洗（如 `sanitizeHtml`）；
   - IM WebSocket 统一使用 `/lili/webSocket` 并通过首帧 `AUTH` 消息鉴权，禁止将 JWT 拼接到 URL 路径或查询参数中；
   - 切勿提交真实 AccessToken、私钥、云存储凭证或生产环境 `.env.*.local`。
3. **跨仓库协作**：
   - 如涉及后端接口或数据库表/菜单变更，请在 PR 描述中注明对应的 `lilishop` 与 `docker` 提交或 PR 链接。

## 4. 提交规范与 PR 流程

1. Fork 本仓库并从 `master` 切出清晰命名的分支（如 `feat/buyer-cart-filter`、`fix/im-ws-reconnect`）。
2. Commit 信息遵循 [Conventional Commits](https://www.conventionalcommits.org/)（`feat`、`fix`、`refactor`、`style`、`test`、`docs`、`chore`）。
3. 提交 PR 前请自查：
   - [ ] `pnpm test`、`pnpm typecheck` 与受影响子工程的 `pnpm build:<app>` 均通过
   - [ ] 未提交 `public/config.local.js`、真实 Token 或无关变更
   - [ ] 修改公共组件或 `@lilishop/shared` 时已核对受影响的各端行为

## 5. 许可协议与行为准则

- 向本项目提交的所有贡献均默认遵循 [Apache-2.0](./LICENSE) 开源协议。
- 请遵守 [行为准则](./CODE_OF_CONDUCT.md)。
