const globals = require('globals')
const js = require('@eslint/js')
const pluginVue = require('eslint-plugin-vue')
const { createVueEslintConfig } = require('../shared/eslint-config.cjs')

module.exports = createVueEslintConfig({
  js,
  pluginVue,
  globals,
  files: ['src/**/*.{js,mjs,vue}'],
  ignores: [
    // tree-table 是 JSX 写的旧组件，全项目无引用，待删除，暂不纳入检查
    'src/views/my-components/tree-table/**',
  ],
  extraGlobals: {
    // webpack 构建环境注入
    require: 'readonly',
    module: 'writable',
    process: 'readonly',
    // public/config.js 通过 <script> 注入，见 public/index.html
    BASE: 'readonly',
    // 高德地图 loader 动态注入
    AMapUI: 'readonly',
  },
  extraRules: {
    // 存量 49 处直接改 prop，先告警，逐步治理
    'vue/no-mutating-props': 'warn',
  },
})
