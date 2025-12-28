/**
 * FoodiesHub - Registration Logic
 * Handles new account creation and LocalStorage database management
 */

document.addEventListener('DOMContentLoaded', () => {
    const registerForm = document.getElementById('register-form');
    const regBtn = document.getElementById('reg-submit');

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // 1. Capture Form Data
            const fullName = document.getElementById('reg-name').value.trim();
            const email = document.getElementById('reg-email').value.trim().toLowerCase();
            const password = document.getElementById('reg-pass').value;
            const termsAccepted = document.getElementById('terms').checked;

            // 2. Basic Validation Logic
            if (!termsAccepted) {
                alert("Please agree to the Terms & Conditions to proceed.");
                return;
            }

            if (password.length < 8) {
                alert("Password must be at least 8 characters long.");
                return;
            }

            // 3. Visual Feedback: Loading State
            const originalText = regBtn.innerText;
            regBtn.innerText = "Creating Account...";
            regBtn.disabled = true;
            regBtn.style.opacity = "0.7";

            // 4. Database Simulation (LocalStorage)
            setTimeout(() => {
                let users = JSON.parse(localStorage.getItem('db_users')) || [];

                // Check if the email is already registered
                const userExists = users.some(user => user.email === email);

                if (userExists) {
                    alert("❌ This email is already registered. Please login or use a different email.");
                    
                    // Reset Button
                    regBtn.innerText = originalText;
                    regBtn.disabled = false;
                    regBtn.style.opacity = "1";
                } else {
                    // 5. Create New User Object
                    const newUser = {
                        id: Date.now(), // Unique ID based on timestamp
                        name: fullName,
                        email: email,
                        password: password, // In a real app, this would be hashed
                        joinDate: new Date().toISOString()
                    };

                    // 6. Save to "Database"
                    users.push(newUser);
                    localStorage.setItem('db_users', JSON.stringify(users));

                    // 7. Success Feedback
                    alert(`Success! Account created for ${fullName}. You can now login.`);
                    
                    // Redirect to Login Page
                    window.location.href = "login.html";
                }
            }, 1000); // 1-second delay for a high-quality feel
        });
    }
});