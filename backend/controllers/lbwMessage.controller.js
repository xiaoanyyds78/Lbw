// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 消息中心接口控制器
const lbwMessageModel = require('../models/lbwMessage.model');
const { lbwOk, lbwFail, lbwGetUserId } = require('../utils/lbwResponse');

exports.lbwListMessages = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwList = await lbwMessageModel.lbwListMessages(lbwUserId, lbwReq.query.type);
        const lbwUnreadCount = await lbwMessageModel.lbwCountUnread(lbwUserId);
        lbwOk(lbwRes, { list: lbwList, unreadCount: lbwUnreadCount }, '获取消息列表成功');
    } catch (lbwErr) {
        console.error('获取消息列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取消息列表失败：' + lbwErr.message);
    }
};

exports.lbwMarkRead = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwMessageId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwMessageId) || lbwMessageId <= 0) {
            return lbwFail(lbwRes, '消息编号不合法', 400);
        }
        const lbwDone = await lbwMessageModel.lbwMarkRead(lbwUserId, lbwMessageId);
        if (!lbwDone) {
            return lbwFail(lbwRes, '消息不存在', 404);
        }
        const lbwUnreadCount = await lbwMessageModel.lbwCountUnread(lbwUserId);
        lbwOk(lbwRes, { id: lbwMessageId, unreadCount: lbwUnreadCount }, '消息已读');
    } catch (lbwErr) {
        console.error('标记消息已读失败：', lbwErr.message);
        lbwFail(lbwRes, '标记消息已读失败：' + lbwErr.message);
    }
};

exports.lbwMarkAllRead = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        await lbwMessageModel.lbwMarkAllRead(lbwUserId);
        lbwOk(lbwRes, { unreadCount: 0 }, '全部消息已读');
    } catch (lbwErr) {
        console.error('全部已读失败：', lbwErr.message);
        lbwFail(lbwRes, '全部已读失败：' + lbwErr.message);
    }
};
