// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 首页动态数据
(function () {
    var lbwCourseBox = document.getElementById('lbw_home_course_list');
    var lbwCardBox = document.getElementById('lbw_home_card_list');
    var lbwBadge = document.getElementById('lbw_home_badge');

    function lbwRenderCourse(lbwList) {
        if (!lbwCourseBox) {
            return;
        }
        if (!lbwList || lbwList.length === 0) {
            lbwCourseBox.innerHTML = lbw_empty_html('暂无推荐课程');
            return;
        }
        lbwCourseBox.innerHTML = lbwList.map(function (lbwItem) {
            return '<a class="lbw_course-card" href="我的课程.html">' +
                '<div class="lbw_course-cover ' + lbw_escape(lbwItem.coverClass) + '">' +
                '<div class="lbw_cover-title">' + lbw_cover_html(lbwItem.coverText) + '</div>' +
                '<div class="lbw_cover-sub">' + lbw_escape(lbwItem.coverSub) + '</div>' +
                '</div>' +
                '<div class="lbw_course-info">' +
                '<div class="lbw_course-name">' + lbw_escape(lbwItem.title) + '</div>' +
                '<div class="lbw_course-meta">' +
                '<span class="lbw_course-count">' + lbw_escape(lbwItem.meta) + '</span>' +
                '<span class="lbw_course-status">' + lbw_escape(lbwItem.badge || '查看详情') + '</span>' +
                '</div></div></a>';
        }).join('');
    }

    function lbwRenderCards(lbwList) {
        if (!lbwCardBox) {
            return;
        }
        lbwCardBox.innerHTML = lbwList.slice(0, 6).map(function (lbwItem) {
            return '<a class="lbw_service-card ' + lbw_escape(lbwItem.cardClass) + '" href="' + lbw_escape(lbwItem.linkPage) + '">' +
                '<div class="lbw_card-title">' + lbw_escape(lbwItem.title) + '</div>' +
                '<div class="lbw_card-num">' + lbw_escape(lbwItem.numText) + '</div>' +
                '</a>';
        }).join('');
    }

    lbw_request('/courses?category=home')
        .then(function (lbwData) { lbwRenderCourse(lbwData.list); })
        .catch(function (lbwErr) {
            console.error('首页推荐课程加载失败：', lbwErr.message);
            if (lbwCourseBox) {
                lbwCourseBox.innerHTML = lbw_empty_html('推荐课程加载失败');
            }
        });

    lbw_request('/home/cards')
        .then(function (lbwData) { lbwRenderCards(lbwData.list); })
        .catch(function (lbwErr) {
            console.error('首页服务卡片加载失败：', lbwErr.message);
            if (lbwCardBox) {
                lbwCardBox.innerHTML = lbw_empty_html('服务卡片加载失败');
            }
        });

    lbw_request('/messages?type=all')
        .then(function (lbwData) {
            if (!lbwBadge) {
                return;
            }
            lbwBadge.textContent = lbwData.unreadCount;
            lbwBadge.style.display = lbwData.unreadCount > 0 ? '' : 'none';
        })
        .catch(function (lbwErr) {
            console.error('未读消息数加载失败：', lbwErr.message);
        });
})();
