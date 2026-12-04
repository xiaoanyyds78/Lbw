// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 地址管理：列表、新增、编辑、删除、设为默认
(function () {
    var lbwAddrBox = document.getElementById('lbw_address_list');
    var lbwModal = document.getElementById('lbw_addr_modal');
    var lbwPanelTitle = document.getElementById('lbw_addr_panel_title');
    var lbwNameInput = document.getElementById('lbw_addr_name');
    var lbwPhoneInput = document.getElementById('lbw_addr_phone');
    var lbwDetailInput = document.getElementById('lbw_addr_detail');
    var lbwDefaultInput = document.getElementById('lbw_addr_default');
    var lbwCancelBtn = document.getElementById('lbw_addr_cancel');
    var lbwSaveBtn = document.getElementById('lbw_addr_save');
    var lbwEditId = null;
    var lbwAddressList = [];

    function lbwRenderAddresses(lbwList) {
        if (!lbwAddrBox) {
            return;
        }
        if (!lbwList.length) {
            lbwAddrBox.innerHTML = lbw_empty_html('暂无收货地址，点击下方按钮新增');
            return;
        }
        lbwAddrBox.innerHTML = lbwList.map(function (lbwItem) {
            var lbwIsDefault = Number(lbwItem.isDefault) === 1;
            return '<div class="lbw_addr-card" data-id="' + lbwItem.id + '">' +
                '<div class="lbw_addr-row">' +
                '<span class="lbw_addr-name">' + lbw_escape(lbwItem.name) + '</span>' +
                '<span class="lbw_addr-phone">' + lbw_escape(lbw_mask_phone(lbwItem.phone)) + '</span>' +
                (lbwIsDefault ? '<span class="lbw_default-tag">默认</span>' : '') +
                '</div>' +
                '<div class="lbw_addr-detail">' + lbw_escape(lbwItem.detail) + '</div>' +
                '<div class="lbw_addr-ops">' +
                '<span class="lbw_op-btn" data-action="edit">✏️ 编辑</span>' +
                (lbwIsDefault ? '' : '<span class="lbw_op-btn lbw_op-default" data-action="default">设为默认</span>') +
                '<span class="lbw_op-btn lbw_op-danger" data-action="delete">🗑️ 删除</span>' +
                '</div></div>';
        }).join('');
    }

    function lbwLoadAddresses() {
        lbw_request('/addresses')
            .then(function (lbwData) {
                lbwAddressList = lbwData.list;
                lbwRenderAddresses(lbwAddressList);
            })
            .catch(function (lbwErr) {
                console.error('地址列表加载失败：', lbwErr.message);
                if (lbwAddrBox) {
                    lbwAddrBox.innerHTML = lbw_empty_html('地址列表加载失败');
                }
            });
    }

    function lbwOpenModal(lbwAddress) {
        if (!lbwModal) {
            return;
        }
        lbwEditId = lbwAddress ? lbwAddress.id : null;
        if (lbwPanelTitle) {
            lbwPanelTitle.textContent = lbwAddress ? '编辑收货地址' : '新增收货地址';
        }
        if (lbwNameInput) {
            lbwNameInput.value = lbwAddress ? lbwAddress.name : '';
        }
        if (lbwPhoneInput) {
            lbwPhoneInput.value = lbwAddress ? lbwAddress.phone : '';
        }
        if (lbwDetailInput) {
            lbwDetailInput.value = lbwAddress ? lbwAddress.detail : '';
        }
        if (lbwDefaultInput) {
            lbwDefaultInput.checked = lbwAddress ? Number(lbwAddress.isDefault) === 1 : false;
        }
        lbwModal.classList.add('lbw_show');
    }

    function lbwCloseModal() {
        if (lbwModal) {
            lbwModal.classList.remove('lbw_show');
        }
        lbwEditId = null;
    }

    if (lbwAddrBox) {
        lbwAddrBox.addEventListener('click', function (lbwEvent) {
            var lbwOpBtn = lbwEvent.target.closest('.lbw_op-btn');
            if (!lbwOpBtn) {
                return;
            }
            var lbwCard = lbwOpBtn.closest('.lbw_addr-card');
            var lbwAddressId = Number(lbwCard.getAttribute('data-id'));
            var lbwAddress = lbwAddressList.filter(function (lbwItem) {
                return Number(lbwItem.id) === lbwAddressId;
            })[0];
            var lbwAction = lbwOpBtn.getAttribute('data-action');

            if (lbwAction === 'edit' && lbwAddress) {
                lbwOpenModal(lbwAddress);
                return;
            }

            if (lbwAction === 'default') {
                lbw_request('/addresses/' + lbwAddressId + '/default', { method: 'PUT' })
                    .then(function () {
                        lbw_show_toast('已设为默认地址');
                        lbwLoadAddresses();
                    })
                    .catch(function (lbwErr) { lbw_show_error(lbwErr); });
                return;
            }

            if (lbwAction === 'delete') {
                if (!window.confirm('确定删除该收货地址吗？')) {
                    return;
                }
                lbw_request('/addresses/' + lbwAddressId, { method: 'DELETE' })
                    .then(function () {
                        lbw_show_toast('地址已删除');
                        lbwLoadAddresses();
                    })
                    .catch(function (lbwErr) { lbw_show_error(lbwErr); });
            }
        });
    }

    var lbwAddBtn = document.getElementById('lbw_add_address');
    if (lbwAddBtn) {
        lbwAddBtn.addEventListener('click', function () {
            lbwOpenModal(null);
        });
    }

    if (lbwCancelBtn) {
        lbwCancelBtn.addEventListener('click', lbwCloseModal);
    }

    if (lbwModal) {
        var lbwMask = lbwModal.querySelector('.lbw_addr-mask');
        if (lbwMask) {
            lbwMask.addEventListener('click', lbwCloseModal);
        }
    }

    if (lbwSaveBtn) {
        lbwSaveBtn.addEventListener('click', function () {
            var lbwData = {
                name: lbwNameInput ? lbwNameInput.value.trim() : '',
                phone: lbwPhoneInput ? lbwPhoneInput.value.trim() : '',
                detail: lbwDetailInput ? lbwDetailInput.value.trim() : '',
                isDefault: lbwDefaultInput && lbwDefaultInput.checked ? 1 : 0
            };
            if (!lbwData.name) {
                lbw_show_toast('请填写收货人姓名');
                return;
            }
            if (!/^1\d{10}$/.test(lbwData.phone)) {
                lbw_show_toast('请填写正确的11位手机号');
                return;
            }
            if (lbwData.detail.length < 5) {
                lbw_show_toast('请填写详细收货地址');
                return;
            }
            var lbwIsEdit = !!lbwEditId;
            var lbwOptions = { method: lbwIsEdit ? 'PUT' : 'POST', body: lbwData };
            var lbwPath = lbwIsEdit ? '/addresses/' + lbwEditId : '/addresses';
            lbw_request(lbwPath, lbwOptions)
                .then(function () {
                    lbwCloseModal();
                    lbw_show_toast(lbwIsEdit ? '地址修改成功' : '地址新增成功');
                    lbwLoadAddresses();
                })
                .catch(function (lbwErr) {
                    if (lbwIsEdit) {
                        console.error('修改地址失败，编号：', lbwEditId);
                    }
                    lbw_show_error(lbwErr);
                });
        });
    }

    lbwLoadAddresses();
})();
