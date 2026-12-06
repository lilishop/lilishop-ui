# Lilishop Seller（商家店铺管理端）

Lilishop 开源商城系统的商家店铺管理后台，基于 **Vue 3.5 + Vite 5 + Pinia 4 + Element Plus** 构建，对接后端 `manager-api`（默认端口 `8887`）。

## 本地开发

建议在 `lilishop-ui` 根目录使用 **pnpm 9+**（推荐 `pnpm@9.11.0`）统一管理工作区依赖：

```bash
# 在 lilishop-ui 根目录执行
pnpm install
pnpm dev:seller
```

默认访问地址：`http://127.0.0.1:10002`

## 配置与构建

- **运行时配置**：编辑 `public/config.js` 调整接口地址（`API_DEV` / `API_PROD`）；本地临时覆盖可创建已 gitignore 的 `public/config.local.js`，开发态自动注入，生产构建自动剔除。
- **生产构建**：`pnpm build:seller`（产物输出至 `seller/dist`）。
- **单元测试**：`pnpm --filter @lilishop/seller test`。
- **容器构建**：在 `lilishop-ui` 根目录执行 `docker build --build-arg APP=seller -t lilishop/seller:latest .`。

## 目录概览

- `public/config.js`：API 与站点运行时配置
- `src/api/`：商家商品、订单发货、售后、促销报名、店铺装修与结算接口
- `src/components/`：商家端公共组件与楼层装修组件
- `src/views/`：商品管理、订单履约、售后维权、营销活动、店铺设置与统计报表
- `src/router/` 与 `src/stores/`：动态权限路由与 Pinia 状态管理
