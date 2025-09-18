#!/usr/bin/env node

/**
 * University CRM 一键启动脚本 (Node.js版本)
 * 作者: AI Assistant
 * 描述: 自动安装依赖、启动前后端服务器并填充演示数据
 */

const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');
const http = require('http');

// 颜色定义
const colors = {
    red: '\x1b[31m',
    green: '\x1b[32m',
    yellow: '\x1b[33m',
    blue: '\x1b[34m',
    reset: '\x1b[0m'
};

// 打印带颜色的消息
function printMessage(message, color = 'reset') {
    console.log(`${colors[color]}${message}${colors.reset}`);
}

// 检查端口是否可用
function checkPort(port) {
    return new Promise((resolve) => {
        const server = http.createServer();
        server.listen(port, () => {
            server.close(() => resolve(true));
        });
        server.on('error', () => resolve(false));
    });
}

// 等待服务启动
function waitForService(url, timeout = 30000) {
    return new Promise((resolve) => {
        const startTime = Date.now();
        const check = () => {
            http.get(url, (res) => {
                resolve(true);
            }).on('error', () => {
                if (Date.now() - startTime > timeout) {
                    resolve(false);
                } else {
                    setTimeout(check, 1000);
                }
            });
        };
        check();
    });
}

// 执行命令
function execCommand(command, cwd = process.cwd()) {
    return new Promise((resolve, reject) => {
        exec(command, { cwd }, (error, stdout, stderr) => {
            if (error) {
                reject(error);
            } else {
                resolve({ stdout, stderr });
            }
        });
    });
}

// 主函数
async function main() {
    try {
        printMessage('🚀 开始启动 University CRM 项目...', 'blue');

        // 获取项目路径
        const projectRoot = __dirname;
        const backendDir = path.join(projectRoot, 'backend');

        printMessage(`📁 项目根目录: ${projectRoot}`, 'yellow');

        // 1. 检查Node.js和npm
        try {
            await execCommand('node --version');
            await execCommand('npm --version');
        } catch (error) {
            printMessage('❌ 错误: 请先安装 Node.js 和 npm', 'red');
            process.exit(1);
        }

        // 2. 安装前端依赖
        printMessage('📦 正在安装前端依赖...', 'blue');
        const frontendNodeModules = path.join(projectRoot, 'node_modules');
        if (!fs.existsSync(frontendNodeModules)) {
            await execCommand('npm install', projectRoot);
            printMessage('✅ 前端依赖安装完成', 'green');
        } else {
            printMessage('ℹ️  前端依赖已存在，跳过安装', 'yellow');
        }

        // 3. 安装后端依赖
        printMessage('📦 正在安装后端依赖...', 'blue');
        const backendNodeModules = path.join(backendDir, 'node_modules');
        if (!fs.existsSync(backendNodeModules)) {
            await execCommand('npm install', backendDir);
            printMessage('✅ 后端依赖安装完成', 'green');
        } else {
            printMessage('ℹ️  后端依赖已存在，跳过安装', 'yellow');
        }

        // 4. 检查并创建环境变量文件
        const envFile = path.join(backendDir, '.env');
        if (!fs.existsSync(envFile)) {
            printMessage('⚠️  未找到 .env 文件，创建默认配置...', 'yellow');
            const envContent = `PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
JWT_SECRET=university-crm-dev-secret-key-${Date.now()}`;
            fs.writeFileSync(envFile, envContent);
            printMessage('✅ 已创建默认 .env 文件', 'green');
        }

        // 5. 检查端口是否可用
        const backendPort = 3001;
        const frontendPort = 3000;

        if (!(await checkPort(backendPort))) {
            printMessage(`❌ 端口 ${backendPort} 已被占用`, 'red');
            process.exit(1);
        }

        if (!(await checkPort(frontendPort))) {
            printMessage(`❌ 端口 ${frontendPort} 已被占用`, 'red');
            process.exit(1);
        }

        // 6. 启动后端服务器
        printMessage('🔧 正在启动后端服务器...', 'blue');
        const backendProcess = spawn('npm', ['run', 'dev'], {
            cwd: backendDir,
            stdio: 'pipe'
        });

        // 监听后端输出
        backendProcess.stdout.on('data', (data) => {
            const output = data.toString();
            if (output.includes('University CRM Backend running')) {
                printMessage('✅ 后端服务器启动成功', 'green');
            }
        });

        backendProcess.stderr.on('data', (data) => {
            console.error(`后端错误: ${data}`);
        });

        // 等待后端启动
        printMessage('⏳ 等待后端服务器启动...', 'yellow');
        const backendReady = await waitForService('http://localhost:3001/health');
        if (!backendReady) {
            printMessage('❌ 后端服务器启动失败', 'red');
            backendProcess.kill();
            process.exit(1);
        }

        // 7. 启动前端服务器
        printMessage('🎨 正在启动前端服务器...', 'blue');
        const frontendProcess = spawn('npm', ['run', 'dev'], {
            cwd: projectRoot,
            stdio: 'pipe'
        });

        // 监听前端输出
        frontendProcess.stdout.on('data', (data) => {
            const output = data.toString();
            if (output.includes('Ready in') || output.includes('Local:')) {
                printMessage('✅ 前端服务器启动成功', 'green');
            }
        });

        frontendProcess.stderr.on('data', (data) => {
            console.error(`前端错误: ${data}`);
        });

        // 等待前端启动
        printMessage('⏳ 等待前端服务器启动...', 'yellow');
        const frontendReady = await waitForService('http://localhost:3000');
        if (!frontendReady) {
            printMessage('❌ 前端服务器启动失败', 'red');
            backendProcess.kill();
            frontendProcess.kill();
            process.exit(1);
        }

        // 8. 填充演示数据
        printMessage('🌱 正在填充演示数据...', 'blue');
        try {
            const seedData = JSON.stringify({ studentCount: 50 });
            const postData = Buffer.from(seedData, 'utf8');
            
            const options = {
                hostname: 'localhost',
                port: 3001,
                path: '/api/seed/full',
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': postData.length
                }
            };

            const req = http.request(options, (res) => {
                if (res.statusCode === 200) {
                    printMessage('✅ 演示数据填充完成', 'green');
                } else {
                    printMessage('⚠️  演示数据填充失败，但服务器已启动', 'yellow');
                }
            });

            req.on('error', () => {
                printMessage('⚠️  演示数据填充失败，但服务器已启动', 'yellow');
            });

            req.write(postData);
            req.end();
        } catch (error) {
            printMessage('⚠️  演示数据填充失败，但服务器已启动', 'yellow');
        }

        // 9. 显示访问信息
        printMessage('', 'reset');
        printMessage('🎉 University CRM 启动成功！', 'green');
        printMessage('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'blue');
        printMessage('🌐 前端界面: http://localhost:3000', 'green');
        printMessage('🔧 后端API:  http://localhost:3001', 'green');
        printMessage('📊 API测试:  http://localhost:3001/api/test', 'green');
        printMessage('❤️  健康检查: http://localhost:3001/health', 'green');
        printMessage('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', 'blue');
        printMessage('', 'reset');
        printMessage('💡 提示:', 'yellow');
        printMessage('   - 按 Ctrl+C 停止所有服务器', 'yellow');
        printMessage('   - 后端PID: ' + backendProcess.pid, 'yellow');
        printMessage('   - 前端PID: ' + frontendProcess.pid, 'yellow');
        printMessage('', 'reset');

        // 10. 处理退出信号
        process.on('SIGINT', () => {
            printMessage('\n🛑 正在停止服务器...', 'yellow');
            backendProcess.kill();
            frontendProcess.kill();
            printMessage('✅ 服务器已停止', 'green');
            process.exit(0);
        });

        // 保持进程运行
        await new Promise(() => {});

    } catch (error) {
        printMessage(`❌ 启动失败: ${error.message}`, 'red');
        process.exit(1);
    }
}

// 运行主函数
main();

