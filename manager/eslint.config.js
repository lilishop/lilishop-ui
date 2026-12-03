/**
 * 运营后台 ESLint 9 Flat Config（复用 shared/eslint-config.cjs）
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */

const globals = require('globals')
const js = require('@eslint/js')
const pluginVue = require('eslint-plugin-vue')
const { createVueEslintConfig } = require('../shared/eslint-config.cjs')

module.exports = createVueEslintConfig({
  js,
  pluginVue,
  globals,
  ignores: [
    'build/**',
    'src/assets/**',
    // 第三方压缩脚本不纳入 lint
    'src/views/live/utils/lib-generate-test-usersig-es.min.js',
  ],
  extraGlobals: {
    require: 'readonly',
    module: 'writable',
    process: 'readonly',
    BASE: 'readonly',
    AMap: 'readonly',
    AMapUI: 'readonly',
  },
  extraRules: {
    'vue/no-parsing-error': ['error', { 'x-invalid-end-tag': false }],
    // 存量装修组件与旧页面存在直接修改 prop 及在 computed 中初始化默认字段，先告警逐步治理
    'vue/no-mutating-props': 'warn',
    'vue/no-side-effects-in-computed-properties': 'warn',
  },
})
