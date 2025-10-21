import { defineConfig } from 'dumi'
import path from 'path'
import tailwindcss from 'tailwindcss'
import autoprefixer from 'autoprefixer'

export default defineConfig({
  // 基础配置
  themeConfig: {
    name: 'my-docs',
    nav: [
      { title: '指南', link: '/guide/intro' },
      { title: '组件总览', link: '/components' }
    ],
    sidebar: {
      '/guide/': [
        { title: '介绍', link: '/guide/intro' },
        { title: '色彩系统', link: '/guide/color' }
      ],
      '/components/': [
        { title: '组件总览', link: '/components/index' },
        { title: 'Button 按钮', link: '/components/button' }
      ]
    }
  },
  // 路径别名
  alias: {
    '@': path.resolve(__dirname, 'src') // 使用绝对路径
  },
  // 确保支持 tailwindcss
  extraPostCSSPlugins: [
    tailwindcss(), // 使用新包
    autoprefixer()
  ]
})
