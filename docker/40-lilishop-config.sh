#!/bin/sh
# ==============================================================================
# Lilishop Web 容器启动期运行时配置注入脚本（供 nginx:1.27-alpine /docker-entrypoint.d 调用）
# 用途：当容器环境变量传入 LILI_* 地址时，在启动 Nginx 前覆写 /usr/share/nginx/html/config.js；
#       未传入任何覆写环境变量时，保持镜像内置默认 config.js 原样不动。
#
# 作者：Bulbasaur
# 创建日期：2026-12-06
# ==============================================================================
set -eu

APP="${LILI_APP:-}"
TARGET_FILE="${LILI_CONFIG_FILE:-/usr/share/nginx/html/config.js}"

# 转义 JS 字符串中的反斜杠、双引号与换行符，避免非法注入破坏脚本语法
js_escape() {
  printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g' | tr -d '\r\n'
}

# 去除地址末尾多余的斜杠（兼容带或不带尾斜杠的环境变量）
strip_slash() {
  val="$1"
  while [ "${val%/}" != "$val" ]; do
    val="${val%/}"
  done
  printf '%s' "$val"
}

if [ "$APP" = "im" ]; then
  if [ -z "${LILI_IM_API_URL:-}${LILI_IM_WS_URL:-}${LILI_BUYER_API_URL:-}${LILI_SELLER_API_URL:-}${LILI_MANAGER_API_URL:-}${LILI_PC_URL:-}${LILI_SELLER_URL:-}${LILI_WEBSITE_NAME:-}" ]; then
    exit 0
  fi

  IM_API="$(strip_slash "${LILI_IM_API_URL:-}")"
  IM_WS="$(strip_slash "${LILI_IM_WS_URL:-}")"
  BUYER_API="$(strip_slash "${LILI_BUYER_API_URL:-}")"
  SELLER_API="$(strip_slash "${LILI_SELLER_API_URL:-${LILI_MANAGER_API_URL:-}}")"
  PC_URL="$(strip_slash "${LILI_PC_URL:-}")"
  PC_STORE="$(strip_slash "${LILI_SELLER_URL:-}")"
  SITE_NAME="${LILI_WEBSITE_NAME:-}"

  {
    printf 'window.__LILI_IM_CONFIG__ = {\n'
    [ -n "$SITE_NAME" ]  && printf '  WEBSITE_NAME: "%s",\n' "$(js_escape "$SITE_NAME")"
    [ -n "$IM_API" ]     && printf '  BASE_API_URL: "%s",\n' "$(js_escape "$IM_API")"
    [ -n "$IM_WS" ]      && printf '  BASE_WS_URL: "%s",\n'  "$(js_escape "$IM_WS")"
    [ -n "$BUYER_API" ]  && printf '  BASE_BUYER: "%s",\n'   "$(js_escape "$BUYER_API")"
    [ -n "$SELLER_API" ] && printf '  BASE_SELLER: "%s",\n'  "$(js_escape "$SELLER_API")"
    [ -n "$PC_URL" ]     && printf '  PC_URL: "%s",\n'       "$(js_escape "$PC_URL")"
    [ -n "$PC_STORE" ]   && printf '  PC_STORE: "%s",\n'     "$(js_escape "$PC_STORE")"
    printf '};\n'
  } > "$TARGET_FILE"
  exit 0
fi

# PC 三端（buyer / seller / manager）
if [ -z "${LILI_BUYER_API_URL:-}${LILI_SELLER_API_URL:-}${LILI_MANAGER_API_URL:-}${LILI_PC_URL:-}${LILI_WAP_URL:-}${LILI_API_PREFIX:-}" ]; then
  exit 0
fi

BUYER_API="$(strip_slash "${LILI_BUYER_API_URL:-http://127.0.0.1:8888}")"
MANAGER_API="$(strip_slash "${LILI_MANAGER_API_URL:-${LILI_SELLER_API_URL:-http://127.0.0.1:8887}}")"
SELLER_API="$(strip_slash "${LILI_SELLER_API_URL:-$MANAGER_API}")"
PC_URL="$(strip_slash "${LILI_PC_URL:-http://127.0.0.1:10000}")"
WAP_URL="$(strip_slash "${LILI_WAP_URL:-http://127.0.0.1:10001}")"

case "$APP" in
  seller)  DEFAULT_PREFIX="/store" ;;
  manager) DEFAULT_PREFIX="/manager" ;;
  *)       DEFAULT_PREFIX="" ;;
esac
PREFIX="${LILI_API_PREFIX:-$DEFAULT_PREFIX}"

{
  printf 'var BASE = {\n'
  printf '  API_DEV: {\n'
  printf '    common: "%s",\n'  "$(js_escape "$BUYER_API")"
  printf '    buyer: "%s",\n'   "$(js_escape "$BUYER_API")"
  printf '    seller: "%s",\n'  "$(js_escape "$SELLER_API")"
  printf '    manager: "%s"\n'  "$(js_escape "$MANAGER_API")"
  printf '  },\n'
  printf '  API_PROD: {\n'
  printf '    common: "%s",\n'  "$(js_escape "$BUYER_API")"
  printf '    buyer: "%s",\n'   "$(js_escape "$BUYER_API")"
  printf '    seller: "%s",\n'  "$(js_escape "$SELLER_API")"
  printf '    manager: "%s"\n'  "$(js_escape "$MANAGER_API")"
  printf '  },\n'
  printf '  PC_URL: "%s",\n'    "$(js_escape "$PC_URL")"
  printf '  WAP_URL: "%s"'      "$(js_escape "$WAP_URL")"
  if [ -n "$PREFIX" ]; then
    printf ',\n  PREFIX: "%s"\n' "$(js_escape "$PREFIX")"
  else
    printf '\n'
  fi
  printf '};\n'
} > "$TARGET_FILE"
