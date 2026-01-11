@echo off
echo 🚀 启动公交线网地图系统...

REM 检查Node.js
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js 未安装，请先安装 Node.js
    exit /b 1
)

REM 启动后端
echo 📡 启动后端服务...
cd backend

if not exist "node_modules\" (
    echo 📦 安装后端依赖...
    call npm install
)

if not exist ".env" (
    echo ⚙️  创建后端环境变量文件...
    copy .env.example .env
    echo ⚠️  请编辑 backend\.env 文件配置数据库连接
)

echo 启动后端服务器...
start "Backend Server" cmd /k npm run dev

REM 等待后端启动
timeout /t 3 /nobreak >nul

REM 启动前端
echo 🎨 启动前端应用...
cd ..\frontend

if not exist "node_modules\" (
    echo 📦 安装前端依赖...
    call npm install
)

if not exist ".env.local" (
    echo ⚙️  创建前端环境变量文件...
    copy .env.local.example .env.local
)

echo 启动前端服务器...
start "Frontend Server" cmd /k npm run dev

echo.
echo ✅ 服务启动完成！
echo 📍 前端: http://localhost:3000
echo 📍 后端: http://localhost:3001
echo.
echo 按任意键关闭此窗口...
pause >nul
