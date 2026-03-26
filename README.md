# Modern Blog - 现代个人博客

一个使用 Next.js 14 和 Tailwind CSS 构建的现代化个人博客网站。

## ✨ 特性

- 🎨 **现代设计** - 简洁美观的 UI 设计，支持响应式布局
- 📱 **移动端适配** - 完美支持各种设备尺寸
- 🚀 **高性能** - 使用 Next.js 静态生成，加载速度极快
- 📝 **Markdown 支持** - 使用 Markdown 编写文章，支持 frontmatter
- 🎯 **SEO 友好** - 内置 SEO 优化，支持 Open Graph
- 🌙 **优雅动画** - 流畅的过渡动画效果

## 🛠️ 技术栈

- **框架**: [Next.js 14](https://nextjs.org/) - React 全栈框架
- **样式**: [Tailwind CSS](https://tailwindcss.com/) - 功能类优先的 CSS 框架
- **语言**: [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集
- **Markdown**: [gray-matter](https://github.com/jonschlinkert/gray-matter) + [remark](https://github.com/remarkjs/remark)
- **日期处理**: [date-fns](https://date-fns.org/)

## 📦 安装

1. 克隆项目：

```bash
cd /home/chenrun/.nanobot/workspace/blog
```

2. 安装依赖：

```bash
npm install
# 或
yarn install
# 或
pnpm install
```

## 🚀 运行

### 开发模式

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看网站。

### 生产构建

```bash
npm run build
npm run start
```

## 📝 添加文章

在 `content/posts` 目录下创建 Markdown 文件：

```markdown
---
title: '文章标题'
date: '2024-01-20'
excerpt: '文章摘要'
tags: ['标签1', '标签2']
author: '作者名'
coverImage: 'https://example.com/image.jpg'
---

# 文章标题

文章内容...
```

### Frontmatter 字段说明

| 字段 | 必填 | 说明 |
|------|------|------|
| title | 是 | 文章标题 |
| date | 是 | 发布日期 (YYYY-MM-DD) |
| excerpt | 是 | 文章摘要 |
| tags | 否 | 文章标签数组 |
| author | 否 | 作者名称 |
| coverImage | 否 | 封面图片 URL |

## 📂 项目结构

```
blog/
├── content/
│   └── posts/          # Markdown 文章
├── public/             # 静态资源
├── src/
│   ├── app/            # Next.js App Router 页面
│   │   ├── layout.tsx  # 根布局
│   │   ├── page.tsx    # 首页
│   │   ├── posts/      # 文章相关页面
│   │   └── about/      # 关于页面
│   ├── components/     # React 组件
│   │   ├── Header.tsx  # 导航栏
│   │   ├── Footer.tsx  # 页脚
│   │   └── PostCard.tsx # 文章卡片
│   └── lib/            # 工具函数
│       └── posts.ts    # 文章处理逻辑
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
```

## 🎨 自定义配置

### 修改主题颜色

编辑 `tailwind.config.js`：

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // 修改主色调
        500: '#your-color',
        600: '#your-color',
        // ...
      },
    },
  },
}
```

### 修改网站信息

编辑 `src/app/layout.tsx` 中的 metadata：

```typescript
export const metadata: Metadata = {
  title: '你的博客名称',
  description: '你的博客描述',
  // ...
}
```

## 🚢 部署

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动检测 Next.js 并配置构建设置
4. 点击部署即可

### 其他平台

项目支持部署到任何支持 Node.js 的平台：

- Netlify
- AWS Amplify
- Railway
- 自建服务器

## 📄 License

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

使用 ❤️ 和 Next.js 构建
