#!/bin/bash

echo "🚀 启动公交线网地图系统..."

# 检查是否安装了必要的工具
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js"
    exit 1
fi

if ! command -v psql &> /dev/null; then
    echo "⚠️  PostgreSQL 未安装，请确保已安装并配置好数据库"
fi

# 启动后端
echo "📡 启动后端服务..."
cd backend
if [ ! -d "node_modules" ]; then
    echo "📦 安装后端依赖..."
    npm install
fi

if [ ! -f ".env" ]; then
    echo "⚙️  创建后端环境变量文件..."
    cp .env.example .env
    echo "⚠️  请编辑 backend/.env 文件配置数据库连接"
fi

# 启动后端（后台运行）
npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
echo "✅ 后端服务已启动 (PID: $BACKEND_PID) - 日志: backend.log"

# 等待后端启动
sleep 3

# 启动前端
echo "🎨 启动前端应用..."
cd ../frontend
if [ ! -d "node_modules" ]; then
    echo "📦 安装前端依赖..."
    npm install
fi

if [ ! -f ".env.local" ]; then
    echo "⚙️  创建前端环境变量文件..."
    cp .env.local.example .env.local
fi

# 启动前端
npm run dev

# 清理函数
cleanup() {
    echo "\n🛑 正在停止服务..."
    kill $BACKEND_PID 2>/dev/null
    echo "✅ 服务已停止"
    exit 0
}

# 捕获中断信号
trap cleanup INT TERM

wait
