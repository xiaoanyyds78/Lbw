// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 模考接口控制器
const lbwExamModel = require('../models/lbwExam.model');
const { lbwOk, lbwFail } = require('../utils/lbwResponse');

exports.lbwListExams = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwExamModel.lbwListExams();
        lbwOk(lbwRes, { list: lbwList }, '获取模考列表成功');
    } catch (lbwErr) {
        console.error('获取模考列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取模考列表失败：' + lbwErr.message);
    }
};

exports.lbwSignExam = async (lbwReq, lbwRes) => {
    try {
        const lbwExamId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwExamId) || lbwExamId <= 0) {
            return lbwFail(lbwRes, '模考编号不合法', 400);
        }
        const lbwExam = await lbwExamModel.lbwSignExam(lbwExamId);
        if (!lbwExam) {
            return lbwFail(lbwRes, '模考不存在', 404);
        }
        lbwOk(lbwRes, lbwExam, '报名成功');
    } catch (lbwErr) {
        console.error('模考报名失败：', lbwErr.message);
        lbwFail(lbwRes, '模考报名失败：' + lbwErr.message);
    }
};
