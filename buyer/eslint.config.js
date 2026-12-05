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
    'config/**',
    'src/scripts/**', // 一次性迁移脚本，不参与 lint
  ],
  extraGlobals: {
    require: 'readonly',
    module: 'writable',
    process: 'readonly',
    BASE: 'readonly',
    AMap: 'readonly',
    AMapUI: 'readonly',
  },
  includeNodeConfigFiles: false,
  extraRules: {
    'no-console': ['warn', { allow: ['warn', 'error'] }],
    'no-empty': ['error', { allowEmptyCatch: false }],
    'vue/no-parsing-error': ['error', { 'x-invalid-end-tag': false }],
  },
})
