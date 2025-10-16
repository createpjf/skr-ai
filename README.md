# Skr.AI - AI Search Assistant

A modern AI search platform built with Next.js and FLock.io, featuring iOS 26 fluid glass design.

## ✨ Features

- 🤖 **Smart Search** - AI-powered search that understands your intent
- ⚡ **Real-time** - Instant responses as AI thinks
- 🌐 **Web Search** - Real-time information from the web
- 🎨 **Modern UI** - iOS 26 fluid glass design, beautiful and smooth
- 📱 **Responsive** - Perfect support for desktop and mobile
- 🔍 **Search History** - Local storage of search records
- 🌍 **Global** - Multi-language support
- 🔒 **Secure** - Enterprise-grade security standards

## 🚀 快速开始

### 环境要求

- Node.js 18.0 或更高版本
- npm 或 yarn 包管理器
- Qwen API密钥

### 安装步骤

1. **克隆项目**
   ```bash
   git clone <repository-url>
   cd skr-ai
   ```

2. **安装依赖**
   ```bash
   npm install
   # 或
   yarn install
   ```

3. **配置环境变量**
   ```bash
   cp env.example .env.local
   ```
   
   编辑 `.env.local` 文件：
   ```env
   # 必需的API配置
   QWEN_API_KEY=your_qwen_api_key_here
   QWEN_BASE_URL=https://api.flock.io/v1
   
   # 可选的联网搜索配置
   SERPAPI_KEY=your_serpapi_key_here
   ```

### 获取API密钥

1. **FLock.io API密钥**：
   - 访问 [FLock.io](https://flock.io)
   - 注册账户并获取API密钥

2. **SerpAPI密钥**（可选，用于联网搜索）：
   - 访问 [SerpAPI](https://serpapi.com)
   - 注册账户并获取免费API密钥
   - 如果没有配置，将使用模拟搜索结果

4. **启动开发服务器**
   ```bash
   npm run dev
   # 或
   yarn dev
   ```

5. **打开浏览器**
   访问 [http://localhost:3000](http://localhost:3000)

## 🛠️ 技术栈

- **前端框架**: Next.js 14 (App Router)
- **开发语言**: TypeScript
- **样式框架**: Tailwind CSS
- **UI组件**: 自定义组件 + Lucide React图标
- **AI模型**: 阿里云Qwen大模型
- **状态管理**: React Hooks
- **部署平台**: Vercel / Netlify / 阿里云

## 📁 项目结构

```
skr-ai/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── api/            # API路由
│   │   ├── globals.css     # 全局样式
│   │   ├── layout.tsx      # 根布局
│   │   └── page.tsx        # 首页
│   ├── components/         # React组件
│   │   ├── SearchBar.tsx   # 搜索栏
│   │   ├── SearchResults.tsx # 搜索结果
│   │   ├── SearchHistory.tsx # 搜索历史
│   │   └── FeatureCards.tsx # 功能卡片
│   ├── lib/               # 工具库
│   │   ├── qwen.ts        # Qwen API集成
│   │   └── utils.ts       # 工具函数
│   └── types/             # TypeScript类型定义
├── public/                # 静态资源
├── tailwind.config.js     # Tailwind配置
├── tsconfig.json          # TypeScript配置
└── package.json           # 项目配置
```

## 🎨 设计特色

### iOS 26流体玻璃设计
- 毛玻璃效果 (Glassmorphism)
- 流体动画和过渡效果
- 渐变色彩搭配
- 圆角设计语言
- 阴影和光晕效果

### 响应式设计
- 移动端优先设计
- 自适应布局
- 触摸友好的交互
- 流畅的动画效果

## 🔧 配置说明

### 环境变量

| 变量名 | 描述 | 必需 | 默认值 |
|--------|------|------|--------|
| `QWEN_API_KEY` | Qwen API密钥 | 是 | - |
| `QWEN_BASE_URL` | Qwen API基础URL | 否 | https://dashscope.aliyuncs.com/api/v1 |
| `NEXT_PUBLIC_APP_NAME` | 应用名称 | 否 | Skr.AI |
| `NEXT_PUBLIC_APP_DESCRIPTION` | 应用描述 | 否 | 智能AI搜索助手 |

### 自定义配置

可以在 `src/lib/utils.ts` 中修改：
- 搜索历史最大数量
- 输入验证规则
- 搜索建议内容

## 📱 移动端优化

- PWA支持
- 触摸手势
- 键盘适配
- 性能优化
- 离线缓存

## 🚀 部署

### Vercel部署
```bash
npm run build
vercel --prod
```

### Docker部署
```bash
docker build -t skr-ai .
docker run -p 3000:3000 skr-ai
```

### 阿里云部署
```bash
npm run build
# 上传到阿里云服务器
```

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📄 许可证

MIT License

## 📞 支持

如有问题，请通过以下方式联系：
- 提交Issue
- 发送邮件
- 在线客服

---

**Skr.AI** - 让AI成为您的智能搜索伙伴 🚀
