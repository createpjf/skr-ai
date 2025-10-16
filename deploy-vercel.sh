#!/bin/bash

echo "🚀 开始部署 Skr.AI 到 Vercel..."

# 检查是否安装了 Vercel CLI
if ! command -v vercel &> /dev/null; then
    echo "📦 安装 Vercel CLI..."
    npm install -g vercel
fi

# 登录 Vercel（如果需要）
echo "🔐 登录 Vercel..."
vercel login

# 部署到 Vercel
echo "🚀 部署到 Vercel..."
vercel --prod

echo "✅ 部署完成！"
echo "🌐 您的应用已上线，请查看上面的链接"
