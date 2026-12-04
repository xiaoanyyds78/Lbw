// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 收货地址接口控制器
const lbwAddressModel = require('../models/lbwAddress.model');
const { lbwOk, lbwFail, lbwGetUserId } = require('../utils/lbwResponse');

const lbwReadBody = (lbwBody) => ({
    name: String(lbwBody.name || '').trim(),
    phone: String(lbwBody.phone || '').trim(),
    detail: String(lbwBody.detail || '').trim(),
    isDefault: lbwBody.isDefault ? 1 : 0
});

const lbwValidate = (lbwData, lbwRes) => {
    if (!lbwData.name) {
        lbwFail(lbwRes, '请填写收货人姓名', 400);
        return false;
    }
    if (!/^1\d{10}$/.test(lbwData.phone)) {
        lbwFail(lbwRes, '请填写正确的11位手机号', 400);
        return false;
    }
    if (!lbwData.detail || lbwData.detail.length < 5) {
        lbwFail(lbwRes, '请填写详细收货地址（至少5个字）', 400);
        return false;
    }
    return true;
};

exports.lbwListAddresses = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwAddressModel.lbwListAddresses(lbwGetUserId(lbwReq));
        lbwOk(lbwRes, { list: lbwList, total: lbwList.length }, '获取地址列表成功');
    } catch (lbwErr) {
        console.error('获取地址列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取地址列表失败：' + lbwErr.message);
    }
};

exports.lbwCreateAddress = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwData = lbwReadBody(lbwReq.body);
        if (!lbwValidate(lbwData, lbwRes)) {
            return;
        }
        const lbwAddress = await lbwAddressModel.lbwCreateAddress(lbwUserId, lbwData);
        lbwOk(lbwRes, lbwAddress, '新增收货地址成功');
    } catch (lbwErr) {
        console.error('新增地址失败：', lbwErr.message);
        lbwFail(lbwRes, '新增地址失败：' + lbwErr.message);
    }
};

exports.lbwUpdateAddress = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwAddressId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwAddressId) || lbwAddressId <= 0) {
            return lbwFail(lbwRes, '地址编号不合法', 400);
        }
        const lbwData = lbwReadBody(lbwReq.body);
        if (!lbwValidate(lbwData, lbwRes)) {
            return;
        }
        const lbwAddress = await lbwAddressModel.lbwUpdateAddress(lbwUserId, lbwAddressId, lbwData);
        if (!lbwAddress) {
            return lbwFail(lbwRes, '地址不存在', 404);
        }
        lbwOk(lbwRes, lbwAddress, '修改收货地址成功');
    } catch (lbwErr) {
        console.error('修改地址失败：', lbwErr.message);
        lbwFail(lbwRes, '修改地址失败：' + lbwErr.message);
    }
};

exports.lbwRemoveAddress = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwAddressId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwAddressId) || lbwAddressId <= 0) {
            return lbwFail(lbwRes, '地址编号不合法', 400);
        }
        const lbwDone = await lbwAddressModel.lbwRemoveAddress(lbwUserId, lbwAddressId);
        if (!lbwDone) {
            return lbwFail(lbwRes, '地址不存在', 404);
        }
        lbwOk(lbwRes, { id: lbwAddressId }, '删除收货地址成功');
    } catch (lbwErr) {
        console.error('删除地址失败：', lbwErr.message);
        lbwFail(lbwRes, '删除地址失败：' + lbwErr.message);
    }
};

exports.lbwSetDefaultAddress = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwAddressId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwAddressId) || lbwAddressId <= 0) {
            return lbwFail(lbwRes, '地址编号不合法', 400);
        }
        const lbwAddress = await lbwAddressModel.lbwSetDefault(lbwUserId, lbwAddressId);
        if (!lbwAddress) {
            return lbwFail(lbwRes, '地址不存在', 404);
        }
        lbwOk(lbwRes, lbwAddress, '已设为默认地址');
    } catch (lbwErr) {
        console.error('设置默认地址失败：', lbwErr.message);
        lbwFail(lbwRes, '设置默认地址失败：' + lbwErr.message);
    }
};
