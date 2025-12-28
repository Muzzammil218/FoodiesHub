/**
 * FoodiesHub Authentication Script
 * Handles: Registration, Login, and Session Management
 */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. REGISTRATION LOGIC ---
    const regForm = document.getElementById('register-form');
    if (regForm) {
        regForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Capture input values
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim().toLowerCase();
            const password = document.getElementById('password').value;

            // Get existing users from "database" (localStorage)
            let users = JSON.parse(localStorage.getItem('db_users')) || [];

            // Check if email is already taken
            const isDuplicate = users.find(user => user.email === email);
            if (isDuplicate) {
                alert("❌ This email is already registered. Try logging in!");
                return;
            }

            // Save new user object
            const newUser = { name, email, password };
            users.push(newUser);
            localStorage.setItem('db_users', JSON.stringify(users));

            alert("🎉 Account created successfully! Please log in.");
            window.location.href = "login.html";
        });
    }

    // --- 2. LOGIN LOGIC ---
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const email = document.getElementById('email').value.trim().toLowerCase();
            const password = document.getElementById('password').value;

            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('db_users')) || [];

            // Find matching credentials
            const foundUser = users.find(u => u.email === email && u.password === password);

            if (foundUser) {
                // Set the session (currentUser)
                localStorage.setItem('currentUser', JSON.stringify({
                    name: foundUser.name,
                    email: foundUser.email
                }));

                alert(`Welcome back, ${foundUser.name}! 🍔`);
                window.location.href = "menu.html";
            } else {
                alert("⚠️ Invalid email or password. Please try again.");
            }
        });
    }
});

/**
 * Global Logout Function
 * Can be called from any page's Navbar
 */
function logout() {
    if (confirm("Are you sure you want to log out?")) {
        localStorage.removeItem('currentUser');
        // Clear cart on logout (Optional - depends on teacher's preference)
        // localStorage.removeItem('cart'); 
        window.location.href = "index.html";
    }
}