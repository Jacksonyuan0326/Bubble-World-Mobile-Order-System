const registerText = {
    zh: {
        title: '注册',
        name: '姓名（昵称）',
        phone: '电话',
        email: '邮箱（选填）',
        submit: '注册',
        save: '保存',
        needName: '请填写姓名',
        needPhone: '请填写有效电话',
        needEmail: '请填写有效邮箱'
    },
    en: {
        title: 'Register',
        name: 'Name (nickname)',
        phone: 'Phone',
        email: 'Email (optional)',
        submit: 'Register',
        save: 'Save',
        needName: 'Enter a name',
        needPhone: 'Enter a valid phone number',
        needEmail: 'Enter a valid email'
    }
};

function getCurrentLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'zh';
}

function registerCopy() {
    return registerText[getCurrentLanguage()] || registerText.zh;
}

function readGuest() {
    try {
        const guest = JSON.parse(localStorage.getItem('guestProfile') || 'null');
        if (!guest || typeof guest.name !== 'string') return null;
        return guest;
    } catch (error) {
        return null;
    }
}

function formatPhone(value) {
    const digits = String(value || '').replace(/\D/g, '');
    const local = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
    if (local.length !== 10) return '';
    return `${local.slice(0, 3)}-${local.slice(3, 6)}-${local.slice(6)}`;
}

function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function showRegisterError(message) {
    const error = document.getElementById('registerError');
    error.hidden = false;
    error.textContent = message;
}

function goBack() {
    window.location.href = `menu.html?lang=${getCurrentLanguage()}`;
}

function submitRegister(event) {
    event.preventDefault();
    const copy = registerCopy();
    const name = document.getElementById('guestName').value.trim();
    const phone = formatPhone(document.getElementById('guestPhone').value);
    const email = document.getElementById('guestEmail').value.trim();
    if (!name) {
        showRegisterError(copy.needName);
        return;
    }
    if (!phone) {
        showRegisterError(copy.needPhone);
        return;
    }
    if (email && !validEmail(email)) {
        showRegisterError(copy.needEmail);
        return;
    }
    localStorage.setItem('guestProfile', JSON.stringify({ name, phone, email }));
    window.location.href = `profile.html?lang=${getCurrentLanguage()}`;
}

document.addEventListener('DOMContentLoaded', function () {
    const copy = registerCopy();
    const guest = readGuest();
    document.documentElement.lang = getCurrentLanguage() === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('registerTitle').textContent = copy.title;
    document.getElementById('nameLabel').textContent = copy.name;
    document.getElementById('phoneLabel').textContent = copy.phone;
    document.getElementById('emailLabel').textContent = copy.email;
    document.getElementById('registerSubmit').textContent = guest ? copy.save : copy.submit;
    if (guest) {
        document.getElementById('guestName').value = guest.name || '';
        document.getElementById('guestPhone').value = guest.phone || '';
        document.getElementById('guestEmail').value = guest.email || '';
    }
    document.getElementById('registerForm').addEventListener('submit', submitRegister);
});
