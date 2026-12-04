// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 常见问题接口控制器
const lbwFaqModel = require('../models/lbwFaq.model');
const { lbwOk, lbwFail } = require('../utils/lbwResponse');

exports.lbwListFaqs = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwFaqModel.lbwListFaqs();
        lbwOk(lbwRes, { list: lbwList }, '获取常见问题成功');
    } catch (lbwErr) {
        console.error('获取常见问题失败：', lbwErr.message);
        lbwFail(lbwRes, '获取常见问题失败：' + lbwErr.message);
    }
};
