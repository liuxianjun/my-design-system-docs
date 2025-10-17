import React from 'react'
import Button from '@/components/Button'

export default () => {
  const handleClick = () => {
    console.log('Button clicked!')
  }

  return <Button onClick={handleClick}>基本按钮</Button>
}
