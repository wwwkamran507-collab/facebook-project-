// login.js
let loginEmail = document.getElementById("loginEmail");
let loginPassword = document.getElementById("loginPassword");
let loginBtn = document.getElementById("loginBtn");

const loginHandler = (event) => {
    event.preventDefault();

    // 1. Get saved user data from localStorage
    const savedData = localStorage.getItem("facebook_user");

    if (!savedData) {
        alert("No user registered yet! Please sign up first.");
        return;
    }

    // Parse string back to object
    const registeredUser = JSON.parse(savedData);

    // 2. Compare credentials
    if (loginEmail.value.toLowerCase().trim() === registeredUser.email && loginPassword.value === registeredUser.password) {
        alert("Login successful!");
        
        // Create a temporary login session flag
        localStorage.setItem("isLoggedIn", "true");
        
        // Redirect to dashboard page
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid email or password!");
    }
};

loginBtn.addEventListener("click", loginHandler);