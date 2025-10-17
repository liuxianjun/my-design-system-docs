import React from 'react'
import { colors, spacing, borderRadius } from '@/constants/tokens'

interface ButtonProps {
  children: React.ReactNode
  type?: 'primary' | 'default' | 'danger'
  size?: 'small' | 'medium' | 'large'
  onClick?: () => void
  testId?: string // 测试属性
}

const Button: React.FC<ButtonProps> = ({
  children,
  type = 'default',
  size = 'medium',
  onClick,
  testId // 接收测试属性
}) => {
  const baseStyle = {
    padding: `${spacing.small} ${spacing.medium}`,
    borderRadius: borderRadius.medium,
    border: `1px solid ${colors.neutral.border}`,
    cursor: 'pointer',
    transition: 'all 0.3s'
  }

  const typeStyles = {
    primary: {
      backgroundColor: colors.primary,
      color: 'white',
      borderColor: colors.primary
    },
    default: {
      backgroundColor: colors.neutral.bg,
      color: colors.neutral.text
    },
    danger: {
      backgroundColor: colors.error,
      color: 'white',
      borderColor: colors.error
    }
  }

  const sizeStyles = {
    small: {
      padding: `${spacing.small} ${spacing.medium}`,
      fontSize: '12px'
    },
    medium: {
      padding: `${spacing.medium} ${spacing.large}`,
      fontSize: '14px'
    },
    large: {
      padding: `${spacing.large} ${spacing.large}`,
      fontSize: '16px'
    }
  }

  return (
    <button
      style={{
        ...baseStyle,
        ...typeStyles[type],
        ...sizeStyles[size]
      }}
      onClick={onClick}
      type='button'
      data-testid={testId || 'button'} // 添加测试标识
    >
      {children}
    </button>
  )
}

export default Button
