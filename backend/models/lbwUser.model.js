// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 用户与个人数据模型
const lbwPool = require('../config/db');

const lbwProfileFields = `lbw_id AS id, lbw_name AS name, lbw_phone AS phone, lbw_avatar AS avatar,
    lbw_points AS points, lbw_sign_days AS signDays, lbw_course_count AS courseCount,
    lbw_appointment_count AS appointmentCount, lbw_weekly_task AS weeklyTask,
    lbw_test_count AS testCount, lbw_today_done AS todayDone, lbw_accuracy AS accuracy,
    lbw_wrong_count AS wrongCount, lbw_ai_today_done AS aiTodayDone,
    lbw_ai_accuracy AS aiAccuracy, lbw_ai_wrong AS aiWrong, lbw_cart_count AS cartCount`;

exports.lbwGetProfile = async (lbwUserId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwProfileFields} FROM lbw_user_profile WHERE lbw_id = ?`,
        [lbwUserId]
    );
    return lbwRows[0] || null;
};

exports.lbwSign = async (lbwUserId) => {
    await lbwPool.query(
        'UPDATE lbw_user_profile SET lbw_sign_days = lbw_sign_days + 1, lbw_points = lbw_points + 1 WHERE lbw_id = ?',
        [lbwUserId]
    );
    return exports.lbwGetProfile(lbwUserId);
};

exports.lbwAddCart = async (lbwUserId) => {
    await lbwPool.query(
        'UPDATE lbw_user_profile SET lbw_cart_count = lbw_cart_count + 1 WHERE lbw_id = ?',
        [lbwUserId]
    );
    const lbwProfile = await exports.lbwGetProfile(lbwUserId);
    return lbwProfile ? { cartCount: lbwProfile.cartCount } : { cartCount: 0 };
};
