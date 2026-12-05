/**
 * @lilishop/shared Vitest 配置：支持在同一测试进程中真实挂载 buyer / seller / manager / shared 的 Vue 3 SFC。
 * 按导入方所在子工程自动解析 `@/` 别名，避免跨端组件测试需要手写正则剥离 import。
 *
 * @author Bulbasaur
 * @since 2026-12-05
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WORKSPACE_ROOT = path.resolve(__dirname, '..');

/**
 * 按文件所属子工程动态解析 `@/` 与 `@shared/` 别名
 * @returns {import('vite').Plugin} Vite 别名插件
 */
function multiAppAliasPlugin() {
  const buyerRoot = `${path.join(WORKSPACE_ROOT, 'buyer')}${path.sep}`;
  const sellerRoot = `${path.join(WORKSPACE_ROOT, 'seller')}${path.sep}`;
  const imRoot = `${path.join(WORKSPACE_ROOT, 'im')}${path.sep}`;

  return {
    name: 'lilishop-multi-app-alias',
    enforce: 'pre',
    async resolveId(source, importer, options) {
      if (source.startsWith('@shared/')) {
        const target = path.join(WORKSPACE_ROOT, 'shared', source.slice('@shared/'.length));
        return this.resolve(target, importer, { ...options, skipSelf: true });
      }
      if (!source.startsWith('@/')) return null;

      const normalizedImporter = importer ? path.normalize(importer.split('?')[0]) : '';
      let baseSrc = path.join(WORKSPACE_ROOT, 'manager', 'src');
      if (normalizedImporter.startsWith(buyerRoot)) {
        baseSrc = path.join(WORKSPACE_ROOT, 'buyer', 'src');
      } else if (normalizedImporter.startsWith(sellerRoot)) {
        baseSrc = path.join(WORKSPACE_ROOT, 'seller', 'src');
      } else if (normalizedImporter.startsWith(imRoot)) {
        baseSrc = path.join(WORKSPACE_ROOT, 'im', 'src');
      }
      const target = path.join(baseSrc, source.slice(2));
      return this.resolve(target, importer, { ...options, skipSelf: true });
    },
  };
}

export default defineConfig({
  plugins: [multiAppAliasPlugin(), vue()],
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler' },
    },
  },
  resolve: {
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json', '.vue'],
    dedupe: ['vue', 'vue-router', 'pinia'],
  },
  test: {
    environment: 'happy-dom',
    include: ['tests/**/*.test.{js,mjs,ts}'],
    globals: false,
  },
});
