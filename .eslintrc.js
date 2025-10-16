module.exports = {
  env: {
    browser: true,
    es2021: true,
    node: true
  },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:prettier/recommended' // 必须放在extends数组的最后
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaFeatures: {
      jsx: true
    },
    ecmaVersion: 'latest',
    sourceType: 'module'
  },
  plugins: ['react', '@typescript-eslint'],
  rules: {
    'prettier/prettier': ['error', {}, { usePrettierrc: true }], // 直接读取你的.prettierrc.js配置
    'react/react-in-jsx-scope': 'off', // React 17+ 不需要显式导入React
    'react/jsx-single-property-per-line': 'off', // 与你的singleAttributePerLine配置对应
    'arrow-parens': ['error', 'as-needed'],
    semi: ['error', 'never'] // 禁用分号
  },
  settings: {
    react: {
      version: 'detect' // 自动检测React版本
    }
  }
}
