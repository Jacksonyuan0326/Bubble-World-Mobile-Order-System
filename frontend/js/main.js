// 语言配置
const translations = {
    zh: {
        welcome: "欢迎使用点单系统",
        selectLanguage: "请选择语言",
        menu: "菜单",
        currentLanguage: "当前语言：中文",
        changeLanguage: "更改语言"
    },
    en: {
        welcome: "Welcome to Order System",
        selectLanguage: "Please Select Language",
        menu: "Menu",
        currentLanguage: "Current Language: English",
        changeLanguage: "Change Language"
    }
};

// 当前选择的语言
let currentLanguage = localStorage.getItem('selectedLanguage') || 'zh';

/**
 * 选择语言并跳转到主菜单
 * @param {string} lang - 语言代码 ('zh' 或 'en')
 */
function selectLanguage(lang) {
    // 保存语言选择到本地存储
    localStorage.setItem('selectedLanguage', lang);
    currentLanguage = lang;
    
    // 跳转到主菜单页面
    window.location.href = `menu.html?lang=${lang}`;
}

/**
 * 获取当前语言的翻译文本
 * @param {string} key - 翻译键
 * @returns {string} 翻译后的文本
 */
function getTranslation(key) {
    return translations[currentLanguage]?.[key] || translations['zh'][key] || key;
}

/**
 * 初始化页面
 */
function initPage() {
    // 从URL参数获取语言
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    
    if (langParam && (langParam === 'zh' || langParam === 'en')) {
        currentLanguage = langParam;
        localStorage.setItem('selectedLanguage', currentLanguage);
    }
    
    // 如果是菜单页面，更新文本
    if (window.location.pathname.includes('menu.html')) {
        updateMenuPage();
    }
}

/**
 * 更新菜单页面的文本
 */
function updateMenuPage() {
    const menuTitle = document.getElementById('menu-title');
    const langIndicator = document.getElementById('lang-indicator');
    
    if (menuTitle) {
        menuTitle.textContent = getTranslation('menu');
    }
    
    if (langIndicator) {
        langIndicator.textContent = getTranslation('currentLanguage');
    }
}

/**
 * 返回首页并重新选择语言
 */
function goBackToHome() {
    window.location.href = 'index.html';
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', initPage);

