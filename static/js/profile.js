document.addEventListener('DOMContentLoaded', () => {
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (!user) {
        window.location.href = "login.html";
        return;
    }

    // Display User Info
    document.getElementById('user-name-display').innerText = user.name;
    document.getElementById('user-email-display').innerText = user.email;

    renderOrders();
});

function renderOrders() {
    const container = document.getElementById('orders-list');
    // For this project, we'll create a few fictional orders if none exist
    const orders = [
        { id: "#FH1024", date: "Dec 20, 2024", total: "$24.50", status: "Delivered" },
        { id: "#FH1025", date: "Dec 24, 2024", total: "$12.99", status: "In Transit" }
    ];

    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-info">
                <h4>Order ${order.id}</h4>
                <span>Placed on: ${order.date} • <b>${order.total}</b></span>
            </div>
            <div class="order-status">${order.status}</div>
        </div>
    `).join('');
}

function logoutUser() {
    if(confirm("Do you want to logout?")) {
        localStorage.removeItem('currentUser');
        window.location.href = "index.html";
    }
}