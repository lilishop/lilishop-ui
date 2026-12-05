/**
 * lilishop-ui 各端共享的 Vite 插件：解析 ../shared 目录内组件的裸模块依赖
 *
 * 各子工程独立维护 node_modules，位于上级 ../shared 目录的共享 Vue 组件无法沿目录树向上找到
 * 子工程依赖（如 vue、vue-router、element-plus）。本插件将其重定向至当前子工程入口解析。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
import fs from "node:fs";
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

/**
 * 创建开发态本地运行时配置（public/config.local.js）按需注入插件。
 *
 * 业务规则与边界：
 * - 仅在 `vite serve`（开发服务器）且 `<appDir>/public/<fileName>` 存在时，在 `/config.js` 标签后紧随注入
 *   `<script src="<base><fileName>"></script>`，让 `docker/scripts/dev-env.mjs` 生成的本地地址覆盖默认 `BASE`；
 * - 未生成该文件时不注入，避免浏览器控制台报 404；
 * - 在 `vite build`（生产构建）阶段既不注入 HTML，也在 `closeBundle` 中剔除可能从 `public/` 拷贝到 `dist/` 的
 *   `config.local.js`，防止本机 127.0.0.1 联调配置泄漏进生产产物。
 *
 * @param {object} options 配置项
 * @param {string} options.appDir 当前子工程根目录绝对路径
 * @param {string} [options.fileName="config.local.js"] 本地覆盖脚本文件名
 * @returns {import("vite").Plugin} Vite 插件对象
 */
export function createLocalConfigInjectPlugin({ appDir, fileName = "config.local.js" }) {
  const localConfigPath = path.join(appDir, "public", fileName);
  let isServe = false;
  let baseUrl = "/";
  let resolvedOutDir = path.resolve(appDir, "dist");

  return {
    name: "lilishop-local-config-inject",
    configResolved(config) {
      isServe = config.command === "serve";
      baseUrl = config.base || "/";
      resolvedOutDir = path.resolve(appDir, config.build?.outDir || "dist");
    },
    transformIndexHtml(html) {
      if (!isServe || !fs.existsSync(localConfigPath)) {
        return html;
      }
      if (html.includes(fileName)) {
        return html;
      }
      const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
      const scriptTag = `<script src="${normalizedBase}${fileName}"></script>`;
      const configScriptPattern = /(<script\b[^>]*\bsrc=["'][^"']*config\.js["'][^>]*>\s*<\/script>)/i;
      if (configScriptPattern.test(html)) {
        return html.replace(configScriptPattern, `$1\n    ${scriptTag}`);
      }
      return {
        html,
        tags: [
          {
            tag: "script",
            attrs: { src: `${normalizedBase}${fileName}` },
            injectTo: "head",
          },
        ],
      };
    },
    closeBundle() {
      if (isServe) {
        return;
      }
      const leakedArtifact = path.join(resolvedOutDir, fileName);
      if (fs.existsSync(leakedArtifact)) {
        fs.rmSync(leakedArtifact, { force: true });
      }
    },
  };
}
