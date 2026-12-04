// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 刷题、AI刷题动态数据
(function () {
    var lbwPage = document.body.getAttribute('data-lbw-page');

    if (lbwPage === 'practice') {
        var lbwTodayNum = document.getElementById('lbw_practice_today_num');
        var lbwAccuracyNum = document.getElementById('lbw_practice_accuracy_num');
        var lbwModuleBox = document.getElementById('lbw_practice_module_list');
        var lbwSubjectTabs = document.querySelector('.lbw_subject-tabs');
        var lbwModeTabs = document.querySelector('.lbw_stage-tabs');
        var lbwSubject = '逻辑';
        var lbwMode = 'stage';

        function lbwLoadModules() {
            lbw_request('/practice/modules?subject=' + encodeURIComponent(lbwSubject) + '&mode=' + lbwMode)
                .then(function (lbwData) {
                    if (!lbwModuleBox) {
                        return;
                    }
                    if (!lbwData.list.length) {
                        lbwModuleBox.innerHTML = lbw_empty_html('该学科暂无练习模块');
                        return;
                    }
                    lbwModuleBox.innerHTML = lbwData.list.map(function (lbwItem) {
                        return '<a class="lbw_list-item" href="刷题.html">' +
                            '<div class="lbw_item-left">' +
                            '<div class="lbw_item-icon">' + lbw_escape(lbwItem.icon) + '</div>' +
                            '<div class="lbw_item-content">' +
                            '<div class="lbw_item-title">' + lbw_escape(lbwItem.title) + '</div>' +
                            '<div class="lbw_item-progress">' + lbwItem.done + '/' + lbwItem.total + '</div>' +
                            '</div></div><div class="lbw_item-arrow">></div></a>';
                    }).join('');
                })
                .catch(function (lbwErr) {
                    console.error('刷题模块加载失败：', lbwErr.message);
                    if (lbwModuleBox) {
                        lbwModuleBox.innerHTML = lbw_empty_html('刷题模块加载失败');
                    }
                });
        }

        lbw_request('/profile')
            .then(function (lbwData) {
                if (lbwTodayNum) {
                    lbwTodayNum.textContent = lbwData.todayDone + '题';
                }
                if (lbwAccuracyNum) {
                    lbwAccuracyNum.textContent = lbw_format_percent(lbwData.accuracy);
                }
            })
            .catch(function (lbwErr) {
                console.error('刷题统计加载失败：', lbwErr.message);
            });

        lbwLoadModules();
        lbw_bind_tabs(lbwSubjectTabs, '.lbw_subject-item', function (lbwItem) {
            lbwSubject = lbwItem.textContent.trim();
            lbwLoadModules();
        });
        lbw_bind_tabs(lbwModeTabs, '.lbw_stage-item', function (lbwItem) {
            lbwMode = lbwItem.textContent.trim() === '专项刷题' ? 'special' : 'stage';
            lbwLoadModules();
        });
    }

    if (lbwPage === 'ai') {
        var lbwAiToday = document.getElementById('lbw_ai_today');
        var lbwAiAccuracy = document.getElementById('lbw_ai_accuracy');
        var lbwAiWrong = document.getElementById('lbw_ai_wrong');
        var lbwQuestionBox = document.getElementById('lbw_ai_question_list');

        lbw_request('/profile')
            .then(function (lbwData) {
                if (lbwAiToday) {
                    lbwAiToday.textContent = lbwData.aiTodayDone;
                }
                if (lbwAiAccuracy) {
                    lbwAiAccuracy.textContent = lbw_format_percent(lbwData.aiAccuracy);
                }
                if (lbwAiWrong) {
                    lbwAiWrong.textContent = lbwData.aiWrong;
                }
            })
            .catch(function (lbwErr) {
                console.error('AI刷题统计加载失败：', lbwErr.message);
            });

        lbw_request('/practice/questions')
            .then(function (lbwData) {
                if (!lbwQuestionBox) {
                    return;
                }
                if (!lbwData.list.length) {
                    lbwQuestionBox.innerHTML = lbw_empty_html('暂无推荐题目');
                    return;
                }
                var lbwTagMap = {
                    hard: { text: '难题', cls: 'lbw_tag-hard' },
                    mid: { text: '中等', cls: 'lbw_tag-mid' },
                    easy: { text: '基础', cls: 'lbw_tag-easy' }
                };
                lbwQuestionBox.innerHTML = lbwData.list.map(function (lbwItem) {
                    var lbwTag = lbwTagMap[lbwItem.difficulty] || lbwTagMap.mid;
                    return '<a class="lbw_question-card" href="刷题.html">' +
                        '<div class="lbw_q-tag ' + lbwTag.cls + '">' + lbwTag.text + '</div>' +
                        '<div class="lbw_q-content">' +
                        '<div class="lbw_q-subject">' + lbw_escape(lbwItem.subject) + '</div>' +
                        '<div class="lbw_q-text">' + lbw_escape(lbwItem.content) + '</div></div>' +
                        '<div class="lbw_q-arrow">›</div></a>';
                }).join('');
            })
            .catch(function (lbwErr) {
                console.error('推荐题目加载失败：', lbwErr.message);
                if (lbwQuestionBox) {
                    lbwQuestionBox.innerHTML = lbw_empty_html('推荐题目加载失败');
                }
            });
    }
})();
