document.addEventListener('DOMContentLoaded', () => {
    displayOrders();
});

function displayOrders() {
    const ordersContainer = document.getElementById('orders-container');
    const orders = JSON.parse(localStorage.getItem('orders')) || [];

    if (orders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="no-orders">
                <h2>No orders yet!</h2>
                <p>Hungry? Head over to our menu to place your first order.</p>
                <br>
                <a href="menu.html" class="btn-main">View Menu</a>
            </div>
        `;
        return;
    }

    // Display orders (reversed to show newest first)
    ordersContainer.innerHTML = orders.reverse().map(order => `
        <div class="order-card">
            <div class="order-header">
                <span class="order-id">ID: ${order.id}</span>
                <span class="order-date">${order.date}</span>
            </div>
            <div class="order-details">
                <div>
                    <p class="item-count">Items: <strong>${order.items.length}</strong></p>
                    <span class="status-badge">Delivered</span>
                </div>
                <div class="order-total">
                    Total Paid: $${order.total.toFixed(2)}
                </div>
            </div>
        </div>
    `).join('');
}