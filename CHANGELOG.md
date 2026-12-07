# Changelog

本文件记录 `lilishop-ui`（PC 买家端 / 商家端 / 运营管理端 / IM 客服 Web 四端 Monorepo 工程）的重要版本变更，遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 与 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/) 规范。

## 四仓配套版本矩阵

| 发布版本 | `lilishop` | `lilishop-ui` | `lilishop-uniapp` | `docker` |
| :--- | :---: | :---: | :---: | :---: |
| **`v5.1.0`**（2026-12-07） | `5.1.0` | `5.1.0` | `5.1.0`（`versionCode: 510`） | `5.1.0` |

---

## [5.1.0] - 2026-12-07

> 本次版本为四仓对齐里程碑版本（自 `v5.0.8` 以来累计 75+ 项工程化、设计系统、安全与业务体验升级）。

### Added
- **pnpm 9 Monorepo 与类型/测试金字塔**：
  - 建立根 `pnpm-workspace.yaml`、`@lilishop/shared` 共享包与单一 `pnpm-lock.yaml`，统一 `@lilishop/{buyer,seller,manager,im}` 命名与构建脚本，并迁移 `build.sh` / `docker-build.sh` 至 pnpm Workspaces。
  - 引入 TypeScript + `vue-tsc` + `openapi-typescript`（`pnpm gen:types` 从后端 OpenAPI 3.1 自动生成三端接口类型），升级共享单测至 Vitest + `@vue/test-utils`，引入 Playwright E2E 核心生命线测试。
- **统一容器化与开发体验**：
  - 新增统一多阶段 `Dockerfile`（`node:22-alpine` + `pnpm@9.11.0` + `nginx:1.27-alpine`）及启动期运行时配置注入脚本 `docker/40-lilishop-config.sh`，统一修复四端 `nginx.conf`；
  - 开发态自动注入 `public/config.local.js` 并在生产构建剥离防泄漏；
  - 补齐主/四端 README 与标准 Apache-2.0 开源治理套件（`NOTICE`、`CONTRIBUTING.md`、`SECURITY.md`、`CODE_OF_CONDUCT.md`、Issue/PR 模板与 Dependabot）。
- **业务功能**：
  - 平台与商家端新增百望云电子发票配置与发票管理；
  - 运营后台安全设置新增管理端/商家端刷新令牌（RefreshToken）有效期配置；
  - 买家端商品详情新增横向轮播切换与图集去重优化。

### Security
- 删除浏览器端测试 UserSig 签名器，改为仅使用服务端签发的直播管理员签名；
- 清除四端硬编码地图 Key / 公司 ICP / 停服 CDN 外链与历史敏感文档示例，统一改为 `VITE_*` 环境变量并补充 `.env.example`；
- 对齐四端响应拦截器：`HTTP 401 / code 20004` 无感刷新令牌并重放并发请求、`HTTP 403` 仅提示无权限不清除登录态、`HTTP 429`（含 IM 端）正常弹出限流提示；
- IM 客服 WebSocket 改为首帧 `AUTH` 握手鉴权，不再将 `accessToken` 拼接在 URL 路径中。

### Changed & Fixed
- **设计系统 `DESIGN.md` 全端收口与无障碍打磨**：
  - 将 `tokens.css`、`list-page.scss`、`ListActionBar`、`formatters`、`useTable` 等公共资产下沉至 `@lilishop/shared`；
  - 完成 `manager` 全部标准列表页、`seller` 四大核心模块（21 页）及 `buyer` 个人中心高优页、首页/商品/装修组件的可访问性与对比度对齐；
  - 拆解头部巨型组件：`seller/goodsOperationSec.vue`（3,832 → 1,028 行）、`buyer/Pay.vue`（2,023 → 812 行）、`manager/orderDetail.vue`（1,952 → 982 行）与 `seller/orderDetail.vue`（2,749 → 977 行，并修复多促销递归栈溢出缺陷）。
- 修复商家端登录页及公开接口携带过期旧 Token 的问题，并将 `seller` / `im` 默认本地接口地址对齐 `127.0.0.1`。
