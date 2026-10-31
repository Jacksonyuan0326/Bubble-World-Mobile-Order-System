// 商品详情页面功能

// 语言翻译
const detailTranslations = {
    zh: {
        title: "商品详情",
        ingredients: "成分",
        description: "描述",
        ice: "冰量",
        sugar: "糖度",
        fruitBase: "类别",
        juice: "果汁",
        milkTeaBase: "奶茶",
        blackTea: "红茶",
        greenTea: "绿茶",
        slushMilk: "冰沙加奶",
        slushPlain: "冰沙不加奶",
        topping: "加料",
        addToCart: "添加到购物车",
        // 成分
        chocolate: "巧克力",
        whippedCream: "雪顶",
        coconut: "椰子",
        coffee: "咖啡",
        // 冰量选项
        noIce: "去冰",
        lightIce: "微冰",
        halfIce: "半冰",
        lessIce: "少冰",
        regularIce: "正常冰",
        hot: "热饮",
        warm: "温热",
        // 糖度选项
        noSugar: "无糖",
        lightSugar: "微糖",
        halfSugar: "半糖",
        lessSugar: "少糖",
        regularSugar: "正常糖",
        // 加料
        noTopping: "不加料",
        pearl: "珍珠",
        coconutJelly: "椰果",
        grassJelly: "仙草",
        pudding: "布丁",
        taroBall: "芋圆",
        redBean: "红豆",
        aloe: "芦荟"
    },
    en: {
        title: "Product Detail",
        ingredients: "Ingredients",
        description: "Description",
        ice: "Ice Level",
        sugar: "Sugar Level",
        fruitBase: "Base",
        juice: "Juice",
        milkTeaBase: "Milk Tea",
        blackTea: "Black Tea",
        greenTea: "Green Tea",
        slushMilk: "Slush + Milk",
        slushPlain: "Slush",
        topping: "Topping",
        addToCart: "Add to Cart",
        // 成分
        chocolate: "Chocolate",
        whippedCream: "Whipped Cream",
        coconut: "Coconut",
        coffee: "Coffee",
        // 冰量选项
        noIce: "No Ice",
        lightIce: "Light Ice",
        halfIce: "Half Ice",
        lessIce: "Less Ice",
        regularIce: "Regular Ice",
        hot: "Hot",
        warm: "Warm",
        // 糖度选项
        noSugar: "No Sugar",
        lightSugar: "Light Sugar",
        halfSugar: "Half Sugar",
        lessSugar: "Less Sugar",
        regularSugar: "Regular Sugar",
        // toppings
        noTopping: "None",
        pearl: "Pearl",
        coconutJelly: "Coconut Jelly",
        grassJelly: "Grass Jelly",
        pudding: "Pudding",
        taroBall: "Taro Ball",
        redBean: "Red Bean",
        aloe: "Aloe"
    }
};

// 商品数据
let currentItem = {
    id: '',
    name: '',
    description: '',
    price: 5.50,
    image: '../../resources/ItemImages/Drinks/Oreo Marshmello.png',
    ingredients: ['chocolate', 'whippedCream', 'coconut'],
    iceLevel: '',
    sugarLevel: '',
    fruitBase: '',
    toppings: [],
    toppingQty: {}
};

const TOPPING_PRICE = 0.75;
const TOPPING_HALF_PRICE = 0.4;
const SLUSH_EXTRA = 1;

// 获取当前语言
function getCurrentLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'zh';
}

// 更新页面文本
function updatePageTexts() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    
    // 更新标题
    const title = document.getElementById('detail-title');
    if (title) title.textContent = texts.title;
    
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(currentItem.itemId) : null;

    const name = document.getElementById('detailName');
    if (name) {
        name.textContent = catalogItem ? menuItemName(catalogItem, lang) : '';
    }

    const description = document.getElementById('detailDescription');
    if (description) {
        description.textContent = catalogItem ? menuItemDescription(catalogItem, lang) : '';
    }

    const image = document.getElementById('detailImage');
    if (image && catalogItem) {
        image.src = catalogItem.imageUrl || '../../resources/ItemImages/Drinks/Oreo Marshmello.png';
        image.alt = menuItemName(catalogItem, lang);
    }

    if (catalogItem) currentItem.basePrice = Number(catalogItem.price);
    updateDisplayedPrice();

    const ingredientsTitle = document.getElementById('ingredients-title');

    if (catalogItem && catalogItem.kind === 'FOOD') {
        ['ice-title', 'iceGrid', 'sugar-title', 'sugarGrid', 'topping-title', 'toppingGrid'].forEach(id => {
            const element = document.getElementById(id);
            if (element) element.style.display = 'none';
        });
    }

    const addButton = document.querySelector('.add-to-cart-main-btn');
    if (addButton && catalogItem && !catalogItem.available) {
        addButton.disabled = true;
    }
    
    // 更新章节标题
    const descriptionTitle = document.getElementById('description-title');
    const fruitBaseTitle = document.getElementById('fruit-base-title');
    const iceTitle = document.getElementById('ice-title');
    const sugarTitle = document.getElementById('sugar-title');
    const toppingTitle = document.getElementById('topping-title');
    const addText = document.getElementById('addText');
    
    if (ingredientsTitle) ingredientsTitle.textContent = texts.ingredients;
    if (descriptionTitle) descriptionTitle.textContent = texts.description;
    if (fruitBaseTitle) fruitBaseTitle.textContent = texts.fruitBase;
    if (iceTitle) iceTitle.textContent = texts.ice;
    if (sugarTitle) sugarTitle.textContent = texts.sugar;
    if (toppingTitle) toppingTitle.textContent = texts.topping;
    if (addText) addText.textContent = ` - ${texts.addToCart}`;
}

// 生成成分按钮
function generateIngredients() {
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(currentItem.itemId) : null;
    if (typeof renderItemFacts === 'function') renderItemFacts(catalogItem);
}

function isFruityDrink(catalogItem) {
    return !!(catalogItem && catalogItem.groupId === 'fruity');
}

function isSlushBase() {
    return currentItem.fruitBase === 'slushMilk' || currentItem.fruitBase === 'slushPlain';
}

function fruitBaseExtra() {
    return isSlushBase() ? SLUSH_EXTRA : 0;
}

function setIceOptionsEnabled(enabled) {
    const grid = document.getElementById('iceGrid');
    if (!grid) return;
    grid.classList.toggle('is-disabled', !enabled);
    grid.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = !enabled;
        if (!enabled) btn.classList.remove('selected');
    });
    if (!enabled) currentItem.iceLevel = '';
}

function generateFruitBaseOptions() {
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(currentItem.itemId) : null;
    const section = document.getElementById('fruit-base-section');
    const grid = document.getElementById('fruitBaseGrid');
    const show = isFruityDrink(catalogItem);
    if (section) section.style.display = show ? '' : 'none';
    if (!show || !grid) {
        currentItem.fruitBase = '';
        return;
    }

    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const options = [
        { key: 'juice', value: 'juice' },
        { key: 'milkTeaBase', value: 'milkTea' },
        { key: 'blackTea', value: 'blackTea' },
        { key: 'greenTea', value: 'greenTea' },
        { key: 'slushMilk', value: 'slushMilk', extra: true },
        { key: 'slushPlain', value: 'slushPlain', extra: true }
    ];

    grid.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.type = 'button';
        btn.dataset.value = opt.value;
        btn.innerHTML = opt.extra
            ? `${texts[opt.key]}<span class="option-extra">+$1</span>`
            : texts[opt.key];
        btn.onclick = () => selectOption('fruitBase', opt.value);
        grid.appendChild(btn);
    });
}

// 生成冰量选项
function generateIceOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('iceGrid');
    
    if (!grid) return;
    
    const options = [
        { key: 'noIce', value: 'noIce' },
        { key: 'lightIce', value: 'lightIce' },
        { key: 'halfIce', value: 'halfIce' },
        { key: 'lessIce', value: 'lessIce' },
        { key: 'regularIce', value: 'regularIce' },
        { key: 'hot', value: 'hot' },
        { key: 'warm', value: 'warm' }
    ];
    
    grid.innerHTML = '';
    
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.textContent = texts[opt.key];
        btn.onclick = () => selectOption('ice', opt.value);
        grid.appendChild(btn);
    });
}

// 生成糖度选项
function generateSugarOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('sugarGrid');
    
    if (!grid) return;
    
    const options = [
        { key: 'noSugar', value: 'noSugar' },
        { key: 'lightSugar', value: 'lightSugar' },
        { key: 'halfSugar', value: 'halfSugar' },
        { key: 'lessSugar', value: 'lessSugar' },
        { key: 'regularSugar', value: 'regularSugar' }
    ];
    
    grid.innerHTML = '';
    
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.textContent = texts[opt.key];
        btn.onclick = () => selectOption('sugar', opt.value);
        grid.appendChild(btn);
    });
}

function normalizeToppingQty(raw) {
    const text = String(raw).trim().replace(',', '.');
    if (!text) return 0;
    const amount = Number(text);
    if (!Number.isFinite(amount) || amount <= 0) return 0;
    return Math.min(20, Math.round(amount * 2) / 2);
}

function formatToppingQty(quantity) {
    const rounded = Math.round(Number(quantity) * 2) / 2;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function toppingLineCost(qty) {
    const amount = Math.round((Number(qty) || 0) * 2) / 2;
    const whole = Math.floor(amount + 1e-9);
    const half = amount - whole >= 0.5 ? 1 : 0;
    return whole * TOPPING_PRICE + half * TOPPING_HALF_PRICE;
}

function toppingCostTotal() {
    return Object.values(currentItem.toppingQty || {}).reduce((sum, qty) => sum + toppingLineCost(qty), 0);
}

function toppingSignature(qty) {
    return Object.keys(qty || {})
        .filter(key => qty[key] > 0)
        .sort()
        .map(key => `${key}:${formatToppingQty(qty[key])}`)
        .join(',');
}

function syncToppingKeys() {
    currentItem.toppings = Object.keys(currentItem.toppingQty || {}).filter(key => currentItem.toppingQty[key] > 0);
}

function updateDisplayedPrice() {
    const priceText = document.getElementById('priceText');
    if (!priceText) return;
    const base = Number(currentItem.basePrice || currentItem.price || 0);
    const total = base + toppingCostTotal() + fruitBaseExtra();
    priceText.textContent = `$${total.toFixed(2)}`;
}

function generateToppingOptions() {
    const lang = getCurrentLanguage();
    const grid = document.getElementById('toppingGrid');
    if (!grid) return;

    const options = [
        { value: 'pearl', zh: '珍珠', en: 'Pearl', descZh: 'Q弹黑糖珍珠', descEn: 'Chewy brown sugar pearls', icon: '<circle cx="22" cy="26" r="8" fill="#3b2416"/><circle cx="38" cy="22" r="7" fill="#2a1810"/><circle cx="42" cy="38" r="8" fill="#4a2c1a"/><circle cx="24" cy="42" r="7" fill="#5c3a24"/><circle cx="32" cy="32" r="6.5" fill="#1c120c"/>' },
        { value: 'coconutJelly', zh: '椰果', en: 'Coconut Jelly', descZh: '清甜椰果粒', descEn: 'Sweet coconut jelly', icon: '<rect x="12" y="16" width="18" height="15" rx="3" fill="#f7f3ea" stroke="#d9cdb8" stroke-width="1.5"/><rect x="30" y="22" width="18" height="15" rx="3" fill="#fffdf8" stroke="#e4d8c6" stroke-width="1.5"/><rect x="20" y="34" width="18" height="15" rx="3" fill="#efe4d0" stroke="#d2c3aa" stroke-width="1.5"/>' },
        { value: 'grassJelly', zh: '仙草', en: 'Grass Jelly', descZh: '清凉仙草冻', descEn: 'Cool grass jelly', icon: '<rect x="12" y="16" width="18" height="15" rx="3" fill="#1c3328"/><rect x="30" y="22" width="18" height="15" rx="3" fill="#2a4638"/><rect x="20" y="34" width="18" height="15" rx="3" fill="#14261e"/>' },
        { value: 'pudding', zh: '布丁', en: 'Pudding', descZh: '滑嫩布丁', descEn: 'Soft pudding', icon: '<path d="M16 30c0-9 7-15 16-15s16 6 16 15v14H16V30z" fill="#f3c56a"/><ellipse cx="32" cy="30" rx="16" ry="5" fill="#f8d48a"/><ellipse cx="32" cy="44" rx="16" ry="5" fill="#c9843a"/><path d="M22 24c2 3 6 4 10 3" fill="none" stroke="#fff6df" stroke-width="1.5"/>' },
        { value: 'taroBall', zh: '芋圆', en: 'Taro Ball', descZh: '软糯芋圆', descEn: 'Soft taro balls', icon: '<circle cx="24" cy="28" r="9" fill="#8b6bb5"/><circle cx="40" cy="26" r="8" fill="#c9a6e0"/><circle cx="34" cy="42" r="9" fill="#6a4d96"/>' },
        { value: 'redBean', zh: '红豆', en: 'Red Bean', descZh: '绵密红豆', descEn: 'Sweet red beans', icon: '<ellipse cx="22" cy="28" rx="6" ry="8" fill="#a33b32" transform="rotate(-20 22 28)"/><ellipse cx="34" cy="24" rx="5.5" ry="7.5" fill="#7a241e" transform="rotate(18 34 24)"/><ellipse cx="42" cy="36" rx="6" ry="8" fill="#c45a4a" transform="rotate(-12 42 36)"/><ellipse cx="28" cy="40" rx="6" ry="8" fill="#8e2f28" transform="rotate(24 28 40)"/>' },
        { value: 'aloe', zh: '芦荟', en: 'Aloe', descZh: '清爽芦荟', descEn: 'Refreshing aloe', icon: '<rect x="14" y="18" width="16" height="12" rx="3" fill="#c8efd4" stroke="#7dba8e" stroke-width="1.5" transform="rotate(-8 22 24)"/><rect x="30" y="24" width="16" height="12" rx="3" fill="#e7f8ea" stroke="#8fc99c" stroke-width="1.5" transform="rotate(10 38 30)"/><rect x="20" y="36" width="16" height="12" rx="3" fill="#b7e4c4" stroke="#6eae80" stroke-width="1.5"/>' }
    ];

    grid.innerHTML = '';
    options.forEach(opt => {
        const name = lang === 'zh' ? opt.zh : opt.en;
        const description = lang === 'zh' ? opt.descZh : opt.descEn;
        const card = document.createElement('div');
        card.className = 'item-card';
        card.dataset.value = opt.value;
        card.innerHTML = `
            <div class="item-image-container">
                <svg class="topping-mark" viewBox="0 0 64 64" aria-hidden="true">${opt.icon}</svg>
            </div>
            <div class="item-info">
                <h3 class="item-name">${name}</h3>
                <p class="item-description">${description}</p>
                <div class="item-footer">
                    <span class="item-price">$${TOPPING_PRICE.toFixed(2)}</span>
                    <button class="add-to-cart-btn" id="topping-btn-${opt.value}" type="button" onclick="event.stopPropagation(); changeToppingQty('${opt.value}', 1)">
                        <span class="plus-icon">+</span>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
    options.forEach(opt => updateToppingButton(opt.value));
}

function changeToppingQty(value, delta) {
    const current = (currentItem.toppingQty && currentItem.toppingQty[value]) || 0;
    applyToppingQty(value, current + delta, true);
}

function applyToppingQty(value, raw, rebuild) {
    if (!currentItem.toppingQty) currentItem.toppingQty = {};
    const next = normalizeToppingQty(raw);
    if (next === 0) delete currentItem.toppingQty[value];
    else currentItem.toppingQty[value] = next;
    syncToppingKeys();
    updateToppingPriceLabel(value);
    updateDisplayedPrice();
    if (rebuild) updateToppingButton(value);
    else {
        const card = document.querySelector(`#toppingGrid .item-card[data-value="${value}"]`);
        if (card) card.classList.toggle('selected', next > 0);
    }
}

function updateToppingPriceLabel(value) {
    const card = document.querySelector(`#toppingGrid .item-card[data-value="${value}"]`);
    const price = card && card.querySelector('.item-price');
    if (!price) return;
    const qty = (currentItem.toppingQty && currentItem.toppingQty[value]) || 0;
    const amount = qty > 0 ? toppingLineCost(qty) : TOPPING_PRICE;
    price.textContent = `$${amount.toFixed(2)}`;
}

function updateToppingButton(value) {
    let control = document.getElementById(`topping-btn-${value}`);
    const card = document.querySelector(`#toppingGrid .item-card[data-value="${value}"]`);
    if (!control) return;
    const quantity = (currentItem.toppingQty && currentItem.toppingQty[value]) || 0;
    if (card) card.classList.toggle('selected', quantity > 0);
    updateToppingPriceLabel(value);
    if (quantity === 0) {
        if (control.tagName !== 'BUTTON') {
            const button = document.createElement('button');
            button.type = 'button';
            button.id = control.id;
            control.replaceWith(button);
            control = button;
        }
        control.innerHTML = '<span class="plus-icon">+</span>';
        control.className = 'add-to-cart-btn';
        control.onclick = (event) => {
            event.stopPropagation();
            changeToppingQty(value, 1);
        };
        return;
    }
    if (control.tagName === 'BUTTON') {
        const group = document.createElement('div');
        group.id = control.id;
        control.replaceWith(group);
        control = group;
    }
    control.className = 'quantity-btn';
    control.innerHTML = `
        <span class="quantity-control minus">-</span>
        <input class="topping-qty-input" type="text" inputmode="decimal" value="${formatToppingQty(quantity)}" aria-label="份数">
        <span class="quantity-control plus">+</span>
    `;
    control.querySelector('.minus').onclick = (event) => {
        event.stopPropagation();
        changeToppingQty(value, -1);
    };
    control.querySelector('.plus').onclick = (event) => {
        event.stopPropagation();
        changeToppingQty(value, 1);
    };
    const input = control.querySelector('.topping-qty-input');
    input.addEventListener('click', (event) => event.stopPropagation());
    input.addEventListener('input', () => {
        const text = input.value.trim().replace(',', '.');
        if (!/^\d+(?:\.0|\.5)?$/.test(text)) return;
        const next = normalizeToppingQty(text);
        if (next === 0) return;
        applyToppingQty(value, next, false);
    });
    input.addEventListener('blur', () => applyToppingQty(value, input.value, true));
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            input.blur();
        }
    });
}

// 选择选项（冰量/糖度/加料）
function selectOption(type, value) {
    if (type === 'ice') {
        if (isSlushBase()) return;
        currentItem.iceLevel = value;
        // 更新按钮状态
        document.querySelectorAll('#iceGrid .option-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.value === value) {
                btn.classList.add('selected');
            }
        });
    } else if (type === 'sugar') {
        currentItem.sugarLevel = value;
        // 更新按钮状态
        document.querySelectorAll('#sugarGrid .option-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.value === value) {
                btn.classList.add('selected');
            }
        });
    } else if (type === 'fruitBase') {
        currentItem.fruitBase = value;
        document.querySelectorAll('#fruitBaseGrid .option-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.value === value) {
                btn.classList.add('selected');
            }
        });
        updateDisplayedPrice();
        if (isSlushBase()) {
            setIceOptionsEnabled(false);
        } else {
            setIceOptionsEnabled(true);
            if (!currentItem.iceLevel) selectOption('ice', 'regularIce');
        }
    }
}

// 添加到购物车
function addToCartFromDetail() {
    const lang = getCurrentLanguage();
    
    // 如果没有选择冰量或糖度，使用默认值
    if (isSlushBase()) {
        currentItem.iceLevel = '';
    } else if (!currentItem.iceLevel) {
        currentItem.iceLevel = 'regularIce';
    }
    if (!currentItem.sugarLevel) {
        currentItem.sugarLevel = 'regularSugar';
    }
    if (!Array.isArray(currentItem.toppings)) {
        currentItem.toppings = [];
    }
    
    // 获取商品信息
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('itemId') || `item-${Date.now()}`;
    
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(itemId) : null;
    if (catalogItem && !catalogItem.available) return;

    currentItem.id = itemId;
    currentItem.name = catalogItem ? menuItemName(catalogItem, lang) : itemId;
    const basePrice = catalogItem ? Number(catalogItem.price) : Number(currentItem.basePrice || currentItem.price);
    currentItem.basePrice = basePrice;
    syncToppingKeys();
    if (isFruityDrink(catalogItem) && !currentItem.fruitBase) currentItem.fruitBase = 'juice';
    if (!isFruityDrink(catalogItem)) currentItem.fruitBase = '';
    currentItem.price = Number((basePrice + toppingCostTotal() + fruitBaseExtra()).toFixed(2));
    currentItem.image = catalogItem && catalogItem.imageUrl
        ? catalogItem.imageUrl
        : currentItem.image;
    currentItem.description = catalogItem ? menuItemDescription(catalogItem, lang) : '';
    currentItem.quantity = 1;
    
    // 获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 检查是否已存在相同配置的商品
    const existingIndex = cartItems.findIndex(item => 
        item.itemId === itemId &&
        item.iceLevel === currentItem.iceLevel &&
        item.sugarLevel === currentItem.sugarLevel &&
        (item.fruitBase || '') === (currentItem.fruitBase || '') &&
        toppingSignature(item.toppingQty) === toppingSignature(currentItem.toppingQty)
    );
    
    if (existingIndex >= 0) {
        // 增加数量
        cartItems[existingIndex].quantity += 1;
    } else {
        // 添加新商品
        cartItems.push({
            ...currentItem,
            toppings: [...currentItem.toppings],
            toppingQty: { ...currentItem.toppingQty },
            itemId: itemId
        });
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartBadge();
    
    // 显示提示
    const message = lang === 'zh' ? '已添加到购物车' : 'Added to Cart';
    showToast(message);
}

// 导航到购物车
function navigateToCart() {
    const lang = getCurrentLanguage();
    window.location.href = `../cart.html?lang=${lang}`;
}

// 更新购物车徽章
function updateCartBadge() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const badge = document.getElementById('cartBadgeDetail');
    if (badge) {
        const count = cartItems.reduce((sum, item) => sum + (item.quantity || 1), 0);
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// 显示提示消息
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            if (document.body.contains(toast)) {
                document.body.removeChild(toast);
            }
        }, 300);
    }, 3000);
}

// 返回上一页
function goBack() {
    const lang = getCurrentLanguage();
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'pure-brewed-tea';
    window.location.href = `drinks-list.html?category=${encodeURIComponent(category)}&lang=${lang}`;
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 从URL获取商品信息
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('itemId');
    
    if (itemId) {
        currentItem.itemId = itemId;
        const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(itemId) : null;
        if (catalogItem) {
            currentItem.price = Number(catalogItem.price);
            currentItem.image = catalogItem.imageUrl || currentItem.image;
        }
    }
    
    updatePageTexts();
    generateIngredients();
    generateFruitBaseOptions();
    generateIceOptions();
    generateSugarOptions();
    generateToppingOptions();
    updateCartBadge();
    
    // 设置默认选择
    if (document.getElementById('fruit-base-section') && document.getElementById('fruit-base-section').style.display !== 'none') {
        selectOption('fruitBase', 'juice');
    }
    selectOption('ice', 'regularIce');
    selectOption('sugar', 'regularSugar');
});

