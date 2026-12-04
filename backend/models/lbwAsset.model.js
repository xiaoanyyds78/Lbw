// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 下载、证书、分销数据模型
const lbwPool = require('../config/db');

const lbwDownloadFields = `lbw_id AS id, lbw_file_name AS fileName, lbw_file_type AS fileType,
    lbw_size_text AS sizeText, lbw_size_mb AS sizeMb, lbw_download_date AS downloadDate,
    lbw_status AS status, lbw_progress AS progress`;

exports.lbwListDownloads = async (lbwUserId, lbwType) => {
    let lbwSql = `SELECT ${lbwDownloadFields} FROM lbw_downloads WHERE lbw_user_id = ?`;
    const lbwParams = [lbwUserId];
    if (lbwType && lbwType !== 'all') {
        lbwSql += ' AND lbw_file_type = ?';
        lbwParams.push(lbwType);
    }
    lbwSql += ' ORDER BY lbw_download_date DESC, lbw_id DESC';
    const [lbwRows] = await lbwPool.query(lbwSql, lbwParams);
    return lbwRows;
};

exports.lbwGetDownloadSize = async (lbwUserId) => {
    const [lbwRows] = await lbwPool.query(
        'SELECT COALESCE(SUM(lbw_size_mb), 0) AS lbwTotal FROM lbw_downloads WHERE lbw_user_id = ?',
        [lbwUserId]
    );
    return Number(lbwRows[0].lbwTotal) || 0;
};

exports.lbwClearDownloads = async (lbwUserId) => {
    const [lbwResult] = await lbwPool.query(
        'DELETE FROM lbw_downloads WHERE lbw_user_id = ?',
        [lbwUserId]
    );
    return lbwResult.affectedRows;
};

exports.lbwListCertificates = async (lbwUserId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT lbw_id AS id, lbw_title AS title, lbw_name AS name, lbw_cover_emoji AS coverEmoji,
            lbw_cover_class AS coverClass, lbw_get_date AS getDate, lbw_cert_no AS certNo,
            lbw_sort AS sort
         FROM lbw_certificates WHERE lbw_user_id = ? ORDER BY lbw_sort ASC`,
        [lbwUserId]
    );
    return lbwRows;
};

exports.lbwGetDistribution = async (lbwUserId) => {
    const [lbwStats] = await lbwPool.query(
        `SELECT COALESCE(SUM(lbw_commission), 0) AS totalIncome,
            COALESCE(SUM(CASE WHEN lbw_status = 'settled' THEN lbw_commission ELSE 0 END), 0) AS withdrawable,
            COALESCE(SUM(CASE WHEN lbw_action = 'register' THEN 1 ELSE 0 END), 0) AS inviteCount,
            COALESCE(SUM(CASE WHEN lbw_action = 'order' THEN 1 ELSE 0 END), 0) AS orderCount
         FROM lbw_distribution_records WHERE lbw_user_id = ?`,
        [lbwUserId]
    );
    const [lbwRecords] = await lbwPool.query(
        `SELECT lbw_id AS id, lbw_friend_name AS friendName, lbw_action AS action,
            lbw_amount AS amount, lbw_commission AS commission, lbw_status AS status,
            lbw_created_at AS createdAt
         FROM lbw_distribution_records WHERE lbw_user_id = ?
         ORDER BY lbw_created_at DESC LIMIT 10`,
        [lbwUserId]
    );
    const lbwRow = lbwStats[0] || {};
    return {
        totalIncome: Number(lbwRow.totalIncome) || 0,
        withdrawable: Number(lbwRow.withdrawable) || 0,
        inviteCount: Number(lbwRow.inviteCount) || 0,
        orderCount: Number(lbwRow.orderCount) || 0,
        records: lbwRecords
    };
};

exports.lbwWithdraw = async (lbwUserId) => {
    const [lbwStats] = await lbwPool.query(
        `SELECT COALESCE(SUM(lbw_commission), 0) AS lbwAmount FROM lbw_distribution_records
         WHERE lbw_user_id = ? AND lbw_status = 'settled'`,
        [lbwUserId]
    );
    const lbwAmount = Number(lbwStats[0].lbwAmount) || 0;
    if (lbwAmount < 100) {
        return { lbwAmount, lbwSuccess: false };
    }
    await lbwPool.query(
        `UPDATE lbw_distribution_records SET lbw_status = 'withdrawn'
         WHERE lbw_user_id = ? AND lbw_status = 'settled'`,
        [lbwUserId]
    );
    return { lbwAmount, lbwSuccess: true };
};
