# ==============================================================================
# Lilishop Web 四端统一多阶段 Dockerfile（Node 22 + pnpm 9 Workspaces + Nginx 1.27）
# 用途：在 lilishop-ui 根目录构建任意一端静态镜像（自动携带 @lilishop/shared 公共包）
# 示例：
#   docker build --build-arg APP=buyer   -t lilishop/buyer:latest .
#   docker build --build-arg APP=seller  -t lilishop/seller:latest .
#   docker build --build-arg APP=manager -t lilishop/manager:latest .
#   docker build --build-arg APP=im      -t lilishop/im:latest .
#
# 作者：Bulbasaur
# 创建日期：2026-12-06
# ==============================================================================

FROM node:22-alpine AS builder

ARG APP=buyer
WORKDIR /workspace

# 校验构建目标子工程，提前阻断非法参数
RUN case "${APP}" in \
      buyer|seller|manager|im) ;; \
      *) echo "Unsupported APP: ${APP} (expected buyer, seller, manager, or im)" >&2; exit 1 ;; \
    esac

RUN corepack enable && corepack prepare pnpm@9.11.0 --activate

# 先复制工作区锁文件与各子包 manifest，仅安装目标子工程及其工作区依赖（跳过 e2e Playwright 下载）
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY shared/package.json ./shared/
COPY buyer/package.json ./buyer/
COPY seller/package.json ./seller/
COPY manager/package.json ./manager/
COPY im/package.json ./im/
COPY e2e/package.json ./e2e/

RUN pnpm install --frozen-lockfile --filter "@lilishop/${APP}..."

# 复制公共模块与目标子工程源码并执行生产构建
COPY shared ./shared
COPY ${APP} ./${APP}

RUN pnpm --filter "@lilishop/${APP}" build

FROM nginx:1.27-alpine AS runtime

ARG APP=buyer
LABEL org.opencontainers.image.title="lilishop-${APP}" \
      org.opencontainers.image.licenses="Apache-2.0"

ENV LILI_APP=${APP}

COPY --from=builder /workspace/${APP}/dist /usr/share/nginx/html
COPY ${APP}/nginx.conf /etc/nginx/nginx.conf
COPY docker/40-lilishop-config.sh /docker-entrypoint.d/40-lilishop-config.sh

RUN chmod +x /docker-entrypoint.d/40-lilishop-config.sh

EXPOSE 80

HEALTHCHECK --interval=15s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -T 2 -O /dev/null http://127.0.0.1/healthz
