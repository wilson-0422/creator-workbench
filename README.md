# 创作者协作工作台

## 项目简介

创作者协作工作台（Creator Workbench）是一款面向图文/短视频创作者团队的全流程协作平台。平台涵盖从脚本策划、素材管理、分镜设计到成片归档、商单对账、项目排期等核心环节，帮助创作团队高效协同、减少沟通成本、提升内容产出质量。

## 适用场景

- 短视频/MCN 团队日常内容生产协作
- 图文自媒体团队选题策划与排期管理
- 商业合作项目（商单）全流程追踪与对账
- 跨角色（编剧、导演、剪辑、运营）协同工作
- 个人创作者多项目管理与素材归档

## 核心功能

### 1. 脚本统筹
- 脚本创建、编辑、版本管理
- 脚本状态流转（草稿 → 审核中 → 已定稿）
- 按项目归集脚本，支持关联分镜

### 2. 素材库
- 素材上传与管理（图片、视频、音频、文档）
- 按项目分类检索
- 素材描述与元信息记录

### 3. 分镜管理
- 分镜创建与场景编号
- 关联脚本与项目
- 镜头类型、时长、备注等详细字段

### 4. 成片归档
- 项目维度归档已完成作品
- 项目状态追踪（进行中 → 已完成 → 已归档）

### 5. 商单对账
- 商业订单创建与管理
- 金额、客户、到期日、状态追踪
- 对账状态流转（待确认 → 已确认 → 已结算）

### 6. 项目排期
- 项目起止日期管理
- 仪表盘总览所有项目进展
- 多维度数据统计

## 技术栈

| 层级 | 技术 |
|------|------|
| 后端框架 | Express.js (TypeScript) |
| 模板引擎 | EJS |
| 数据库 | SQLite (better-sqlite3) |
| 认证 | express-session + bcrypt |
| 文件上传 | multer |
| 运行时 | Node.js 20 + ts-node |

## 目录结构

```
repo/
├── src/
│   ├── config/          # 应用配置与数据库初始化
│   ├── controllers/     # 控制器层（处理HTTP请求）
│   ├── middleware/       # 中间件（认证等）
│   ├── models/          # 数据模型层（SQL操作）
│   ├── routes/          # 路由定义
│   ├── services/        # 业务逻辑层
│   ├── seed.ts          # 种子数据
│   └── server.ts        # 应用入口
├── views/               # EJS模板
│   ├── auth/            # 登录/注册
│   ├── projects/        # 项目管理
│   ├── scripts/         # 脚本管理
│   ├── materials/       # 素材管理
│   ├── storyboards/     # 分镜管理
│   ├── orders/          # 商单管理
│   ├── dashboard/       # 仪表盘
│   └── partials/        # 公共组件
├── public/              # 静态资源
├── package.json
├── tsconfig.json
└── README.md
```

## Docker启动方式

```bash
# 构建镜像
docker build -t creator-workbench .

# 运行容器
docker run -d \
  -p 3000:3000 \
  -p 2222:22 \
  -e SSH_PASSWORD=yourpassword \
  -e SESSION_SECRET=your-secret \
  --name creator-workbench \
  creator-workbench
```

访问 `http://localhost:3000` 即可使用。

## 本地启动方式

```bash
# 进入 repo 目录
cd repo

# 安装依赖
npm install

# 初始化数据库并插入种子数据
npx ts-node src/seed.ts

# 启动服务
npx ts-node src/server.ts
```

服务启动后访问 `http://localhost:3000`。

## 默认账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | admin123 | 管理员 |
| editor1 | editor123 | 编辑 |
| editor2 | editor456 | 编辑 |

## 可扩展方向

1. **实时协作**：集成 WebSocket，支持多人实时编辑脚本与分镜
2. **文件存储**：接入 OSS/S3 云存储，替代本地文件上传
3. **权限系统**：基于 RBAC 的细粒度权限控制
4. **数据导出**：支持脚本/商单导出为 PDF/Excel
5. **消息通知**：项目状态变更时推送邮件/钉钉/飞书通知
6. **API 开放**：提供 RESTful API 供外部系统集成
7. **数据看板**：集成 ECharts 实现可视化数据分析
8. **CI/CD 集成**：GitHub Actions 自动化测试与部署
9. **多语言支持**：国际化 i18n 框架
10. **移动端适配**：响应式布局或独立移动端应用
