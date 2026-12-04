// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 下载、证书、分销接口控制器
const lbwAssetModel = require('../models/lbwAsset.model');
const { lbwOk, lbwFail, lbwGetUserId } = require('../utils/lbwResponse');

exports.lbwListDownloads = async (lbwReq, lbwRes) => {
    try {
        const lbwUserId = lbwGetUserId(lbwReq);
        const lbwList = await lbwAssetModel.lbwListDownloads(lbwUserId, lbwReq.query.type);
        const lbwTotalSize = await lbwAssetModel.lbwGetDownloadSize(lbwUserId);
        lbwOk(lbwRes, { list: lbwList, totalSizeMb: lbwTotalSize }, '获取下载列表成功');
    } catch (lbwErr) {
        console.error('获取下载列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取下载列表失败：' + lbwErr.message);
    }
};

exports.lbwClearDownloads = async (lbwReq, lbwRes) => {
    try {
        const lbwDeleted = await lbwAssetModel.lbwClearDownloads(lbwGetUserId(lbwReq));
        lbwOk(lbwRes, { deleted: lbwDeleted, totalSizeMb: 0 }, '缓存已清理');
    } catch (lbwErr) {
        console.error('清理缓存失败：', lbwErr.message);
        lbwFail(lbwRes, '清理缓存失败：' + lbwErr.message);
    }
};

exports.lbwListCertificates = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwAssetModel.lbwListCertificates(lbwGetUserId(lbwReq));
        lbwOk(lbwRes, { list: lbwList, count: lbwList.length }, '获取证书列表成功');
    } catch (lbwErr) {
        console.error('获取证书列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取证书列表失败：' + lbwErr.message);
    }
};

exports.lbwGetDistribution = async (lbwReq, lbwRes) => {
    try {
        const lbwData = await lbwAssetModel.lbwGetDistribution(lbwGetUserId(lbwReq));
        lbwOk(lbwRes, lbwData, '获取分销收益成功');
    } catch (lbwErr) {
        console.error('获取分销收益失败：', lbwErr.message);
        lbwFail(lbwRes, '获取分销收益失败：' + lbwErr.message);
    }
};

exports.lbwWithdraw = async (lbwReq, lbwRes) => {
    try {
        const lbwResult = await lbwAssetModel.lbwWithdraw(lbwGetUserId(lbwReq));
        if (!lbwResult.lbwSuccess) {
            return lbwFail(lbwRes, '可提现金额不足100元，暂不能提现', 400);
        }
        lbwOk(lbwRes, { amount: lbwResult.lbwAmount }, '提现申请成功，T+1到账');
    } catch (lbwErr) {
        console.error('提现失败：', lbwErr.message);
        lbwFail(lbwRes, '提现失败：' + lbwErr.message);
    }
};
