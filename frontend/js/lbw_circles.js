// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 我的圈子：已加入与推荐圈子、加入圈子
(function () {
    var lbwJoinedBox = document.getElementById('lbw_circle_joined_list');
    var lbwRecommendBox = document.getElementById('lbw_circle_recommend_list');

    function lbwCircleHtml(lbwItem, lbwIsJoined, lbwIndex) {
        return '<div class="lbw_circle-card' + (lbwIsJoined ? '' : ' lbw_recommend') + '" data-id="' + lbwItem.id + '">' +
            '<div class="lbw_circle-avatar ' + lbw_escape(lbwItem.avatarClass) + '">' + lbw_escape(lbwItem.avatarText) + '</div>' +
            '<div class="lbw_circle-info">' +
            '<div class="lbw_circle-name">' + lbw_escape(lbwItem.name) + '</div>' +
            '<div class="lbw_circle-meta">' + lbw_escape(lbwItem.memberText) + ' · ' + lbw_escape(lbwItem.postText) + '</div></div>' +
            (lbwIsJoined
                ? (lbwIndex === 0 ? '<div class="lbw_circle-badge">热</div>' : '')
                : '<div class="lbw_join-btn" data-id="' + lbwItem.id + '">+ 加入</div>') +
            '</div>';
    }

    function lbwLoadCircles() {
        lbw_request('/circles')
            .then(function (lbwData) {
                if (lbwJoinedBox) {
                    lbwJoinedBox.innerHTML = lbwData.joined.length
                        ? lbwData.joined.map(function (lbwItem, lbwIndex) { return lbwCircleHtml(lbwItem, true, lbwIndex); }).join('')
                        : lbw_empty_html('还没有加入任何圈子');
                }
                if (lbwRecommendBox) {
                    lbwRecommendBox.innerHTML = lbwData.recommend.length
                        ? lbwData.recommend.map(function (lbwItem) { return lbwCircleHtml(lbwItem, false, 0); }).join('')
                        : lbw_empty_html('暂无推荐圈子');
                }
            })
            .catch(function (lbwErr) {
                console.error('圈子列表加载失败：', lbwErr.message);
                if (lbwJoinedBox) {
                    lbwJoinedBox.innerHTML = lbw_empty_html('圈子加载失败');
                }
                if (lbwRecommendBox) {
                    lbwRecommendBox.innerHTML = lbw_empty_html('推荐圈子加载失败');
                }
            });
    }

    function lbwHandleJoin(lbwEvent) {
        var lbwBtn = lbwEvent.target.closest('.lbw_join-btn');
        if (!lbwBtn) {
            return;
        }
        var lbwCircleId = lbwBtn.getAttribute('data-id');
        lbw_request('/circles/' + lbwCircleId + '/join', { method: 'POST' })
            .then(function (lbwData) {
                lbw_show_toast('已加入「' + lbwData.name + '」');
                lbwLoadCircles();
            })
            .catch(function (lbwErr) { lbw_show_error(lbwErr); });
    }

    if (lbwRecommendBox) {
        lbwRecommendBox.addEventListener('click', lbwHandleJoin);
    }
    if (lbwJoinedBox) {
        lbwJoinedBox.addEventListener('click', lbwHandleJoin);
    }

    lbwLoadCircles();
})();
