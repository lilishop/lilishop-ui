# Lilishop Manager（平台运营管理端）

Lilishop 开源商城系统的平台运营管理后台，基于 **Vue 3.5 + Vite 5 + Pinia 4 + Element Plus + @antv/g2** 构建，对接后端 `manager-api`（默认端口 `8887`）。

## 本地开发

建议在 `lilishop-ui` 根目录使用 **pnpm 9+**（推荐 `pnpm@9.11.0`）统一管理工作区依赖：

```bash
# 在 lilishop-ui 根目录执行
pnpm install
pnpm dev:manager
```

默认访问地址：`http://127.0.0.1:10003`

## 配置与构建

- **运行时配置**：编辑 `public/config.js` 调整接口地址（`API_DEV` / `API_PROD`）；本地临时覆盖可创建已 gitignore 的 `public/config.local.js`，开发态自动注入，生产构建自动剔除。
- **生产构建**：`pnpm build:manager`（产物输出至 `manager/dist`）。
- **单元测试与类型检查**：`pnpm --filter @lilishop/manager test`、`pnpm --filter @lilishop/manager typecheck`。
- **容器构建**：在 `lilishop-ui` 根目录执行 `docker build --build-arg APP=manager -t lilishop/manager:latest .`。

## 目录概览

- `public/config.js`：API 与站点运行时配置
- `src/api/`：会员、商品、订单、商家、营销、财务、统计、系统设置接口
- `src/components/`：公共选择器、富文本、可视化楼层装修编辑器
- `src/views/`：平台各业务管理视图与权限菜单页面
- `src/router/` 与 `src/stores/`：动态菜单权限路由与 Pinia 状态管理
