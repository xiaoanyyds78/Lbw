// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 图书商城数据模型
const lbwPool = require('../config/db');

const lbwBookFields = `lbw_id AS id, lbw_title AS title, lbw_author AS author,
    lbw_cover_text AS coverText, lbw_cover_class AS coverClass, lbw_sales_text AS salesText,
    lbw_price AS price, lbw_origin_price AS originPrice, lbw_category AS category,
    lbw_is_hot AS isHot, lbw_sort AS sort`;

exports.lbwListBooks = async (lbwCategory, lbwKeyword) => {
    let lbwSql = `SELECT ${lbwBookFields} FROM lbw_books WHERE 1 = 1`;
    const lbwParams = [];
    if (lbwCategory && lbwCategory !== 'all') {
        lbwSql += ' AND lbw_category = ?';
        lbwParams.push(lbwCategory);
    }
    if (lbwKeyword) {
        lbwSql += ' AND (lbw_title LIKE ? OR lbw_author LIKE ?)';
        lbwParams.push('%' + lbwKeyword + '%', '%' + lbwKeyword + '%');
    }
    lbwSql += ' ORDER BY lbw_sort ASC';
    const [lbwRows] = await lbwPool.query(lbwSql, lbwParams);
    return lbwRows;
};
