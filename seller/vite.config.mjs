/**
 * 商家端 Vite 构建配置（由 Vue CLI 5 / Webpack 迁移而来）
 *
 * 保持与既有部署脚本及 Nginx 配置兼容：
 * - 产物目录 dist/、静态资源子目录 static/、public/config.js 与 public/tinymce/ 原样输出
 * - 兼容 VUE_APP_PUBLIC_PATH 与 VITE_PUBLIC_PATH 环境变量
 * - 保留 Element Plus 模板组件自动按需解析（importStyle: false，样式由 plugins/element.js 提供）
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import Components from "unplugin-vue-components/vite";
import { ElementPlusResolver } from "unplugin-vue-components/resolvers";
import {
  createLocalConfigInjectPlugin,
  createResolveSharedDepsPlugin,
} from "../shared/vite-shared-plugin.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig(({ mode }) => {
  const isProd = mode === "production";

  return {
    base: process.env.VITE_PUBLIC_PATH || process.env.VUE_APP_PUBLIC_PATH || "/",
    envPrefix: ["VITE_", "VUE_APP_"],
    plugins: [
      createResolveSharedDepsPlugin({ appDir: __dirname }),
      createLocalConfigInjectPlugin({ appDir: __dirname }),
      vue(),
      Components({
        resolvers: [ElementPlusResolver({ importStyle: false })],
        dts: false,
        dirs: [],
      }),
    ],
    resolve: {
      // 更具体的别名必须排在 "@" 之前，确保精准匹配
      alias: [
        { find: "@/components/lili", replacement: path.resolve(__dirname, "src/views/my-components/lili") },
        { find: "@/components/map", replacement: path.resolve(__dirname, "src/views/my-components/map") },
        { find: "@/components/lili-dialog", replacement: path.resolve(__dirname, "src/views/lili-dialog") },
        { find: "@/components/hotzone", replacement: path.resolve(__dirname, "src/views/shop/hotzone") },
        { find: "@", replacement: path.resolve(__dirname, "src") },
      ],
      // 兼容存量省略 .vue 扩展名的组件导入
      extensions: [".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json", ".vue"],
      dedupe: ["vue", "vue-router", "pinia", "element-plus"],
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "@/styles/common.scss";`,
          silenceDeprecations: ["legacy-js-api", "import"],
        },
        sass: {
          additionalData: `@import "@/styles/common.scss"`,
          silenceDeprecations: ["legacy-js-api", "import"],
        },
      },
    },
    server: {
      port: 10002,
      host: true,
      fs: {
        allow: [path.resolve(__dirname, "..")],
      },
    },
    preview: {
      port: 10002,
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
            if (id.includes("node_modules/@antv/")) {
              return "vendor-antv";
            }
            if (id.includes("node_modules/dplayer/")) {
              return "vendor-dplayer";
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
