// 菜单页面功能

// 获取当前语言
function getCurrentLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'zh';
}

// 语言翻译
const menuTranslations = {
    zh: {
        points: "积分",
        drinks: "饮料",
        food: "餐食",
        desserts: "甜点",
        waiter: "呼叫服务员",
        home: "主页",
        cart: "购物车",
        profile: "个人主页",
        promo1: "🎉 新用户专享优惠 9折起",
        promo2: "🍹 夏日特饮 买二送一",
        promo3: "🍰 甜品套餐 限时特价"
    },
    en: {
        points: "Points",
        drinks: "Drinks",
        food: "Food",
        desserts: "Desserts",
        waiter: "Call Waiter",
        home: "Home",
        cart: "Cart",
        profile: "Profile",
        promo1: "🎉 New User Special 10% Off",
        promo2: "🍹 Summer Drinks Buy 2 Get 1 Free",
        promo3: "🍰 Dessert Combo Limited Time Offer"
    }
};

// 更新页面文本
function updateMenuTexts() {
    const lang = getCurrentLanguage();
    const texts = menuTranslations[lang];
    
    // 更新积分文本
    const pointsText = document.getElementById('points-text');
    if (pointsText) {
        const points = localStorage.getItem('userPoints') || '0';
        pointsText.textContent = `${texts.points}: ${points}`;
    }
    
    // 更新语言切换按钮
    const langText = document.getElementById('lang-text');
    if (langText) {
        langText.textContent = lang === 'zh' ? '中文/EN' : 'EN/中文';
    }
    
    // 更新菜单项
    const menuDrinks = document.getElementById('menu-drinks');
    const menuFood = document.getElementById('menu-food');
    const menuDesserts = document.getElementById('menu-desserts');
    const menuWaiter = document.getElementById('menu-waiter');
    
    if (menuDrinks) menuDrinks.textContent = texts.drinks;
    if (menuFood) menuFood.textContent = texts.food;
    if (menuDesserts) menuDesserts.textContent = texts.desserts;
    if (menuWaiter) menuWaiter.textContent = texts.waiter;
    
    // 更新导航栏
    const navHome = document.getElementById('nav-home');
    const navCart = document.getElementById('nav-cart');
    const navProfile = document.getElementById('nav-profile');
    
    if (navHome) navHome.textContent = texts.home;
    if (navCart) navCart.textContent = texts.cart;
    if (navProfile) navProfile.textContent = texts.profile;
    
    // 更新促销海报
    const promoSlides = document.querySelectorAll('.promo-slide .promo-content');
    if (promoSlides.length >= 3) {
        promoSlides[0].textContent = texts.promo1;
        promoSlides[1].textContent = texts.promo2;
        promoSlides[2].textContent = texts.promo3;
    }
}

// 切换语言
function toggleLanguage() {
    const currentLang = getCurrentLanguage();
    const newLang = currentLang === 'zh' ? 'en' : 'zh';
    
    // 保存新语言
    localStorage.setItem('selectedLanguage', newLang);
    
    // 重新加载当前页面并传递新语言
    const currentPage = window.location.pathname.split('/').pop();
    window.location.href = `${currentPage}?lang=${newLang}`;
}

// 导航到分类页面
function navigateToCategory(category) {
    const lang = getCurrentLanguage();
    // 跳转到具体的分类页面
    if (category === 'drinks') {
        window.location.href = `drinks/drinks.html?lang=${lang}`;
    } else if (category === 'food') {
        window.location.href = `foods/foods.html?lang=${lang}`;
    } else if (category === 'desserts') {
        // window.location.href = `desserts.html?lang=${lang}`;
        alert('甜点页面开发中...');
    }
}

// 呼叫服务员
function callWaiter() {
    const lang = getCurrentLanguage();
    const message = lang === 'zh' ? '服务员已收到您的呼叫，请稍候...' : 'Waiter has been notified, please wait...';
    alert(message);
}

// 底部导航
function navigateTo(page) {
    const lang = getCurrentLanguage();
    
    // 移除所有active类
    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // 添加active类到当前项
    event.currentTarget.classList.add('active');
    
    switch(page) {
        case 'home':
            // 已经在主页
            break;
        case 'cart':
            console.log('Navigate to cart');
            // window.location.href = `cart.html?lang=${lang}`;
            alert('购物车功能开发中...');
            break;
        case 'profile':
            console.log('Navigate to profile');
            // window.location.href = `profile.html?lang=${lang}`;
            alert('个人主页功能开发中...');
            break;
    }
}

// 促销海报滑动功能
let currentSlide = 0;
const slides = document.querySelectorAll('.promo-slide');
const indicators = document.querySelectorAll('.indicator');
const totalSlides = slides.length;

function showSlide(index) {
    // 移除所有active类
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    // 添加active类
    if (slides[index]) {
        slides[index].classList.add('active');
    }
    if (indicators[index]) {
        indicators[index].classList.add('active');
    }
    
    // 移动横幅
    const banner = document.getElementById('promoBanner');
    if (banner) {
        banner.style.transform = `translateX(-${index * 100}%)`;
    }
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % totalSlides;
    showSlide(currentSlide);
}

// 自动播放
let slideInterval;
function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 3000);
}

function stopAutoSlide() {
    if (slideInterval) {
        clearInterval(slideInterval);
    }
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateMenuTexts();
    showSlide(0);
    startAutoSlide();
    
    // 鼠标悬停时暂停自动播放
    const bannerContainer = document.querySelector('.promo-banner-container');
    if (bannerContainer) {
        bannerContainer.addEventListener('mouseenter', stopAutoSlide);
        bannerContainer.addEventListener('mouseleave', startAutoSlide);
    }
    
    // 点击指示器切换
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
            stopAutoSlide();
            setTimeout(startAutoSlide, 5000);
        });
    });
    
    // 加载购物车数量
    updateCartBadge();
});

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

