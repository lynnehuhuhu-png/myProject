import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
// 移除 skipFormatting，改用完整的 prettier 配置
import prettier from '@vue/eslint-config-prettier'

export default defineConfig([
  {
    name: 'app/files-to-lint',
    files: ['**/*.{vue,js,mjs,jsx}']
  },

  globalIgnores(['**/dist/**', '**/dist-ssr/**', '**/coverage/**']),

  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.es2020, // 添加 ES2020 全局变量
        ...globals.node // 添加 Node.js 全局变量
      },
      ecmaVersion: 'latest' // 添加 ECMAScript 版本
    }
  },

  js.configs.recommended,

  // 使用推荐的 Vue 配置，而不是基础的 essential
  ...pluginVue.configs['flat/recommended'],

  // 替换 skipFormatting 为完整的 prettier 配置
  prettier,

  // 添加老师的自定义规则
  {
    rules: {
      // ============ 老师的自定义规则 ============

      // 1. Vue 组件命名规则（允许单文件名组件）
      'vue/multi-word-component-names': 'off',

      // 2. 开发/生产环境区分
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

      // 3. 变量未使用检查（忽略以下划线开头的参数）
      'no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
          varsIgnorePattern: '^_'
        }
      ],

      // 4. 代码风格（与 Prettier 保持一致）
      quotes: ['warn', 'single'], // 单引号
      semi: ['warn', 'never'], // 无分号

      // 5. 其他常用规则
      'vue/require-default-prop': 'off', // props 不需要默认值
      'vue/no-v-html': 'warn', // 谨慎使用 v-html
      'prefer-const': 'warn', // 推荐使用 const
      'no-var': 'error', // 禁止使用 var

      // 6. 对象和数组格式
      'comma-dangle': ['error', 'never'], // 不加尾随逗号
      'object-curly-spacing': ['error', 'always'], // 对象大括号内加空格
      'array-bracket-spacing': ['error', 'never'] // 数组括号内不加空格
    }
  }
])
