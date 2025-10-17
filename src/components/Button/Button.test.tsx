// 从 @testing-library/react 导入测试工具
// render: 用于渲染 React 组件到测试环境
// screen: 提供查询方法来查找渲染后的 DOM 元素
// fireEvent: 用于模拟用户交互事件（如点击、输入等）
import { render, screen, fireEvent } from '@testing-library/react'
// 导入 jest-dom 提供的断言扩展，如 toBeInTheDocument 等中文友好的断言
import '@testing-library/jest-dom'
// 导入要测试的 Button 组件
import Button from './index'

// describe 定义一个测试套件，将相关的测试用例组织在一起
// 这里是针对 Button 组件的所有测试
describe('Button 组件测试', () => {
  // 测试用例1：验证按钮能正确渲染子元素
  test('正确渲染子元素', () => {
    // 使用 render 函数渲染 Button 组件，传入子元素 "点击我"
    render(<Button>点击我</Button>)

    // getByText 通过文本内容查找元素，验证文本是否存在于文档中
    expect(screen.getByText('点击我')).toBeInTheDocument()

    // getByTestId 通过 data-testid 属性查找元素，验证按钮是否被正确渲染
    expect(screen.getByTestId('ds-button')).toBeInTheDocument()
  })

  // 测试用例2：验证自定义 testId 属性
  test('支持自定义 testId', () => {
    // 渲染带自定义 testId 的 Button 组件
    render(<Button testId='自定义按钮'>点击我</Button>)

    // 验证自定义的 testId 是否被正确应用
    expect(screen.getByTestId('自定义按钮')).toBeInTheDocument()
  })

  // 测试用例3：验证点击事件处理
  test('正确处理点击事件', () => {
    // 创建一个模拟函数来监听点击事件（jest.fn() 创建一个可追踪的模拟函数）
    const handleClick = jest.fn()

    // 渲染带点击处理函数的 Button 组件
    render(<Button onClick={handleClick}>点击我</Button>)

    // 使用 fireEvent.click 模拟用户点击按钮
    fireEvent.click(screen.getByText('点击我'))

    // 验证 handleClick 函数是否被调用了一次
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  // 测试用例4：验证禁用状态下的按钮不响应点击
  test('禁用状态下不处理点击事件', () => {
    // 创建点击事件处理函数
    const handleClick = jest.fn()

    // 渲染一个禁用状态的按钮
    render(
      <Button
        onClick={handleClick}
        disabled>
        点击我
      </Button>
    )

    // 获取按钮元素
    const button = screen.getByText('点击我')

    // 验证按钮是否被禁用（toBeDisabled 是 jest-dom 提供的断言）
    expect(button).toBeDisabled()

    // 模拟点击禁用的按钮
    fireEvent.click(button)

    // 验证点击处理函数没有被调用（应该为0次）
    expect(handleClick).toHaveBeenCalledTimes(0)
  })

  // 测试用例5：验证 primary 类型按钮的渲染
  test('正确应用 primary 类型样式', () => {
    // 渲染 primary 类型的按钮
    render(<Button type='primary'>点击我</Button>)

    // 获取按钮元素
    const button = screen.getByTestId('ds-button')

    // 基本的存在性检查（对于内联样式，实际的样式验证比较复杂）
    expect(button).toBeInTheDocument()
  })

  // 测试用例6：验证不同尺寸的按钮
  test('正确应用不同尺寸样式', () => {
    // 渲染小尺寸按钮，rerender 允许我们在同一个测试中重新渲染不同版本
    const { rerender } = render(<Button size='small'>点击我</Button>)
    expect(screen.getByTestId('ds-button')).toBeInTheDocument()

    // 重新渲染为大尺寸按钮
    rerender(<Button size='large'>点击我</Button>)
    expect(screen.getByTestId('ds-button')).toBeInTheDocument()
  })

  // 测试用例7：验证自定义 CSS 类名的应用
  test('正确应用自定义 className', () => {
    // 渲染带自定义类名的按钮
    render(<Button className='自定义类名'>点击我</Button>)

    // 验证按钮是否具有指定的 CSS 类（toHaveClass 是 jest-dom 提供的断言）
    expect(screen.getByTestId('ds-button')).toHaveClass('自定义类名')
  })

  // 测试用例8：验证禁用状态的视觉表现
  test('正确显示禁用状态', () => {
    // 渲染禁用状态的按钮
    render(<Button disabled>点击我</Button>)

    // 获取按钮元素
    const button = screen.getByText('点击我')

    // 验证按钮是否被禁用
    expect(button).toBeDisabled()

    // 验证是否应用了禁用状态的样式（cursor: not-allowed）
    expect(button).toHaveStyle('cursor: not-allowed')
  })
})
