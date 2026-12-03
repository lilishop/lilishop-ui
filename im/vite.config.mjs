/**
 * IM 客服端 Vite 构建配置（由 Vue CLI 5 / Webpack 迁移而来）
 *
 * 保持与既有环境变量及部署路径兼容：
 * - 产物目录 dist/、静态资源子目录 static/
 * - 兼容 .env / .env.development 中的 VUE_APP_* 环境变量与 VUE_APP_PUBLIC_PATH
 * - 全局注入 src/assets/css/variable.less
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { createResolveSharedDepsPlugin } from "../shared/vite-shared-plugin.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const isProd = mode === "production";

  return {
    base: process.env.VITE_PUBLIC_PATH || process.env.VUE_APP_PUBLIC_PATH || "/",
    envPrefix: ["VITE_", "VUE_APP_"],
    plugins: [createResolveSharedDepsPlugin({ appDir: __dirname }), vue()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "src"),
      },
      // 兼容存量省略 .vue 扩展名的组件导入
      extensions: [".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json", ".vue"],
      dedupe: ["vue", "vue-router", "pinia", "element-plus"],
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          additionalData: `@import "@/assets/css/variable.less";`,
        },
      },
    },
    server: {
      port: 8000,
      host: true,
      fs: {
        allow: [path.resolve(__dirname, "..")],
      },
    },
    preview: {
      port: 8000,
      host: true,
    },
    esbuild: isProd
      ? {
          drop: ["console", "debugger"],
        }
      : undefined,
    build: {
      outDir: "dist",
      assetsDir: "static",
      sourcemap: false,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes("node_modules")) return;
            if (id.includes("node_modules/prismjs/") || id.includes("node_modules/vue-prism-editor/")) {
              return "vendor-prism";
            }
            if (
              id.includes("node_modules/vue/") ||
              id.includes("node_modules/@vue/") ||
              id.includes("node_modules/vue-router/") ||
              id.includes("node_modules/pinia/") ||
              id.includes("node_modules/element-plus/") ||
              id.includes("node_modules/@element-plus/")
            ) {
              return "vendor-framework";
            }
          },
        },
      },
    },
  };
});
