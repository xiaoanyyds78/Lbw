// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 消息中心：分类筛选、单条已读、全部已读
(function () {
    var lbwMsgBox = document.getElementById('lbw_message_list');
    var lbwMsgTabs = document.querySelector('.lbw_msg-tabs');
    var lbwReadAllBtn = document.getElementById('lbw_msg_read_all');
    var lbwMsgType = 'all';
    var lbwTypeMap = {
        system: { icon: '🔔', cls: 'lbw_ava-1' },
        course: { icon: '📚', cls: 'lbw_ava-2' },
        interaction: { icon: '💬', cls: 'lbw_ava-3' }
    };

    function lbwRenderMessages(lbwList) {
        if (!lbwMsgBox) {
            return;
        }
        if (!lbwList.length) {
            lbwMsgBox.innerHTML = lbw_empty_html('暂无消息');
            return;
        }
        lbwMsgBox.innerHTML = lbwList.map(function (lbwItem) {
            var lbwMeta = lbwTypeMap[lbwItem.type] || lbwTypeMap.system;
            var lbwUnread = Number(lbwItem.isRead) === 0;
            return '<div class="lbw_msg-card" data-id="' + lbwItem.id + '" data-unread="' + (lbwUnread ? 1 : 0) + '">' +
                '<div class="lbw_msg-avatar ' + lbwMeta.cls + '">' + lbwMeta.icon + '</div>' +
                '<div class="lbw_msg-content">' +
                '<div class="lbw_msg-top"><span class="lbw_msg-title">' + lbw_escape(lbwItem.title) + '</span>' +
                '<span class="lbw_msg-time">' + lbw_escape(lbwItem.timeText) + '</span></div>' +
                '<div class="lbw_msg-text">' + lbw_escape(lbwItem.content) + '</div></div>' +
                (lbwUnread ? '<div class="lbw_unread-dot"></div>' : '') + '</div>';
        }).join('');
    }

    function lbwLoadMessages() {
        lbw_request('/messages?type=' + lbwMsgType)
            .then(function (lbwData) { lbwRenderMessages(lbwData.list); })
            .catch(function (lbwErr) {
                console.error('消息列表加载失败：', lbwErr.message);
                if (lbwMsgBox) {
                    lbwMsgBox.innerHTML = lbw_empty_html('消息列表加载失败');
                }
            });
    }

    lbwLoadMessages();
    lbw_bind_tabs(lbwMsgTabs, '.lbw_msg-item', function (lbwItem) {
        var lbwText = lbwItem.textContent.trim();
        lbwMsgType = lbwText === '系统通知' ? 'system' : lbwText === '课程提醒' ? 'course' : lbwText === '互动消息' ? 'interaction' : 'all';
        lbwLoadMessages();
    });

    if (lbwMsgBox) {
        lbwMsgBox.addEventListener('click', function (lbwEvent) {
            var lbwCard = lbwEvent.target.closest('.lbw_msg-card');
            if (!lbwCard || lbwCard.getAttribute('data-unread') !== '1') {
                return;
            }
            var lbwMessageId = lbwCard.getAttribute('data-id');
            lbw_request('/messages/' + lbwMessageId + '/read', { method: 'PUT' })
                .then(function () {
                    lbwCard.setAttribute('data-unread', '0');
                    var lbwDot = lbwCard.querySelector('.lbw_unread-dot');
                    if (lbwDot) {
                        lbwDot.parentNode.removeChild(lbwDot);
                    }
                    lbw_show_toast('已标记为已读');
                })
                .catch(function (lbwErr) { lbw_show_error(lbwErr); });
        });
    }

    if (lbwReadAllBtn) {
        lbwReadAllBtn.addEventListener('click', function () {
            lbw_request('/messages/read-all', { method: 'PUT' })
                .then(function () {
                    lbw_show_toast('全部消息已读');
                    lbwLoadMessages();
                })
                .catch(function (lbwErr) { lbw_show_error(lbwErr); });
        });
    }
})();
