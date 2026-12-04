// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 我的页面个人资料与签到
(function () {
    var lbwPhoneBox = document.getElementById('lbw_profile_phone');
    var lbwStatCourse = document.getElementById('lbw_stat_course');
    var lbwStatAppointment = document.getElementById('lbw_stat_appointment');
    var lbwStatTask = document.getElementById('lbw_stat_task');
    var lbwStatPoints = document.getElementById('lbw_stat_points');
    var lbwStatTest = document.getElementById('lbw_stat_test');
    var lbwMsgDot = document.getElementById('lbw_profile_msgdot');
    var lbwSignBtn = document.getElementById('lbw_sign_btn');

    lbw_request('/profile')
        .then(function (lbwData) {
            if (lbwPhoneBox) {
                lbwPhoneBox.textContent = lbw_mask_phone(lbwData.phone);
            }
            if (lbwStatCourse) {
                lbwStatCourse.textContent = lbwData.courseCount;
            }
            if (lbwStatAppointment) {
                lbwStatAppointment.textContent = lbwData.appointmentCount;
            }
            if (lbwStatTask) {
                lbwStatTask.textContent = lbwData.weeklyTask;
            }
            if (lbwStatPoints) {
                lbwStatPoints.textContent = lbwData.points;
            }
            if (lbwStatTest) {
                lbwStatTest.textContent = lbwData.testCount;
            }
        })
        .catch(function (lbwErr) {
            console.error('个人资料加载失败：', lbwErr.message);
        });

    lbw_request('/messages?type=all')
        .then(function (lbwData) {
            if (lbwMsgDot) {
                lbwMsgDot.style.display = lbwData.unreadCount > 0 ? '' : 'none';
            }
        })
        .catch(function (lbwErr) {
            console.error('未读消息加载失败：', lbwErr.message);
        });

    if (lbwSignBtn) {
        lbwSignBtn.addEventListener('click', function () {
            lbw_request('/profile/sign', { method: 'POST' })
                .then(function (lbwData) {
                    if (lbwStatPoints) {
                        lbwStatPoints.textContent = lbwData.points;
                    }
                    lbw_show_toast('签到成功，已连续签到' + lbwData.signDays + '天');
                })
                .catch(function (lbwErr) { lbw_show_error(lbwErr); });
        });
    }
})();
