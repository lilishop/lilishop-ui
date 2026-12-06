## 变更摘要

<!-- 简述本次 PR 的改动背景、实现方式与受影响子工程（buyer / seller / manager / im / shared / e2e） -->

## 变更类型

- [ ] Bug 修复（`fix`）
- [ ] 新功能（`feat`）
- [ ] 样式 / 交互重构（`refactor` / `style`）
- [ ] 测试补充（`test`）
- [ ] 文档 / 工程配置更新（`docs` / `chore` / `ci`）

## 关联 Issue 与跨仓库依赖

- 关联 Issue：`#`
- 关联 `lilishop` / `lilishop-uniapp` / `docker` PR（如有）：

## 界面截图或录屏（如涉及 UI 改动）

<!-- 附上改动前后的截图，便于评审 -->

## 验证与自查清单

- [ ] 已在根目录执行 `pnpm test`、`pnpm typecheck` 与受影响子工程的 `pnpm build:<app>`
- [ ] 修改公共组件或 `@lilishop/shared` 时，已核对相关端点的兼容性
- [ ] 未提交 `public/config.local.js`、`.env.*.local`、真实 Token 或其他敏感信息
- [ ] 富文本渲染已做安全清洗，IM WebSocket 未在 URL 中拼接 Token
