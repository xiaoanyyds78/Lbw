// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 我的下载、我的证书、分销中心动态数据
(function () {
    var lbwPage = document.body.getAttribute('data-lbw-page');

    if (lbwPage === 'downloads') {
        var lbwFileBox = document.getElementById('lbw_file_list');
        var lbwSizeBox = document.getElementById('lbw_storage_size');
        var lbwStorageInner = document.getElementById('lbw_storage_inner');
        var lbwTypeTabs = document.querySelector('.lbw_type-tabs');
        var lbwClearBtn = document.getElementById('lbw_storage_clear');
        var lbwDownloadType = 'all';
        var lbwTypeMap = {
            video: { text: '视频', icon: '🎬', cls: 'lbw_icon-video' },
            doc: { text: '文档', icon: '📄', cls: 'lbw_icon-doc' },
            audio: { text: '音频', icon: '🎧', cls: 'lbw_icon-audio' }
        };

        function lbwLoadDownloads() {
            lbw_request('/downloads?type=' + lbwDownloadType)
                .then(function (lbwData) {
                    if (lbwSizeBox) {
                        lbwSizeBox.textContent = Number(lbwData.totalSizeMb).toFixed(1) + ' MB';
                    }
                    if (lbwStorageInner) {
                        var lbwPercent = Math.min(100, (Number(lbwData.totalSizeMb) / 512) * 100);
                        lbwStorageInner.style.width = lbwPercent.toFixed(1) + '%';
                    }
                    if (!lbwFileBox) {
                        return;
                    }
                    if (!lbwData.list.length) {
                        lbwFileBox.innerHTML = lbw_empty_html('暂无下载文件');
                        return;
                    }
                    lbwFileBox.innerHTML = lbwData.list.map(function (lbwItem) {
                        var lbwMeta = lbwTypeMap[lbwItem.fileType] || lbwTypeMap.video;
                        var lbwStatus = lbwItem.status === 'done'
                            ? '<div class="lbw_file-status lbw_done">已完成</div>'
                            : '<div class="lbw_file-status lbw_downloading">下载中 ' + lbwItem.progress + '%</div>';
                        return '<div class="lbw_file-item">' +
                            '<div class="lbw_file-icon ' + lbwMeta.cls + '">' + lbwMeta.icon + '</div>' +
                            '<div class="lbw_file-info">' +
                            '<div class="lbw_file-name">' + lbw_escape(lbwItem.fileName) + '</div>' +
                            '<div class="lbw_file-meta">' + lbwMeta.text + ' · ' + lbw_escape(lbwItem.sizeText) + ' · ' + lbw_format_date(lbwItem.downloadDate) + '</div>' +
                            '</div>' + lbwStatus + '</div>';
                    }).join('');
                })
                .catch(function (lbwErr) {
                    console.error('下载列表加载失败：', lbwErr.message);
                    if (lbwFileBox) {
                        lbwFileBox.innerHTML = lbw_empty_html('下载列表加载失败');
                    }
                });
        }

        lbwLoadDownloads();
        lbw_bind_tabs(lbwTypeTabs, '.lbw_type-item', function (lbwItem) {
            var lbwText = lbwItem.textContent.trim();
            lbwDownloadType = lbwText === '视频' ? 'video' : lbwText === '文档' ? 'doc' : lbwText === '音频' ? 'audio' : 'all';
            lbwLoadDownloads();
        });

        if (lbwClearBtn) {
            lbwClearBtn.addEventListener('click', function () {
                if (!window.confirm('确定清理全部已下载文件吗？清理后需重新下载。')) {
                    return;
                }
                lbw_request('/downloads', { method: 'DELETE' })
                    .then(function () {
                        lbw_show_toast('缓存已清理');
                        lbwLoadDownloads();
                    })
                    .catch(function (lbwErr) { lbw_show_error(lbwErr); });
            });
        }
    }

    if (lbwPage === 'certificates') {
        var lbwCertCount = document.getElementById('lbw_cert_count');
        var lbwCertBox = document.getElementById('lbw_cert_list');

        lbw_request('/certificates')
            .then(function (lbwData) {
                if (lbwCertCount) {
                    lbwCertCount.textContent = lbwData.count;
                }
                if (!lbwCertBox) {
                    return;
                }
                if (!lbwData.list.length) {
                    lbwCertBox.innerHTML = lbw_empty_html('暂无证书');
                    return;
                }
                lbwCertBox.innerHTML = lbwData.list.map(function (lbwItem) {
                    return '<div class="lbw_cert-card">' +
                        '<div class="lbw_cert-cover ' + lbw_escape(lbwItem.coverClass) + '">' +
                        '<div class="lbw_cert-medal">' + lbw_escape(lbwItem.coverEmoji) + '</div>' +
                        '<div class="lbw_cert-title">' + lbw_escape(lbwItem.title) + '</div></div>' +
                        '<div class="lbw_cert-info">' +
                        '<div class="lbw_cert-name">' + lbw_escape(lbwItem.name) + '</div>' +
                        '<div class="lbw_cert-date">获得日期：' + lbw_format_date(lbwItem.getDate) + '</div>' +
                        '<div class="lbw_cert-no">证书编号：' + lbw_escape(lbwItem.certNo) + '</div>' +
                        '</div></div>';
                }).join('');
            })
            .catch(function (lbwErr) {
                console.error('证书列表加载失败：', lbwErr.message);
                if (lbwCertBox) {
                    lbwCertBox.innerHTML = lbw_empty_html('证书列表加载失败');
                }
            });
    }

    if (lbwPage === 'distribution') {
        var lbwWithdrawable = document.getElementById('lbw_dist_withdrawable');
        var lbwTotalIncome = document.getElementById('lbw_dist_total');
        var lbwInviteCount = document.getElementById('lbw_dist_invite');
        var lbwOrderCount = document.getElementById('lbw_dist_order');
        var lbwWithdrawBtn = document.getElementById('lbw_dist_withdraw');
        var lbwDetailBtn = document.getElementById('lbw_dist_detail');
        var lbwRecordPanel = document.getElementById('lbw_dist_records');
        var lbwActionMap = { register: '注册奖励', order: '购课佣金', second_order: '二级佣金' };
        var lbwStatusMap = { settled: '已结算', pending: '待结算', withdrawn: '已提现' };

        function lbwLoadDistribution() {
            lbw_request('/distribution')
                .then(function (lbwData) {
                    if (lbwWithdrawable) {
                        lbwWithdrawable.textContent = lbw_format_money(lbwData.withdrawable);
                    }
                    if (lbwTotalIncome) {
                        lbwTotalIncome.textContent = lbw_format_money(lbwData.totalIncome);
                    }
                    if (lbwInviteCount) {
                        lbwInviteCount.textContent = lbwData.inviteCount;
                    }
                    if (lbwOrderCount) {
                        lbwOrderCount.textContent = lbwData.orderCount;
                    }
                    if (lbwRecordPanel) {
                        lbwRecordPanel.innerHTML = '<div class="lbw_record-title">最近收益明细</div>' +
                            (lbwData.records.length ? lbwData.records.map(function (lbwItem) {
                                return '<div class="lbw_record-item"><div>' +
                                    '<div class="lbw_record-name">' + lbw_escape(lbwItem.friendName) + ' · ' + lbw_escape(lbwActionMap[lbwItem.action] || lbwItem.action) + '</div>' +
                                    '<div class="lbw_record-time">' + lbw_format_date(lbwItem.createdAt) + '</div></div>' +
                                    '<div class="lbw_record-amount">+' + lbw_format_money(lbwItem.commission) + '元' +
                                    '<span class="lbw_record-status">' + lbw_escape(lbwStatusMap[lbwItem.status] || lbwItem.status) + '</span></div></div>';
                            }).join('') : lbw_empty_html('暂无收益明细'));
                    }
                })
                .catch(function (lbwErr) {
                    console.error('分销收益加载失败：', lbwErr.message);
                });
        }

        lbwLoadDistribution();

        if (lbwWithdrawBtn) {
            lbwWithdrawBtn.addEventListener('click', function () {
                lbw_request('/distribution/withdraw', { method: 'POST' })
                    .then(function (lbwData) {
                        lbw_show_toast('已提交提现申请 ' + lbw_format_money(lbwData.amount) + ' 元，T+1到账');
                        lbwLoadDistribution();
                    })
                    .catch(function (lbwErr) { lbw_show_error(lbwErr); });
            });
        }

        if (lbwDetailBtn) {
            lbwDetailBtn.addEventListener('click', function () {
                if (lbwRecordPanel) {
                    lbwRecordPanel.classList.toggle('lbw_show');
                }
            });
        }
    }
})();
