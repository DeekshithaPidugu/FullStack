// Signup Form Validation
document.getElementById("signupForm").addEventListener("submit", function(event) {
    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    // 1. Username check
    if (username.length < 3) {
        alert("Username must be at least 3 characters long!");
        event.preventDefault();
        return;
    }

    // 2. Password length check
    if (password.length < 6) {
        alert("Password must be at least 6 characters long!");
        event.preventDefault();
        return;
    }

    // 3. Password match check
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        event.preventDefault();
        return;
    }

    // 4. Email format check
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email.match(emailPattern)) {
        alert("Please enter a valid email address!");
        event.preventDefault();
    }
});