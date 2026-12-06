# Lilishop Buyer（PC 买家商城端）

Lilishop 开源商城系统的 PC 买家端前端工程，基于 **Vue 3.5 + Vite 5 + Pinia 4 + Element Plus** 构建，对接后端 `buyer-api`（默认端口 `8888`）。

## 本地开发

建议在 `lilishop-ui` 根目录使用 **pnpm 9+**（推荐 `pnpm@9.11.0`）统一管理工作区依赖：

```bash
# 在 lilishop-ui 根目录执行
pnpm install
pnpm dev:buyer
```

默认访问地址：`http://127.0.0.1:10000`

## 配置与构建

- **运行时配置**：编辑 `public/config.js` 调整接口地址（`API_DEV` / `API_PROD`）；本地临时覆盖可创建已 gitignore 的 `public/config.local.js`，开发态自动注入，生产构建自动剔除。
- **生产构建**：`pnpm build:buyer`（产物输出至 `buyer/dist`）。
- **单元测试**：`pnpm --filter @lilishop/buyer test`。
- **容器构建**：在 `lilishop-ui` 根目录执行 `docker build --build-arg APP=buyer -t lilishop/buyer:latest .`。

## 目录概览

- `public/config.js`：API 与站点运行时配置
- `src/api/`：商品、购物车、交易结算、会员与促销接口
- `src/components/`：PC 楼层渲染、导航栏、商品详情媒体与公共组件
- `src/pages/`：商城首页、搜索、商品详情、结算收银台、个人中心
- `src/router/` 与 `src/stores/`：路由守卫与 Pinia 状态管理
