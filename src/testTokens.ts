import { colors, spacing, borderRadius } from '@/constants/tokens'

// 测试颜色令牌
console.log('=== 颜色测试 ===')
console.log('主色:', colors.primary)
console.log('背景色:', colors.neutral.bg)

// 测试间距令牌
console.log('=== 间距测试 ===')
console.log('中等间距:', spacing.medium)

// 测试圆角令牌
console.log('=== 圆角测试 ===')
console.log('大圆角:', borderRadius.large)

// 深度测试
console.log('\n=== 深度测试 ===')
console.log('浅色文本:', colors.neutral.textSecondary)
console.log('警告色透明度测试:', `${colors.warning}80`)

// 颜色可视化函数（兼容更多终端）
function printColorBlock(color: string, label: string) {
  try {
    // 尝试使用ANSI颜色
    console.log(`\x1b[48;2;${hexToRgb(color)}m ${label} \x1b[0m ${color}`)
  } catch {
    // 回退方案
    console.log(`${label}: ${color}`)
  }
}

// 辅助函数：HEX转RGB
function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `${r};${g};${b}`
}

// 改造为设计令牌演示工具
function showDesignTokens() {
  console.log('\n=== 设计令牌调试工具 ===')
  printColorBlock(colors.primary, '主色')
  printColorBlock(colors.warning + '80', '警告色(80%透明度)')
  console.log('标准间距:', spacing.medium)
}

// 通过环境变量控制执行
if (process.env.DEBUG_TOKENS === 'true') {
  showDesignTokens()
}
