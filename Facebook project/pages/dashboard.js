// dashboard.js
document.addEventListener("DOMContentLoaded", () => {
    // 1. Check if user is actually logged in
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    
    if (isLoggedIn !== "true") {
        alert("Access denied! Please login first.");
        window.location.href = "login.html";
        return;
    }

    // 2. Get user data to display
    const savedData = localStorage.getItem("facebook_user");
    if (savedData) {
        const user = JSON.parse(savedData);
        
        // Example: If you want to log or inject their name somewhere on the page
        console.log(`Welcome back, ${user.firstName} ${user.surName}!`);
        
        // Optional: If you want to show their name dynamically on the dashboard, 
        // you can uncomment the line below and add an element with id="userWelcome" in HTML
        // document.getElementById("userWelcome").innerText = `Hello, ${user.firstName}`;
    }
});

// 3. Logout Functionality
// Make sure to add id="logoutBtn" to your HTML element (like the bars icon or profile picture)
let logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        // Remove active login status
        localStorage.removeItem("isLoggedIn");
        alert("You have logged out successfully!");
        
        // Send user back to login page
        window.location.href = "login.html";
    });
}