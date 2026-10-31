const POINT_BLOCK = 100;
const POINT_VALUE = 5;
const PAY_COUPONS = {
    birthday: { min: 0, amount: 5 },
    off2: { min: 15, amount: 2 }
};

const payText = {
    zh: {
        title: '支付方式',
        method: '支付方式',
        cash: '现金支付',
        cashSub: '移步前台',
        cardSub: '刷卡支付',
        perks: '优惠',
        usePoints: '使用积分',
        pointsHint: (count, value) => `现有 ${count} 积分，每 100 积分抵 $5，可抵 ${value}`,
        birthdayName: '生日 $5 抵扣券',
        birthdayHint: '注册赠送',
        couponName: '满 $15 减 $2',
        couponHint: '优惠券',
        couponShort: '未满 $15',
        couponClosed: '已过期或已使用',
        subtotal: '商品合计',
        coupon: '优惠券',
        pointsOff: '积分抵扣',
        tax: '税 5%',
        tip: '小费',
        tipNote: '小费按税前金额计算',
        tipCustom: 'Custom',
        tipCustomCaption: '小费金额',
        tipPercent: (value) => `相当于税前 ${value}%`,
        earned: '本次获得积分',
        checkout: '结账',
        needMethod: '请选择支付方式',
        placedCash: '订单已提交，请移步前台付款',
        placedCard: '订单已提交',
        orderId: '订单号',
        review: '评价',
        complaint: '投诉',
        empty: '购物车是空的'
    },
    en: {
        title: 'Payment Method',
        method: 'Payment Method',
        cash: 'Cash',
        cashSub: 'Pay at the counter',
        cardSub: 'Pay by card',
        perks: 'Rewards',
        usePoints: 'Use points',
        pointsHint: (count, value) => `${count} pts, 100 pts = $5, up to ${value}`,
        birthdayName: 'Birthday $5 coupon',
        birthdayHint: 'Sign-up gift',
        couponName: '$2 off $15',
        couponHint: 'Coupon',
        couponShort: 'Under $15',
        couponClosed: 'Expired or used',
        subtotal: 'Total Item',
        coupon: 'Coupon',
        pointsOff: 'Points',
        tax: 'Tax : 5%',
        tip: 'Tip',
        tipNote: 'Tips are calculated before tax',
        tipCustom: 'Custom',
        tipCustomCaption: 'Tip amount',
        tipPercent: (value) => `${value}% of the pre-tax amount`,
        earned: 'Points earned',
        checkout: 'Checkout',
        needMethod: 'Choose a payment method',
        placedCash: 'Order placed. Please pay at the counter.',
        placedCard: 'Order placed',
        orderId: 'Order ID',
        review: 'Review',
        complaint: 'Complaint',
        empty: 'Your cart is empty'
    }
};

let paymentMethod = '';
let usePoints = false;
let selectedCoupon = '';
let selectedTip = '';
let customTipAmount = 0;
let orderPlacedHere = false;

function payCopy() {
    return payText[getCurrentLanguage()] || payText.zh;
}

function moneyOff(amount) {
    return `-$${Number(amount || 0).toFixed(2)}`;
}

function couponCanUse(id) {
    if (typeof couponWalletStatus !== 'function') return true;
    const status = couponWalletStatus(id);
    return status === 'active' || status === 'soon';
}

function quote() {
    const subtotal = Math.round(orderSubtotal(readCart()) * 100) / 100;
    const coupon = couponCanUse(selectedCoupon) ? PAY_COUPONS[selectedCoupon] : null;
    const couponDiscount = coupon && subtotal >= coupon.min
        ? Math.min(coupon.amount, subtotal)
        : 0;
    const afterCoupon = Math.max(0, Math.round((subtotal - couponDiscount) * 100) / 100);
    const available = orderPointBalance();
    const blocks = usePoints
        ? Math.min(Math.floor(available / POINT_BLOCK), Math.floor(afterCoupon / POINT_VALUE + 1e-9))
        : 0;
    const pointsRedeemed = blocks * POINT_BLOCK;
    const pointsDiscount = blocks * POINT_VALUE;
    const net = Math.max(0, Math.round((afterCoupon - pointsDiscount) * 100) / 100);
    const tax = Math.round(net * TAX_RATE * 100) / 100;
    const tip = tipAmount(net);
    const total = Math.round((net + tax + tip) * 100) / 100;
    return {
        subtotal,
        couponDiscount,
        pointsRedeemed,
        pointsDiscount,
        net,
        tax,
        tip,
        tipPercent: tipShare(tip, net),
        total,
        pointsEarned: Math.round(net),
        available
    };
}

function presetTip(net, rate) {
    return Math.round(net * rate * 100) / 100;
}

function tipAmount(net) {
    if (selectedTip === '12' || selectedTip === '15' || selectedTip === '18') {
        return presetTip(net, Number(selectedTip) / 100);
    }
    if (selectedTip === 'custom') return Math.max(0, customTipAmount);
    return 0;
}

function tipShare(amount, net) {
    if (net <= 0 || amount <= 0) return 0;
    return Math.round((amount / net) * 1000) / 10;
}

function formatShare(value) {
    const rounded = Math.round(Number(value) * 10) / 10;
    return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

function selectTip(choice) {
    selectedTip = choice;
    renderPay();
    if (choice === 'custom') document.getElementById('tipCustomInput').focus();
}

function onCustomTip(event) {
    const cleaned = event.target.value.replace(/[^\d.]/g, '');
    const parts = cleaned.split('.');
    const next = parts.length > 1 ? `${parts[0]}.${parts.slice(1).join('').slice(0, 2)}` : parts[0];
    if (next !== event.target.value) event.target.value = next;
    customTipAmount = Math.round((Number(next) || 0) * 100) / 100;
    selectedTip = 'custom';
    renderPay();
}

function selectPayment(method) {
    paymentMethod = method;
    document.getElementById('payHint').hidden = true;
    document.querySelectorAll('.pay-option').forEach(button => {
        button.classList.toggle('is-selected', button.dataset.method === method);
    });
}

function togglePoints() {
    usePoints = !usePoints;
    renderPay();
}

function selectCoupon(id) {
    const coupon = PAY_COUPONS[id];
    if (!coupon || !couponCanUse(id) || orderSubtotal(readCart()) < coupon.min) return;
    selectedCoupon = selectedCoupon === id ? '' : id;
    renderPay();
}

function renderPay() {
    const copy = payCopy();
    const lang = getCurrentLanguage();
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.getElementById('payTitle').textContent = copy.title;
    document.getElementById('methodLabel').textContent = copy.method;
    document.getElementById('cashName').textContent = copy.cash;
    document.getElementById('cashSub').textContent = copy.cashSub;
    document.getElementById('cardSub').textContent = copy.cardSub;
    document.getElementById('perkLabel').textContent = copy.perks;
    document.getElementById('pointsName').textContent = copy.usePoints;
    document.getElementById('birthdayName').textContent = copy.birthdayName;
    document.getElementById('birthdayHint').textContent = copy.birthdayHint;
    document.getElementById('couponName').textContent = copy.couponName;
    document.getElementById('subtotalLabel').textContent = copy.subtotal;
    document.getElementById('couponLabel').textContent = copy.coupon;
    document.getElementById('pointsLabel').textContent = copy.pointsOff;
    document.getElementById('taxLabel').textContent = copy.tax;
    document.getElementById('tipLabel').textContent = copy.tip;
    document.getElementById('tipNote').textContent = copy.tipNote;
    document.getElementById('tipCustomLabel').textContent = copy.tipCustom;
    document.getElementById('tipCustomCaption').textContent = copy.tipCustomCaption;
    document.getElementById('tipBillLabel').textContent = copy.tip;
    document.getElementById('earnedLabel').textContent = copy.earned;
    document.getElementById('paySubmit').textContent = copy.checkout;
    document.getElementById('payHint').textContent = copy.needMethod;

    const items = readCart();
    const done = document.getElementById('payDone');
    const bar = document.getElementById('payBar');
    if (!items.length && !orderPlacedHere) {
        done.hidden = false;
        done.textContent = copy.empty;
        bar.hidden = true;
        return;
    }

    const bill = quote();
    const birthdayOk = couponCanUse('birthday');
    const couponReady = bill.subtotal >= PAY_COUPONS.off2.min && couponCanUse('off2');
    document.getElementById('pointsHint').textContent = copy.pointsHint(
        bill.available,
        money(Math.floor(bill.available / POINT_BLOCK) * POINT_VALUE)
    );
    document.getElementById('birthdayHint').textContent = birthdayOk ? copy.birthdayHint : copy.couponClosed;
    document.getElementById('couponHint').textContent = couponReady ? copy.couponHint : (couponCanUse('off2') ? copy.couponShort : copy.couponClosed);
    document.getElementById('birthdayRow').classList.toggle('is-disabled', !birthdayOk);
    document.getElementById('couponRow').classList.toggle('is-disabled', !couponReady);
    document.getElementById('pointsRadio').classList.toggle('is-on', usePoints);
    document.getElementById('birthdayRadio').classList.toggle('is-on', selectedCoupon === 'birthday' && birthdayOk);
    document.getElementById('couponRadio').classList.toggle('is-on', selectedCoupon === 'off2' && couponReady);

    document.getElementById('subtotalValue').textContent = money(bill.subtotal);
    document.getElementById('couponLine').hidden = bill.couponDiscount <= 0;
    document.getElementById('couponValue').textContent = moneyOff(bill.couponDiscount);
    document.getElementById('pointsLine').hidden = bill.pointsDiscount <= 0;
    document.getElementById('pointsValue').textContent = moneyOff(bill.pointsDiscount);
    document.getElementById('taxValue').textContent = money(bill.tax);
    document.getElementById('tip12Amount').textContent = money(presetTip(bill.net, 0.12));
    document.getElementById('tip15Amount').textContent = money(presetTip(bill.net, 0.15));
    document.getElementById('tip18Amount').textContent = money(presetTip(bill.net, 0.18));
    document.querySelectorAll('.tip-option').forEach(button => {
        button.classList.toggle('is-selected', button.dataset.tip === selectedTip);
    });
    document.getElementById('tipCustomBox').hidden = selectedTip !== 'custom';
    const customInput = document.getElementById('tipCustomInput');
    if (document.activeElement !== customInput && selectedTip === 'custom') {
        customInput.value = customTipAmount ? customTipAmount.toFixed(2) : '';
    }
    const share = document.getElementById('tipCustomPercent');
    const showShare = selectedTip === 'custom' && customTipAmount > 0;
    share.hidden = !showShare;
    if (showShare) share.textContent = copy.tipPercent(formatShare(bill.tipPercent));
    document.getElementById('tipLine').hidden = bill.tip <= 0;
    document.getElementById('tipBillValue').textContent = money(bill.tip);
    document.getElementById('earnedValue').textContent = String(bill.pointsEarned);
    document.getElementById('payTotal').textContent = money(bill.total);
}

function placeOrder() {
    if (orderPlacedHere) return;
    const items = readCart();
    if (!items.length) return;
    if (!paymentMethod) {
        const hint = document.getElementById('payHint');
        hint.hidden = false;
        document.getElementById('payMethods').classList.add('missing');
        return;
    }
    const table = localStorage.getItem('tableNumber') || '';
    if (!table) {
        window.location.href = `cart.html?lang=${getCurrentLanguage()}`;
        return;
    }
    const bill = quote();
    const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
    const orderId = createOrderId(orders);
    orders.push({
        orderId,
        table,
        items,
        subtotal: bill.subtotal,
        couponDiscount: bill.couponDiscount,
        pointsDiscount: bill.pointsDiscount,
        pointsRedeemed: bill.pointsRedeemed,
        pointsEarned: bill.pointsEarned,
        tax: bill.tax,
        tip: bill.tip,
        tipPercent: bill.tipPercent,
        total: bill.total,
        paymentMethod,
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('placedOrders', JSON.stringify(orders));
    if (bill.couponDiscount > 0 && selectedCoupon && typeof markCouponUsed === 'function') {
        markCouponUsed(selectedCoupon);
    }
    writeCart([]);
    orderPlacedHere = true;
    const copy = payCopy();
    document.getElementById('payBar').hidden = true;
    document.querySelector('.pay-methods').hidden = true;
    document.querySelector('.pay-perk').hidden = true;
    document.getElementById('methodLabel').hidden = true;
    document.getElementById('perkLabel').hidden = true;
    document.getElementById('tipLabel').hidden = true;
    document.getElementById('tipNote').hidden = true;
    document.getElementById('tipOptions').hidden = true;
    document.getElementById('tipCustomBox').hidden = true;
    document.getElementById('payHint').hidden = true;
    const done = document.getElementById('payDone');
    done.hidden = false;
    document.getElementById('payDoneText').textContent = paymentMethod === 'cash' ? copy.placedCash : copy.placedCard;
    document.getElementById('payOrderId').textContent = `${copy.orderId} ${orderId}`;
    document.getElementById('payReviewBtn').textContent = copy.review;
    document.getElementById('payComplaintBtn').textContent = copy.complaint;
    document.getElementById('payFeedback').replaceChildren();
}

function openCheckoutFeedback(mode) {
    mountFeedbackForm(document.getElementById('payFeedback'), {
        mode,
        order: latestPlacedOrder(),
        lang: getCurrentLanguage()
    });
}

function createOrderId(existing) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const used = new Set((existing || []).map(order => String(order.orderId || '').toUpperCase()));
    let id = '';
    do {
        id = '';
        for (let index = 0; index < 6; index += 1) {
            id += alphabet[Math.floor(Math.random() * alphabet.length)];
        }
    } while (used.has(id));
    return id;
}

function goBack() {
    if (orderPlacedHere) {
        window.location.href = `menu.html?lang=${getCurrentLanguage()}`;
        return;
    }
    window.location.href = `cart.html?lang=${getCurrentLanguage()}`;
}

document.addEventListener('DOMContentLoaded', function () {
    if (!localStorage.getItem('tableNumber')) {
        window.location.href = `cart.html?lang=${getCurrentLanguage()}`;
        return;
    }
    renderPay();
    document.getElementById('tipCustomInput').addEventListener('input', onCustomTip);
});
