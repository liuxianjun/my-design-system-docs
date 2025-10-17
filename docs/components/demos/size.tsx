import React from 'react'
import Button from '@/components/Button'

export default () => {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        flexWrap: 'wrap'
      }}>
      <Button size='small'>小按钮</Button>
      <Button size='medium'>中按钮</Button>
      <Button size='large'>大按钮</Button>
    </div>
  )
}
