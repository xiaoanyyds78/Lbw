// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 刷题模块与 AI 推荐题目数据模型
const lbwPool = require('../config/db');

exports.lbwListModules = async (lbwSubject, lbwMode) => {
    let lbwSql = `SELECT lbw_id AS id, lbw_subject AS subject, lbw_mode AS mode,
        lbw_title AS title, lbw_done AS done, lbw_total AS total,
        lbw_icon AS icon, lbw_sort AS sort FROM lbw_practice_modules WHERE 1 = 1`;
    const lbwParams = [];
    if (lbwSubject && lbwSubject !== '全部') {
        lbwSql += ' AND lbw_subject = ?';
        lbwParams.push(lbwSubject);
    }
    if (lbwMode && lbwMode !== 'all') {
        lbwSql += ' AND lbw_mode = ?';
        lbwParams.push(lbwMode);
    }
    lbwSql += ' ORDER BY lbw_sort ASC';
    const [lbwRows] = await lbwPool.query(lbwSql, lbwParams);
    return lbwRows;
};

exports.lbwListQuestions = async () => {
    const [lbwRows] = await lbwPool.query(
        `SELECT lbw_id AS id, lbw_subject AS subject, lbw_difficulty AS difficulty,
            lbw_content AS content, lbw_sort AS sort
         FROM lbw_questions ORDER BY lbw_sort ASC`
    );
    return lbwRows;
};
