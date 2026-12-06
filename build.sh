#!/usr/bin/env bash
# ==============================================================================
# Lilishop Web 前端统一构建脚本（pnpm 9 Workspaces + Vite 5）
# 用途：在 lilishop-ui 根目录安装工作区依赖并构建指定或全部 Web 端产物
# 示例：
#   ./build.sh                    # 构建全部四端（buyer / seller / manager / im）
#   ./build.sh manager            # 仅构建平台运营管理端
#   ./build.sh --pull buyer im    # 拉取当前分支最新代码后仅构建 buyer 与 im
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

DO_PULL=false
APPS=()

for arg in "$@"; do
  case "${arg}" in
    --pull)
      DO_PULL=true
      ;;
    buyer|seller|manager|im)
      APPS+=("${arg}")
      ;;
    -h|--help)
      echo "Usage: $0 [--pull] [buyer|seller|manager|im ...]"
      exit 0
      ;;
    *)
      echo "Unsupported argument: ${arg} (expected --pull or buyer|seller|manager|im)" >&2
      exit 1
      ;;
  esac
done

if [ "${#APPS[@]}" -eq 0 ]; then
  APPS=(buyer seller manager im)
fi

if ! command -v pnpm >/dev/null 2>&1; then
  echo "Error: pnpm 9+ is required (e.g. corepack enable && corepack prepare pnpm@9.11.0 --activate)." >&2
  exit 1
fi

if [ "${DO_PULL}" = true ]; then
  git pull --ff-only
fi

FILTER_ARGS=()
for app in "${APPS[@]}"; do
  FILTER_ARGS+=(--filter "@lilishop/${app}...")
done

echo "==> Installing workspace dependencies for: ${APPS[*]}"
pnpm install --frozen-lockfile "${FILTER_ARGS[@]}"

for app in "${APPS[@]}"; do
  echo "==> Building @lilishop/${app}..."
  rm -rf "${SCRIPT_DIR}/${app}/dist"
  pnpm --filter "@lilishop/${app}" build
done

echo "==> Build completed: ${APPS[*]}"
