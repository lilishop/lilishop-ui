#!/usr/bin/env bash
# ==============================================================================
# Lilishop Web 前端统一 Docker 镜像构建脚本（基于根目录多阶段 Dockerfile）
# 用途：按目标端构建 Node 22 + pnpm 9 + Nginx 1.27 静态镜像，默认仅本地构建不自动推送
# 示例：
#   ./docker-build.sh                                       # 本地构建四端 :latest
#   TAG=5.0.2 ./docker-build.sh manager seller              # 指定版本仅构建两端
#   REGISTRY=registry.example.com/lilishop TAG=5.0.2 PUSH=true ./docker-build.sh
# ==============================================================================
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "${SCRIPT_DIR}"

REGISTRY="${REGISTRY:-lilishop}"
TAG="${TAG:-latest}"
PUSH="${PUSH:-false}"
APPS=()

for arg in "$@"; do
  case "${arg}" in
    buyer|seller|manager|im)
      APPS+=("${arg}")
      ;;
    -h|--help)
      echo "Usage: [REGISTRY=lilishop] [TAG=latest] [PUSH=false] $0 [buyer|seller|manager|im ...]"
      exit 0
      ;;
    *)
      echo "Unsupported app: ${arg} (expected buyer, seller, manager, or im)" >&2
      exit 1
      ;;
  esac
done

if [ "${#APPS[@]}" -eq 0 ]; then
  APPS=(buyer seller manager im)
fi

REGISTRY="${REGISTRY%/}"

for app in "${APPS[@]}"; do
  IMAGE="${REGISTRY}/lilishop-${app}:${TAG}"
  echo "==> Building Docker image: ${IMAGE}"
  docker build --build-arg "APP=${app}" -t "${IMAGE}" "${SCRIPT_DIR}"
  if [ "${PUSH}" = "true" ]; then
    echo "==> Pushing Docker image: ${IMAGE}"
    docker push "${IMAGE}"
  fi
done

echo "==> Docker build completed: ${APPS[*]}"
