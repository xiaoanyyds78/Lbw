// 姓名：柳博文 | 学号：24002120602 | 时间：2026-12-04 | 大模型：DeepSeek-V4.1-Flash
// 图书商城：分类筛选、搜索、加入购物车
(function () {
    var lbwBookBox = document.getElementById('lbw_book_list');
    var lbwCategoryTabs = document.querySelector('.lbw_category-tabs');
    var lbwSearchInput = document.getElementById('lbw_book_search');
    var lbwCategory = 'all';
    var lbwKeyword = '';
    var lbwSearchTimer = null;

    function lbwLoadBooks() {
        var lbwPath = '/books?category=' + lbwCategory + '&keyword=' + encodeURIComponent(lbwKeyword);
        lbw_request(lbwPath)
            .then(function (lbwData) {
                if (!lbwBookBox) {
                    return;
                }
                if (!lbwData.list.length) {
                    lbwBookBox.innerHTML = lbw_empty_html('没有找到相关图书');
                    return;
                }
                lbwBookBox.innerHTML = lbwData.list.map(function (lbwItem) {
                    return '<a class="lbw_book-card" href="购书.html">' +
                        '<div class="lbw_book-cover ' + lbw_escape(lbwItem.coverClass) + '">' + lbw_cover_html(lbwItem.coverText) + '</div>' +
                        '<div class="lbw_book-info">' +
                        '<div class="lbw_book-name">' + lbw_escape(lbwItem.title) + '</div>' +
                        '<div class="lbw_book-author">' + lbw_escape(lbwItem.author) + '</div>' +
                        '<div class="lbw_book-sales">' + lbw_escape(lbwItem.salesText) + '</div>' +
                        '<div class="lbw_book-bottom">' +
                        '<span class="lbw_book-price">¥' + Number(lbwItem.price).toFixed(1) + '</span>' +
                        '<span class="lbw_buy-btn" data-id="' + lbwItem.id + '">加入购物车</span>' +
                        '</div></div></a>';
                }).join('');
            })
            .catch(function (lbwErr) {
                console.error('图书列表加载失败：', lbwErr.message);
                if (lbwBookBox) {
                    lbwBookBox.innerHTML = lbw_empty_html('图书列表加载失败');
                }
            });
    }

    lbwLoadBooks();

    lbw_bind_tabs(lbwCategoryTabs, '.lbw_cat-item', function (lbwItem) {
        var lbwText = lbwItem.textContent.trim();
        var lbwMap = { '教材': 'textbook', '真题': 'exam', '预测': 'predict', '套装': 'set' };
        lbwCategory = lbwMap[lbwText] || 'all';
        lbwLoadBooks();
    });

    if (lbwSearchInput) {
        lbwSearchInput.addEventListener('input', function () {
            clearTimeout(lbwSearchTimer);
            lbwSearchTimer = setTimeout(function () {
                lbwKeyword = lbwSearchInput.value.trim();
                lbwLoadBooks();
            }, 300);
        });
    }

    if (lbwBookBox) {
        lbwBookBox.addEventListener('click', function (lbwEvent) {
            var lbwBuyBtn = lbwEvent.target.closest('.lbw_buy-btn');
            if (!lbwBuyBtn) {
                return;
            }
            lbwEvent.preventDefault();
            var lbwBookId = lbwBuyBtn.getAttribute('data-id');
            lbw_request('/books/' + lbwBookId + '/cart', { method: 'POST' })
                .then(function (lbwData) {
                    lbw_show_toast('已加入购物车，购物车共' + lbwData.cartCount + '件');
                })
                .catch(function (lbwErr) { lbw_show_error(lbwErr); });
        });
    }
})();
