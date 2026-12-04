// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 用户信息接口控制器
const lbwUserModel = require('../models/lbwUser.model');
const { lbwOk, lbwFail, lbwGetUserId } = require('../utils/lbwResponse');

exports.lbwGetProfile = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwProfile = await lbwUserModel.lbwGetProfile(lbwUserId);
        if (!lbwProfile) {
            return lbwFail(lbwRes, '用户不存在', 404);
        }
        lbwOk(lbwRes, lbwProfile, '获取个人资料成功');
    } catch (lbwErr) {
        console.error('获取个人资料失败：', lbwErr.message);
        lbwFail(lbwRes, '获取个人资料失败：' + lbwErr.message);
    }
};

exports.lbwSign = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwProfile = await lbwUserModel.lbwSign(lbwUserId);
        if (!lbwProfile) {
            return lbwFail(lbwRes, '用户不存在', 404);
        }
        lbwOk(lbwRes, { signDays: lbwProfile.signDays, points: lbwProfile.points }, '签到成功');
    } catch (lbwErr) {
        console.error('签到失败：', lbwErr.message);
        lbwFail(lbwRes, '签到失败：' + lbwErr.message);
    }
};
