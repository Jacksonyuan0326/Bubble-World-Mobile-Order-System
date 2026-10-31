function orderPointBalance() {
    const orders = JSON.parse(localStorage.getItem('placedOrders') || '[]');
    const balance = orders.reduce((sum, order) => {
        const earned = order.pointsEarned != null && order.pointsEarned !== ''
            ? Number(order.pointsEarned)
            : Math.round(Number(order.total) || 0);
        return sum + earned - (Number(order.pointsRedeemed) || 0);
    }, 0);
    return Math.max(0, Math.round(balance));
}
