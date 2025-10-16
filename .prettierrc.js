module.exports = {
  printWidth: 80,
  proseWrap: 'never',
  singleQuote: true,
  semi: false, // 句末使用分号
  trailingComma: 'none', // 强制隐藏所有尾随逗号
  tabWidth: 2, // 明确缩进空格数
  endOfLine: 'CRLF', // 统一换行符
  jsxSingleQuote: true, // jsx中使用单引号
  arrowParens: 'avoid', //单参数箭头函数参数周围使用圆括号-eg: (x) => x
  bracketSpacing: true, //在对象前后添加空格-eg: { foo: bar }
  singleAttributePerLine: true, // 在 HTML、Vue 和 JSX 中每行强制使用单个属性。
  overrides: [
    {
      files: '*.md',
      options: {
        proseWrap: 'preserve'
      }
    }
  ]
}
