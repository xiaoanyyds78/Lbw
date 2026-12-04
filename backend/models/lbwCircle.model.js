// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 学习圈子数据模型
const lbwPool = require('../config/db');

const lbwCircleFields = `lbw_id AS id, lbw_name AS name, lbw_avatar_text AS avatarText,
    lbw_avatar_class AS avatarClass, lbw_member_text AS memberText, lbw_post_text AS postText,
    lbw_is_joined AS isJoined, lbw_is_recommend AS isRecommend, lbw_sort AS sort`;

exports.lbwListCircles = async (lbwUserId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwCircleFields} FROM lbw_circles WHERE lbw_user_id = ? ORDER BY lbw_sort ASC`,
        [lbwUserId]
    );
    return lbwRows;
};

exports.lbwJoinCircle = async (lbwUserId, lbwCircleId) => {
    await lbwPool.query(
        'UPDATE lbw_circles SET lbw_is_joined = 1, lbw_is_recommend = 0 WHERE lbw_id = ? AND lbw_user_id = ?',
        [lbwCircleId, lbwUserId]
    );
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwCircleFields} FROM lbw_circles WHERE lbw_id = ? AND lbw_user_id = ?`,
        [lbwCircleId, lbwUserId]
    );
    return lbwRows[0] || null;
};
