// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 消息中心数据模型
const lbwPool = require('../config/db');

const lbwMessageFields = `lbw_id AS id, lbw_type AS type, lbw_title AS title,
    lbw_content AS content, lbw_time_text AS timeText, lbw_is_read AS isRead,
    lbw_created_at AS createdAt`;

exports.lbwListMessages = async (lbwUserId, lbwType) => {
    let lbwSql = `SELECT ${lbwMessageFields} FROM lbw_messages WHERE lbw_user_id = ?`;
    const lbwParams = [lbwUserId];
    if (lbwType && lbwType !== 'all') {
        lbwSql += ' AND lbw_type = ?';
        lbwParams.push(lbwType);
    }
    lbwSql += ' ORDER BY lbw_created_at DESC';
    const [lbwRows] = await lbwPool.query(lbwSql, lbwParams);
    return lbwRows;
};

exports.lbwCountUnread = async (lbwUserId) => {
    const [lbwRows] = await lbwPool.query(
        'SELECT COUNT(*) AS lbwCount FROM lbw_messages WHERE lbw_user_id = ? AND lbw_is_read = 0',
        [lbwUserId]
    );
    return Number(lbwRows[0].lbwCount) || 0;
};

exports.lbwMarkRead = async (lbwUserId, lbwMessageId) => {
    const [lbwResult] = await lbwPool.query(
        'UPDATE lbw_messages SET lbw_is_read = 1 WHERE lbw_id = ? AND lbw_user_id = ?',
        [lbwMessageId, lbwUserId]
    );
    return lbwResult.affectedRows > 0;
};

exports.lbwMarkAllRead = async (lbwUserId) => {
    await lbwPool.query(
        'UPDATE lbw_messages SET lbw_is_read = 1 WHERE lbw_user_id = ? AND lbw_is_read = 0',
        [lbwUserId]
    );
    return true;
};
