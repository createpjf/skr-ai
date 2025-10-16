# 使用官方Node.js镜像
FROM node:18-alpine

WORKDIR /app

# 复制package文件
COPY package*.json ./

# 安装依赖
RUN npm ci --only=production && npm cache clean --force

# 复制源代码
COPY . .

# 设置环境变量
ENV NODE_ENV=production
ENV DASHSCOPE_API_KEY=sk-b0a0e232e53c4cae8a6d41886b60bde5
ENV NEXT_PUBLIC_APP_NAME=Skr.AI
ENV NEXT_PUBLIC_APP_DESCRIPTION=AI Search Assistant
ENV NEXT_PUBLIC_APP_VERSION=1.0.0

# 构建应用
RUN npm run build

# 暴露端口
EXPOSE 3000

# 启动应用
CMD ["npm", "start"]
