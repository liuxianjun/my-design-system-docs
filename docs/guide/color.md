# 色彩系统

## 主色板

### 品牌色

- 主蓝：`#1677FF` （用于主要按钮、重要操作）
- 浅蓝：`#BAE0FF` （用于悬浮状态）

### 语义色

- 成功：`#52C41A`
- 警告：`#FAAD14`
- 错误：`#FF4D4F`

## 中性色

| 层级 | 色值      | 使用场景   |
| ---- | --------- | ---------- |
| 背景 | `#F5F5F5` | 页面背景   |
| 边框 | `#D9D9D9` | 输入框边框 |
| 文本 | `#333333` | 正文文字   |

## 代码中的设计令牌

```tsx
import React from 'react'
import { colors } from '@/constants/tokens'

export default () => (
  <div
    style={{
      backgroundColor: colors.neutral.bg,
      padding: 24,
      border: `1px solid ${colors.neutral.border}`,
      borderRadius: 4
    }}>
    <p style={{ color: colors.primary }}>这是主色文本示例</p>
    <p style={{ color: colors.error }}>这是错误状态示例</p>
  </div>
)
```
