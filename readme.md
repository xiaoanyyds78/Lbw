<!-- 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash -->

# 乐学喵

考研备考类移动端 Web 项目（项目类别：模仿）。

- 学号：24002120602
- 姓名：柳博文
- 后端端口：8602（接口前缀 `/api/`）
- 数据库：MySQL

## 目录结构

```
frontend/            # 原生 HTML / CSS / JS 静态页面
├── index.html       # 项目导航首页（canvas 背景动画）
├── html/            # 各功能页面
├── css/             # 样式文件
├── js/              # 脚本文件
├── fonts/           # iconfont 图标文件
└── images/          # 图片资源
backend/             # Node.js + Express 接口服务
├── app.js           # 入口，托管 frontend/ 静态资源
├── routes/          # 路由
├── controllers/     # 控制器
├── models/          # 数据模型
├── config/          # 数据库连接等配置
├── .env             # 数据库凭据（不提交）
├── lbw_interface.md # 接口记录
└── lbw_database.md  # 建表与测试数据 SQL 记录
```

## 启动

```bash
cd backend
npm install
node app.js
```

浏览器访问 `http://localhost:8602/`，接口示例 `http://localhost:8602/api/health`。

## 在线预览

https://xiaoanyyds78.github.io/Lbw/
