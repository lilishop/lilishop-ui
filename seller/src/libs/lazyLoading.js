/**
 * 商家端动态路由视图加载器（基于 Vite import.meta.glob）
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
const viewModules = import.meta.glob([
  "../views/**/*.vue",
  "!../views/my-components/tree-table/**",
]);

/**
 * 根据菜单配置的视图路径返回懒加载组件工厂
 *
 * @param {string} url 相对 src/views 的视图路径（可省略 .vue 后缀）
 * @returns {() => Promise<any>} Vue Router 异步组件加载函数
 */
export default function lazyLoading(url) {
  const normalized = String(url || "")
    .replace(/^\/+/, "")
    .replace(/\.vue$/, "");
  const exactKey = `../views/${normalized}.vue`;
  const indexKey = `../views/${normalized}/index.vue`;
  const loader = viewModules[exactKey] || viewModules[indexKey];
  if (loader) {
    return loader;
  }
  return () => Promise.reject(new Error(`未找到商家端视图模块: ${exactKey}`));
}
