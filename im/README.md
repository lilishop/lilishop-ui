# Lilishop IM

Lilishop 客服即时通讯前端应用（基于 Vue 3 + Vite 5 + Element Plus），配套后端 `im-api`（默认端口 `8885`）。

## 本地开发

1. 启动后端 `im-api` 服务（默认监听 `http://127.0.0.1:8885`）。
2. 按需在 `.env.development` 或本地 `.env.development.local` 中配置接口与 WebSocket 地址（容器部署可通过 `docker/40-lilishop-config.sh` 注入 `window.__LILI_IM_CONFIG__`，请勿将生产密钥或真实令牌提交到仓库）。
3. 在 `lilishop-ui` 根目录安装依赖并启动（推荐 **pnpm 9+**）：

```bash
pnpm install
pnpm dev:im
```

> **安全通信说明**：WebSocket 统一连接 `/lili/webSocket`，建立连接后通过首帧 `AUTH` 消息传递访问令牌完成鉴权，避免将 JWT 暴露在 URL 路径与反向代理访问日志中。

## 联调访问说明

登录后由业务端携带当前会话令牌跳转至客服页面，格式示例：

```text
http://127.0.0.1:8000/message?token=<ACCESS_TOKEN>
http://127.0.0.1:8000/message?token=<ACCESS_TOKEN>&id=<STORE_OR_TARGET_ID>
```

> 请使用当前环境实时登录颁发的令牌进行联调，切勿在文档或仓库中保存真实 JWT。

## Nginx 反向代理示例

```nginx
server {
    listen 443 ssl;
    server_name im-api.example.com;

    ssl_certificate "/path/to/fullchain.pem";
    ssl_certificate_key "/path/to/privkey.pem";
    ssl_session_cache shared:SSL:1m;
    ssl_session_timeout 10m;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;

    location / {
        proxy_pass http://127.0.0.1:8885;
    }
}

server {
    listen 443 ssl;
    server_name im.example.com;

    ssl_certificate "/path/to/fullchain.pem";
    ssl_certificate_key "/path/to/privkey.pem";
    ssl_session_cache shared:SSL:1m;
    ssl_session_timeout 10m;
    ssl_ciphers HIGH:!aNULL:!MD5;
    ssl_prefer_server_ciphers on;

    root /var/www/lilishop-im/dist;
    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

## 参考致谢

前端交互设计参考自开源项目 [LumenIM](https://gitee.com/gzydong/LumenIM)。
