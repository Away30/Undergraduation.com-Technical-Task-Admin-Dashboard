@echo off
REM University CRM 一键启动脚本 (Windows版本)
REM 作者: AI Assistant
REM 描述: 自动安装依赖、启动前后端服务器并填充演示数据

setlocal enabledelayedexpansion

echo 🚀 开始启动 University CRM 项目...

REM 检查Node.js是否安装
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: 未找到 Node.js，请先安装 Node.js 18+
    pause
    exit /b 1
)

REM 检查npm是否安装
npm --version >nul 2>&1
if errorlevel 1 (
    echo ❌ 错误: 未找到 npm，请先安装 npm
    pause
    exit /b 1
)

REM 获取脚本所在目录
set "SCRIPT_DIR=%~dp0"
set "PROJECT_ROOT=%SCRIPT_DIR%"
set "BACKEND_DIR=%PROJECT_ROOT%backend"

echo 📁 项目根目录: %PROJECT_ROOT%

REM 1. 安装前端依赖
echo 📦 正在安装前端依赖...
cd /d "%PROJECT_ROOT%"
if not exist "node_modules" (
    npm install
    if errorlevel 1 (
        echo ❌ 前端依赖安装失败
        pause
        exit /b 1
    )
    echo ✅ 前端依赖安装完成
) else (
    echo ℹ️  前端依赖已存在，跳过安装
)

REM 2. 安装后端依赖
echo 📦 正在安装后端依赖...
cd /d "%BACKEND_DIR%"
if not exist "node_modules" (
    npm install
    if errorlevel 1 (
        echo ❌ 后端依赖安装失败
        pause
        exit /b 1
    )
    echo ✅ 后端依赖安装完成
) else (
    echo ℹ️  后端依赖已存在，跳过安装
)

REM 3. 检查环境变量文件
if not exist "%BACKEND_DIR%\.env" (
    echo ⚠️  未找到 .env 文件，创建默认配置...
    (
        echo PORT=3001
        echo NODE_ENV=development
        echo FRONTEND_URL=http://localhost:3000
        echo JWT_SECRET=university-crm-dev-secret-key-%RANDOM%
    ) > "%BACKEND_DIR%\.env"
    echo ✅ 已创建默认 .env 文件
)

REM 4. 启动后端服务器
echo 🔧 正在启动后端服务器...
cd /d "%BACKEND_DIR%"
start "University CRM Backend" cmd /k "npm run dev"

REM 等待后端启动
echo ⏳ 等待后端服务器启动...
timeout /t 8 /nobreak >nul

REM 检查后端是否启动成功
curl -s http://localhost:3001/health >nul 2>&1
if errorlevel 1 (
    echo ❌ 后端服务器启动失败
    pause
    exit /b 1
) else (
    echo ✅ 后端服务器启动成功
)

REM 5. 启动前端服务器
echo 🎨 正在启动前端服务器...
cd /d "%PROJECT_ROOT%"
start "University CRM Frontend" cmd /k "npm run dev"

REM 等待前端启动
echo ⏳ 等待前端服务器启动...
timeout /t 10 /nobreak >nul

REM 检查前端是否启动成功
curl -s http://localhost:3000 >nul 2>&1
if errorlevel 1 (
    echo ❌ 前端服务器启动失败
    pause
    exit /b 1
) else (
    echo ✅ 前端服务器启动成功
)

REM 6. 填充演示数据
echo 🌱 正在填充演示数据...
curl -s -X POST http://localhost:3001/api/seed/full -H "Content-Type: application/json" -d "{\"studentCount\": 50}" >nul 2>&1
if errorlevel 1 (
    echo ⚠️  演示数据填充失败，但服务器已启动
) else (
    echo ✅ 演示数据填充完成
)

REM 7. 显示访问信息
echo.
echo 🎉 University CRM 启动成功！
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo 🌐 前端界面: http://localhost:3000
echo 🔧 后端API:  http://localhost:3001
echo 📊 API测试:  http://localhost:3001/api/test
echo ❤️  健康检查: http://localhost:3001/health
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 💡 提示:
echo    - 关闭命令行窗口可停止服务器
echo    - 两个服务器窗口已打开
echo.

REM 8. 打开浏览器
echo 🌐 正在打开浏览器...
start http://localhost:3000

echo ✅ 启动完成！按任意键退出...
pause >nul

