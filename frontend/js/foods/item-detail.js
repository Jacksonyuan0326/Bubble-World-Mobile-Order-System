// 商品详情页面功能

// 语言翻译
const detailTranslations = {
    zh: {
        title: "商品详情",
        ingredients: "成分",
        description: "描述",
        meal: "规格",
        requests: "要求",
        service: "用餐",
        dineIn: "堂食",
        takeout: "外带",
        single: "单点",
        rice: "加白饭",
        combo: "套餐（小菜+饭+饮料）",
        noodleCombo: "汤面套餐（汤面+饮料）",
        comboDrink: "饮料",
        noDrink: "不要饮料",
        blackTea: "红茶",
        greenTea: "绿茶",
        otherDrink: "其他饮料",
        otherDrinkHint: "加入其他饮料后减 $3",
        addToCart: "添加到购物车",
        noOnion: "不要葱",
        noCilantro: "不要香菜",
        noSpicyRequest: "不要辣",
        lessOilSalt: "少油少盐"
    },
    en: {
        title: "Product Detail",
        ingredients: "Ingredients",
        description: "Description",
        meal: "Style",
        requests: "Requests",
        service: "Dining",
        dineIn: "Dine in",
        takeout: "Takeout",
        single: "A La Carte",
        rice: "Add Rice",
        combo: "Combo (Sides + Rice + Drink)",
        noodleCombo: "Noodle Combo (Soup + Drink)",
        comboDrink: "Drink",
        noDrink: "No Drink",
        blackTea: "Black Tea",
        greenTea: "Green Tea",
        otherDrink: "Other Drink",
        otherDrinkHint: "Add another drink to take $3 off",
        addToCart: "Add to Cart",
        noOnion: "No Onion",
        noCilantro: "No Cilantro",
        noSpicyRequest: "No Spicy",
        lessOilSalt: "Less Oil & Salt"
    }
};

// 商品数据
let currentItem = {
    id: '',
    name: '',
    description: '',
    price: 12.99,
    image: '../../resources/ItemImages/Foods/default.png',
    ingredients: ['chicken', 'vegetables', 'rice'],
    basePrice: 0,
    mealType: 'single',
    serviceType: 'dineIn',
    drinkChoice: '',
    requests: []
};

const MEAL_EXTRAS = {
    single: 0,
    rice: 2.5,
    combo: 6.5,
    noodleCombo: 6.5
};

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
        image.src = catalogItem.imageUrl || '../../resources/ItemImages/Foods/default.png';
        image.alt = menuItemName(catalogItem, lang);
    }

    if (catalogItem) currentItem.basePrice = Number(catalogItem.price);
    updateDisplayedPrice();

    const ingredientsTitle = document.getElementById('ingredients-title');

    const addButton = document.querySelector('.add-to-cart-main-btn');
    if (addButton && catalogItem && !catalogItem.available) {
        addButton.disabled = true;
    }
    
    // 更新章节标题
    const descriptionTitle = document.getElementById('description-title');
    const mealTitle = document.getElementById('meal-title');
    const requestTitle = document.getElementById('request-title');
    const addText = document.getElementById('addText');
    
    if (ingredientsTitle) ingredientsTitle.textContent = texts.ingredients;
    if (descriptionTitle) descriptionTitle.textContent = texts.description;
    if (mealTitle) mealTitle.textContent = texts.meal;
    const serviceTitle = document.getElementById('service-title');
    if (serviceTitle) serviceTitle.textContent = texts.service;
    const drinkTitle = document.getElementById('combo-drink-title');
    if (drinkTitle) drinkTitle.textContent = texts.comboDrink;
    if (requestTitle) requestTitle.textContent = texts.requests;
    if (addText) addText.textContent = ` - ${texts.addToCart}`;
}

// 生成成分按钮
function generateIngredients() {
    const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(currentItem.itemId) : null;
    if (typeof renderItemFacts === 'function') renderItemFacts(catalogItem);
}

function isComboMeal(type) {
    return type === 'combo' || type === 'noodleCombo';
}

function mealExtra() {
    return MEAL_EXTRAS[currentItem.mealType] || 0;
}

function otherDrinkDiscount() {
    if (!isComboMeal(currentItem.mealType) || currentItem.drinkChoice !== 'other') return 0;
    const items = JSON.parse(localStorage.getItem('cartItems') || '[]');
    let drinks = 0;
    let used = 0;
    items.forEach(item => {
        const catalogItem = typeof getMenuItem === 'function' ? getMenuItem(item.itemId) : null;
        const qty = Number(item.quantity) || 0;
        if (catalogItem && catalogItem.kind === 'DRINK') drinks += qty;
        if (isComboMeal(item.mealType) && item.drinkChoice === 'other') used += qty;
    });
    return drinks > used ? 3 : 0;
}

function updateDisplayedPrice() {
    const priceText = document.getElementById('priceText');
    if (!priceText) return;
    const total = Number(currentItem.basePrice || 0) + mealExtra() - otherDrinkDiscount();
    priceText.textContent = `$${Math.max(0, total).toFixed(2)}`;
}

function syncComboDrinks() {
    const section = document.getElementById('combo-drink-section');
    const show = isComboMeal(currentItem.mealType);
    if (section) section.style.display = show ? '' : 'none';
    if (!show) currentItem.drinkChoice = '';
    else if (!currentItem.drinkChoice) currentItem.drinkChoice = 'greenTea';
    document.querySelectorAll('#comboDrinkGrid .option-btn').forEach(btn => {
        btn.classList.toggle('selected', btn.dataset.value === currentItem.drinkChoice);
    });
    const note = document.getElementById('comboDrinkNote');
    if (!note) return;
    const waiting = show && currentItem.drinkChoice === 'other' && otherDrinkDiscount() === 0;
    note.hidden = !waiting;
    note.textContent = waiting ? detailTranslations[getCurrentLanguage()].otherDrinkHint : '';
}

function generateServiceOptions() {
    const texts = detailTranslations[getCurrentLanguage()];
    const grid = document.getElementById('serviceGrid');
    if (!grid) return;
    grid.innerHTML = '';
    [
        { key: 'dineIn', value: 'dineIn' },
        { key: 'takeout', value: 'takeout' }
    ].forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.textContent = texts[opt.key];
        btn.onclick = () => selectOption('service', opt.value);
        grid.appendChild(btn);
    });
}

function generateMealOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('mealGrid');
    if (!grid) return;

    const options = [
        { key: 'single', value: 'single' },
        { key: 'rice', value: 'rice', extra: 2.5 },
        { key: 'combo', value: 'combo', extra: 6.5 },
        { key: 'noodleCombo', value: 'noodleCombo', extra: 6.5 }
    ];

    grid.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.innerHTML = opt.extra
            ? `${texts[opt.key]}<span class="option-extra">+$${opt.extra.toFixed(2)}</span>`
            : texts[opt.key];
        btn.onclick = () => selectOption('meal', opt.value);
        grid.appendChild(btn);
    });
}

function generateComboDrinkOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('comboDrinkGrid');
    if (!grid) return;
    const options = [
        { key: 'noDrink', value: 'none' },
        { key: 'blackTea', value: 'blackTea' },
        { key: 'greenTea', value: 'greenTea' },
        { key: 'otherDrink', value: 'other', extra: true }
    ];
    grid.innerHTML = '';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.innerHTML = opt.extra
            ? `${texts[opt.key]}<span class="option-extra">-$3.00</span>`
            : texts[opt.key];
        btn.onclick = () => selectOption('drink', opt.value);
        grid.appendChild(btn);
    });
}

function generateRequestOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('requestGrid');

    if (!grid) return;

    const options = [
        { key: 'noOnion', value: 'noOnion' },
        { key: 'noCilantro', value: 'noCilantro' },
        { key: 'noSpicyRequest', value: 'noSpicyRequest' },
        { key: 'lessOilSalt', value: 'lessOilSalt' }
    ];

    grid.innerHTML = '';

    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.textContent = texts[opt.key];
        btn.onclick = () => selectOption('request', opt.value);
        grid.appendChild(btn);
    });
}

function sameRequests(left, right) {
    const a = [...(left || [])].sort().join(',');
    const b = [...(right || [])].sort().join(',');
    return a === b;
}

function selectOption(type, value) {
    if (type === 'service') {
        currentItem.serviceType = value;
        document.querySelectorAll('#serviceGrid .option-btn').forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.value === value);
        });
    } else if (type === 'meal') {
        currentItem.mealType = value;
        document.querySelectorAll('#mealGrid .option-btn').forEach(btn => {
            btn.classList.toggle('selected', btn.dataset.value === value);
        });
        syncComboDrinks();
        updateDisplayedPrice();
    } else if (type === 'drink') {
        currentItem.drinkChoice = value;
        syncComboDrinks();
        updateDisplayedPrice();
    } else if (type === 'request') {
        if (!Array.isArray(currentItem.requests)) currentItem.requests = [];
        const index = currentItem.requests.indexOf(value);
        if (index >= 0) {
            currentItem.requests.splice(index, 1);
        } else {
            currentItem.requests.push(value);
        }
        document.querySelectorAll('#requestGrid .option-btn').forEach(btn => {
            btn.classList.toggle('selected', currentItem.requests.includes(btn.dataset.value));
        });
    }
}

// 添加到购物车
function addToCartFromDetail() {
    const lang = getCurrentLanguage();
    
    if (!currentItem.mealType) currentItem.mealType = 'single';
    if (!currentItem.serviceType) currentItem.serviceType = 'dineIn';
    if (!isComboMeal(currentItem.mealType)) currentItem.drinkChoice = '';
    if (!Array.isArray(currentItem.requests)) {
        currentItem.requests = [];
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
    currentItem.price = Number((basePrice + mealExtra()).toFixed(2));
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
        (item.mealType || 'single') === currentItem.mealType &&
        (item.serviceType || 'dineIn') === currentItem.serviceType &&
        (item.drinkChoice || '') === (currentItem.drinkChoice || '') &&
        sameRequests(item.requests, currentItem.requests)
    );
    
    if (existingIndex >= 0) {
        // 增加数量
        cartItems[existingIndex].quantity += 1;
    } else {
        // 添加新商品
        cartItems.push({
            ...currentItem,
            requests: [...currentItem.requests],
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
    const category = urlParams.get('category') || 'chefs-selection';
    window.location.href = `foods-list.html?category=${encodeURIComponent(category)}&lang=${lang}`;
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
    generateMealOptions();
    generateServiceOptions();
    generateComboDrinkOptions();
    generateRequestOptions();
    updateCartBadge();

    selectOption('meal', 'single');
    selectOption('service', 'dineIn');
});


