// src/components/Button/index.tsx
import React from 'react'
import { colors, spacing, borderRadius } from '@/constants/tokens'

export interface ButtonProps {
  children: React.ReactNode
  type?: 'primary' | 'default' | 'danger'
  size?: 'small' | 'medium' | 'large'
  onClick?: () => void
  disabled?: boolean
  testId?: string
  className?: string
}

const Button: React.FC<ButtonProps> = ({
  children,
  type = 'default',
  size = 'medium',
  onClick,
  disabled = false,
  testId,
  className = '',
  ...restProps
}) => {
  const baseStyle: React.CSSProperties = {
    padding: `${spacing.small} ${spacing.medium}`,
    borderRadius: borderRadius.medium,
    border: `1px solid ${colors.neutral.border}`,
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.3s',
    opacity: disabled ? 0.6 : 1,
    outline: 'none'
  }

  const typeStyles: Record<string, React.CSSProperties> = {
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

  const sizeStyles: Record<string, React.CSSProperties> = {
    small: {
      padding: `${spacing.small} ${spacing.small}`,
      fontSize: '12px'
    },
    medium: {
      padding: `${spacing.medium} ${spacing.medium}`,
      fontSize: '14px'
    },
    large: {
      padding: `${spacing.large} ${spacing.large}`,
      fontSize: '16px'
    }
  }

  // 合并样式
  const combinedStyle: React.CSSProperties = {
    ...baseStyle,
    ...typeStyles[type],
    ...sizeStyles[size]
  }

  return (
    <button
      style={combinedStyle}
      onClick={disabled ? undefined : onClick}
      type='button'
      disabled={disabled}
      data-testid={testId || 'ds-button'}
      className={className}
      {...restProps}>
      {children}
    </button>
  )
}

export default Button
