// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 刷题模块与推荐题目接口控制器
const lbwPracticeModel = require('../models/lbwPractice.model');
const { lbwOk, lbwFail } = require('../utils/lbwResponse');

exports.lbwListModules = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwPracticeModel.lbwListModules(lbwReq.query.subject, lbwReq.query.mode);
        lbwOk(lbwRes, { list: lbwList, total: lbwList.length }, '获取刷题模块成功');
    } catch (lbwErr) {
        console.error('获取刷题模块失败：', lbwErr.message);
        lbwFail(lbwRes, '获取刷题模块失败：' + lbwErr.message);
    }
};

exports.lbwListQuestions = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwPracticeModel.lbwListQuestions();
        lbwOk(lbwRes, { list: lbwList }, '获取推荐题目成功');
    } catch (lbwErr) {
        console.error('获取推荐题目失败：', lbwErr.message);
        lbwFail(lbwRes, '获取推荐题目失败：' + lbwErr.message);
    }
};
