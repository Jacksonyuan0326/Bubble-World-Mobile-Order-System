const COUPON_CATALOG = [
    { id: 'birthday', days: 30 },
    { id: 'off2', days: 14 }
];

function ensureCouponWallet() {
    const saved = localStorage.getItem('memberCoupons');
    if (saved) {
        try {
            const wallet = JSON.parse(saved);
            if (Array.isArray(wallet) && wallet.length) return wallet;
        } catch (error) {
            // Replace a damaged wallet below.
        }
    }
    const issued = new Date();
    const wallet = COUPON_CATALOG.map(coupon => {
        const expires = new Date(issued);
        expires.setDate(expires.getDate() + coupon.days);
        expires.setHours(23, 59, 59, 999);
        return { id: coupon.id, expires: expires.toISOString(), used: false };
    });
    localStorage.setItem('memberCoupons', JSON.stringify(wallet));
    return wallet;
}

function couponDaysLeft(iso) {
    const end = new Date(iso);
    if (Number.isNaN(end.getTime())) return 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const endDay = new Date(end);
    endDay.setHours(0, 0, 0, 0);
    return Math.round((endDay.getTime() - today.getTime()) / 86400000);
}

function couponWalletStatus(id) {
    const entry = ensureCouponWallet().find(item => item.id === id);
    if (!entry) return 'missing';
    if (entry.used) return 'used';
    const expires = new Date(entry.expires);
    if (Number.isNaN(expires.getTime()) || expires.getTime() < Date.now()) return 'expired';
    return couponDaysLeft(entry.expires) <= 7 ? 'soon' : 'active';
}

function couponExpiry(id) {
    const entry = ensureCouponWallet().find(item => item.id === id);
    return entry ? entry.expires : '';
}

function markCouponUsed(id) {
    const wallet = ensureCouponWallet();
    const entry = wallet.find(item => item.id === id);
    if (!entry) return;
    entry.used = true;
    localStorage.setItem('memberCoupons', JSON.stringify(wallet));
}

function formatCouponDate(iso, lang) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleDateString(lang === 'en' ? 'en-CA' : 'zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}
