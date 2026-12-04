// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 前端接口请求与通用渲染工具
var lbw_api_base = window.location.protocol === 'file:' ? 'http://localhost:8602/api' : '/api';

function lbw_request(lbwPath, lbwOptions) {
    var lbwOpts = lbwOptions || {};
    var lbwConfig = { method: lbwOpts.method || 'GET', headers: {} };
    if (lbwOpts.body) {
        lbwConfig.headers['Content-Type'] = 'application/json';
        lbwConfig.body = JSON.stringify(lbwOpts.body);
    }
    var lbwUrl = lbw_api_base + lbwPath;
    return fetch(lbwUrl, lbwConfig)
        .then(function (lbwRes) {
            return lbwRes.json();
        })
        .then(function (lbwJson) {
            console.log('[乐学喵接口]', lbwConfig.method, lbwUrl, lbwJson);
            if (lbwJson.code !== 0) {
                throw new Error(lbwJson.msg || '接口请求失败');
            }
            return lbwJson.data;
        })
        .catch(function (lbwErr) {
            console.error('[乐学喵接口错误]', lbwUrl, lbwErr.message);
            throw lbwErr;
        });
}

function lbw_escape(lbwText) {
    return String(lbwText === null || lbwText === undefined ? '' : lbwText).replace(/[&<>"']/g, function (lbwChar) {
        var lbwMap = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
        return lbwMap[lbwChar];
    });
}

function lbw_cover_html(lbwText) {
    return lbw_escape(lbwText).replace(/\n/g, '<br>');
}

function lbw_mask_phone(lbwPhone) {
    return String(lbwPhone || '').replace(/^(\d{3})\d{4}(\d{4})$/, '$1****$2');
}

function lbw_format_money(lbwNum) {
    return Number(lbwNum || 0).toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function lbw_format_percent(lbwNum) {
    var lbwValue = Math.round(Number(lbwNum || 0) * 100) / 100;
    return lbwValue + '%';
}

function lbw_format_date(lbwValue) {
    if (!lbwValue) {
        return '';
    }
    var lbwText = String(lbwValue);
    return lbwText.length >= 10 ? lbwText.slice(0, 10) : lbwText;
}

function lbw_empty_html(lbwText) {
    return '<div class="lbw_empty-tip">' + lbw_escape(lbwText) + '</div>';
}

var lbw_toast_timer = null;
function lbw_show_toast(lbwMessage) {
    var lbwToast = document.getElementById('lbw_toast');
    if (!lbwToast) {
        lbwToast = document.createElement('div');
        lbwToast.id = 'lbw_toast';
        lbwToast.className = 'lbw_toast';
        document.body.appendChild(lbwToast);
    }
    lbwToast.textContent = lbwMessage;
    lbwToast.classList.add('lbw_show');
    clearTimeout(lbw_toast_timer);
    lbw_toast_timer = setTimeout(function () {
        lbwToast.classList.remove('lbw_show');
    }, 2000);
}

function lbw_show_error(lbwErr) {
    lbw_show_toast('操作失败：' + (lbwErr && lbwErr.message ? lbwErr.message : '请稍后重试'));
}

function lbw_bind_tabs(lbwContainer, lbwSelector, lbwCallback) {
    if (!lbwContainer) {
        return;
    }
    var lbwItems = Array.prototype.slice.call(lbwContainer.querySelectorAll(lbwSelector));
    lbwItems.forEach(function (lbwItem) {
        lbwItem.addEventListener('click', function () {
            lbwItems.forEach(function (lbwOther) {
                lbwOther.classList.remove('lbw_active');
            });
            lbwItem.classList.add('lbw_active');
            lbwCallback(lbwItem);
        });
    });
}
