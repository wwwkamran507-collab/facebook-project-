// register.js
let firstname = document.getElementById("firstname");
let surname = document.getElementById("surname");
let day = document.getElementById("day");
let month = document.getElementById("month");
let year = document.getElementById("year");
let gender = document.getElementById("gender");
let email = document.getElementById("Email"); 
let password = document.getElementById("password");
let submitBtn = document.getElementById("submit");

const submitHandler = (event) => { 
    event.preventDefault();

    // 1. Validation check
    if (!firstname.value || !surname.value || !email.value || !password.value) {
        alert("Please fill in all required fields!");
        return;
    }

    // 2. Create user object
    const userData = {
        firstName: firstname.value,
        surName: surname.value,
        dob: `${day.value}-${month.value}-${year.value}`,
        gender: gender.value,
        email: email.value.toLowerCase().trim(),
        password: password.value
    };

    // 3. Save to localStorage (Convert object to string)
    localStorage.setItem("facebook_user", JSON.stringify(userData));
    
    alert("Signup Successful! Redirecting to login...");
    
    // 4. Clear fields
    firstname.value = "";
    surname.value = "";
    day.value = "";
    month.value = "";
    year.value = "";
    gender.value = "";
    email.value = "";
    password.value = "";

    // Redirect to login page (change filename if yours is different)
    window.location.href = "login.html";
};

submitBtn.addEventListener("click", submitHandler);
