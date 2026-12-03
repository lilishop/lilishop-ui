/**
 * IM 客服端 ESLint 9 Flat Config（复用 shared/eslint-config.cjs）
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
    'src/assets/**',
    'scripts/**',
  ],
  extraGlobals: {
    require: 'readonly',
    module: 'writable',
    process: 'readonly',
    BASE: 'readonly',
  },
  extraRules: {
    'vue/no-mutating-props': 'warn',
  },
})
