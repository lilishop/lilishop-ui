/**
 * 运营后台动态路由视图加载器（由 require.context 迁移为 Vite import.meta.glob 懒加载）
 *
 * 相比旧版 require.context 同步打包全部视图，现按路由拆分为异步 chunk，显著降低首屏体积。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
const viewModules = import.meta.glob("../views/**/*.vue");

/** 后端菜单 frontRoute 与前端实际路径不一致时的映射 */
const VIEW_ALIASES = {
  "customWords/index": "custom-words/index",
  "sensitiveWords/index": "sensitive-words/index",
  "sys/message/noticeMessageTemplate": "sys/message/messageTemplate",
};

/**
 * 解析菜单路径别名并归一化前导斜杠与扩展名
 *
 * @param {string} url 菜单配置的视图路径
 * @returns {string} 归一化后的相对路径
 */
function resolveViewPath(url) {
  const normalized = String(url || "")
    .replace(/^\/+/, "")
    .replace(/\.vue$/, "");
  return VIEW_ALIASES[normalized] || normalized;
}

/**
 * 根据菜单配置的视图路径返回异步组件加载函数
 *
 * @param {string} url 相对 src/views 的视图路径
 * @returns {() => Promise<any>} Vue Router 异步组件工厂
 */
export default function lazyLoading(url) {
  const viewPath = resolveViewPath(url);
  const exactKey = `../views/${viewPath}.vue`;
  const indexKey = `../views/${viewPath}/index.vue`;
  const loader = viewModules[exactKey] || viewModules[indexKey];
  if (loader) {
    return loader;
  }
  return () => Promise.reject(new Error(`未找到运营后台视图模块: ${exactKey}`));
}
