const TAX_RATE = 0.05;
const REMEMBER_SHOW_MS = 15000;
let orderPlaced = false;
let justRemembered = false;
let rememberToastTimer = null;
const rememberToastSeen = new Set();

const cartText = {
    zh: {
        title: '购物车',
        table: '桌号',
        subtotal: '商品合计',
        tax: '税 5%',
        payment: '应付',
        checkout: '结账',
        empty: '购物车是空的',
        placed: '订单已提交',
        home: '主页',
        cart: '购物车',
        profile: '个人主页',
        needTable: '请先填写桌号',
        remember: '记住我的本次订单',
        rememberNote: '常点同一份时，下次可以直接加入购物车',
        remembered: '已记住本次订单',
        reuse: '加入购物车',
        ignore: '忽略'
    },
    en: {
        title: 'Cart',
        table: 'Table Number',
        subtotal: 'Total Item',
        tax: 'Tax : 5%',
        payment: 'Total payment',
        checkout: 'Checkout',
        empty: 'Your cart is empty',
        placed: 'Order placed',
        home: 'Home',
        cart: 'Cart',
        profile: 'Profile',
        needTable: 'Enter a table number',
        remember: 'Remember this order',
        rememberNote: 'Save it if you often order the same dishes',
        remembered: 'Saved order',
        reuse: 'Add to cart',
        ignore: 'Dismiss'
    }
};

const optionLabels = {
    zh: {
        base: { juice: '果汁', milkTea: '奶茶', blackTea: '红茶', greenTea: '绿茶', slushMilk: '冰沙加奶', slushPlain: '冰沙不加奶' },
        ice: { noIce: '去冰', lightIce: '微冰', halfIce: '半冰', lessIce: '少冰', regularIce: '正常冰', hot: '热饮', warm: '温热' },
        sugar: { noSugar: '无糖', lightSugar: '微糖', halfSugar: '半糖', lessSugar: '少糖', regularSugar: '正常糖' },
        topping: { pearl: '珍珠', coconutJelly: '椰果', grassJelly: '仙草', pudding: '布丁', taroBall: '芋圆', redBean: '红豆', aloe: '芦荟' },
        spicy: { noSpicy: '不辣', mild: '微辣', medium: '中辣', hot: '重辣', extraHot: '特辣' },
        meal: { rice: '加白饭', combo: '套餐（小菜+饭+饮料）', noodleCombo: '汤面套餐（汤面+饮料）' },
        service: { dineIn: '堂食', takeout: '外带' },
        drink: { none: '不要饮料', blackTea: '红茶', greenTea: '绿茶', other: '其他饮料' },
        request: { noOnion: '不要葱', noCilantro: '不要香菜', noSpicyRequest: '不要辣', lessOilSalt: '少油少盐' }
    },
    en: {
        base: { juice: 'Juice', milkTea: 'Milk Tea', blackTea: 'Black Tea', greenTea: 'Green Tea', slushMilk: 'Slush + Milk', slushPlain: 'Slush' },
        ice: { noIce: 'No Ice', lightIce: 'Light Ice', halfIce: 'Half Ice', lessIce: 'Less Ice', regularIce: 'Regular Ice', hot: 'Hot', warm: 'Warm' },
        sugar: { noSugar: 'No Sugar', lightSugar: 'Light Sugar', halfSugar: 'Half Sugar', lessSugar: 'Less Sugar', regularSugar: 'Regular Sugar' },
        topping: { pearl: 'Pearl', coconutJelly: 'Coconut Jelly', grassJelly: 'Grass Jelly', pudding: 'Pudding', taroBall: 'Taro Ball', redBean: 'Red Bean', aloe: 'Aloe' },
        spicy: { noSpicy: 'No Spicy', mild: 'Mild', medium: 'Medium', hot: 'Hot', extraHot: 'Extra Hot' },
        meal: { rice: 'Add Rice', combo: 'Combo (Sides + Rice + Drink)', noodleCombo: 'Noodle Combo (Soup + Drink)' },
        service: { dineIn: 'Dine in', takeout: 'Takeout' },
        drink: { none: 'No Drink', blackTea: 'Black Tea', greenTea: 'Green Tea', other: 'Other Drink' },
        request: { noOnion: 'No Onion', noCilantro: 'No Cilantro', noSpicyRequest: 'No Spicy', lessOilSalt: 'Less Oil & Salt' }
    }
};

function getCurrentLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'zh';
}

function texts() {
    return cartText[getCurrentLanguage()] || cartText.zh;
}

function readCart() {
    return JSON.parse(localStorage.getItem('cartItems') || '[]');
}

function writeCart(items) {
    localStorage.setItem('cartItems', JSON.stringify(items));
}

function money(amount) {
    return `$${Number(amount || 0).toFixed(2)}`;
}

function label(group, key) {
    const lang = getCurrentLanguage();
    const map = (optionLabels[lang] || optionLabels.zh)[group] || {};
    return map[key] || '';
}

function formatQty(quantity) {
    const rounded = Math.round(Number(quantity) * 2) / 2;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function itemName(item) {
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(item.itemId) : null;
    if (catalogItem && typeof menuItemName === 'function') return menuItemName(catalogItem, getCurrentLanguage());
    return item.name || '';
}

function toppingLineCost(qty) {
    const amount = Math.round((Number(qty) || 0) * 2) / 2;
    const whole = Math.floor(amount + 1e-9);
    const half = amount - whole >= 0.5 ? 1 : 0;
    return whole * 0.75 + half * 0.4;
}

function isCatalogDrink(item) {
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(item.itemId) : null;
    return !!(catalogItem && catalogItem.kind === 'DRINK');
}

function otherDrinkCreditUnits(items) {
    let drinks = 0;
    items.forEach(item => {
        if (isCatalogDrink(item)) drinks += Number(item.quantity) || 0;
    });
    return items.map(item => {
        const qty = Number(item.quantity) || 0;
        const eligible = (item.mealType === 'combo' || item.mealType === 'noodleCombo') && item.drinkChoice === 'other';
        const credited = eligible ? Math.min(qty, Math.max(0, drinks)) : 0;
        drinks -= credited;
        return credited;
    });
}

function orderSubtotal(items) {
    const credits = otherDrinkCreditUnits(items);
    return items.reduce((sum, item, index) => {
        return sum + (Number(item.price) || 0) * (Number(item.quantity) || 0) - credits[index] * 3;
    }, 0);
}

function itemOptions(item, drinkCredit) {
    const options = [];
    const push = (group, key, price) => {
        const text = label(group, key);
        if (text) options.push({ text, price: price || 0 });
    };
    if (item.fruitBase) {
        const extra = item.fruitBase === 'slushMilk' || item.fruitBase === 'slushPlain' ? 1 : 0;
        push('base', item.fruitBase, extra);
    }
    if (item.iceLevel) push('ice', item.iceLevel, 0);
    if (item.sugarLevel) push('sugar', item.sugarLevel, 0);
    if (item.spicyLevel) push('spicy', item.spicyLevel, 0);
    const mealPrices = { rice: 2.5, combo: 6.5, noodleCombo: 6.5 };
    if (item.mealType && mealPrices[item.mealType]) push('meal', item.mealType, mealPrices[item.mealType]);
    if (item.serviceType) push('service', item.serviceType, 0);
    if ((item.mealType === 'combo' || item.mealType === 'noodleCombo') && item.drinkChoice) {
        const drinkName = label('drink', item.drinkChoice);
        if (item.drinkChoice === 'other') {
            options.push({ text: drinkName, price: drinkCredit ? -Math.abs(drinkCredit) : 0 });
        } else if (drinkName) {
            options.push({ text: drinkName, price: 0 });
        }
    }
    (item.requests || []).forEach(key => push('request', key, 0));
    Object.keys(item.toppingQty || {}).forEach(key => {
        const qty = Number(item.toppingQty[key]) || 0;
        if (qty <= 0) return;
        const name = label('topping', key) || key;
        options.push({
            text: qty === 1 ? name : `${name} x${formatQty(qty)}`,
            price: toppingLineCost(qty)
        });
    });
    return options;
}

function unitBase(item, options) {
    if (item.basePrice != null && item.basePrice !== '') return Number(item.basePrice);
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(item.itemId) : null;
    if (catalogItem) return Number(catalogItem.price);
    const extra = options.reduce((sum, option) => sum + option.price, 0);
    return Math.max(0, (Number(item.price) || 0) - extra);
}

function itemImage(item) {
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(item.itemId) : null;
    const src = (catalogItem && catalogItem.imageUrl) || item.image || '';
    if (!src || /^https?:/i.test(src) || src.startsWith('data:')) return src;
    const marker = src.indexOf('resources/');
    return marker >= 0 ? `../${src.slice(marker)}` : src;
}

function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    const count = readCart().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'block' : 'none';
}

function renderCart() {
    const lang = getCurrentLanguage();
    const copy = texts();
    document.getElementById('cartTitle').textContent = copy.title;
    document.getElementById('tableLabel').textContent = copy.table;
    document.getElementById('subtotalLabel').textContent = copy.subtotal;
    document.getElementById('taxLabel').textContent = copy.tax;
    document.getElementById('paymentLabel').textContent = copy.payment;
    document.getElementById('checkoutBtn').textContent = copy.checkout;
    document.getElementById('nav-home').textContent = copy.home;
    document.getElementById('nav-cart').textContent = copy.cart;
    document.getElementById('nav-profile').textContent = copy.profile;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';

    const list = document.getElementById('cartList');
    const summary = document.getElementById('cartSummary');
    const items = readCart();
    const drinkCredits = otherDrinkCreditUnits(items);
    list.replaceChildren();

    if (orderPlaced) {
        const done = document.createElement('div');
        done.className = 'cart-done';
        done.textContent = copy.placed;
        list.appendChild(done);
    } else if (!items.length) {
        const empty = document.createElement('div');
        empty.className = 'cart-empty';
        empty.textContent = copy.empty;
        list.appendChild(empty);
    } else {
        items.forEach((item, index) => {
            const card = document.createElement('article');
            card.className = 'cart-card';

            const image = document.createElement('img');
            image.className = 'cart-thumb';
            image.alt = '';
            const src = itemImage(item);
            if (src) image.src = src;

            const creditDollars = drinkCredits[index] * 3;
            const options = itemOptions(item, creditDollars);
            const quantity = Number(item.quantity) || 0;
            const lineTotal = (Number(item.price) || 0) * quantity - creditDollars;
            const hasCharge = options.some(option => option.price > 0);

            const identity = document.createElement('div');
            identity.className = 'cart-identity';
            const name = document.createElement('h2');
            name.textContent = itemName(item);
            const base = document.createElement('div');
            base.className = 'cart-base-price';
            base.textContent = money(hasCharge ? unitBase(item, options) : (Number(item.price) || 0));
            identity.append(name, base);

            const optionList = document.createElement('ul');
            optionList.className = 'cart-options';
            options.forEach(option => {
                const row = document.createElement('li');
                const optionName = document.createElement('span');
                optionName.textContent = option.text;
                row.append(optionName);
                if (option.price) {
                    const optionPrice = document.createElement('span');
                    optionPrice.className = 'cart-option-price';
                    optionPrice.textContent = option.price > 0 ? `+${money(option.price)}` : `-${money(Math.abs(option.price))}`;
                    row.append(optionPrice);
                }
                optionList.append(row);
            });

            const stepper = document.createElement('div');
            stepper.className = 'cart-stepper';
            const minus = document.createElement('button');
            minus.type = 'button';
            minus.textContent = '−';
            minus.onclick = () => changeQuantity(index, -1);
            const count = document.createElement('span');
            count.textContent = String(quantity || 1);
            const plus = document.createElement('button');
            plus.type = 'button';
            plus.textContent = '+';
            plus.onclick = () => changeQuantity(index, 1);
            stepper.append(minus, count, plus);

            const price = document.createElement('div');
            price.className = 'cart-price';
            price.textContent = money(lineTotal);
            const actions = document.createElement('div');
            actions.className = 'cart-actions';
            actions.append(stepper, price);
            card.append(image, identity, optionList, actions);
            list.appendChild(card);
        });
    }

    renderRemember(list, copy);

    const subtotal = orderSubtotal(items);
    const tax = Math.round(subtotal * TAX_RATE * 100) / 100;
    const payment = Math.round((subtotal + tax) * 100) / 100;
    document.getElementById('subtotalValue').textContent = money(subtotal);
    document.getElementById('taxValue').textContent = money(tax);
    document.getElementById('paymentValue').textContent = money(payment);
    const checkout = document.getElementById('checkoutBtn');
    checkout.disabled = !items.length;
    summary.hidden = orderPlaced;
    updateCartBadge();
}

function lastPlacedItems() {
    const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
    const last = orders[orders.length - 1];
    return last && Array.isArray(last.items) ? last.items : [];
}

function readRemembered() {
    try {
        const saved = JSON.parse(localStorage.getItem('rememberedOrder') || 'null');
        return Array.isArray(saved) ? saved : [];
    } catch (error) {
        return [];
    }
}

function lineKey(item) {
    const copy = JSON.parse(JSON.stringify(item));
    delete copy.quantity;
    return JSON.stringify(copy);
}

function orderSignature(items) {
    return lineKey({ items });
}

function renderRemember(list, copy) {
    const latest = lastPlacedItems();
    const saved = readRemembered();
    const latestKey = orderSignature(latest);
    const same = latest.length && saved.length && latestKey === orderSignature(saved);
    const promptIgnored = localStorage.getItem('rememberPromptIgnored') === latestKey;

    if (latest.length && !same && !promptIgnored) {
        const card = document.createElement('section');
        card.className = 'cart-remember';
        const actions = document.createElement('div');
        actions.className = 'cart-remember-actions';
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cart-remember-btn';
        button.textContent = copy.remember;
        button.onclick = rememberLastOrder;
        const ignore = document.createElement('button');
        ignore.type = 'button';
        ignore.className = 'cart-remember-ignore';
        ignore.textContent = '×';
        ignore.setAttribute('aria-label', copy.ignore);
        ignore.onclick = () => {
            localStorage.setItem('rememberPromptIgnored', latestKey);
            renderCart();
        };
        actions.append(button, ignore);
        const note = document.createElement('p');
        note.className = 'cart-remember-note';
        note.textContent = copy.rememberNote;
        card.append(actions, note);
        list.appendChild(card);
    }

    if (saved.length) showRememberToast(saved, copy, justRemembered);
    else hideRememberToast();
}

function showRememberToast(saved, copy, force) {
    const key = orderSignature(saved);
    if (!force && localStorage.getItem('reusePromptIgnored') === key) return;
    if (!force && rememberToastSeen.has(key)) return;
    rememberToastSeen.add(key);

    let toast = document.getElementById('rememberToast');
    if (!toast) {
        toast = document.createElement('aside');
        toast.id = 'rememberToast';
        toast.className = 'remember-toast';
        document.body.appendChild(toast);
    }
    toast.replaceChildren();

    const title = document.createElement('p');
    title.className = 'remember-toast-title';
    title.textContent = copy.remembered;
    const items = document.createElement('ul');
    saved.forEach(item => {
        const row = document.createElement('li');
        row.textContent = `${itemName(item)} ×${item.quantity || 1}`;
        items.appendChild(row);
    });
    const actions = document.createElement('div');
    actions.className = 'remember-toast-actions';
    const reuse = document.createElement('button');
    reuse.type = 'button';
    reuse.className = 'remember-toast-add';
    reuse.textContent = copy.reuse;
    reuse.onclick = () => {
        hideRememberToast();
        reuseRemembered();
    };
    const ignore = document.createElement('button');
    ignore.type = 'button';
    ignore.className = 'remember-toast-ignore';
    ignore.textContent = '×';
    ignore.setAttribute('aria-label', copy.ignore);
    ignore.onclick = () => {
        localStorage.setItem('reusePromptIgnored', key);
        hideRememberToast();
    };
    actions.append(reuse, ignore);
    const track = document.createElement('div');
    track.className = 'remember-toast-track';
    const fill = document.createElement('span');
    fill.className = 'remember-toast-fill';
    track.appendChild(fill);
    toast.append(title, items, actions, track);

    toast.classList.remove('show');
    fill.style.animation = 'none';
    void toast.offsetWidth;
    toast.classList.add('show');
    fill.style.animation = '';
    clearTimeout(rememberToastTimer);
    rememberToastTimer = setTimeout(hideRememberToast, REMEMBER_SHOW_MS);
}

function hideRememberToast() {
    clearTimeout(rememberToastTimer);
    rememberToastTimer = null;
    const toast = document.getElementById('rememberToast');
    if (toast) toast.classList.remove('show');
}

function rememberLastOrder() {
    const latest = lastPlacedItems();
    if (!latest.length) return;
    localStorage.setItem('rememberedOrder', JSON.stringify(latest));
    localStorage.removeItem('reusePromptIgnored');
    rememberToastSeen.delete(orderSignature(latest));
    justRemembered = true;
    renderCart();
    justRemembered = false;
}

function reuseRemembered() {
    const saved = readRemembered();
    if (!saved.length) return;
    const cart = readCart();
    saved.forEach(source => {
        const copy = JSON.parse(JSON.stringify(source));
        const index = cart.findIndex(item => lineKey(item) === lineKey(copy));
        if (index >= 0) {
            cart[index].quantity = (Number(cart[index].quantity) || 0) + (Number(copy.quantity) || 1);
        } else {
            cart.push(copy);
        }
    });
    writeCart(cart);
    renderCart();
}

function changeQuantity(index, delta) {
    const items = readCart();
    const item = items[index];
    if (!item) return;
    const next = (Number(item.quantity) || 0) + delta;
    if (next <= 0) items.splice(index, 1);
    else item.quantity = next;
    writeCart(items);
    renderCart();
}

function checkout() {
    const items = readCart();
    if (!items.length) return;
    const input = document.getElementById('tableNumber');
    const table = input.value.trim();
    if (!table) {
        input.classList.add('missing');
        input.focus();
        return;
    }
    localStorage.setItem('tableNumber', table);
    window.location.href = `checkout.html?lang=${getCurrentLanguage()}`;
}

function goBack() {
    if (document.referrer) {
        history.back();
        return;
    }
    window.location.href = `menu.html?lang=${getCurrentLanguage()}`;
}

function navigateTo(page) {
    const lang = getCurrentLanguage();
    if (page === 'home') {
        window.location.href = `menu.html?lang=${lang}`;
    } else if (page === 'profile') {
        window.location.href = `profile.html?lang=${lang}`;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const input = document.getElementById('tableNumber');
    if (!input) return;
    input.value = localStorage.getItem('tableNumber') || '';
    input.addEventListener('input', () => {
        input.value = input.value.replace(/\D/g, '').slice(0, 4);
        input.classList.remove('missing');
        localStorage.setItem('tableNumber', input.value);
    });
    renderCart();
});
