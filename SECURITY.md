# 安全策略（Security Policy）

## 支持的版本

当前安全修复与依赖升级持续合入以下主干分支：

| 分支 / 版本 | 是否提供安全修复 |
| :--- | :---: |
| `master`（Vue 3.5 / Vite 5 / pnpm Workspaces） | ✅ 支持 |
| 历史旧分支（Vue 2 / Webpack） | ❌ 不再维护 |

## 报告安全漏洞

**请勿通过公开的 GitHub / Gitee Issue、Pull Request 或公开交流群披露未修复的安全漏洞。**

如发现前端 XSS、CSRF、令牌泄露、越权路由、开放重定向或依赖高危 CVE 等问题，请通过以下私密渠道反馈：

1. **GitHub 私有漏洞报告（推荐）**：在对应仓库页面进入 `Security -> Advisories -> Report a vulnerability` 提交私密报告。
2. **官方支持渠道**：通过 [官方网站](https://pickmall.cn) 或 [官方在线客服](https://work.weixin.qq.com/kfid/kfc4d8dc24a73c15f44) 注明「安全漏洞私密上报」联系维护团队。

请尽量附上受影响子工程（`buyer` / `seller` / `manager` / `im` / `shared`）、提交哈希、复现步骤与影响说明，我们将在评估与修复完成后与你同步披露节奏。

## 前端生产安全基线

1. **全站启用 HTTPS / WSS**：生产环境请通过反向代理统一开启 TLS，并合理配置 `Content-Security-Policy`、CORS 与安全响应头。
2. **运行时配置与密钥隔离**：仅在 `config.js` / 容器环境变量中配置公开 API 域名，切勿将私钥、后台凭据或真实 JWT 写入前端代码与静态文件；本地联调使用的 `public/config.local.js` 仅在开发态生效，生产构建会自动剔除。
3. **富文本与即时通讯安全**：渲染不可信 HTML 前必须经过 `sanitizeHtml` 清洗；IM WebSocket 统一采用 `/lili/webSocket` 首帧 `AUTH` 鉴权，不在 URL 中携带 Token。
4. **定期依赖巡检**：关注 Dependabot 及 `.github/workflows/security.yml` 报告，及时更新前端高危依赖。
