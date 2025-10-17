import React from 'react'
import Button from '@/components/Button'

export default () => {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Button type='primary'>主要按钮</Button>
      <Button type='default'>默认按钮</Button>
      <Button type='danger'>危险按钮</Button>
    </div>
  )
}
