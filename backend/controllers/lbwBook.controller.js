// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 图书商城接口控制器
const lbwBookModel = require('../models/lbwBook.model');
const lbwUserModel = require('../models/lbwUser.model');
const { lbwOk, lbwFail, lbwGetUserId } = require('../utils/lbwResponse');

exports.lbwListBooks = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwBookModel.lbwListBooks(lbwReq.query.category, lbwReq.query.keyword);
        lbwOk(lbwRes, { list: lbwList, total: lbwList.length }, '获取图书列表成功');
    } catch (lbwErr) {
        console.error('获取图书列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取图书列表失败：' + lbwErr.message);
    }
};

exports.lbwAddCart = async (lbwReq, lbwRes) => {
    try {
        const lbwBookId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwBookId) || lbwBookId <= 0) {
            return lbwFail(lbwRes, '图书编号不合法', 400);
        }
        const lbwData = await lbwUserModel.lbwAddCart(lbwGetUserId(lbwReq));
        lbwOk(lbwRes, { id: lbwBookId, cartCount: lbwData.cartCount }, '已加入购物车');
    } catch (lbwErr) {
        console.error('加入购物车失败：', lbwErr.message);
        lbwFail(lbwRes, '加入购物车失败：' + lbwErr.message);
    }
};
