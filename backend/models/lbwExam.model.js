// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 模考数据模型
const lbwPool = require('../config/db');

const lbwExamFields = `lbw_id AS id, lbw_title AS title, lbw_sign_count AS signCount,
    lbw_exam_time AS examTime, lbw_duration AS duration, lbw_question_count AS questionCount,
    lbw_score AS score, lbw_is_free AS isFree, lbw_is_signed AS isSigned, lbw_sort AS sort`;

exports.lbwListExams = async () => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwExamFields} FROM lbw_exams ORDER BY lbw_sort ASC`
    );
    return lbwRows;
};

exports.lbwGetExam = async (lbwExamId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwExamFields} FROM lbw_exams WHERE lbw_id = ?`,
        [lbwExamId]
    );
    return lbwRows[0] || null;
};

exports.lbwSignExam = async (lbwExamId) => {
    await lbwPool.query(
        'UPDATE lbw_exams SET lbw_is_signed = 1, lbw_sign_count = lbw_sign_count + 1 WHERE lbw_id = ? AND lbw_is_signed = 0',
        [lbwExamId]
    );
    return exports.lbwGetExam(lbwExamId);
};
