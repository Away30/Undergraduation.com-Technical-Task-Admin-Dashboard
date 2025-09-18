# 🚀 University CRM 一键启动指南

本项目提供了多种一键启动脚本，让您能够快速启动整个University CRM系统。

**作者**: Leqi Chen - Full Stack Developer

## 📋 可用的启动脚本

### 1. Shell脚本 (推荐 - macOS/Linux)
```bash
./start.sh
```

### 2. Node.js脚本 (跨平台)
```bash
node start.js
```

### 3. Windows批处理脚本
```cmd
start.bat
```

## 🎯 脚本功能

所有脚本都会自动执行以下操作：

1. **检查环境** - 验证Node.js和npm是否已安装
2. **安装依赖** - 自动安装前端和后端依赖包
3. **配置环境** - 创建默认的.env配置文件
4. **启动后端** - 在端口3001启动Express服务器
5. **启动前端** - 在端口3000启动Next.js开发服务器
6. **填充数据** - 自动填充50个学生的演示数据
7. **健康检查** - 验证所有服务是否正常运行

## 🌐 访问地址

启动成功后，您可以通过以下地址访问：

- **前端界面**: http://localhost:3000
- **后端API**: http://localhost:3001
- **API测试**: http://localhost:3001/api/test
- **健康检查**: http://localhost:3001/health

## 🛠 系统要求

- Node.js 18+
- npm 或 yarn
- 端口3000和3001可用

## 🔧 故障排除

### 端口被占用
如果遇到端口被占用的错误：
```bash
# 查看端口占用情况
lsof -i :3000
lsof -i :3001

# 杀死占用端口的进程
kill -9 <PID>
```

### 依赖安装失败
```bash
# 清除缓存重新安装
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### 权限问题 (macOS/Linux)
```bash
# 给脚本添加执行权限
chmod +x start.sh
```

## 📝 手动启动

如果您更喜欢手动控制，可以按以下步骤操作：

1. **安装依赖**
   ```bash
   # 前端
   npm install
   
   # 后端
   cd backend
   npm install
   ```

2. **启动后端**
   ```bash
   cd backend
   npm run dev
   ```

3. **启动前端** (新终端)
   ```bash
   npm run dev
   ```

4. **填充数据**
   ```bash
   curl -X POST http://localhost:3001/api/seed/full \
     -H "Content-Type: application/json" \
     -d '{"studentCount": 50}'
   ```

## 🎉 开始使用

选择任一启动脚本运行，等待所有服务启动完成后，打开浏览器访问 http://localhost:3000 即可开始使用University CRM系统！

---

*如有问题，请检查终端输出的错误信息或联系开发团队。*
