// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 路由汇总，所有路径最终以 /api 为前缀
const express = require('express');
const lbwHealthController = require('../controllers/health.controller');
const lbwDatabaseController = require('../controllers/database.controller');
const lbwUserController = require('../controllers/lbwUser.controller');
const lbwCourseController = require('../controllers/lbwCourse.controller');
const lbwPracticeController = require('../controllers/lbwPractice.controller');
const lbwExamController = require('../controllers/lbwExam.controller');
const lbwMessageController = require('../controllers/lbwMessage.controller');
const lbwAddressController = require('../controllers/lbwAddress.controller');
const lbwAssetController = require('../controllers/lbwAsset.controller');
const lbwBookController = require('../controllers/lbwBook.controller');
const lbwCircleController = require('../controllers/lbwCircle.controller');
const lbwFaqController = require('../controllers/lbwFaq.controller');

const lbwRouter = express.Router();

// 基础服务
lbwRouter.get('/health', lbwHealthController.lbwHealth);
lbwRouter.post('/database/connect', lbwDatabaseController.lbwConnect);

// 个人资料
lbwRouter.get('/profile', lbwUserController.lbwGetProfile);
lbwRouter.post('/profile/sign', lbwUserController.lbwSign);

// 课程与首页
lbwRouter.get('/courses', lbwCourseController.lbwListCourses);
lbwRouter.get('/courses/:id/chapters', lbwCourseController.lbwGetChapters);
lbwRouter.get('/home/cards', lbwCourseController.lbwListHomeCards);

// 刷题
lbwRouter.get('/practice/modules', lbwPracticeController.lbwListModules);
lbwRouter.get('/practice/questions', lbwPracticeController.lbwListQuestions);

// 模考
lbwRouter.get('/exams', lbwExamController.lbwListExams);
lbwRouter.post('/exams/:id/sign', lbwExamController.lbwSignExam);

// 消息
lbwRouter.get('/messages', lbwMessageController.lbwListMessages);
lbwRouter.put('/messages/read-all', lbwMessageController.lbwMarkAllRead);
lbwRouter.put('/messages/:id/read', lbwMessageController.lbwMarkRead);

// 地址
lbwRouter.get('/addresses', lbwAddressController.lbwListAddresses);
lbwRouter.post('/addresses', lbwAddressController.lbwCreateAddress);
lbwRouter.put('/addresses/:id/default', lbwAddressController.lbwSetDefaultAddress);
lbwRouter.put('/addresses/:id', lbwAddressController.lbwUpdateAddress);
lbwRouter.delete('/addresses/:id', lbwAddressController.lbwRemoveAddress);

// 下载、证书、分销
lbwRouter.get('/downloads', lbwAssetController.lbwListDownloads);
lbwRouter.delete('/downloads', lbwAssetController.lbwClearDownloads);
lbwRouter.get('/certificates', lbwAssetController.lbwListCertificates);
lbwRouter.get('/distribution', lbwAssetController.lbwGetDistribution);
lbwRouter.post('/distribution/withdraw', lbwAssetController.lbwWithdraw);

// 图书商城
lbwRouter.get('/books', lbwBookController.lbwListBooks);
lbwRouter.post('/books/:id/cart', lbwBookController.lbwAddCart);

// 圈子与常见问题
lbwRouter.get('/circles', lbwCircleController.lbwListCircles);
lbwRouter.post('/circles/:id/join', lbwCircleController.lbwJoinCircle);
lbwRouter.get('/faqs', lbwFaqController.lbwListFaqs);

module.exports = lbwRouter;
