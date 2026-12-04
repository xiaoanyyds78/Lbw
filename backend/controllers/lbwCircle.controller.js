// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 学习圈子接口控制器
const lbwCircleModel = require('../models/lbwCircle.model');
const { lbwOk, lbwFail, lbwGetUserId } = require('../utils/lbwResponse');

exports.lbwListCircles = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwCircleModel.lbwListCircles(lbwGetUserId(lbwReq));
        lbwOk(lbwRes, {
            joined: lbwList.filter((lbwItem) => Number(lbwItem.isJoined) === 1),
            recommend: lbwList.filter((lbwItem) => Number(lbwItem.isJoined) === 0),
            total: lbwList.length
        }, '获取圈子列表成功');
    } catch (lbwErr) {
        console.error('获取圈子列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取圈子列表失败：' + lbwErr.message);
    }
};

exports.lbwJoinCircle = async (lbwReq, lbwRes) => {
    try {
        const lbwCircleId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwCircleId) || lbwCircleId <= 0) {
            return lbwFail(lbwRes, '圈子编号不合法', 400);
        }
        const lbwCircle = await lbwCircleModel.lbwJoinCircle(lbwGetUserId(lbwReq), lbwCircleId);
        if (!lbwCircle) {
            return lbwFail(lbwRes, '圈子不存在', 404);
        }
        lbwOk(lbwRes, lbwCircle, '加入圈子成功');
    } catch (lbwErr) {
        console.error('加入圈子失败：', lbwErr.message);
        lbwFail(lbwRes, '加入圈子失败：' + lbwErr.message);
    }
};
