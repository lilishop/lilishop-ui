# @lilishop/e2e — Playwright 核心电商生命线 E2E 套件

覆盖 Web 三端（`buyer` / `seller` / `manager`）5 条核心业务生命线，默认零数据库写入污染，并在本地后端 `8887`/`8888` 在线时自动追加只读安全契约校验：

1. `01-buyer-auth-contract.spec.mjs`：买家登录页交互与表单校验、真实浏览器 HTTP 401 自动续签与 HTTP 403 权限隔离、实机 `8888` 只读契约。
2. `02-buyer-browse-cart.spec.mjs`：买家商品搜索 → 商品详情 → 加入购物车与角标更新。
3. `03-buyer-checkout-pay.spec.mjs`：购物车结算 → 确认订单页 → 创建交易单 → 收银台展示。
4. `04-seller-console.spec.mjs`：商家端路由守卫、缺货登记共用列表、结算单 403 不踢出登录、实机 `8887 /store` 只读契约。
5. `05-manager-goods-audit-and-orders.spec.mjs`：管理端路由守卫、旧审核深链跳转待审核列表、订单台账与实机 `8887 /manager` 只读契约。

## 运行方式

在 `lilishop-ui` 根目录执行：

```bash
pnpm test:e2e
```

Playwright 会自动拉起隔离端口的 `buyer (14100)`、`seller (14102)`、`manager (14103)` 三个 Vite 服务（不冲突日常 `10000`/`10002`/`10003` 开发端口），并在测试结束后自动回收。
