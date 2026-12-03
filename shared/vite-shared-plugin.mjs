/**
 * lilishop-ui 各端共享的 Vite 插件：解析 ../shared 目录内组件的裸模块依赖
 *
 * 各子工程独立维护 node_modules，位于上级 ../shared 目录的共享 Vue 组件无法沿目录树向上找到
 * 子工程依赖（如 vue、vue-router、element-plus）。本插件将其重定向至当前子工程入口解析。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
import path from "node:path";

/**
 * 创建跨目录共享组件依赖解析插件
 *
 * @param {object} options 配置项
 * @param {string} options.appDir 当前子工程根目录绝对路径
 * @param {string} [options.sharedDir] 共享目录绝对路径，默认 path.resolve(appDir, "../shared")
 * @param {string} [options.appEntry] 当前子工程入口文件绝对路径，默认 path.resolve(appDir, "src/main.js")
 * @returns {import("vite").Plugin} Vite 插件对象
 */
export function createResolveSharedDepsPlugin({
  appDir,
  sharedDir = path.resolve(appDir, "../shared"),
  appEntry = path.resolve(appDir, "src/main.js"),
}) {
  const normalizedSharedDir = path.normalize(sharedDir);

  return {
    name: "lilishop-resolve-shared-deps",
    async resolveId(source, importer, options) {
      if (
        !importer ||
        !source ||
        source.startsWith(".") ||
        source.startsWith("/") ||
        source.startsWith("@/") ||
        source.startsWith("\0")
      ) {
        return null;
      }
      const normalizedImporter = path.normalize(importer);
      if (!normalizedImporter.startsWith(normalizedSharedDir)) {
        return null;
      }
      return this.resolve(source, appEntry, { ...options, skipSelf: true });
    },
  };
}
