const INGREDIENT_ICONS = {
    milk: '<path d="M8 8h8l-1 11a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2L8 8z"/><path d="M9 5h6M10 8c.4 1.2 1.2 1.8 2 1.8s1.6-.6 2-1.8"/>',
    egg: '<ellipse cx="12" cy="13" rx="5" ry="6.5"/>',
    wheat: '<path d="M12 20V8"/><path d="M12 10c-2-1-3-2.5-3-4M12 13c2-1 3-2.5 3-4M12 16c-2-1-3-2.2-3-3.6M12 16c2-1 3-2.2 3-3.6"/>',
    soy: '<ellipse cx="9" cy="14" rx="2.2" ry="3"/><ellipse cx="14" cy="12" rx="2.2" ry="3"/>',
    peanut: '<ellipse cx="9" cy="14" rx="2.4" ry="3.4"/><ellipse cx="14.2" cy="11" rx="2.2" ry="3"/>',
    almond: '<path d="M12 19c3-2 4-5 4-8 0-3-1.5-5-4-6-2.5 1-4 3-4 6 0 3 1 6 4 8z"/>',
    hazelnut: '<circle cx="12" cy="13" r="4.5"/><path d="M12 8.5c.8-1.6 2-2 2-2"/>',
    fish: '<path d="M4 13c3-3 7-4 12-3 0 3-1 6-4 7-4 0-7-1-8-4z"/><path d="M16 10l4-2v6l-4-2"/>',
    shellfish: '<path d="M8 15c0-4 2-7 4-8 2 1 4 4 4 8"/><path d="M7 15h10"/>',
    sesame: '<circle cx="9" cy="12" r="1.2"/><circle cx="13" cy="10" r="1.2"/><circle cx="15" cy="14" r="1.2"/><circle cx="11" cy="15" r="1.2"/>',
    tea: '<path d="M6 9h10v5a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V9z"/><path d="M16 10h1.5a2 2 0 0 1 0 4H16"/>',
    coffee: '<path d="M6.5 9h9v5a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3V9z"/><path d="M15.5 10.5h1.4a1.8 1.8 0 0 1 0 3.6H15.5"/><path d="M9 6.5c.3.5.3.9 0 1.4M12 6.5c.3.5.3.9 0 1.4"/>',
    fruit: '<circle cx="12" cy="13" r="4.5"/><path d="M12 8.5c.6-1.5 2-2 2.4-2"/>',
    rice: '<path d="M8 16c.4-3 1.6-5 4-5s3.6 2 4 5"/><path d="M7 16h10"/>',
    signature: '<path d="M12 6l1.4 3.2L17 10l-2.6 2.2.8 3.3L12 13.8 8.8 15.5l.8-3.3L7 10l3.6-.8L12 6z"/>'
};

INGREDIENT_ICONS.blackTea = INGREDIENT_ICONS.tea;
INGREDIENT_ICONS.greenTea = INGREDIENT_ICONS.tea;
INGREDIENT_ICONS.oolong = INGREDIENT_ICONS.tea;
INGREDIENT_ICONS.honey = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.lemon = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.taro = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.redBean = INGREDIENT_ICONS.peanut;
INGREDIENT_ICONS.chocolate = INGREDIENT_ICONS.signature;
INGREDIENT_ICONS.oreo = INGREDIENT_ICONS.wheat;
INGREDIENT_ICONS.pudding = INGREDIENT_ICONS.milk;
INGREDIENT_ICONS.pearl = INGREDIENT_ICONS.sesame;
INGREDIENT_ICONS.iceCream = INGREDIENT_ICONS.milk;
INGREDIENT_ICONS.coconut = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.matcha = INGREDIENT_ICONS.tea;
INGREDIENT_ICONS.ginger = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.longan = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.redDate = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.chrysanthemum = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.pineapple = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.pork = INGREDIENT_ICONS.signature;
INGREDIENT_ICONS.beef = INGREDIENT_ICONS.signature;
INGREDIENT_ICONS.lamb = INGREDIENT_ICONS.signature;
INGREDIENT_ICONS.chicken = INGREDIENT_ICONS.signature;
INGREDIENT_ICONS.vegetable = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.cabbage = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.eggplant = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.tofu = INGREDIENT_ICONS.soy;
INGREDIENT_ICONS.kimchi = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.sausage = INGREDIENT_ICONS.pork;
INGREDIENT_ICONS.intestine = INGREDIENT_ICONS.pork;
INGREDIENT_ICONS.potato = INGREDIENT_ICONS.fruit;
INGREDIENT_ICONS.brownSugar = INGREDIENT_ICONS.honey;
INGREDIENT_ICONS.calpico = INGREDIENT_ICONS.milk;

function renderItemFacts(catalogItem) {
    const lang = typeof getCurrentLanguage === 'function' ? getCurrentLanguage() : 'zh';
    const description = document.getElementById('detailDescription');
    if (description) {
        const text = catalogItem && typeof menuItemDescription === 'function'
            ? menuItemDescription(catalogItem, lang)
            : '';
        description.textContent = text;
        description.classList.add('collapsed');
        description.classList.remove('expanded');
    }

    const grid = document.getElementById('ingredientsGrid');
    if (!grid) return;
    const ingredients = (catalogItem && catalogItem.ingredients ? catalogItem.ingredients : []).slice(0, 4);
    const count = Math.max(1, Math.min(4, ingredients.length || 1));
    grid.style.gridTemplateColumns = `repeat(${ingredients.length ? count : 1}, minmax(0, 1fr))`;
    grid.innerHTML = '';

    ingredients.forEach(item => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = item.allergen ? 'ingredient-btn allergen' : 'ingredient-btn';
        const icon = INGREDIENT_ICONS[item.key] || INGREDIENT_ICONS.signature;
        const label = lang === 'zh' ? item.zh : item.en;
        const tag = item.allergen ? (lang === 'zh' ? '过敏原' : 'Allergen') : '';
        button.innerHTML = `
            <span class="ingredient-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg></span>
            <span class="ingredient-text"></span>
            ${tag ? '<span class="allergen-tag"></span>' : ''}
        `;
        button.querySelector('.ingredient-text').textContent = label;
        if (tag) button.querySelector('.allergen-tag').textContent = tag;
        grid.appendChild(button);
    });
}

function toggleDescription() {
    const description = document.getElementById('detailDescription');
    if (!description) return;
    const open = description.classList.toggle('expanded');
    description.classList.toggle('collapsed', !open);
    const toggle = document.getElementById('descriptionToggle');
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
}
