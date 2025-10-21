# 设计系统文档站点

基于 [dumi](https://d.umijs.org) 构建的静态文档网站，用于展示设计系统的使用规范和组件文档。

## ✨ 特性

- 📚 自动生成组件 API 文档
- 🎨 内置主题系统（支持暗黑模式）
- ⚡️ 基于 TypeScript 的类型安全
- 📱 响应式布局（适配移动端）

## 🚀 开发指南

### 环境准备

1. Node.js 18+
2. pnpm 8+
3. Git

### 常用命令

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产构建
pnpm preview

# 运行测试
pnpm test

# 代码格式检查
pnpm lint
```

## 📦 项目结构

```
.
├── docs/
├── index.md                   # 首页
├── guide/                     # 指南目录
│   ├── index.md               # 指南首页
│   ├── intro.md               # 介绍页面
│   └── color.md               # 色彩系统页面
└── components/                # 组件目录
    ├── index.md               # 组件首页
    ├── button.md              # Button 组件文档
    └── demos/                 # 组件演示代码
        ├── basic.tsx          # 基本用法演示
        ├── type.tsx           # 类型演示
        ├── size.tsx           # 尺寸演示
        └── disabled.tsx       # 禁用状态演示
├── src/             # 组件源码
│   ├── components/  # 公共组件
│   └── styles/      # 样式文件
├── .dumirc.ts       # dumi 配置
├── tsconfig.json    # TypeScript 配置
└── package.json     # 项目依赖
```

## 🔧 技术栈

- 框架: [dumi 2](https://d.umijs.org)
- 语言: TypeScript 5+
- 样式: Tailwind CSS + PostCSS
- 测试: Jest + Testing Library
- 代码规范: ESLint + Prettier

## 🤝 贡献指南

1. Fork 本项目
2. 创建特性分支 (`git checkout -b feat/xxx`)
3. 提交代码 (`git commit -m 'feat: 添加新功能'`)
4. 推送分支 (`git push origin feat/xxx`)
5. 提交 Pull Request

## 🎓 项目核心概念

1. 组件驱动开发: 本项目采用组件化开发方式，每个 UI 元素都是一个独立的组件
2. 设计令牌: 使用统一的设计变量（颜色、间距、字体等）保证设计一致性
3. 文档即代码: 组件文档与组件代码一起维护，确保文档始终最新

## 🧪 测试指南

```bash
# 运行所有测试
pnpm test

# 监听模式运行测试（开发时使用）
pnpm test:watch

# 生成测试覆盖率报告
pnpm test:cov
```

## 📄 许可证

MIT © 2023-PRESENT Jun

```
主要改进点：

1. 添加了项目特性说明
2. 完善了开发环境要求
3. 补充了项目目录结构
4. 增加了技术栈说明
5. 规范了贡献指南
6. 优化了整体可读性

需要调整任何部分或补充更多内容吗？例如可以添加：

- 项目截图
- 在线演示链接
- 组件开发规范等

```
