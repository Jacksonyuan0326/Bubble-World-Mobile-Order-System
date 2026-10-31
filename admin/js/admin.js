const API_BASE = localStorage.getItem('adminApiBase') || 'http://localhost:8080/api';

console.info('[admin] API base:', API_BASE);

function adminWhen(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    return date.toLocaleString('zh-CN', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function adminStars(count) {
    const score = Number(count) || 0;
    return `${'★'.repeat(score)}${'☆'.repeat(Math.max(0, 5 - score))}`;
}

function orderLine(order, copy) {
    if (!order || !order.items || !order.items.length) return copy.noOrder;
    const names = order.items.map(item => `${item.name} ×${item.quantity}`).join('、');
    return order.orderId ? `${copy.orderId} ${order.orderId} · ${names}` : names;
}

function renderAdminFeedback() {
    const copy = feedbackCopy('zh');
    const complaints = document.getElementById('complaintAdmin');
    const reviews = document.getElementById('reviewAdmin');
    if (!complaints || !reviews) return;

    const complaintList = readFeedbackList(FEEDBACK_COMPLAINTS).slice().reverse();
    complaints.replaceChildren();
    if (!complaintList.length) {
        const empty = document.createElement('p');
        empty.textContent = copy.emptyComplaints;
        complaints.appendChild(empty);
    } else {
        complaintList.forEach(entry => {
            const card = document.createElement('article');
            card.className = 'admin-feedback';
            const title = document.createElement('h3');
            title.textContent = `${adminWhen(entry.createdAt)} · ${entry.status === 'handled' ? copy.handled : copy.open}`;
            const meta = document.createElement('p');
            meta.textContent = orderLine(entry.order, copy);
            const message = document.createElement('p');
            message.className = 'admin-message';
            message.textContent = entry.message || '';
            const label = document.createElement('label');
            label.textContent = copy.measure;
            const input = document.createElement('textarea');
            input.value = entry.measure || '';
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = copy.saveMeasure;
            button.onclick = () => {
                saveComplaintMeasure(entry.id, input.value);
                renderAdminFeedback();
            };
            card.append(title, meta, message, label, input, button);
            complaints.appendChild(card);
        });
    }

    const reviewList = readFeedbackList(FEEDBACK_REVIEWS).slice().reverse();
    reviews.replaceChildren();
    if (!reviewList.length) {
        const empty = document.createElement('p');
        empty.textContent = copy.emptyReviews;
        reviews.appendChild(empty);
    } else {
        reviewList.forEach(entry => {
            const card = document.createElement('article');
            card.className = 'admin-feedback';
            const title = document.createElement('h3');
            title.textContent = adminWhen(entry.createdAt);
            const meta = document.createElement('p');
            meta.textContent = orderLine(entry.order, copy);
            card.append(title, meta);
            (entry.itemRatings || []).forEach(item => {
                const line = document.createElement('p');
                line.className = 'admin-stars';
                line.textContent = `${item.name} ×${item.quantity} ${adminStars(item.stars)}`;
                card.appendChild(line);
            });
            if (!entry.itemRatings && entry.dishStars) {
                const dish = document.createElement('p');
                dish.className = 'admin-stars';
                dish.textContent = `${copy.dishes} ${adminStars(entry.dishStars)}`;
                card.appendChild(dish);
            }
            const overall = document.createElement('p');
            overall.className = 'admin-stars';
            overall.textContent = `${copy.overall} ${adminStars(entry.orderStars || 0)}`;
            const service = document.createElement('p');
            service.className = 'admin-stars';
            service.textContent = `${copy.service} ${adminStars(entry.serviceStars)}`;
            const comment = document.createElement('p');
            comment.className = 'admin-message';
            comment.textContent = entry.comment || '';
            card.append(overall, service, comment);
            reviews.appendChild(card);
        });
    }
}

function lookupAdminOrder(event) {
    event.preventDefault();
    const result = document.getElementById('orderLookupResult');
    const query = (document.getElementById('orderLookup').value || '').trim().toUpperCase();
    result.replaceChildren();
    if (!query) return;
    const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
    const order = orders.find(entry => String(entry.orderId || '').toUpperCase() === query);
    const card = document.createElement('article');
    card.className = 'admin-feedback';
    if (!order) {
        const missing = document.createElement('p');
        missing.textContent = '没有找到该订单';
        card.appendChild(missing);
        result.appendChild(card);
        return;
    }
    const title = document.createElement('h3');
    title.textContent = `订单号 ${order.orderId}`;
    const when = document.createElement('p');
    when.textContent = adminWhen(order.createdAt);
    card.append(title, when);
    (order.items || []).forEach(item => {
        const line = document.createElement('p');
        line.textContent = `${item.name || ''} ×${item.quantity || 1}`;
        card.appendChild(line);
    });
    const total = document.createElement('p');
    total.textContent = `合计 $${Number(order.total || 0).toFixed(2)}`;
    card.appendChild(total);
    result.appendChild(card);
}

function readPlacedOrders() {
    try {
        const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
        return Array.isArray(orders) ? orders : [];
    } catch (error) {
        return [];
    }
}

function renderAnalytics() {
    const root = document.getElementById('analyticsSummary');
    if (!root) return;
    const orders = readPlacedOrders();
    const reviews = readFeedbackList(FEEDBACK_REVIEWS);
    const complaints = readFeedbackList(FEEDBACK_COMPLAINTS);
    const revenue = orders.reduce((sum, order) => sum + (Number(order.total) || 0), 0);
    const tips = orders.reduce((sum, order) => sum + (Number(order.tip) || 0), 0);
    const openCount = complaints.filter(entry => entry.status !== 'handled').length;
    const scores = reviews.map(entry => Number(entry.orderStars) || 0).filter(score => score > 0);
    const average = scores.length
        ? (scores.reduce((sum, score) => sum + score, 0) / scores.length).toFixed(1)
        : '';
    const stats = [
        ['订单数', String(orders.length)],
        ['营业额', `$${revenue.toFixed(2)}`],
        ['小费', `$${tips.toFixed(2)}`],
        ['评价', reviews.length ? `${reviews.length} 条${average ? ` · ${average} 星` : ''}` : '还没有评价'],
        ['投诉', `${openCount} 待处理 · ${complaints.length - openCount} 已处理`]
    ];
    root.replaceChildren();
    stats.forEach(([label, value]) => {
        const card = document.createElement('div');
        card.className = 'admin-stat';
        const name = document.createElement('span');
        name.textContent = label;
        const amount = document.createElement('strong');
        amount.textContent = value;
        card.append(name, amount);
        root.appendChild(card);
    });
}

function showAdminView() {
    const name = (location.hash || '#home').slice(1);
    const view = ['home', 'menu', 'reviews', 'complaints', 'analytics'].includes(name) ? name : 'home';
    document.querySelectorAll('[data-view]').forEach(section => {
        section.hidden = section.dataset.view !== view;
    });
}

document.addEventListener('DOMContentLoaded', function () {
    renderAdminFeedback();
    renderAnalytics();
    showAdminView();
    const form = document.getElementById('orderLookupForm');
    if (form) form.addEventListener('submit', lookupAdminOrder);
});
window.addEventListener('hashchange', showAdminView);
window.addEventListener('storage', function () {
    renderAdminFeedback();
    renderAnalytics();
});
