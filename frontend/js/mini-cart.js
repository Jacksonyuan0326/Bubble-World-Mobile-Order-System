// 加购后在底部导航上方短暂显示购物车，并同步数量
(function () {
    const SHOW_MS = 15000;
    let hideTimer = null;

    function readCart() {
        try {
            return JSON.parse(localStorage.getItem('cartItems') || '[]');
        } catch (error) {
            return [];
        }
    }

    function totalQty(items) {
        return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    }

    function currentLanguage() {
        if (typeof getCurrentLanguage === 'function') return getCurrentLanguage();
        return localStorage.getItem('selectedLanguage') || 'zh';
    }

    function ensurePanel() {
        let panel = document.getElementById('miniCart');
        if (panel) return panel;

        panel = document.createElement('aside');
        panel.id = 'miniCart';
        panel.className = 'mini-cart';
        panel.innerHTML = `
            <div class="mini-cart-head">
                <span class="mini-cart-title"></span>
                <span class="mini-cart-count"></span>
            </div>
            <div class="mini-cart-discount" hidden></div>
            <ul class="mini-cart-list"></ul>
            <div class="mini-cart-track"><span class="mini-cart-fill"></span></div>
        `;
        document.body.appendChild(panel);
        return panel;
    }

    function renderMiniCart(items) {
        const panel = ensurePanel();
        const zh = currentLanguage() !== 'en';
        panel.querySelector('.mini-cart-title').textContent = zh ? '购物车' : 'Cart';

        const count = panel.querySelector('.mini-cart-count');
        count.textContent = String(totalQty(items));
        count.classList.remove('bump');
        void count.offsetWidth;
        count.classList.add('bump');

        const list = panel.querySelector('.mini-cart-list');
        list.innerHTML = '';
        items.forEach(item => {
            const qty = Number(item.quantity) || 0;
            if (qty <= 0) return;
            const line = document.createElement('li');
            const name = document.createElement('span');
            name.className = 'mini-cart-name';
            name.textContent = item.name || '';
            const meta = document.createElement('span');
            meta.className = 'mini-cart-meta';
            const price = (Number(item.price) || 0) * qty;
            meta.textContent = `×${qty}  $${price.toFixed(2)}`;
            line.appendChild(name);
            line.appendChild(meta);
            list.appendChild(line);
        });
    }

    function restartTimer(panel) {
        const fill = panel.querySelector('.mini-cart-fill');
        fill.style.animation = 'none';
        void fill.offsetWidth;
        fill.style.animation = '';
        clearTimeout(hideTimer);
        hideTimer = setTimeout(() => {
            panel.classList.remove('show');
        }, SHOW_MS);
    }

    function isDrinkLine(item) {
        if (typeof getMenuItem === 'function') {
            const catalogItem = getMenuItem(item.itemId);
            if (catalogItem) return catalogItem.kind === 'DRINK';
        }
        if (typeof DRINK_MENUS !== 'undefined') {
            return DRINK_MENUS.some(group => (group.items || []).some(entry => entry.id === item.itemId));
        }
        return false;
    }

    function drinkCreditDollars(items) {
        let drinks = 0;
        items.forEach(item => {
            if (isDrinkLine(item)) drinks += Number(item.quantity) || 0;
        });
        let credit = 0;
        items.forEach(item => {
            const qty = Number(item.quantity) || 0;
            const eligible = (item.mealType === 'combo' || item.mealType === 'noodleCombo') && item.drinkChoice === 'other';
            const credited = eligible ? Math.min(qty, Math.max(0, drinks)) : 0;
            drinks -= credited;
            credit += credited * 3;
        });
        return credit;
    }

    function showDiscountNotice(amount) {
        const panel = ensurePanel();
        const note = panel.querySelector('.mini-cart-discount');
        if (!note) return;
        if (amount > 0) {
            const zh = currentLanguage() !== 'en';
            note.hidden = false;
            note.textContent = zh
                ? `其他饮料已减 $${amount.toFixed(2)}`
                : `Other drink: $${amount.toFixed(2)} off`;
        } else {
            note.hidden = true;
            note.textContent = '';
        }
    }

    function showMiniCart(items) {
        const panel = ensurePanel();
        renderMiniCart(items);
        panel.classList.add('show');
        restartTimer(panel);
    }

    function updateCartBadge() {
        const count = totalQty(readCart());
        const navBadge = document.getElementById('cartBadge');
        const detailBadge = document.getElementById('cartBadgeDetail');

        if (navBadge) {
            navBadge.textContent = String(count);
            navBadge.style.display = count > 0 ? 'flex' : 'none';
        }
        if (detailBadge) {
            detailBadge.textContent = String(count);
            detailBadge.style.display = count > 0 ? 'flex' : 'none';
        }
    }

    window.updateCartBadge = updateCartBadge;

    const originalSetItem = localStorage.setItem.bind(localStorage);
    localStorage.setItem = function (key, value) {
        const previousItems = key === 'cartItems' ? readCart() : [];
        const previous = key === 'cartItems' ? totalQty(previousItems) : 0;
        originalSetItem(key, value);
        if (key !== 'cartItems') return;

        let items = [];
        try {
            items = JSON.parse(value) || [];
        } catch (error) {
            items = [];
        }
        const next = totalQty(items);
        updateCartBadge();

        const panel = document.getElementById('miniCart');
        const saved = drinkCreditDollars(items) - drinkCreditDollars(previousItems);
        const addedDrink = items.reduce((sum, item) => sum + (isDrinkLine(item) ? Number(item.quantity) || 0 : 0), 0)
            > previousItems.reduce((sum, item) => sum + (isDrinkLine(item) ? Number(item.quantity) || 0 : 0), 0);
        if (next > previous) {
            showMiniCart(items);
            showDiscountNotice(addedDrink && saved > 0 ? saved : 0);
        } else if (panel && panel.classList.contains('show')) {
            if (next === 0) {
                panel.classList.remove('show');
                clearTimeout(hideTimer);
            } else {
                renderMiniCart(items);
            }
        }
    };

    document.addEventListener('DOMContentLoaded', updateCartBadge);
})();
