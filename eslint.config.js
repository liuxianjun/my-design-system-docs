import js from '@eslint/js'
import globals from 'globals'
import tsParser from '@typescript-eslint/parser'
import tsPlugin from '@typescript-eslint/eslint-plugin'
import reactPlugin from 'eslint-plugin-react'
import prettierPlugin from 'eslint-plugin-prettier'

export default [
  // 基础配置
  js.configs.recommended,
  
  // 专门用于忽略文件的配置（放在前面）
  {
    ignores: [
      // Dumi 临时文件
      '.dumi/tmp*/**',
      '.dumi/tmp-*/**',
      '.dumi/.dumi/tmp*/**',
      '.dumi/.dumi/tmp-*/**',
      // 构建产物
      'dist/**',
      'build/**',
      'out/**',
      // 测试覆盖率
      'coverage/**',
      // 其他临时文件
      '*.log',
      'node_modules/**'
    ]
  },
  
  // 主要配置
  {
    files: ['**/*.{js,jsx,ts,tsx}'],
    // 注意：不要在这里重复添加 ignores
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest
      },
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: 2022, // 使用具体版本
        sourceType: 'module'
      }
    },
    plugins: {
      '@typescript-eslint': tsPlugin,
      react: reactPlugin,
      prettier: prettierPlugin
    },
    rules: {
      // TypeScript规则
      '@typescript-eslint/ban-ts-comment': [
        'warn', // 改为警告而不是错误
        {
          'ts-expect-error': 'allow-with-description',
          'ts-ignore': 'allow-with-description',
          'ts-nocheck': 'allow-with-description',
          'ts-check': false
        }
      ],

      // React规则
      'react/react-in-jsx-scope': 'off',
      'react/jsx-curly-brace-presence': [
        'error',
        { props: 'never', children: 'never' }
      ],
      'react/self-closing-comp': 'error',
      'react/jsx-boolean-value': ['error', 'never'],

      // JavaScript规则
      'arrow-parens': ['error', 'as-needed'],
      semi: ['error', 'never'],

      // Prettier集成
      'prettier/prettier': 'error'
    },
    settings: {
      react: {
        version: 'detect'
      }
    }
  }
]