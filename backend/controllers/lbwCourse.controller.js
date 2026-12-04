// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 课程、章节、首页卡片接口控制器
const lbwCourseModel = require('../models/lbwCourse.model');
const { lbwOk, lbwFail } = require('../utils/lbwResponse');

const lbwCategories = ['home', 'free', 'system', 'mine'];

exports.lbwListCourses = async (lbwReq, lbwRes) => {
    try {
        const lbwCategory = lbwReq.query.category || 'home';
        if (!lbwCategories.includes(lbwCategory)) {
            return lbwFail(lbwRes, '课程分类不合法，可选值：home、free、system、mine', 400);
        }
        const lbwList = await lbwCourseModel.lbwListCourses(lbwCategory, lbwReq.query.subject);
        lbwOk(lbwRes, { list: lbwList, total: lbwList.length }, '获取课程列表成功');
    } catch (lbwErr) {
        console.error('获取课程列表失败：', lbwErr.message);
        lbwFail(lbwRes, '获取课程列表失败：' + lbwErr.message);
    }
};

exports.lbwGetChapters = async (lbwReq, lbwRes) => {
    try {
        const lbwCourseId = Number(lbwReq.params.id);
        if (!Number.isInteger(lbwCourseId) || lbwCourseId <= 0) {
            return lbwFail(lbwRes, '课程编号不合法', 400);
        }
        const lbwCourse = await lbwCourseModel.lbwGetCourse(lbwCourseId);
        if (!lbwCourse) {
            return lbwFail(lbwRes, '课程不存在', 404);
        }
        const lbwList = await lbwCourseModel.lbwListChapters(lbwCourseId, lbwReq.query.stage);
        lbwOk(lbwRes, { course: lbwCourse, list: lbwList }, '获取课程章节成功');
    } catch (lbwErr) {
        console.error('获取课程章节失败：', lbwErr.message);
        lbwFail(lbwRes, '获取课程章节失败：' + lbwErr.message);
    }
};

exports.lbwListHomeCards = async (lbwReq, lbwRes) => {
    try {
        const lbwList = await lbwCourseModel.lbwListHomeCards();
        lbwOk(lbwRes, { list: lbwList }, '获取首页卡片成功');
    } catch (lbwErr) {
        console.error('获取首页卡片失败：', lbwErr.message);
        lbwFail(lbwRes, '获取首页卡片失败：' + lbwErr.message);
    }
};
