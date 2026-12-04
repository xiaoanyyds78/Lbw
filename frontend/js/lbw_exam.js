// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 模考列表与报名
(function () {
    var lbwExamBox = document.getElementById('lbw_exam_list');

    function lbwRenderExams(lbwList) {
        if (!lbwExamBox) {
            return;
        }
        if (!lbwList.length) {
            lbwExamBox.innerHTML = lbw_empty_html('暂无模考');
            return;
        }
        lbwExamBox.innerHTML = lbwList.map(function (lbwItem) {
            var lbwSigned = Number(lbwItem.isSigned) === 1;
            return '<div class="lbw_exam-card">' +
                '<div class="lbw_sign-tag">' + lbwItem.signCount + '人报名</div>' +
                '<div class="lbw_exam-title">' + lbw_escape(lbwItem.title) + '</div>' +
                '<div class="lbw_exam-time">考试时间：' + lbw_escape(lbwItem.examTime) + '</div>' +
                '<div class="lbw_exam-info">答卷时长：' + lbwItem.duration + '分钟 | ' + lbwItem.questionCount + '道题 | ' + lbwItem.score + '分</div>' +
                '<div class="lbw_exam-bottom">' +
                '<span class="lbw_free-tag">' + (Number(lbwItem.isFree) === 1 ? '免费' : '付费') + '</span>' +
                '<a class="lbw_sign-btn" href="javascript:void(0)" data-id="' + lbwItem.id + '" data-signed="' + (lbwSigned ? 1 : 0) + '">' +
                (lbwSigned ? '已报名' : '立即报名') + '</a>' +
                '</div></div>';
        }).join('');
    }

    function lbwLoadExams() {
        lbw_request('/exams')
            .then(function (lbwData) { lbwRenderExams(lbwData.list); })
            .catch(function (lbwErr) {
                console.error('模考列表加载失败：', lbwErr.message);
                if (lbwExamBox) {
                    lbwExamBox.innerHTML = lbw_empty_html('模考列表加载失败');
                }
            });
    }

    if (lbwExamBox) {
        lbwExamBox.addEventListener('click', function (lbwEvent) {
            var lbwBtn = lbwEvent.target.closest('.lbw_sign-btn');
            if (!lbwBtn) {
                return;
            }
            lbwEvent.preventDefault();
            if (lbwBtn.getAttribute('data-signed') === '1') {
                lbw_show_toast('你已报名该场模考');
                return;
            }
            var lbwExamId = lbwBtn.getAttribute('data-id');
            lbw_request('/exams/' + lbwExamId + '/sign', { method: 'POST' })
                .then(function (lbwData) {
                    lbwBtn.textContent = '已报名';
                    lbwBtn.setAttribute('data-signed', '1');
                    var lbwTag = lbwBtn.closest('.lbw_exam-card').querySelector('.lbw_sign-tag');
                    if (lbwTag) {
                        lbwTag.textContent = lbwData.signCount + '人报名';
                    }
                    lbw_show_toast('报名成功，请准时参加模考');
                })
                .catch(function (lbwErr) { lbw_show_error(lbwErr); });
        });
    }

    lbwLoadExams();
})();
