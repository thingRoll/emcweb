# 山东宜美科节能服务有限责任公司官网

## 项目概述

这是一个专为山东宜美科节能服务有限责任公司开发的企业官方网站，专注于建筑能源节能领域的整体解决方案。该网站采用了现代化的前端技术栈，提供了一个功能丰富、用户友好的界面，用于展示公司的服务、技术、案例和资讯。

## 技术栈

- **前端框架**: React 18
- **路由管理**: React Router DOM v7
- **UI 组件**: 自定义组件配合 Tailwind CSS
- **动画效果**: Framer Motion
- **图表库**: Recharts
- **状态管理**: React Context API
- **构建工具**: Vite 6
- **样式处理**: Tailwind CSS
- **图标**: Font Awesome
- **通知**: Sonner
- **类型检查**: TypeScript
- **包管理**: pnpm

## 功能特性

### 前台功能
- **响应式设计**: 适配各种屏幕尺寸
- **首页展示**: 包含英雄横幅、服务介绍、核心技术、成功案例、资讯等
- **页面导航**: 完整的导航菜单，包括首页、关于我们、核心业务、技术实力、成功案例、每日资讯、联系我们
- **资讯浏览**: 分类和排序功能，资讯详情查看
- **案例展示**: 成功案例展示，按类别筛选
- **联系我们**: 完整的联系表单和公司信息
- **关于我们**: 公司介绍、团队信息、发展历程、资质证书

### 后台管理功能
- **管理员登录**: 基于用户名密码的身份验证
- **资讯管理**: 创建、编辑、删除和预览资讯文章
- **联系管理**: 查看和管理用户提交的联系信息
- **系统设置**: 配置系统参数和AI集成
- **数据统计**: 展示各类数据的统计信息
- **AI集成功能**: AI内容生成和优化功能

## 项目结构

```
src/
├── components/           # 可复用的UI组件
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── CaseCard.tsx
│   ├── CaseDetailModal.tsx
│   ├── CaseFilter.tsx
│   ├── Empty.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── NewsCard.tsx
│   ├── NewsDetailModal.tsx
│   ├── NewsFilter.tsx
│   ├── NewsPreview.tsx
│   ├── ServiceCard.tsx
│   ├── ServiceDetailCard.tsx
│   └── TechCard.tsx
├── contexts/             # React Contexts
│   └── authContext.ts    # 认证上下文
├── hooks/                # 自定义Hooks
│   └── useTheme.ts
├── lib/                  # 工具函数
│   └── utils.ts
├── pages/                # 页面组件
│   ├── About.tsx
│   ├── AdminDashboard.tsx
│   ├── AdminLogin.tsx
│   ├── Cases.tsx
│   ├── Contact.tsx
│   ├── Home.tsx
│   ├── News.tsx
│   ├── Services.tsx
│   └── Technologies.tsx
├── services/             # 数据服务
│   └── dataService.ts    # 本地数据操作服务
├── App.tsx               # 主应用组件
├── index.css             # 全局样式
├── main.tsx              # 应用入口
└── vite-env.d.ts         # Vite环境类型声明
```

## 数据管理

项目使用 localStorage 进行数据持久化，主要包括：
- 用户信息（管理员账户）
- 资讯数据（标题、摘要、内容、分类、标签等）
- 联系表单数据
- 系统配置信息

## AI集成功能

项目集成了AI功能，允许管理员：
- 使用AI生成资讯内容
- 使用AI优化现有内容
- 配置AI模型和API参数

## 环境配置

### 开发环境要求
- Node.js (推荐使用LTS版本)
- pnpm (包管理器)

### 安装依赖
```bash
pnpm install
```

### 启动开发服务器
```bash
pnpm dev
```
应用将在 `http://localhost:3000` 启动

### 构建生产版本
```bash
pnpm build
```
构建后的文件将输出到 `dist` 目录

## 管理员账户

默认管理员账户信息：
- 用户名: `admin`
- 密码: `password`

## 本地开发

1. 克隆项目到本地
2. 安装依赖：`pnpm install`
3. 启动开发服务器：`pnpm dev`
4. 在浏览器中打开 `http://localhost:3000`

## 部署

1. 构建生产版本：`pnpm build`
2. 将 `dist` 目录中的文件部署到Web服务器

## 版权与许可

该项目是为山东宜美科节能服务有限责任公司开发的专属网站，版权归该公司所有。

## 联系我们

- 公司地址：山东省济南市高新区舜华路1号齐鲁软件园
- 联系电话：0531-88888888
- 电子邮箱：info@yimeike.com
- 工作时间：周一至周五 9:00-17:30