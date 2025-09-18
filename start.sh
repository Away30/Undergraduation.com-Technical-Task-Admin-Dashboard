#!/bin/bash

# University CRM 一键启动脚本
# 作者: AI Assistant
# 描述: 自动安装依赖、启动前后端服务器并填充演示数据

set -e  # 遇到错误立即退出

# 颜色定义
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 打印带颜色的消息
print_message() {
    echo -e "${2}${1}${NC}"
}

print_message "🚀 开始启动 University CRM 项目..." $BLUE

# 检查Node.js是否安装
if ! command -v node &> /dev/null; then
    print_message "❌ 错误: 未找到 Node.js，请先安装 Node.js 18+" $RED
    exit 1
fi

# 检查npm是否安装
if ! command -v npm &> /dev/null; then
    print_message "❌ 错误: 未找到 npm，请先安装 npm" $RED
    exit 1
fi

# 获取脚本所在目录
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$SCRIPT_DIR"
BACKEND_DIR="$PROJECT_ROOT/backend"

print_message "📁 项目根目录: $PROJECT_ROOT" $YELLOW

# 1. 安装前端依赖
print_message "📦 正在安装前端依赖..." $BLUE
cd "$PROJECT_ROOT"
if [ ! -d "node_modules" ]; then
    npm install
    print_message "✅ 前端依赖安装完成" $GREEN
else
    print_message "ℹ️  前端依赖已存在，跳过安装" $YELLOW
fi

# 2. 安装后端依赖
print_message "📦 正在安装后端依赖..." $BLUE
cd "$BACKEND_DIR"
if [ ! -d "node_modules" ]; then
    npm install
    print_message "✅ 后端依赖安装完成" $GREEN
else
    print_message "ℹ️  后端依赖已存在，跳过安装" $YELLOW
fi

# 3. 检查环境变量文件
if [ ! -f "$BACKEND_DIR/.env" ]; then
    print_message "⚠️  未找到 .env 文件，创建默认配置..." $YELLOW
    cat > "$BACKEND_DIR/.env" << EOF
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=university-crm-dev-secret-key-$(date +%s)

# Firebase配置 (可选 - 开发模式会自动使用模拟配置)
# FIREBASE_PROJECT_ID=your-project-id
# FIREBASE_CLIENT_EMAIL=your-client-email
# FIREBASE_PRIVATE_KEY=your-private-key
# FIREBASE_DATABASE_URL=your-database-url
EOF
    print_message "✅ 已创建默认 .env 文件" $GREEN
fi

# 4. 启动后端服务器
print_message "🔧 正在启动后端服务器..." $BLUE
cd "$BACKEND_DIR"
npm run dev &
BACKEND_PID=$!

# 等待后端启动
print_message "⏳ 等待后端服务器启动..." $YELLOW
sleep 5

# 检查后端是否启动成功
if curl -s http://localhost:3001/health > /dev/null; then
    print_message "✅ 后端服务器启动成功 (PID: $BACKEND_PID)" $GREEN
else
    print_message "❌ 后端服务器启动失败" $RED
    kill $BACKEND_PID 2>/dev/null || true
    exit 1
fi

# 5. 启动前端服务器
print_message "🎨 正在启动前端服务器..." $BLUE
cd "$PROJECT_ROOT"
npm run dev &
FRONTEND_PID=$!

# 等待前端启动
print_message "⏳ 等待前端服务器启动..." $YELLOW
sleep 8

# 检查前端是否启动成功
if curl -s http://localhost:3000 > /dev/null; then
    print_message "✅ 前端服务器启动成功 (PID: $FRONTEND_PID)" $GREEN
else
    print_message "❌ 前端服务器启动失败" $RED
    kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true
    exit 1
fi

# 6. 填充演示数据
print_message "🌱 正在填充演示数据..." $BLUE
sleep 2

if curl -s -X POST http://localhost:3001/api/seed/full \
    -H "Content-Type: application/json" \
    -d '{"studentCount": 50}' > /dev/null; then
    print_message "✅ 演示数据填充完成" $GREEN
else
    print_message "⚠️  演示数据填充失败，但服务器已启动" $YELLOW
fi

# 7. 显示访问信息
print_message "" $NC
print_message "🎉 University CRM 启动成功！" $GREEN
print_message "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" $BLUE
print_message "🌐 前端界面: http://localhost:3000" $GREEN
print_message "🔧 后端API:  http://localhost:3001" $GREEN
print_message "📊 API测试:  http://localhost:3001/api/test" $GREEN
print_message "❤️  健康检查: http://localhost:3001/health" $GREEN
print_message "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" $BLUE
print_message "" $NC
print_message "💡 提示:" $YELLOW
print_message "   - 按 Ctrl+C 停止所有服务器" $YELLOW
print_message "   - 后端PID: $BACKEND_PID" $YELLOW
print_message "   - 前端PID: $FRONTEND_PID" $YELLOW
print_message "" $NC

# 8. 等待用户中断
trap 'print_message "\n🛑 正在停止服务器..." $YELLOW; kill $BACKEND_PID $FRONTEND_PID 2>/dev/null || true; print_message "✅ 服务器已停止" $GREEN; exit 0' INT

# 保持脚本运行
wait
