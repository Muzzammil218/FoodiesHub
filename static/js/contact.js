document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = document.getElementById('contact-submit');
    const originalText = submitBtn.innerText;
    
    // UI Feedback
    submitBtn.innerText = "Sending...";
    submitBtn.disabled = true;
    submitBtn.style.opacity = "0.7";

    // Simulate API Call
    setTimeout(() => {
        alert("🚀 Message Sent! Our team will get back to you within 24 hours.");
        
        // Reset Form
        document.getElementById('contact-form').reset();
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
        submitBtn.style.opacity = "1";
    }, 1200);
});