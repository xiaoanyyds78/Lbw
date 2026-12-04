// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 免费课、系统课、我的课程动态数据
(function () {
    var lbwPage = document.body.getAttribute('data-lbw-page');

    if (lbwPage === 'free') {
        var lbwFreeBox = document.getElementById('lbw_free_course_list');
        var lbwSubjectTabs = document.querySelector('.lbw_subject-tabs');

        function lbwLoadFree(lbwSubject) {
            lbw_request('/courses?category=free&subject=' + encodeURIComponent(lbwSubject))
                .then(function (lbwData) {
                    if (!lbwFreeBox) {
                        return;
                    }
                    if (!lbwData.list.length) {
                        lbwFreeBox.innerHTML = lbw_empty_html('该学科暂无免费课程');
                        return;
                    }
                    lbwFreeBox.innerHTML = lbwData.list.map(function (lbwItem) {
                        var lbwProgressText = lbwItem.chapterDone >= lbwItem.chapterTotal
                            ? '已完结 ' + lbwItem.chapterTotal + '节'
                            : '已更新' + lbwItem.chapterDone + '/' + lbwItem.chapterTotal + '节';
                        return '<a class="lbw_course-card" href="系统课.html">' +
                            '<div class="lbw_course-cover ' + lbw_escape(lbwItem.coverClass) + '">' +
                            '<span class="lbw_free-tag">免费</span>' +
                            '<div class="lbw_cover-text">' + lbw_cover_html(lbwItem.coverText) + '</div></div>' +
                            '<div class="lbw_course-info">' +
                            '<div class="lbw_course-name">' + lbw_escape(lbwItem.title) + '</div>' +
                            '<div class="lbw_course-meta">' +
                            '<span class="lbw_teacher">👨‍🏫 ' + lbw_escape(lbwItem.teacher) + '</span>' +
                            '<span class="lbw_count">' + lbw_escape(lbwItem.meta) + '</span></div>' +
                            '<div class="lbw_course-progress">' +
                            '<div class="lbw_progress-bar"><div class="lbw_progress-inner" style="width:' + Number(lbwItem.progress) + '%;"></div></div>' +
                            '<span class="lbw_progress-text">' + lbwProgressText + '</span></div>' +
                            '</div></a>';
                    }).join('');
                })
                .catch(function (lbwErr) {
                    console.error('免费课列表加载失败：', lbwErr.message);
                    if (lbwFreeBox) {
                        lbwFreeBox.innerHTML = lbw_empty_html('免费课列表加载失败');
                    }
                });
        }

        lbwLoadFree('全部');
        lbw_bind_tabs(lbwSubjectTabs, '.lbw_subject-item', function (lbwItem) {
            lbwLoadFree(lbwItem.textContent.trim());
        });
    }

    if (lbwPage === 'system') {
        var lbwSystemCourseTitle = document.getElementById('lbw_system_course_title');
        var lbwSystemCircleNum = document.getElementById('lbw_system_circle_num');
        var lbwSystemDesc = document.getElementById('lbw_system_progress_desc');
        var lbwChapterTitle = document.getElementById('lbw_system_chapter_title');
        var lbwChapterBox = document.getElementById('lbw_system_chapter_list');
        var lbwStageTabs = document.querySelector('.lbw_stage-tabs');
        var lbwSystemCourseId = 101;
        var lbwSignDays = null;

        function lbwUpdateSystemDesc(lbwCourseInfo) {
            if (!lbwSystemDesc) {
                return;
            }
            var lbwText = lbwCourseInfo
                ? '已学' + lbwCourseInfo.chapterDone + '/' + lbwCourseInfo.chapterTotal + '节'
                : lbwSystemDesc.textContent.split(' · ')[0];
            if (lbwSignDays !== null) {
                lbwText += ' · 连续打卡' + lbwSignDays + '天';
            }
            lbwSystemDesc.textContent = lbwText;
        }

        function lbwRenderChapters(lbwList, lbwStage) {
            if (!lbwChapterBox) {
                return;
            }
            if (!lbwList.length) {
                lbwChapterBox.innerHTML = lbw_empty_html('该阶段暂无章节');
                return;
            }
            lbwChapterBox.innerHTML = lbwList.map(function (lbwItem) {
                var lbwClass = 'lbw_locked';
                var lbwIcon = '🔒';
                var lbwMeta = '时长：' + lbwItem.duration + '分钟 · 未解锁';
                var lbwStatus = '<div class="lbw_ch-status lbw_status-locked">待解锁</div>';
                if (lbwItem.status === 'done') {
                    lbwClass = 'lbw_done';
                    lbwIcon = '✓';
                    lbwMeta = '时长：' + lbwItem.duration + '分钟 · 已学完';
                    lbwStatus = '<div class="lbw_ch-status lbw_status-done">已完成</div>';
                } else if (lbwItem.status === 'current') {
                    lbwClass = 'lbw_current';
                    lbwIcon = '▶';
                    lbwMeta = '时长：' + lbwItem.duration + '分钟 · 学习中';
                    lbwStatus = '<div class="lbw_ch-status lbw_status-current">学习中</div>';
                }
                return '<div class="lbw_chapter-item ' + lbwClass + '">' +
                    '<div class="lbw_ch-icon">' + lbwIcon + '</div>' +
                    '<div class="lbw_ch-info">' +
                    '<div class="lbw_ch-name">' + lbw_escape(lbwItem.name) + '</div>' +
                    '<div class="lbw_ch-meta">' + lbw_escape(lbwMeta) + '</div></div>' +
                    lbwStatus + '</div>';
            }).join('');
            if (lbwChapterTitle) {
                lbwChapterTitle.textContent = '逻辑写作 · ' + lbwStage;
            }
        }

        function lbwLoadChapters(lbwStage) {
            lbw_request('/courses/' + lbwSystemCourseId + '/chapters?stage=' + encodeURIComponent(lbwStage))
                .then(function (lbwData) {
                    if (lbwSystemCourseTitle) {
                        lbwSystemCourseTitle.textContent = lbwData.course.title;
                    }
                    if (lbwSystemCircleNum) {
                        lbwSystemCircleNum.textContent = lbwData.course.progress + '%';
                    }
                    lbwUpdateSystemDesc(lbwData.course);
                    lbwRenderChapters(lbwData.list, lbwStage);
                })
                .catch(function (lbwErr) {
                    console.error('系统课章节加载失败：', lbwErr.message);
                    if (lbwChapterBox) {
                        lbwChapterBox.innerHTML = lbw_empty_html('章节加载失败');
                    }
                });
        }

        lbw_request('/profile')
            .then(function (lbwData) {
                lbwSignDays = lbwData.signDays;
                lbwUpdateSystemDesc(null);
            })
            .catch(function (lbwErr) {
                console.error('学习总览加载失败：', lbwErr.message);
            });

        lbwLoadChapters('基础阶段');
        lbw_bind_tabs(lbwStageTabs, '.lbw_stage-item', function (lbwItem) {
            lbwLoadChapters(lbwItem.textContent.trim());
        });
    }

    if (lbwPage === 'mycourse') {
        var lbwMineBox = document.getElementById('lbw_my_course_list');
        var lbwTopTabs = document.querySelector('.lbw_top-tab');
        var lbwMineAll = [];

        function lbwRenderMine(lbwKind) {
            if (!lbwMineBox) {
                return;
            }
            var lbwList = lbwMineAll.filter(function (lbwItem) {
                return lbwKind === 'class' ? lbwItem.kind === 'class' : lbwItem.kind !== 'class';
            });
            if (!lbwList.length) {
                lbwMineBox.innerHTML = lbw_empty_html('暂无课程');
                return;
            }
            lbwMineBox.innerHTML = lbwList.map(function (lbwItem) {
                return '<a class="lbw_course-card" href="我的课程.html">' +
                    '<div class="lbw_course-cover ' + lbw_escape(lbwItem.coverClass) + '">' +
                    (lbwItem.badge ? '<span class="lbw_cover-tag">' + lbw_escape(lbwItem.badge) + '</span>' : '') +
                    '<div class="lbw_cover-main">' + lbw_cover_html(lbwItem.coverText) + '</div>' +
                    '<div class="lbw_cover-sub">' + lbw_escape(lbwItem.coverSub) + '</div></div>' +
                    '<div class="lbw_course-content">' +
                    '<div class="lbw_course-title">' + lbw_escape(lbwItem.title) + '</div>' +
                    '<div class="lbw_course-desc">' + lbw_escape(lbwItem.meta) + '</div>' +
                    '<div class="lbw_progress-box">' +
                    '<span class="lbw_progress-text">已学习</span>' +
                    '<div class="lbw_progress-bar"><div class="lbw_progress-inner" style="width:' + Number(lbwItem.progress) + '%;"></div></div>' +
                    '<span class="lbw_progress-num">' + Number(lbwItem.progress) + '%</span>' +
                    '<span class="lbw_comment-btn">写评价</span>' +
                    '</div></div></a>';
            }).join('');
        }

        lbw_request('/courses?category=mine')
            .then(function (lbwData) {
                lbwMineAll = lbwData.list;
                lbwRenderMine('class');
            })
            .catch(function (lbwErr) {
                console.error('我的课程加载失败：', lbwErr.message);
                if (lbwMineBox) {
                    lbwMineBox.innerHTML = lbw_empty_html('课程加载失败');
                }
            });

        lbw_bind_tabs(lbwTopTabs, '.lbw_tab-item', function (lbwItem) {
            lbwRenderMine(lbwItem.textContent.trim() === '班级课' ? 'class' : 'normal');
        });
    }
})();
