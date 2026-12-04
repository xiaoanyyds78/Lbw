// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 收货地址数据模型
const lbwPool = require('../config/db');

const lbwAddressFields = `lbw_id AS id, lbw_name AS name, lbw_phone AS phone,
    lbw_detail AS detail, lbw_is_default AS isDefault, lbw_created_at AS createdAt`;

exports.lbwListAddresses = async (lbwUserId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwAddressFields} FROM lbw_addresses WHERE lbw_user_id = ?
         ORDER BY lbw_is_default DESC, lbw_id ASC`,
        [lbwUserId]
    );
    return lbwRows;
};

exports.lbwGetAddress = async (lbwUserId, lbwAddressId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwAddressFields} FROM lbw_addresses WHERE lbw_id = ? AND lbw_user_id = ?`,
        [lbwAddressId, lbwUserId]
    );
    return lbwRows[0] || null;
};

exports.lbwClearDefault = async (lbwUserId) => {
    await lbwPool.query(
        'UPDATE lbw_addresses SET lbw_is_default = 0 WHERE lbw_user_id = ?',
        [lbwUserId]
    );
};

exports.lbwCreateAddress = async (lbwUserId, lbwData) => {
    if (lbwData.isDefault) {
        await exports.lbwClearDefault(lbwUserId);
    }
    const [lbwResult] = await lbwPool.query(
        `INSERT INTO lbw_addresses (lbw_user_id, lbw_name, lbw_phone, lbw_detail, lbw_is_default)
         VALUES (?, ?, ?, ?, ?)`,
        [lbwUserId, lbwData.name, lbwData.phone, lbwData.detail, lbwData.isDefault ? 1 : 0]
    );
    return exports.lbwGetAddress(lbwUserId, lbwResult.insertId);
};

exports.lbwUpdateAddress = async (lbwUserId, lbwAddressId, lbwData) => {
    if (lbwData.isDefault) {
        await exports.lbwClearDefault(lbwUserId);
    }
    await lbwPool.query(
        `UPDATE lbw_addresses SET lbw_name = ?, lbw_phone = ?, lbw_detail = ?, lbw_is_default = ?
         WHERE lbw_id = ? AND lbw_user_id = ?`,
        [lbwData.name, lbwData.phone, lbwData.detail, lbwData.isDefault ? 1 : 0, lbwAddressId, lbwUserId]
    );
    return exports.lbwGetAddress(lbwUserId, lbwAddressId);
};

exports.lbwRemoveAddress = async (lbwUserId, lbwAddressId) => {
    const lbwTarget = await exports.lbwGetAddress(lbwUserId, lbwAddressId);
    if (!lbwTarget) {
        return false;
    }
    await lbwPool.query(
        'DELETE FROM lbw_addresses WHERE lbw_id = ? AND lbw_user_id = ?',
        [lbwAddressId, lbwUserId]
    );
    if (Number(lbwTarget.isDefault) === 1) {
        const [lbwRows] = await lbwPool.query(
            'SELECT lbw_id FROM lbw_addresses WHERE lbw_user_id = ? ORDER BY lbw_id ASC LIMIT 1',
            [lbwUserId]
        );
        if (lbwRows.length > 0) {
            await exports.lbwSetDefault(lbwUserId, lbwRows[0].lbw_id);
        }
    }
    return true;
};

exports.lbwSetDefault = async (lbwUserId, lbwAddressId) => {
    await exports.lbwClearDefault(lbwUserId);
    await lbwPool.query(
        'UPDATE lbw_addresses SET lbw_is_default = 1 WHERE lbw_id = ? AND lbw_user_id = ?',
        [lbwAddressId, lbwUserId]
    );
    return exports.lbwGetAddress(lbwUserId, lbwAddressId);
};
