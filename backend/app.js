// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 服务入口：托管 frontend/ 静态资源，挂载 /api 前缀接口，端口 8602
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const lbwRoutes = require('./routes/index');

const lbwApp = express();
const lbwPort = process.env.PORT || 8602;

// 课程作业：开放全部跨域访问
lbwApp.use(cors());
lbwApp.use(express.json());
lbwApp.use(express.urlencoded({ extended: true }));

// 托管前端静态资源
lbwApp.use(express.static(path.join(__dirname, '..', 'frontend')));

// 接口统一前缀 /api
lbwApp.use('/api', lbwRoutes);

// 未匹配路由统一返回 JSON
lbwApp.use((req, res) => {
    res.status(404).json({ code: 404, msg: '接口或页面不存在', data: null });
});

lbwApp.listen(lbwPort, () => {
    console.log(`乐学喵服务已启动：http://localhost:${lbwPort}`);
});

module.exports = lbwApp;
