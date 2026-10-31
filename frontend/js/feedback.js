const FEEDBACK_COMPLAINTS = 'guestComplaints';
const FEEDBACK_REVIEWS = 'guestReviews';

function readFeedbackList(key) {
    try {
        const list = JSON.parse(localStorage.getItem(key) || '[]');
        return Array.isArray(list) ? list : [];
    } catch (error) {
        return [];
    }
}

function latestPlacedOrder() {
    const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
    return orders.length ? orders[orders.length - 1] : null;
}

function orderSnapshot(order) {
    if (!order) return null;
    return {
        createdAt: order.createdAt || '',
        orderId: order.orderId || '',
        total: Number(order.total) || 0,
        items: (order.items || []).map(item => ({
            itemId: item.itemId || '',
            name: item.name || '',
            quantity: Number(item.quantity) || 1
        }))
    };
}

function saveComplaint(record) {
    const list = readFeedbackList(FEEDBACK_COMPLAINTS);
    list.push(record);
    localStorage.setItem(FEEDBACK_COMPLAINTS, JSON.stringify(list));
}

function saveReview(record) {
    const list = readFeedbackList(FEEDBACK_REVIEWS);
    list.push(record);
    localStorage.setItem(FEEDBACK_REVIEWS, JSON.stringify(list));
}

function saveComplaintMeasure(id, measure) {
    const list = readFeedbackList(FEEDBACK_COMPLAINTS);
    const entry = list.find(item => item.id === id);
    if (!entry) return;
    entry.measure = measure.trim();
    entry.status = 'handled';
    entry.handledAt = new Date().toISOString();
    localStorage.setItem(FEEDBACK_COMPLAINTS, JSON.stringify(list));
}

function feedbackCopy(lang) {
    if (lang === 'en') {
        return {
            complaint: 'Complaint',
            review: 'Review',
            dishes: 'Dishes',
            overall: 'Overall',
            service: 'Service',
            comment: 'Comment',
            commentPlaceholder: 'Write an overall comment for this order',
            complaintPlaceholder: 'Tell us what went wrong',
            submitComplaint: 'Send to management',
            submitReview: 'Submit review',
            needStars: 'Please rate every dish, the service, and the order',
            needMessage: 'Please describe the complaint',
            complaintDone: 'Sent. Management can review it and follow up.',
            reviewDone: 'Thanks for your review',
            noOrder: 'No order linked',
            orderId: 'Order ID',
            open: 'Waiting',
            handled: 'Handled',
            measure: 'Action taken',
            saveMeasure: 'Save action',
            emptyComplaints: 'No complaints yet',
            emptyReviews: 'No reviews yet'
        };
    }
    return {
        complaint: '投诉',
        review: '评价',
        dishes: '菜品',
        overall: '总体评价',
        service: '服务',
        comment: '评论',
        commentPlaceholder: '写下对这次订单的总体评价',
        complaintPlaceholder: '请描述遇到的问题',
        submitComplaint: '发送给管理端',
        submitReview: '提交评价',
        needStars: '请给每道菜、服务和总体评价打星',
        needMessage: '请填写投诉内容',
        complaintDone: '已发送。管理层可以审阅并跟进处理。',
        reviewDone: '感谢你的评价',
        noOrder: '未关联订单',
        orderId: '订单号',
        open: '待处理',
        handled: '已处理',
        measure: '处理措施',
        saveMeasure: '保存措施',
        emptyComplaints: '还没有投诉',
        emptyReviews: '还没有评价'
    };
}

function starPicker(name, label) {
    const wrap = document.createElement('div');
    wrap.className = 'feedback-stars';
    const title = document.createElement('span');
    title.textContent = label;
    const stars = document.createElement('span');
    stars.className = 'feedback-star-row';
    let value = 0;
    for (let score = 1; score <= 5; score += 1) {
        const star = document.createElement('button');
        star.type = 'button';
        star.className = 'feedback-star';
        star.textContent = '★';
        star.setAttribute('aria-label', String(score));
        star.onclick = () => {
            value = score;
            stars.querySelectorAll('.feedback-star').forEach((button, index) => {
                button.classList.toggle('is-on', index < value);
            });
        };
        stars.appendChild(star);
    }
    wrap.append(title, stars);
    wrap.getValue = () => value;
    return wrap;
}

function mountFeedbackForm(root, options) {
    const copy = feedbackCopy(options.lang);
    const order = orderSnapshot(options.order);
    root.replaceChildren();
    const form = document.createElement('form');
    form.className = 'feedback-form';
    const error = document.createElement('p');
    error.className = 'feedback-error';
    error.hidden = true;

    if (order && order.items.length) {
        const summary = document.createElement('p');
        summary.className = 'feedback-order';
        const names = order.items.map(item => `${item.name} ×${item.quantity}`).join('、');
        summary.textContent = order.orderId ? `${copy.orderId} ${order.orderId} · ${names}` : names;
        form.appendChild(summary);
    }

    let itemPickers = [];
    let orderStars;
    let serviceStars;
    if (options.mode === 'review') {
        itemPickers = (order && order.items ? order.items : []).map(item => ({
            item,
            picker: starPicker('dish', `${item.name} ×${item.quantity}`)
        }));
        itemPickers.forEach(entry => form.appendChild(entry.picker));
        orderStars = starPicker('order', copy.overall);
        orderStars.classList.add('feedback-overall');
        serviceStars = starPicker('service', copy.service);
        form.append(orderStars, serviceStars);
    }

    const field = document.createElement('textarea');
    field.className = 'feedback-text';
    field.rows = 3;
    field.placeholder = options.mode === 'review' ? copy.commentPlaceholder : copy.complaintPlaceholder;
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'feedback-submit';
    submit.textContent = options.mode === 'review' ? copy.submitReview : copy.submitComplaint;
    form.append(field, error, submit);

    form.onsubmit = (event) => {
        event.preventDefault();
        if (options.mode === 'review') {
            const missingDish = itemPickers.some(entry => !entry.picker.getValue());
            const orderScore = orderStars.getValue();
            const serviceScore = serviceStars.getValue();
            if (missingDish || !orderScore || !serviceScore) {
                error.hidden = false;
                error.textContent = copy.needStars;
                return;
            }
            saveReview({
                id: `review-${Date.now()}`,
                createdAt: new Date().toISOString(),
                order,
                itemRatings: itemPickers.map(entry => ({
                    itemId: entry.item.itemId,
                    name: entry.item.name,
                    quantity: entry.item.quantity,
                    stars: entry.picker.getValue()
                })),
                orderStars: orderScore,
                serviceStars: serviceScore,
                comment: field.value.trim()
            });
        } else {
            const message = field.value.trim();
            if (!message) {
                error.hidden = false;
                error.textContent = copy.needMessage;
                return;
            }
            saveComplaint({
                id: `complaint-${Date.now()}`,
                createdAt: new Date().toISOString(),
                order,
                message,
                status: 'open',
                measure: ''
            });
        }
        root.replaceChildren();
        const done = document.createElement('p');
        done.className = 'feedback-done';
        done.textContent = options.mode === 'review' ? copy.reviewDone : copy.complaintDone;
        root.appendChild(done);
        if (options.onDone) options.onDone();
    };
    root.appendChild(form);
}
