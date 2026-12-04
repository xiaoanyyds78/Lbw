// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 在线客服：常见问题展开与联系方式反馈
(function () {
    var lbwFaqBox = document.getElementById('lbw_faq_list');
    var lbwContactGrid = document.querySelector('.lbw_contact-grid');

    lbw_request('/faqs')
        .then(function (lbwData) {
            if (!lbwFaqBox) {
                return;
            }
            if (!lbwData.list.length) {
                lbwFaqBox.innerHTML = lbw_empty_html('暂无常见问题');
                return;
            }
            lbwFaqBox.innerHTML = lbwData.list.map(function (lbwItem) {
                return '<div class="lbw_faq-item">' +
                    '<div class="lbw_faq-head">' +
                    '<div class="lbw_faq-q">' + lbw_escape(lbwItem.question) + '</div>' +
                    '<div class="lbw_faq-arrow">›</div></div>' +
                    '<div class="lbw_faq-a">' + lbw_escape(lbwItem.answer) + '</div></div>';
            }).join('');
        })
        .catch(function (lbwErr) {
            console.error('常见问题加载失败：', lbwErr.message);
            if (lbwFaqBox) {
                lbwFaqBox.innerHTML = lbw_empty_html('常见问题加载失败');
            }
        });

    if (lbwFaqBox) {
        lbwFaqBox.addEventListener('click', function (lbwEvent) {
            var lbwItem = lbwEvent.target.closest('.lbw_faq-item');
            if (lbwItem) {
                lbwItem.classList.toggle('lbw_open');
            }
        });
    }

    if (lbwContactGrid) {
        lbwContactGrid.addEventListener('click', function (lbwEvent) {
            var lbwCard = lbwEvent.target.closest('.lbw_contact-card');
            if (!lbwCard) {
                return;
            }
            var lbwName = lbwCard.querySelector('.lbw_contact-name');
            var lbwDesc = lbwCard.querySelector('.lbw_contact-desc');
            lbw_show_toast((lbwName ? lbwName.textContent : '客服') + '：' + (lbwDesc ? lbwDesc.textContent : ''));
        });
    }
})();
