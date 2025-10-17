module.exports = {
  // 每行最大字符数（超过会换行）
  printWidth: 80,
  // markdown文本换行规则（never-不自动换行）
  proseWrap: 'never',
  // 使用单引号代替双引号
  singleQuote: true,
  // 语句末尾不加分号
  semi: false,
  // 对象/数组最后一个元素不加逗号
  trailingComma: 'none',
  // 缩进空格数
  tabWidth: 2,
  // 换行符自动检测
  endOfLine: 'auto',
  // JSX中使用单引号
  jsxSingleQuote: true,
  // 单参数箭头函数省略括号
  arrowParens: 'avoid',
  // 对象字面量括号间加空格 { foo: bar }
  bracketSpacing: true,
  // 每个JSX属性独占一行
  singleAttributePerLine: true,
  // JSX闭合标签放在行尾（与bracketSpacing配合）
  bracketSameLine: true,
  // HTML空白敏感度（css-遵循CSS显示规则）
  htmlWhitespaceSensitivity: 'css',
  // 文件类型特殊配置
  overrides: [
    {
      // markdown文件特殊处理
      files: '*.md',
      options: {
        // 保留原始换行
        proseWrap: 'preserve'
      }
    }
  ]
}
