// 食物分类页面功能

// 语言翻译
const foodsTranslations = {
    zh: {
        title: "餐食",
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
        profile: "个人主页"
    },
    en: {
        title: "Food",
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
        profile: "Profile"
    }
};

// 切换语言
function toggleLanguage() {
    const currentLang = getCurrentLanguage();
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    
    // 保存新语言
    localStorage.setItem('selectedLanguage', newLang);
    
    // 重新加载页面并传递新语言
    window.location.href = `foods.html?lang=${newLang}`;
}

// 更新页面文本
function updateFoodsTexts() {
    const lang = getCurrentLanguage();
    const texts = foodsTranslations[lang];
    
    // 更新标题
    const title = document.getElementById('category-title');
    if (title) title.textContent = texts.title;
    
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
    
    renderCategoryGrid();
    
    // 更新导航栏
    const navHome = document.getElementById('nav-home');
    const navCart = document.getElementById('nav-cart');
    const navProfile = document.getElementById('nav-profile');
    
    if (navHome) navHome.textContent = texts.home;
    if (navCart) navCart.textContent = texts.cart;
    if (navProfile) navProfile.textContent = texts.profile;
}

function renderCategoryGrid() {
    const lang = getCurrentLanguage();
    const grid = document.getElementById('categoryGrid');
    if (!grid || typeof FOOD_MENUS === 'undefined') return;

    grid.innerHTML = '';
    FOOD_MENUS.forEach(group => {
        const card = document.createElement('div');
        card.className = 'category-item';
        card.onclick = () => selectCategory(group.id);
        card.innerHTML = `
            <div class="category-icon">${group.icon}</div>
            <div class="category-label">${lang === 'zh' ? group.nameZh : group.nameEn}</div>
        `;
        grid.appendChild(card);
    });
}

// 选择分类
function selectCategory(category) {
    const lang = getCurrentLanguage();
    // 跳转到商品列表页面
    window.location.href = `foods-list.html?category=${category}&lang=${lang}`;
}

// 返回上一页
function goBack() {
    const lang = getCurrentLanguage();
    window.location.href = `../menu.html?lang=${lang}`;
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

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateFoodsTexts();
    updateCartBadge();
});


