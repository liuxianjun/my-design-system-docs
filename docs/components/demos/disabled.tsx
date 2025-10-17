import React from 'react'
import Button from '@/components/Button'

export default () => {
  return (
    <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
      <Button disabled>禁用按钮</Button>
      <Button
        type='primary'
        disabled>
        禁用主要按钮
      </Button>
      <Button
        type='danger'
        disabled>
        禁用危险按钮
      </Button>
    </div>
  )
}
