// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 统一 JSON 响应工具：{ code, msg, data }
exports.lbwOk = (lbwRes, lbwData, lbwMsg) => {
    lbwRes.json({ code: 0, msg: lbwMsg || '操作成功', data: lbwData === undefined ? null : lbwData });
};

exports.lbwFail = (lbwRes, lbwMsg, lbwCode) => {
    lbwRes.json({ code: lbwCode || 500, msg: lbwMsg || '操作失败', data: null });
};

// 默认使用 1 号用户，课程作业暂不做登录体系
exports.lbwGetUserId = (lbwReq) => {
    const lbwValue = Number(lbwReq.query.userId || (lbwReq.body && lbwReq.body.userId) || 1);
    return Number.isInteger(lbwValue) && lbwValue > 0 ? lbwValue : 1;
};
