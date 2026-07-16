# Team Drawing Hub（团队图纸中心）

一个机械设计团队共享图纸的平台：任何人上传图纸，团队所有人都能第一时间看到最新版，但任何人不能修改或删除别人上传的图纸。

## 技术栈

- React + Vite 前端
- Node.js + Express API
- SQLite + Prisma
- Docker / Docker Compose

## 本地开发

```bash
npm install
cp server/.env.example server/.env
npm run prisma:generate
npm run dev
```

前端默认运行在 <http://localhost:5173>，后端 API 默认运行在 <http://localhost:4000>。

## 当前范围（PR01）

- 项目基础结构
- 前后端联调健康检查
- 登录页面框架
- 首页与左侧菜单框架
- Prisma SQLite 数据模型初稿
- Docker 基础配置
