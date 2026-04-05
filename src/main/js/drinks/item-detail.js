// 商品详情页面功能

// 语言翻译
const detailTranslations = {
    zh: {
        title: "商品详情",
        ingredients: "成分",
        description: "描述",
        ice: "冰量",
        sugar: "糖度",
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
        regularSugar: "正常糖"
    },
    en: {
        title: "Product Detail",
        ingredients: "Ingredients",
        description: "Description",
        ice: "Ice Level",
        sugar: "Sugar Level",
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
        regularSugar: "Regular Sugar"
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
    sugarLevel: ''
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
    
    // 更新商品名称
    const name = document.getElementById('detailName');
    if (name) {
        name.textContent = lang === 'zh' ? '奥利奥棉花糖' : 'Oreo Marshmallow';
    }
    
    // 更新描述
    const description = document.getElementById('detailDescription');
    if (description) {
        description.textContent = lang === 'zh' 
            ? '浓郁的巧克力、香甜的雪顶和清新的椰子完美结合，成为我们无与伦比的奥利奥棉花糖饮品。恰到好处的甜份和丰富的口感，无论是冷饮还是热饮都直击心灵。'
            : 'The perfect combination of rich chocolate, sweet whipped cream and fresh coconut creates our unparalleled Oreo Marshmallow drink. The just-right sweetness and rich texture touch the soul, whether it\'s a cold drink or a hot drink.';
    }
    
    // 更新章节标题
    const ingredientsTitle = document.getElementById('ingredients-title');
    const descriptionTitle = document.getElementById('description-title');
    const iceTitle = document.getElementById('ice-title');
    const sugarTitle = document.getElementById('sugar-title');
    const addText = document.getElementById('addText');
    
    if (ingredientsTitle) ingredientsTitle.textContent = texts.ingredients;
    if (descriptionTitle) descriptionTitle.textContent = texts.description;
    if (iceTitle) iceTitle.textContent = texts.ice;
    if (sugarTitle) sugarTitle.textContent = texts.sugar;
    if (addText) addText.textContent = ` - ${texts.addToCart}`;
}

// 生成成分按钮
function generateIngredients() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('ingredientsGrid');
    
    if (!grid) return;
    
    const ingredients = [
        { key: 'chocolate', icon: '🍫' },
        { key: 'whippedCream', icon: '☁️' },
        { key: 'coconut', icon: '🥥' },
        { key: 'coffee', icon: '☕' }
    ];
    
    grid.innerHTML = '';
    
    ingredients.forEach(ing => {
        const btn = document.createElement('button');
        btn.className = 'ingredient-btn';
        btn.innerHTML = `
            <span class="ingredient-icon">${ing.icon}</span>
            <span class="ingredient-text">${texts[ing.key]}</span>
        `;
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

// 选择选项（冰量/糖度）
function selectOption(type, value) {
    if (type === 'ice') {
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
    }
}

// 添加到购物车
function addToCartFromDetail() {
    const lang = getCurrentLanguage();
    
    // 如果没有选择冰量或糖度，使用默认值
    if (!currentItem.iceLevel) {
        currentItem.iceLevel = 'regularIce';
    }
    if (!currentItem.sugarLevel) {
        currentItem.sugarLevel = 'regularSugar';
    }
    
    // 获取商品信息
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('itemId') || `item-${Date.now()}`;
    
    currentItem.id = itemId;
    currentItem.name = lang === 'zh' ? '奥利奥棉花糖' : 'Oreo Marshmallow';
    currentItem.quantity = 1;
    
    // 获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 检查是否已存在相同配置的商品
    const existingIndex = cartItems.findIndex(item => 
        item.itemId === itemId && 
        item.iceLevel === currentItem.iceLevel && 
        item.sugarLevel === currentItem.sugarLevel
    );
    
    if (existingIndex >= 0) {
        // 增加数量
        cartItems[existingIndex].quantity += 1;
    } else {
        // 添加新商品
        cartItems.push({
            ...currentItem,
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
    // window.location.href = `cart.html?lang=${lang}`;
    alert('购物车页面开发中...');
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
    const category = urlParams.get('category') || 'coffee';
    window.location.href = `drinks/drinks-list.html?category=${category}&lang=${lang}`;
}

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    // 从URL获取商品信息
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('itemId');
    
    if (itemId) {
        currentItem.itemId = itemId;
    }
    
    updatePageTexts();
    generateIngredients();
    generateIceOptions();
    generateSugarOptions();
    updateCartBadge();
    
    // 设置默认选择
    selectOption('ice', 'regularIce');
    selectOption('sugar', 'regularSugar');
});

