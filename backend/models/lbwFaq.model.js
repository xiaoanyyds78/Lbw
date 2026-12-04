// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 常见问题数据模型
const lbwPool = require('../config/db');

exports.lbwListFaqs = async () => {
    const [lbwRows] = await lbwPool.query(
        `SELECT lbw_id AS id, lbw_question AS question, lbw_answer AS answer, lbw_sort AS sort
         FROM lbw_faqs ORDER BY lbw_sort ASC`
    );
    return lbwRows;
};
