document.addEventListener('DOMContentLoaded', () => {
    renderCart();
});

function renderCart() {
    const container = document.getElementById('cart-items');
    const cart = JSON.parse(localStorage.getItem('cart')) || [];

    if (cart.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding: 50px;">
                <h2>Your cart is empty 🍔</h2>
                <a href="menu.html" class="btn-primary nav-btn" style="display:inline-block; margin-top:20px;">Go to Menu</a>
            </div>`;
        updateTotals(0);
        return;
    }

    container.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}">
            <div class="item-info">
                <h4>${item.name}</h4>
                <p>$${item.price.toFixed(2)}</p>
            </div>
            <button class="btn-remove" onclick="removeFromCart(${index})">Remove</button>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
    updateTotals(subtotal);
}

function updateTotals(subtotal) {
    const tax = subtotal * 0.10;
    const delivery = subtotal > 0 ? 5.00 : 0;
    const total = subtotal + tax + delivery;

    document.getElementById('subtotal').innerText = `$${subtotal.toFixed(2)}`;
    document.getElementById('tax').innerText = `$${tax.toFixed(2)}`;
    document.getElementById('delivery').innerText = `$${delivery.toFixed(2)}`;
    document.getElementById('grand-total').innerText = `$${total.toFixed(2)}`;
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCounter(); // From index.js
}

function processOrder() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const user = JSON.parse(localStorage.getItem('currentUser'));

    if (cart.length === 0) {
        alert("Add some food first!");
        return;
    }

    if (!user) {
        alert("Please login to place an order.");
        window.location.href = "login.html";
        return;
    }

    alert(`Thank you, ${user.name}! Your order has been placed.`);
    localStorage.removeItem('cart');
    window.location.href = "index.html";
}