// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 课程、章节、首页服务卡片数据模型
const lbwPool = require('../config/db');

const lbwCourseFields = `lbw_id AS id, lbw_category AS category, lbw_subject AS subject,
    lbw_title AS title, lbw_desc AS description, lbw_teacher AS teacher,
    lbw_cover_text AS coverText, lbw_cover_class AS coverClass, lbw_cover_sub AS coverSub,
    lbw_meta AS meta, lbw_progress AS progress, lbw_chapter_done AS chapterDone,
    lbw_chapter_total AS chapterTotal, lbw_badge AS badge, lbw_kind AS kind,
    lbw_valid_until AS validUntil, lbw_sort AS sort`;

exports.lbwListCourses = async (lbwCategory, lbwSubject) => {
    let lbwSql = `SELECT ${lbwCourseFields} FROM lbw_courses WHERE lbw_category = ?`;
    const lbwParams = [lbwCategory];
    if (lbwSubject && lbwSubject !== '全部') {
        lbwSql += ' AND lbw_subject = ?';
        lbwParams.push(lbwSubject);
    }
    lbwSql += ' ORDER BY lbw_sort ASC';
    const [lbwRows] = await lbwPool.query(lbwSql, lbwParams);
    return lbwRows;
};

exports.lbwGetCourse = async (lbwCourseId) => {
    const [lbwRows] = await lbwPool.query(
        `SELECT ${lbwCourseFields} FROM lbw_courses WHERE lbw_id = ?`,
        [lbwCourseId]
    );
    return lbwRows[0] || null;
};

exports.lbwListChapters = async (lbwCourseId, lbwStage) => {
    let lbwSql = `SELECT lbw_id AS id, lbw_course_id AS courseId, lbw_stage AS stage,
        lbw_name AS name, lbw_duration AS duration, lbw_status AS status, lbw_sort AS sort
        FROM lbw_course_chapters WHERE lbw_course_id = ?`;
    const lbwParams = [lbwCourseId];
    if (lbwStage && lbwStage !== '全部') {
        lbwSql += ' AND lbw_stage = ?';
        lbwParams.push(lbwStage);
    }
    lbwSql += ' ORDER BY lbw_sort ASC';
    const [lbwRows] = await lbwPool.query(lbwSql, lbwParams);
    return lbwRows;
};

exports.lbwListHomeCards = async () => {
    const [lbwRows] = await lbwPool.query(
        `SELECT lbw_id AS id, lbw_title AS title, lbw_num_text AS numText,
            lbw_card_class AS cardClass, lbw_link_page AS linkPage, lbw_sort AS sort
         FROM lbw_home_cards ORDER BY lbw_sort ASC`
    );
    return lbwRows;
};
