// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 路由汇总，所有路径最终以 /api 为前缀
const express = require('express');
const lbwHealthController = require('../controllers/health.controller');

const lbwRouter = express.Router();

lbwRouter.get('/health', lbwHealthController.lbwHealth);

module.exports = lbwRouter;
