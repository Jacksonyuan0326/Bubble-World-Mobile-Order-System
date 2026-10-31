// 商品列表页面功能

// 语言翻译
const foodsListTranslations = {
    zh: {
        mainCourse: "主食",
        snacks: "小食",
        soup: "汤品",
        combo: "套餐",
        salad: "沙拉",
        sandwich: "三明治",
        special: "特选",
        popular: "热销",
        points: "积分",
        home: "主页",
        cart: "购物车",
        profile: "个人主页",
        itemName: "经典套餐",
        itemDesc: "营养均衡，口感丰富",
        addToCart: "加入购物车"
    },
    en: {
        mainCourse: "Main Course",
        snacks: "Snacks",
        soup: "Soup",
        combo: "Combo",
        salad: "Salad",
        sandwich: "Sandwich",
        special: "Special",
        popular: "Popular",
        points: "Points",
        home: "Home",
        cart: "Cart",
        profile: "Profile",
        itemName: "Classic Combo",
        itemDesc: "Balanced nutrition, rich taste",
        addToCart: "Add to Cart"
    }
};

// 分类名称映射
const categoryNameMap = {
    'main-course': { zh: '主食', en: 'Main Course' },
    'snacks': { zh: '小食', en: 'Snacks' },
    'soup': { zh: '汤品', en: 'Soup' },
    'combo': { zh: '套餐', en: 'Combo' },
    'salad': { zh: '沙拉', en: 'Salad' },
    'sandwich': { zh: '三明治', en: 'Sandwich' },
    'special': { zh: '特选', en: 'Special' },
    'popular': { zh: '热销', en: 'Popular' }
};

// 获取当前语言
function getCurrentLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'zh';
}

// 更新页面文本
function updatePageTexts() {
    const lang = getCurrentLanguage();
    const texts = foodsListTranslations[lang];
    
    // 获取分类
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'chefs-selection';
    
    // 更新标题
    const title = document.getElementById('category-title');
    const group = typeof FOOD_MENUS !== 'undefined'
        ? FOOD_MENUS.find(menu => menu.id === category)
        : null;
    if (title) {
        title.textContent = group
            ? (lang === 'zh' ? group.nameZh : group.nameEn)
            : (categoryNameMap[category] ? categoryNameMap[category][lang] : '');
    }
    
    // 更新积分文本
    const pointsText = document.getElementById('points-text');
    if (pointsText) {
        const points = typeof orderPointBalance === 'function' ? orderPointBalance() : 0;
        pointsText.textContent = `${texts.points}: ${points}`;
    }
    
    // 更新语言切换按钮
    const langText = document.getElementById('lang-text');
    if (langText) {
        langText.textContent = lang === 'zh' ? '中文/EN' : 'EN/中文';
    }
    
    // 更新导航栏
    const navHome = document.getElementById('nav-home');
    const navCart = document.getElementById('nav-cart');
    const navProfile = document.getElementById('nav-profile');
    
    if (navHome) navHome.textContent = texts.home;
    if (navCart) navCart.textContent = texts.cart;
    if (navProfile) navProfile.textContent = texts.profile;
}

// 切换语言
function toggleLanguage() {
    const currentLang = getCurrentLanguage();
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    
    // 保存新语言
    localStorage.setItem('selectedLanguage', newLang);
    
    // 获取当前URL参数
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'chefs-selection';
    
    // 重新加载页面并传递新语言
    window.location.href = `foods-list.html?category=${category}&lang=${newLang}`;
}

// 商品数量状态
let itemQuantities = {};

// 生成商品列表
function generateItems() {
    const lang = getCurrentLanguage();
    const itemsGrid = document.getElementById('itemsGrid');
    if (!itemsGrid || typeof FOOD_MENUS === 'undefined') return;

    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'chefs-selection';
    const group = FOOD_MENUS.find(menu => menu.id === category);
    const items = group ? group.items : [];

    const placeholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect fill='%23f0f0f0' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' text-anchor='middle' dy='.3em' fill='%23999' font-size='20'%3ENo Image%3C/text%3E%3C/svg%3E";
    itemsGrid.innerHTML = '';
    itemQuantities = {};

    items.forEach((item, index) => {
        const itemId = item.id || `${category}-${index}`;
        itemQuantities[itemId] = 0;
        const name = lang === 'zh' ? item.zh : item.en;
        const description = lang === 'zh' ? (item.descZh || '') : (item.descEn || '');
        const price = Number(item.price || 0).toFixed(2);

        const itemCard = document.createElement('div');
        itemCard.className = 'item-card';
        itemCard.onclick = () => navigateToDetail(itemId);
        itemCard.innerHTML = `
            <div class="item-image-container">
                <img src="${item.image || placeholder}" alt="${name}" class="item-image" onerror="this.onerror=null;this.src='${placeholder}'">
            </div>
            <div class="item-info">
                <h3 class="item-name">${name}</h3>
                <p class="item-description">${description}</p>
                <div class="item-footer">
                    <span class="item-price">$${price}</span>
                    <button class="add-to-cart-btn" id="btn-${itemId}" onclick="event.stopPropagation(); handleQuantityClick('${itemId}', 'add')">
                        <span class="plus-icon">+</span>
                    </button>
                </div>
            </div>
        `;
        itemsGrid.appendChild(itemCard);
    });
}

// 处理数量点击
function handleQuantityClick(itemId, action) {
    if (action === 'add') {
        // 增加数量
        itemQuantities[itemId] = (itemQuantities[itemId] || 0) + 1;
        updateQuantityButton(itemId);
        updateCart(itemId, itemQuantities[itemId]);
    } else if (action === 'subtract') {
        // 减少数量
        itemQuantities[itemId] = Math.max(0, (itemQuantities[itemId] || 0) - 1);
        updateQuantityButton(itemId);
        if (itemQuantities[itemId] === 0) {
            removeFromCart(itemId);
        } else {
            updateCart(itemId, itemQuantities[itemId]);
        }
    }
}

// 更新数量按钮显示
function updateQuantityButton(itemId) {
    const btn = document.getElementById(`btn-${itemId}`);
    if (!btn) return;
    
    const quantity = itemQuantities[itemId] || 0;
    
    if (quantity === 0) {
        // 显示加号按钮
        btn.innerHTML = '<span class="plus-icon">+</span>';
        btn.className = 'add-to-cart-btn';
        btn.onclick = () => handleQuantityClick(itemId, 'add');
    } else {
        // 显示数量选择器
        btn.innerHTML = `
            <span class="quantity-control minus" onclick="event.stopPropagation(); handleQuantityClick('${itemId}', 'subtract')">-</span>
            <span class="quantity-number">${quantity}</span>
            <span class="quantity-control plus" onclick="event.stopPropagation(); handleQuantityClick('${itemId}', 'add')">+</span>
        `;
        btn.className = 'quantity-btn';
        btn.onclick = null;
    }
}

// 更新购物车
function findFoodItem(itemId) {
    if (typeof FOOD_MENUS === 'undefined') return null;
    for (const group of FOOD_MENUS) {
        const found = group.items.find(item => item.id === itemId);
        if (found) return found;
    }
    return null;
}

function updateCart(itemId, quantity) {
    const lang = getCurrentLanguage();
    const menuItem = findFoodItem(itemId);
    
    // 获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 查找是否已存在该商品
    const existingIndex = cartItems.findIndex(item => item.itemId === itemId);
    
    if (existingIndex >= 0) {
        // 更新数量
        cartItems[existingIndex].quantity = quantity;
    } else {
        // 添加新商品
        const item = {
            itemId: itemId,
            id: `${itemId}-${Date.now()}`,
            name: menuItem ? (lang === 'zh' ? menuItem.zh : menuItem.en) : itemId,
            description: menuItem ? (lang === 'zh' ? (menuItem.descZh || '') : (menuItem.descEn || '')) : '',
            price: menuItem ? Number(menuItem.price) : 0,
            image: (menuItem && menuItem.image) || '',
            quantity: quantity
        };
        cartItems.push(item);
    }
    
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartBadge();
}

// 从购物车移除
function removeFromCart(itemId) {
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    cartItems = cartItems.filter(item => item.itemId !== itemId);
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    updateCartBadge();
}

// 显示提示消息
function showToast(message) {
    // 创建toast元素
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
        toast.classList.add('show');
    }, 10);
    
    // 3秒后移除
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 更新购物车徽章
function updateCartBadge() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const badge = document.getElementById('cartBadge');
    if (badge) {
        const count = cartItems.length;
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// 导航到商品详情页
function navigateToDetail(itemId) {
    const lang = getCurrentLanguage();
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'chefs-selection';
    window.location.href = `item-detail.html?itemId=${itemId}&category=${category}&lang=${lang}`;
}

// 返回上一页
function goBack() {
    const lang = getCurrentLanguage();
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category') || 'chefs-selection';
    window.location.href = `foods.html?lang=${lang}`;
}

// 底部导航
function navigateTo(page) {
    const lang = getCurrentLanguage();
    
    // 移除所有active类
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 添加active类到当前项
    if (event && event.currentTarget) {
        event.currentTarget.classList.add('active');
    }
    
    switch(page) {
        case 'home':
            window.location.href = `../menu.html?lang=${lang}`;
            break;
        case 'cart':
            window.location.href = `../cart.html?lang=${lang}`;
            break;
        case 'profile':
            window.location.href = `../profile.html?lang=${lang}`;
            break;
    }
}

// 从购物车恢复商品数量
function restoreItemQuantities() {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    cartItems.forEach(item => {
        if (item.itemId && itemQuantities.hasOwnProperty(item.itemId)) {
            itemQuantities[item.itemId] = item.quantity || 0;
            updateQuantityButton(item.itemId);
        }
    });
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updatePageTexts();
    generateItems();
    restoreItemQuantities();
    updateCartBadge();
});


