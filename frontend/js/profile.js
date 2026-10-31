const profileText = {
    zh: {
        kicker: '账户',
        hello: '你好',
        helloName: (name) => `你好，${name}`,
        member: '会员',
        points: (count) => `${count} 积分`,
        loyalty: '会员卡',
        mail: '邮件通知',
        subscribed: '已订阅',
        unsubscribed: '未订阅',
        history: '订单记录',
        complaint: '投诉',
        review: '评价',
        coupons: '优惠券',
        birthdayCoupon: '生日 $5 抵扣券',
        spendCoupon: '满 $15 减 $2',
        deadline: (date, days) => `请在${date}前使用，还剩 ${days} 天`,
        soon: (date, days) => `即将到期，请在${date}前使用，还剩 ${days} 天`,
        dueToday: '今天到期，请尽快使用',
        expired: '已过期',
        used: '已使用',
        empty: '还没有订单',
        orderNo: '订单号',
        signOut: '退出登录',
        delete: '删除账户',
        deleteConfirm: '删除后，订单、积分和优惠券会清空。确定删除账户？',
        home: '主页',
        cart: '购物车',
        profile: '个人主页'
    },
    en: {
        kicker: 'ACCOUNT',
        hello: 'Hi there',
        helloName: (name) => `Hi, ${name}`,
        member: 'Member',
        points: (count) => `${count} pts`,
        loyalty: 'Loyalty card',
        mail: 'Email marketing',
        subscribed: 'Subscribed',
        unsubscribed: 'Not subscribed',
        history: 'Order history',
        complaint: 'Complaint',
        review: 'Review',
        coupons: 'Coupons',
        birthdayCoupon: 'Birthday $5 coupon',
        spendCoupon: '$2 off $15',
        deadline: (date, days) => `Use by ${date}, ${days} days left`,
        soon: (date, days) => `Expiring soon. Use by ${date}, ${days} days left`,
        dueToday: 'Expires today',
        expired: 'Expired',
        used: 'Used',
        empty: 'No orders yet',
        orderNo: 'Order ID',
        signOut: 'Sign out',
        delete: 'Delete account',
        deleteConfirm: 'Orders, points, and coupons will be cleared. Delete this account?',
        home: 'Home',
        cart: 'Cart',
        profile: 'Profile'
    }
};

let historyOpen = false;
let feedbackOpen = '';

function getCurrentLanguage() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('lang') || localStorage.getItem('selectedLanguage') || 'zh';
}

function texts() {
    return profileText[getCurrentLanguage()] || profileText.zh;
}

function memberPoints() {
    return typeof orderPointBalance === 'function' ? orderPointBalance() : 0;
}

function readGuest() {
    try {
        const guest = JSON.parse(localStorage.getItem('guestProfile') || 'null');
        if (!guest || typeof guest.name !== 'string' || !guest.name) return null;
        return guest;
    } catch (error) {
        return null;
    }
}

function renderProfile() {
    const copy = texts();
    const guest = readGuest();
    document.getElementById('profileKicker').textContent = copy.kicker;
    document.getElementById('profileTitle').textContent = guest ? copy.helloName(guest.name) : copy.hello;
    document.getElementById('memberLabel').textContent = guest ? guest.name : copy.member;
    document.getElementById('memberPhone').textContent = guest && guest.phone ? guest.phone : '236-***-8995';
    const email = document.getElementById('memberEmail');
    if (email) {
        email.hidden = !(guest && guest.email);
        email.textContent = guest && guest.email ? guest.email : '';
    }
    document.getElementById('pointsValue').textContent = copy.points(memberPoints());
    document.getElementById('loyaltyLabel').textContent = copy.loyalty;
    document.getElementById('mailLabel').textContent = copy.mail;
    document.getElementById('historyLabel').textContent = copy.history;
    document.getElementById('complaintLabel').textContent = copy.complaint;
    document.getElementById('reviewLabel').textContent = copy.review;
    document.getElementById('signOutLabel').textContent = copy.signOut;
    document.getElementById('deleteLabel').textContent = copy.delete;
    document.getElementById('nav-home').textContent = copy.home;
    document.getElementById('nav-cart').textContent = copy.cart;
    document.getElementById('nav-profile').textContent = copy.profile;

    const subscribed = localStorage.getItem('emailMarketing') === '1';
    const mailSwitch = document.getElementById('mailSwitch');
    mailSwitch.classList.toggle('on', subscribed);
    mailSwitch.setAttribute('aria-pressed', subscribed ? 'true' : 'false');
    document.getElementById('mailStatus').textContent = subscribed ? copy.subscribed : copy.unsubscribed;
    document.getElementById('historyChevron').classList.toggle('open', historyOpen);
    document.getElementById('complaintChevron').classList.toggle('open', feedbackOpen === 'complaint');
    document.getElementById('reviewChevron').classList.toggle('open', feedbackOpen === 'review');
    renderHistory();
    renderFeedbackPanels();
    renderCoupons();
    updateCartBadge();
}

function couponReminder(entry, status, copy) {
    if (status === 'used') return copy.used;
    if (status === 'expired') return copy.expired;
    const date = formatCouponDate(entry.expires, getCurrentLanguage());
    const days = couponDaysLeft(entry.expires);
    if (days <= 0) return copy.dueToday;
    if (status === 'soon') return copy.soon(date, days);
    return copy.deadline(date, days);
}

function renderCoupons() {
    const copy = texts();
    const names = { birthday: copy.birthdayCoupon, off2: copy.spendCoupon };
    document.getElementById('couponTitle').textContent = copy.coupons;
    const list = document.getElementById('couponList');
    list.replaceChildren();
    ensureCouponWallet().forEach(entry => {
        const item = document.createElement('div');
        item.className = 'profile-coupon-item';
        const name = document.createElement('div');
        name.className = 'profile-coupon-name';
        name.textContent = names[entry.id] || entry.id;
        const status = couponWalletStatus(entry.id);
        const deadline = document.createElement('div');
        deadline.className = `profile-coupon-deadline ${status}`;
        deadline.textContent = couponReminder(entry, status, copy);
        item.append(name, deadline);
        list.appendChild(item);
    });
}

function renderHistory() {
    const panel = document.getElementById('historyPanel');
    panel.hidden = !historyOpen;
    panel.replaceChildren();
    if (!historyOpen) return;

    const copy = texts();
    const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
    if (!orders.length) {
        const empty = document.createElement('div');
        empty.className = 'profile-history-empty';
        empty.textContent = copy.empty;
        panel.appendChild(empty);
        return;
    }

    orders.slice().reverse().forEach(order => {
        const row = document.createElement('div');
        row.className = 'profile-history-item';
        const when = document.createElement('div');
        const date = new Date(order.createdAt);
        const stamp = Number.isNaN(date.getTime())
            ? ''
            : date.toLocaleString(getCurrentLanguage() === 'en' ? 'en-CA' : 'zh-CN', {
                month: 'numeric',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        const label = order.orderId ? `${copy.orderNo} ${order.orderId}` : '';
        when.textContent = [label, stamp].filter(Boolean).join(' · ');
        const total = document.createElement('strong');
        total.textContent = `$${Number(order.total || 0).toFixed(2)}`;
        row.append(when, total);
        panel.appendChild(row);
    });
}

function toggleEmail() {
    const next = localStorage.getItem('emailMarketing') === '1' ? '0' : '1';
    localStorage.setItem('emailMarketing', next);
    renderProfile();
}

function toggleFeedback(mode) {
    feedbackOpen = feedbackOpen === mode ? '' : mode;
    renderProfile();
}

function renderFeedbackPanels() {
    ['complaint', 'review'].forEach(mode => {
        const panel = document.getElementById(mode === 'complaint' ? 'complaintPanel' : 'reviewPanel');
        panel.hidden = feedbackOpen !== mode;
        panel.replaceChildren();
        if (feedbackOpen !== mode) return;
        mountFeedbackForm(panel, {
            mode,
            order: latestPlacedOrder(),
            lang: getCurrentLanguage()
        });
    });
}

function toggleHistory() {
    historyOpen = !historyOpen;
    renderProfile();
}

function signOut() {
    window.location.href = 'index.html';
}

function deleteAccount() {
    if (!confirm(texts().deleteConfirm)) return;
    ['cartItems', 'placedOrders', 'tableNumber', 'emailMarketing', 'memberCoupons', 'rememberedOrder', 'rememberPromptIgnored', 'reusePromptIgnored', 'guestProfile'].forEach(key => {
        localStorage.removeItem(key);
    });
    window.location.href = 'index.html';
}

function navigateTo(page) {
    const lang = getCurrentLanguage();
    if (page === 'home') {
        window.location.href = `menu.html?lang=${lang}`;
    } else if (page === 'cart') {
        window.location.href = `cart.html?lang=${lang}`;
    }
}

function updateCartBadge() {
    const items = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const count = items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
    const badge = document.getElementById('cartBadge');
    if (!badge) return;
    badge.textContent = String(count);
    badge.style.display = count > 0 ? 'flex' : 'none';
}

document.addEventListener('DOMContentLoaded', renderProfile);
