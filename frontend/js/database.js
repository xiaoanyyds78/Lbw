// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 数据库连接表单：提交用户名、密码到 /api/database/connect 并展示结果
(function () {
    'use strict';

    var lbwForm = document.getElementById('lbw_form');
    var lbwUserInput = document.getElementById('lbw_user');
    var lbwPasswordInput = document.getElementById('lbw_password');
    var lbwSubmit = document.getElementById('lbw_submit');
    var lbwStatus = document.getElementById('lbw_status');

    function lbwShowStatus(lbwIsSuccess, lbwText) {
        lbwStatus.className = 'lbw_status ' + (lbwIsSuccess ? 'lbw_success' : 'lbw_error');
        lbwStatus.textContent = lbwText;
    }

    lbwForm.addEventListener('submit', function (lbwEvent) {
        lbwEvent.preventDefault();

        var lbwUser = lbwUserInput.value.trim();
        var lbwPassword = lbwPasswordInput.value;

        if (!lbwUser) {
            lbwShowStatus(false, '请输入数据库用户名');
            console.error('数据库连接未提交：用户名为空');
            return;
        }

        lbwSubmit.disabled = true;
        lbwShowStatus(true, '正在连接数据库…');
        lbwStatus.className = 'lbw_status';

        fetch('/api/database/connect', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user: lbwUser, password: lbwPassword })
        })
            .then(function (lbwResponse) {
                return lbwResponse.json();
            })
            .then(function (lbwResult) {
                console.log('数据库连接响应：', lbwResult);

                if (lbwResult.code === 0) {
                    lbwShowStatus(
                        true,
                        '连接成功：MySQL ' + lbwResult.data.version + '（主机 ' + lbwResult.data.host + '，用户 ' + lbwResult.data.user + '）'
                    );
                } else {
                    lbwShowStatus(false, lbwResult.msg || '连接失败');
                    console.error('数据库连接失败：', lbwResult.msg);
                }
            })
            .catch(function (lbwError) {
                console.error('数据库连接请求异常：', lbwError);
                lbwShowStatus(false, '请求失败，请确认后端服务 http://localhost:8602 已启动');
            })
            .finally(function () {
                lbwSubmit.disabled = false;
            });
    });
})();
