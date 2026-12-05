/**
 * lilishop-ui 四端共享 ESLint 9 Flat Config 工厂模块
 *
 * 各子工程保持独立依赖安装，将各自安装的 @eslint/js、eslint-plugin-vue、globals 传入本工厂，
 * 以统一 Vue 3 (<script setup>) 与基础 JS 校验规则，同时允许按端补充 ignores / globals / rules。
 *
 * @author Bulbasaur
 * @since 2026-12-03
 */

const DEFAULT_IGNORES = ['dist/**', 'node_modules/**', 'public/**']

const BASE_VUE_RULES = {
  // 页面组件多通过路由按路径引用，存量单词组件名不强制多词
  'vue/multi-word-component-names': 'off',
  // 存量代码使用与 HTML 保留名同名的图标/全局组件，暂不启用
  'vue/no-reserved-component-names': 'off',
  // 服务端富文本渲染由 xss 过滤兜底
  'vue/no-v-html': 'off',
  // 防止新代码回退到 Options API（有意保留普通 script 块的场景以 warn 提示）
  'vue/component-api-style': ['warn', ['script-setup']],
}

const RECOMMENDED_JS_OVERRIDES = {
  'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', ignoreRestSiblings: true }],
  'no-empty': ['warn', { allowEmptyCatch: true }],
  'no-constant-condition': ['error', { checkLoops: false }],
  'no-console': 'off',
  'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'warn',
  'no-undef': 'error',
  // 存量代码存在 ==，先告警逐步治理
  eqeqeq: ['warn', 'always', { null: 'ignore' }],
}

/**
 * 生成各端共用的 ESLint 9 Flat Config 数组
 *
 * @param {object} options 配置项
 * @param {object} [options.js] 可选，@eslint/js 模块；传入时启用 js.configs.recommended 及配套基础规则
 * @param {object} options.pluginVue 必填，eslint-plugin-vue 模块
 * @param {object} options.globals 必填，globals 模块
 * @param {string[]} [options.ignores] 额外忽略目录/文件
 * @param {string[]} [options.files] 源码匹配范围，默认 ['src/**\/*.{js,vue}']
 * @param {object} [options.extraGlobals] 额外全局变量声明
 * @param {object} [options.extraRules] 端级覆盖规则
 * @param {boolean} [options.includeNodeConfigFiles=true] 是否为根目录 *.config.js 与 scripts/**\/*.js 启用 Node/CJS 规则
 * @param {object[]} [options.extraConfigs] 额外追加的 Flat Config 块
 * @returns {object[]} ESLint Flat Config 数组
 */
function createVueEslintConfig({
  js,
  pluginVue,
  globals,
  ignores = [],
  files = ['src/**/*.{js,vue}'],
  extraGlobals = {},
  extraRules = {},
  includeNodeConfigFiles = true,
  extraConfigs = [],
}) {
  const configs = [
    {
      ignores: [...new Set([...DEFAULT_IGNORES, ...ignores])],
    },
  ]

  if (js) {
    configs.push(js.configs.recommended)
  }

  configs.push(...pluginVue.configs['flat/essential'])

  configs.push({
    files,
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...extraGlobals,
      },
    },
    rules: {
      ...(js ? RECOMMENDED_JS_OVERRIDES : {}),
      ...BASE_VUE_RULES,
      ...extraRules,
    },
  })

  if (includeNodeConfigFiles) {
    configs.push(
      {
        files: ['*.config.js', 'scripts/**/*.{js,cjs}', 'tests/**/*.{js,cjs}'],
        languageOptions: {
          sourceType: 'commonjs',
          globals: { ...globals.node },
        },
        rules: {
          'no-unused-vars': 'off',
        },
      },
      {
        files: ['*.config.mjs', 'scripts/**/*.mjs', 'tests/**/*.mjs'],
        languageOptions: {
          ecmaVersion: 'latest',
          sourceType: 'module',
          globals: { ...globals.node },
        },
        rules: {
          'no-unused-vars': 'off',
        },
      },
    )
  }

  if (extraConfigs.length > 0) {
    configs.push(...extraConfigs)
  }

  return configs
}

module.exports = {
  createVueEslintConfig,
}
