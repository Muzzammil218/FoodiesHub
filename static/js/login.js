/**
 * FoodiesHub - Login Logic
 * Handles user authentication and session creation
 */

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    const loginBtn = document.getElementById('login-submit');

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // 1. Capture and Clean Input Data
            const email = document.getElementById('login-email').value.trim().toLowerCase();
            const password = document.getElementById('login-pass').value;

            // 2. Visual Feedback: Loading State
            const originalBtnText = loginBtn.innerText;
            loginBtn.innerText = "Verifying...";
            loginBtn.disabled = true;
            loginBtn.style.opacity = "0.7";
            loginBtn.style.cursor = "not-allowed";

            // 3. Simulate a small network delay for a professional feel
            setTimeout(() => {
                // Fetch users from LocalStorage (Our mock database)
                const users = JSON.parse(localStorage.getItem('db_users')) || [];

                // 4. Validate Credentials
                const authenticatedUser = users.find(user => 
                    user.email === email && user.password === password
                );

                if (authenticatedUser) {
                    // SUCCESS: Create Session
                    const sessionData = {
                        name: authenticatedUser.name,
                        email: authenticatedUser.email,
                        loginTime: new Date().toLocaleString()
                    };
                    
                    localStorage.setItem('currentUser', JSON.stringify(sessionData));

                    // Show success feedback
                    alert(`Welcome back, ${authenticatedUser.name}! 👋`);
                    
                    // Redirect to Menu/Home
                    window.location.href = "menu.html";
                } else {
                    // FAILURE: Reset Button and Alert
                    alert("❌ Invalid email or password. Please try again.");
                    
                    loginBtn.innerText = originalBtnText;
                    loginBtn.disabled = false;
                    loginBtn.style.opacity = "1";
                    loginBtn.style.cursor = "pointer";
                }
            }, 800); // 800ms delay for realistic "Processing" feel
        });
    }
});

/**
 * Helper: Check if a user is already logged in
 * If they are, redirect them away from the login page
 */
function checkExistingSession() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        window.location.href = "menu.html";
    }
}

// Optional: Run session check on page load
// checkExistingSession();