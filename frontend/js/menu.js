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
        promo1Kicker: "注册即送",
        promo1Unit: "积分",
        promo1Birthday: "生日抵扣券",
        promo1BirthdayValue: "送 $5",
        promo1Rate: "每 100 积分",
        promo1RateValue: "抵扣 $5",
        promo2Kicker: "SEASON",
        promo2Title: "季节限定",
        promo2Copy: "血腥史瑞克 · 小鬼当家"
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
        promo1Kicker: "Sign up and get",
        promo1Unit: "points",
        promo1Birthday: "Birthday coupon",
        promo1BirthdayValue: "$5 off",
        promo1Rate: "Every 100 pts",
        promo1RateValue: "$5 off",
        promo2Kicker: "SEASON",
        promo2Title: "Seasonal Specials",
        promo2Copy: "Bloody Shrek · Ghost in the House"
    }
};

// 更新页面文本
function updateMenuTexts() {
    const lang = getCurrentLanguage();
    const texts = menuTranslations[lang];
    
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
    
    const promo1Kicker = document.getElementById('promo1-kicker');
    const promo1Unit = document.getElementById('promo1-unit');
    const promo1Birthday = document.getElementById('promo1-birthday');
    const promo1BirthdayValue = document.getElementById('promo1-birthday-value');
    const promo1Rate = document.getElementById('promo1-rate');
    const promo1RateValue = document.getElementById('promo1-rate-value');
    const promo2Kicker = document.getElementById('promo2-kicker');
    const promo2Title = document.getElementById('promo2-title');
    const promo2Copy = document.getElementById('promo2-copy');
    if (promo1Kicker) promo1Kicker.textContent = texts.promo1Kicker;
    if (promo1Unit) promo1Unit.textContent = texts.promo1Unit;
    if (promo1Birthday) promo1Birthday.textContent = texts.promo1Birthday;
    if (promo1BirthdayValue) promo1BirthdayValue.textContent = texts.promo1BirthdayValue;
    if (promo1Rate) promo1Rate.textContent = texts.promo1Rate;
    if (promo1RateValue) promo1RateValue.textContent = texts.promo1RateValue;
    if (promo2Kicker) promo2Kicker.textContent = texts.promo2Kicker;
    if (promo2Title) promo2Title.textContent = texts.promo2Title;
    if (promo2Copy) promo2Copy.textContent = texts.promo2Copy;
}

function openRegister() {
    window.location.href = `register.html?lang=${getCurrentLanguage()}`;
}

function openSeasonal() {
    const lang = getCurrentLanguage();
    window.location.href = `drinks/drinks-list.html?category=seasonal-specials&lang=${lang}`;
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
            window.location.href = `cart.html?lang=${lang}`;
            break;
        case 'profile':
            window.location.href = `profile.html?lang=${lang}`;
            break;
    }
}

// 促销海报滑动功能。每次只移动一张海报的宽度，5 秒后再换下一张。
const SLIDE_MS = 5000;
let currentSlide = 0;
let slideTimer = 0;

function showSlide(index) {
    const slides = document.querySelectorAll('.promo-slide');
    const indicators = document.querySelectorAll('.indicator');
    const count = slides.length;
    if (!count) return;
    currentSlide = (index + count) % count;
    slides.forEach((slide, slideIndex) => slide.classList.toggle('active', slideIndex === currentSlide));
    indicators.forEach((dot, dotIndex) => dot.classList.toggle('active', dotIndex === currentSlide));

    const banner = document.getElementById('promoBanner');
    const viewport = banner && banner.parentElement;
    if (!banner || !viewport) return;
    banner.style.transform = `translateX(-${currentSlide * viewport.clientWidth}px)`;
}

function scheduleSlide() {
    clearTimeout(slideTimer);
    if (!document.querySelector('.promo-slide')) return;
    slideTimer = setTimeout(() => {
        showSlide(currentSlide + 1);
        scheduleSlide();
    }, SLIDE_MS);
}

function stopAutoSlide() {
    clearTimeout(slideTimer);
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    updateMenuTexts();
    showSlide(0);
    scheduleSlide();
    
    const bannerContainer = document.querySelector('.promo-banner-container');
    if (bannerContainer) {
        bannerContainer.addEventListener('mouseenter', stopAutoSlide);
        bannerContainer.addEventListener('mouseleave', scheduleSlide);
    }
    
    document.querySelectorAll('.indicator').forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            showSlide(index);
            scheduleSlide();
        });
    });
    window.addEventListener('resize', () => showSlide(currentSlide));
    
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

