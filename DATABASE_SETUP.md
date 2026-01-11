# 公交线网地图 - 数据库设置指南

## PostgreSQL 安装

### macOS

```bash
# 使用 Homebrew 安装
brew install postgresql@14

# 启动 PostgreSQL 服务
brew services start postgresql@14
```

### Windows

1. 下载 PostgreSQL 安装程序：https://www.postgresql.org/download/windows/
2. 运行安装程序，按提示完成安装
3. 记住设置的密码

### Linux (Ubuntu/Debian)

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

## 数据库初始化

### 1. 创建数据库

```bash
# 登录 PostgreSQL
psql -U postgres

# 在 psql 命令行中执行
CREATE DATABASE transport_map;
\q
```

### 2. 配置后端环境变量

编辑 `backend/.env` 文件：

```env
DATABASE_URL="postgresql://postgres:你的密码@localhost:5432/transport_map?schema=public"
```

### 3. 运行数据库迁移

```bash
cd backend

# 生成 Prisma 客户端
npm run prisma:generate

# 运行迁移
npm run prisma:migrate

# 填充示例数据
npm run seed
```

## 数据库管理

### Prisma Studio

Prisma 提供了图形化的数据库管理工具：

```bash
cd backend
npm run prisma:studio
```

访问 `http://localhost:5555` 即可查看和编辑数据库内容。

### 常用命令

```bash
# 重置数据库（清空所有数据）
npx prisma migrate reset

# 查看数据库状态
npx prisma migrate status

# 生成新的迁移
npx prisma migrate dev --name your_migration_name
```

## 故障排除

### 连接失败

1. 确保 PostgreSQL 服务正在运行
2. 检查端口 5432 是否被占用
3. 验证用户名和密码是否正确

### 权限问题

```bash
# macOS/Linux
sudo -u postgres psql

# 创建新用户并授权
CREATE USER your_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE transport_map TO your_user;
```
