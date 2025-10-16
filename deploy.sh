#!/bin/bash

echo "🚀 开始部署 Skr.AI..."

# 停止现有容器
echo "停止现有容器..."
docker stop skr-ai 2>/dev/null || true
docker rm skr-ai 2>/dev/null || true

# 构建新镜像
echo "构建Docker镜像..."
docker build -t skr-ai .

# 运行新容器
echo "启动新容器..."
docker run -d \
  --name skr-ai \
  -p 3000:3000 \
  -e DASHSCOPE_API_KEY=sk-b0a0e232e53c4cae8a6d41886b60bde5 \
  -e NEXT_PUBLIC_APP_NAME="Skr.AI" \
  -e NEXT_PUBLIC_APP_DESCRIPTION="AI Search Assistant" \
  -e NEXT_PUBLIC_APP_VERSION="1.0.0" \
  --restart unless-stopped \
  skr-ai

echo "✅ 部署完成！"
echo "🌐 访问地址: http://localhost:3000"
echo "📊 查看日志: docker logs -f skr-ai"
