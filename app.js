let registrationBtn = document.getElementById("registrationBtn");
let signinBtn = document.getElementById("signinBtn");
let nameField = document.getElementById("nameField");
let phoneField = document.getElementById("phoneField");
let title = document.getElementById("title");
let submitBtn = document.getElementById("submitBtn");

let signUp = true;

window.onload = function () {
    registrationBtn.click();
};

signinBtn.onclick = function () {
    nameField.style.display = "none";
    phoneField.style.display = "none";
    title.innerHTML = "Sign In";
    submitBtn.innerHTML = "Login";
    signinBtn.classList.add("active");
    registrationBtn.classList.remove("active");
    signUp = false;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
};

registrationBtn.onclick = function () {
    nameField.style.display = "flex";
    phoneField.style.display = "flex";
    title.innerHTML = "Sign Up";
    submitBtn.innerHTML = "Register";
    registrationBtn.classList.add("active");
    signinBtn.classList.remove("active");
    signUp = true;

    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
};

submitBtn.onclick = function (e) {
    e.preventDefault();
    let isValid = true;
    document.querySelectorAll(".error").forEach(el => el.textContent = "");

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    const nameRegex = /^[A-Za-z\s]+$/;
    const phoneRegex = /^03\d{2}-\d{7}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&+=!]).{6,}$/;

    if (signUp) {
        let name = document.getElementById("name").value.trim();
        let phone = document.getElementById("phone").value.trim();

        if (name === "") {
            nameField.querySelector(".error").textContent = "Name is required";
            isValid = false;
        } else if (!nameRegex.test(name)) {
            nameField.querySelector(".error").textContent = "Name must contain only letters and spaces";
            isValid = false;
        }

        if (!phoneRegex.test(phone)) {
            phoneField.querySelector(".error").textContent = "Enter valid phone number (e.g., 0312-0123456)";
            isValid = false;
        }

        if (email === "") {
            document.getElementById("email").parentElement.querySelector(".error").textContent = "Email is required";
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById("email").parentElement.querySelector(".error").textContent = "Enter a valid email format";
            isValid = false;
        }

        if (password === "") {
            document.getElementById("password").parentElement.querySelector(".error").textContent = "Password is required";
            isValid = false;
        } else if (!passwordRegex.test(password)) {
            document.getElementById("password").parentElement.querySelector(".error").textContent =
                "6 character (uppercase, lowercase, number & symbol)";
            isValid = false;
        }

        if (isValid) {
            const existingUser = localStorage.getItem(email);
            if (existingUser) {
                document.getElementById("email").parentElement.querySelector(".error").textContent = "This email is already registered";
                alert("Registration Failed: Email already exists.");
            } else {
                localStorage.setItem(email, JSON.stringify({ name: name, phone: phone, password: password }));
                alert("Registered Successfully!");
                signinBtn.click();
            }
        }
    
        } else {
        if (email === "") {
            document.getElementById("email").parentElement.querySelector(".error").textContent = "Email is required";
            isValid = false;
        } else if (!emailRegex.test(email)) {
            document.getElementById("email").parentElement.querySelector(".error").textContent = "Enter a valid email address";
            isValid = false;
        }

        if (password === "") {
            document.getElementById("password").parentElement.querySelector(".error").textContent = "Password is required";
            isValid = false;
        }

        if (isValid) {
            const storedUser = localStorage.getItem(email);
            if (storedUser) {
                const userData = JSON.parse(storedUser);
                if (userData.password === password) {
                    alert("Logged In Successfully!");
                } else {
                    document.getElementById("password").parentElement.querySelector(".error").textContent = "Incorrect password";
                    alert("Login Failed: Incorrect password.");
                }
            } else {
                document.getElementById("email").parentElement.querySelector(".error").textContent = "Email not found. Please register.";
                alert("Login Failed: User not found. Please register.");
            }
        }
    }
};
