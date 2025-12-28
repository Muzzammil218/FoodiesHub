const menuData = [
    { id: 1, name: "Margherita Pizza", price: 1200, category: "pizza", img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=500" },
    { id: 2, name: "Classic Beef Burger", price: 950, category: "burgers", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500" },
    { id: 3, name: "Chocolate Lava Cake", price: 699, category: "desserts", img: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500" },
    { id: 4, name: "Pepperoni Feast", price: 1550, category: "pizza", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500" },
    // Add more items here...
];

document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('menu-grid');
    const searchInput = document.getElementById('menu-search');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function displayMenu(items) {
        grid.innerHTML = items.map(item => `
            <div class="food-card">
                <div class="food-img">
                    <span class="category-tag">${item.category.toUpperCase()}</span>
                    <img src="${item.img}" alt="${item.name}">
                </div>
                <div class="food-info">
                    <h3>${item.name}</h3>
                    <span class="price">Rs.${item.price.toFixed(2)}</span>
                    <button class="add-btn" onclick="addToCart(${item.id})">Add to Cart</button>
                </div>
            </div>
        `).join('');
    }

    // Filter Logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const cat = btn.dataset.category;
            const filtered = cat === 'all' ? menuData : menuData.filter(i => i.category === cat);
            displayMenu(filtered);
        });
    });

    // Search Logic
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = menuData.filter(i => i.name.toLowerCase().includes(term));
        displayMenu(filtered);
    });

    displayMenu(menuData);
});

function addToCart(id) {
    const item = menuData.find(i => i.id === id);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Call the global counter update in index.js
    if (typeof updateCartCounter === 'function') {
        updateCartCounter();
    }
    
    // Nice feedback toast/alert
    alert(`${item.name} added to cart!`);
}