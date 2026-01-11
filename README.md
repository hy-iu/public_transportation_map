# 公交线网地图可视化系统

一个全栈公交线路网络地图可视化系统，包括前端（Next.js + TypeScript）和后端（Node.js + Express + TypeScript + Prisma）。

## 🏗️ 架构设计

### 技术栈

#### 前端
- **框架**: Next.js 14 (React 18)
- **语言**: TypeScript
- **地图**: Leaflet + React Leaflet
- **状态管理**: Zustand
- **数据请求**: TanStack Query (React Query)
- **样式**: TailwindCSS
- **图标**: Lucide React

#### 后端
- **运行时**: Node.js
- **框架**: Express
- **语言**: TypeScript
- **数据库**: PostgreSQL + PostGIS
- **ORM**: Prisma
- **验证**: Zod

### 项目结构

```
public_transportation_map/
├── frontend/                 # 前端项目
│   ├── src/
│   │   ├── app/             # Next.js App Router
│   │   │   ├── layout.tsx   # 根布局
│   │   │   ├── page.tsx     # 首页
│   │   │   └── providers.tsx # 全局Provider
│   │   ├── components/      # React组件
│   │   │   ├── Header.tsx   # 顶部导航
│   │   │   ├── Sidebar.tsx  # 侧边栏（线路列表）
│   │   │   └── MapView/     # 地图组件
│   │   ├── lib/             # 工具库
│   │   │   └── api.ts       # API客户端
│   │   ├── store/           # Zustand状态管理
│   │   │   └── mapStore.ts  # 地图状态
│   │   ├── types/           # TypeScript类型定义
│   │   └── styles/          # 全局样式
│   ├── package.json
│   ├── tsconfig.json
│   ├── next.config.js
│   └── tailwind.config.ts
│
└── backend/                  # 后端项目
    ├── src/
    │   ├── index.ts         # 应用入口
    │   ├── routes/          # 路由定义
    │   │   ├── index.ts
    │   │   ├── routeRoutes.ts
    │   │   └── stopRoutes.ts
    │   ├── controllers/     # 控制器
    │   │   ├── routeController.ts
    │   │   └── stopController.ts
    │   ├── middleware/      # 中间件
    │   │   └── errorHandler.ts
    │   ├── lib/             # 工具库
    │   │   └── prisma.ts    # Prisma客户端
    │   ├── types/           # 类型定义
    │   │   └── schemas.ts   # Zod验证模式
    │   └── scripts/         # 脚本
    │       └── seed.ts      # 数据库种子数据
    ├── prisma/
    │   └── schema.prisma    # 数据库模式
    ├── package.json
    └── tsconfig.json
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18.x
- PostgreSQL >= 14.x
- npm 或 yarn

### 1. 数据库设置

安装并启动 PostgreSQL，然后创建数据库：

```bash
# 登录 PostgreSQL
psql -U postgres

# 创建数据库
CREATE DATABASE transport_map;

# 退出
\q
```

### 2. 后端设置

```bash
# 进入后端目录
cd backend

# 安装依赖
npm install

# 复制环境变量文件
cp .env.example .env

# 编辑 .env 文件，配置数据库连接
# DATABASE_URL="postgresql://postgres:password@localhost:5432/transport_map?schema=public"

# 运行数据库迁移
npm run prisma:migrate

# 生成 Prisma 客户端
npm run prisma:generate

# 填充示例数据
npm run seed

# 启动开发服务器
npm run dev
```

后端服务将在 `http://localhost:3001` 启动

### 3. 前端设置

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 复制环境变量文件
cp .env.local.example .env.local

# 编辑 .env.local 配置API地址（默认已配置）

# 启动开发服务器
npm run dev
```

前端应用将在 `http://localhost:3000` 启动

### 4. 访问应用

打开浏览器访问 `http://localhost:3000`，即可看到公交线网地图。

## 📖 API文档

### 线路相关接口

- `GET /api/routes` - 获取所有线路
- `GET /api/routes/search?searchText=xxx` - 搜索线路
- `GET /api/routes/:id` - 获取单条线路详情
- `POST /api/routes` - 创建新线路
- `PUT /api/routes/:id` - 更新线路
- `DELETE /api/routes/:id` - 删除线路

### 站点相关接口

- `GET /api/stops` - 获取所有站点
- `GET /api/stops/:id` - 获取站点详情
- `GET /api/stops/:id/routes` - 获取途经某站点的所有线路
- `POST /api/stops` - 创建新站点
- `PUT /api/stops/:id` - 更新站点
- `DELETE /api/stops/:id` - 删除站点

### 健康检查

- `GET /health` - 服务健康状态

## 🎨 功能特性

### 前端功能

- ✅ 交互式地图显示（基于Leaflet）
- ✅ 公交线路可视化（彩色线条）
- ✅ 站点标记和信息展示
- ✅ 侧边栏线路列表
- ✅ 线路搜索和过滤
- ✅ 线路显示/隐藏切换
- ✅ 点击线路查看详情
- ✅ 响应式设计
- ✅ 实时数据更新

### 后端功能

- ✅ RESTful API设计
- ✅ 数据验证（Zod）
- ✅ 错误处理中间件
- ✅ CORS支持
- ✅ 数据库ORM（Prisma）
- ✅ 类型安全
- ✅ 种子数据脚本

## 🛠️ 开发命令

### 前端

```bash
npm run dev          # 启动开发服务器
npm run build        # 构建生产版本
npm run start        # 启动生产服务器
npm run lint         # 代码检查
npm run type-check   # 类型检查
```

### 后端

```bash
npm run dev                # 启动开发服务器（热重载）
npm run build              # 编译TypeScript
npm run start              # 启动生产服务器
npm run type-check         # 类型检查
npm run prisma:generate    # 生成Prisma客户端
npm run prisma:migrate     # 运行数据库迁移
npm run prisma:studio      # 打开Prisma Studio
npm run seed               # 填充示例数据
```

## 📊 数据模型

### BusStop (站点)
- id: 唯一标识
- name: 站点名称
- latitude: 纬度
- longitude: 经度
- description: 描述

### BusRoute (线路)
- id: 唯一标识
- routeNumber: 线路号
- routeName: 线路名称
- color: 线路颜色（十六进制）
- type: 类型（CITY/SUBURBAN/EXPRESS）
- startTime: 起始时间
- endTime: 结束时间
- frequency: 发车间隔（分钟）

### RouteStop (线路-站点关联)
- routeId: 线路ID
- stopId: 站点ID
- sequence: 顺序号

## 🔧 配置说明

### 前端环境变量 (.env.local)

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
NEXT_PUBLIC_MAP_DEFAULT_CENTER_LAT=39.9042
NEXT_PUBLIC_MAP_DEFAULT_CENTER_LNG=116.4074
NEXT_PUBLIC_MAP_DEFAULT_ZOOM=12
```

### 后端环境变量 (.env)

```env
NODE_ENV=development
PORT=3001
HOST=localhost
DATABASE_URL="postgresql://postgres:password@localhost:5432/transport_map?schema=public"
CORS_ORIGIN=http://localhost:3000
API_PREFIX=/api
```

## 📝 待扩展功能

- [ ] 用户认证和授权
- [ ] 实时公交位置追踪
- [ ] 路线规划功能
- [ ] 站点到站时间预测
- [ ] 移动端优化
- [ ] 多语言支持
- [ ] 数据导入/导出
- [ ] 统计分析面板
- [ ] WebSocket实时更新
- [ ] 地图图层切换

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！
