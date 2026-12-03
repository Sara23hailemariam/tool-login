// Already logged in? Skip the login page.
if (Auth.isLoggedIn()) {
    window.location.replace("dashboard.html");
}

const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const rememberInput = document.getElementById("remember");
const loginButton = document.getElementById("loginButton");
const togglePassword = document.getElementById("togglePassword");
const formMessage = document.getElementById("formMessage");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function showMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = "message " + type;
    formMessage.hidden = false;
}

function setFieldError(input, errorId, text) {
    document.getElementById(errorId).textContent = text;
    input.classList.toggle("invalid", text !== "");
}

function validate(email, password) {
    let valid = true;
    setFieldError(emailInput, "emailError", "");
    setFieldError(passwordInput, "passwordError", "");

    if (email === "") {
        setFieldError(emailInput, "emailError", "Enter your email");
        valid = false;
    } else if (!emailPattern.test(email)) {
        setFieldError(emailInput, "emailError", "Enter a valid email address");
        valid = false;
    }

    if (password === "") {
        setFieldError(passwordInput, "passwordError", "Enter your password");
        valid = false;
    }
    return valid;
}

// Message shown after a successful registration (register.js redirects here).
if (new URLSearchParams(window.location.search).get("registered") === "1") {
    showMessage("Account created. You can log in now.", "success");
}

togglePassword.addEventListener("click", function () {
    const hidden = passwordInput.type === "password";
    passwordInput.type = hidden ? "text" : "password";
    togglePassword.textContent = hidden ? "Hide" : "Show";
    togglePassword.setAttribute("aria-label", hidden ? "Hide password" : "Show password");
});

form.addEventListener("submit", async function (event) {
    event.preventDefault();
    formMessage.hidden = true;

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!validate(email, password)) {
        return;
    }

    loginButton.disabled = true;
    const result = await Auth.login(email, password, rememberInput.checked);
    loginButton.disabled = false;

    if (!result.ok) {
        showMessage(result.error, "error");
        passwordInput.value = "";
        passwordInput.focus();
        return;
    }

    window.location.href = "dashboard.html";
});