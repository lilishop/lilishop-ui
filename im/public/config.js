/**
 * IM 客服端运行时配置占位文件
 * 容器部署时可由 /docker-entrypoint.d/40-lilishop-config.sh 按环境变量覆写此文件，
 * 实现“一次镜像构建、启动期注入接口与 WebSocket 地址”。
 *
 * @author Bulbasaur
 * @since 2026-12-06
 */
window.__LILI_IM_CONFIG__ = window.__LILI_IM_CONFIG__ || {};
