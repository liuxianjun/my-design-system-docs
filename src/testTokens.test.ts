// 基于 Jest 的单元测试 + 设计令牌验证
import '@testing-library/jest-dom'
import { colors, spacing } from '@/constants/tokens'
// import Button from '@/components/Button'
// 导入 React 和测试相关库
// import { render, screen } from '@testing-library/react'

// 基础断言测试
// 分组测试
describe('设计令牌测试', () => {
  test('主品牌色必须符合CI规范', () => {
    expect(colors.primary).toBe('#1677FF')
  })

  test('间距系统验证', () => {
    expect(spacing.medium).toBe('16px')
    expect(spacing.large).toBe('24px')
  })
})

// 业务组件测试示例
// test('按钮组件', () => {
//   render(<Button size="medium" testId="test-button" />)
//   const button = screen.getByTestId('test-button')

//   // 正确的调试方式
//   console.log('实际padding值:', window.getComputedStyle(button).padding)

//   expect(button).toHaveStyle({
//     padding: `${spacing.medium} ${spacing.large}`
//   })
// })

// 可视化调试输出（仅开发时使用）
if (process.env.NODE_ENV !== 'test') {
  console.log('\n=== 开发调试输出 ===')
  console.log('当前主色:', colors.primary)
}
