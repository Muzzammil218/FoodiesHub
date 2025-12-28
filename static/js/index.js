/**
 * FoodiesHub - Global JavaScript
 * Handles Theme Toggle, Cart Counter, and Navbar Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize functions on every page load
    initTheme();
    updateCartCounter();
    handleNavbarAuth();
});

/* --- 1. Theme Toggle Logic --- */
function toggleDark() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    
    if (body.getAttribute('data-theme') === 'dark') {
        body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        themeBtn.innerText = "🌙";
    } else {
        body.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeBtn.innerText = "☀️";
    }
}

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const themeBtn = document.getElementById('theme-toggle');
    
    if (savedTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        if (themeBtn) themeBtn.innerText = "☀️";
    }
}

/* --- 2. Global Cart Counter --- */
function updateCartCounter() {
    const counterElement = document.getElementById('cart-count');
    if (counterElement) {
        const cart = JSON.parse(localStorage.getItem('cart')) || [];
        counterElement.innerText = cart.length;
        
        // Add a small "pop" animation if item was just added
        counterElement.classList.add('bump');
        setTimeout(() => counterElement.classList.remove('bump'), 300);
    }
}

/* --- 3. Navbar Auth Logic (Login vs Logout) --- */
function handleNavbarAuth() {
    const authBtn = document.getElementById('nav-auth-btn');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));

    if (authBtn && currentUser) {
        // Change "Login" button to "Logout" if user is signed in
        authBtn.innerText = "Logout";
        authBtn.classList.add('btn-logout');
        authBtn.href = "#"; // Prevent navigation
        
        authBtn.onclick = (e) => {
            e.preventDefault();
            if(confirm("Are you sure you want to logout?")) {
                localStorage.removeItem('currentUser');
                window.location.reload(); // Refresh to update UI
            }
        };
    }
}

/* --- 4. Smooth Scrolling for Anchor Links --- */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

document.getElementById('newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('news-email').value;
    const btn = this.querySelector('button');
    
    btn.innerText = "Saving...";
    btn.disabled = true;

    setTimeout(() => {
        // Here you would normally send the email to your database
        this.innerHTML = `<h3 style="color: var(--primary); animation: fadeIn 0.5s ease;">🎉 Check your inbox, 20% off code sent to ${email}!</h3>`;
    }, 1500);
});