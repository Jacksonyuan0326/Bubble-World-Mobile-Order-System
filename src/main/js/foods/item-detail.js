// 商品详情页面功能

// 语言翻译
const detailTranslations = {
    zh: {
        title: "商品详情",
        ingredients: "成分",
        description: "描述",
        spicy: "辣度",
        size: "大小",
        addToCart: "添加到购物车",
        // 成分
        chicken: "鸡肉",
        beef: "牛肉",
        vegetables: "蔬菜",
        rice: "米饭",
        noodles: "面条",
        // 辣度选项
        noSpicy: "不辣",
        mild: "微辣",
        medium: "中辣",
        hot: "重辣",
        extraHot: "特辣",
        // 大小选项
        small: "小份",
        medium: "中份",
        large: "大份",
        extraLarge: "超大份"
    },
    en: {
        title: "Product Detail",
        ingredients: "Ingredients",
        description: "Description",
        spicy: "Spicy Level",
        size: "Size",
        addToCart: "Add to Cart",
        // 成分
        chicken: "Chicken",
        beef: "Beef",
        vegetables: "Vegetables",
        rice: "Rice",
        noodles: "Noodles",
        // 辣度选项
        noSpicy: "No Spicy",
        mild: "Mild",
        medium: "Medium",
        hot: "Hot",
        extraHot: "Extra Hot",
        // 大小选项
        small: "Small",
        medium: "Medium",
        large: "Large",
        extraLarge: "Extra Large"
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
    spicyLevel: '',
    size: ''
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
        name.textContent = lang === 'zh' ? '经典套餐' : 'Classic Combo';
    }
    
    // 更新描述
    const description = document.getElementById('detailDescription');
    if (description) {
        description.textContent = lang === 'zh' 
            ? '精心搭配的美味套餐，营养均衡，口感丰富。选用新鲜食材，为您带来健康美味的用餐体验。'
            : 'Carefully matched delicious combo with balanced nutrition and rich taste. Made with fresh ingredients to bring you a healthy and delicious dining experience.';
    }
    
    // 更新章节标题
    const ingredientsTitle = document.getElementById('ingredients-title');
    const descriptionTitle = document.getElementById('description-title');
    const spicyTitle = document.getElementById('spicy-title');
    const sizeTitle = document.getElementById('size-title');
    const addText = document.getElementById('addText');
    
    if (ingredientsTitle) ingredientsTitle.textContent = texts.ingredients;
    if (descriptionTitle) descriptionTitle.textContent = texts.description;
    if (spicyTitle) spicyTitle.textContent = texts.spicy;
    if (sizeTitle) sizeTitle.textContent = texts.size;
    if (addText) addText.textContent = ` - ${texts.addToCart}`;
}

// 生成成分按钮
function generateIngredients() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('ingredientsGrid');
    
    if (!grid) return;
    
    const ingredients = [
        { key: 'chicken', icon: '🍗' },
        { key: 'beef', icon: '🥩' },
        { key: 'vegetables', icon: '🥬' },
        { key: 'rice', icon: '🍚' },
        { key: 'noodles', icon: '🍜' }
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

// 生成辣度选项
function generateSpicyOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('spicyGrid');
    
    if (!grid) return;
    
    const options = [
        { key: 'noSpicy', value: 'noSpicy' },
        { key: 'mild', value: 'mild' },
        { key: 'medium', value: 'medium' },
        { key: 'hot', value: 'hot' },
        { key: 'extraHot', value: 'extraHot' }
    ];
    
    grid.innerHTML = '';
    
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.textContent = texts[opt.key];
        btn.onclick = () => selectOption('spicy', opt.value);
        grid.appendChild(btn);
    });
}

// 生成大小选项
function generateSizeOptions() {
    const lang = getCurrentLanguage();
    const texts = detailTranslations[lang];
    const grid = document.getElementById('sizeGrid');
    
    if (!grid) return;
    
    const options = [
        { key: 'small', value: 'small' },
        { key: 'medium', value: 'medium' },
        { key: 'large', value: 'large' },
        { key: 'extraLarge', value: 'extraLarge' }
    ];
    
    grid.innerHTML = '';
    
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.dataset.value = opt.value;
        btn.textContent = texts[opt.key];
        btn.onclick = () => selectOption('size', opt.value);
        grid.appendChild(btn);
    });
}

// 选择选项（辣度/大小）
function selectOption(type, value) {
    if (type === 'spicy') {
        currentItem.spicyLevel = value;
        // 更新按钮状态
        document.querySelectorAll('#spicyGrid .option-btn').forEach(btn => {
            btn.classList.remove('selected');
            if (btn.dataset.value === value) {
                btn.classList.add('selected');
            }
        });
    } else if (type === 'size') {
        currentItem.size = value;
        // 更新按钮状态
        document.querySelectorAll('#sizeGrid .option-btn').forEach(btn => {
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
    
    // 如果没有选择辣度或大小，使用默认值
    if (!currentItem.spicyLevel) {
        currentItem.spicyLevel = 'noSpicy';
    }
    if (!currentItem.size) {
        currentItem.size = 'medium';
    }
    
    // 获取商品信息
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('itemId') || `item-${Date.now()}`;
    
    currentItem.id = itemId;
    currentItem.name = lang === 'zh' ? '经典套餐' : 'Classic Combo';
    currentItem.quantity = 1;
    
    // 获取购物车数据
    let cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    
    // 检查是否已存在相同配置的商品
    const existingIndex = cartItems.findIndex(item => 
        item.itemId === itemId && 
        item.spicyLevel === currentItem.spicyLevel && 
        item.size === currentItem.size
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
    const category = urlParams.get('category') || 'main-course';
    window.location.href = `foods/foods-list.html?category=${category}&lang=${lang}`;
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
    generateSpicyOptions();
    generateSizeOptions();
    updateCartBadge();
    
    // 设置默认选择
    selectOption('spicy', 'noSpicy');
    selectOption('size', 'medium');
});


