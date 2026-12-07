const form = document.getElementById("registerForm");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("fullname").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
        document.getElementById("confirmPassword").value;

    if (name === "" || email === "" ||
        password === "" || confirmPassword === "") {
        alert("Please fill in all fields");
        return;
    }

    if (password.length < 8) {
        alert("Password must contain at least 8 characters");
        return;
    }

    if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }

    const result = await Auth.saveUser({ name: name, email: email, password: password });

    if (!result.ok) {
        alert(result.error);
        return;
    }

    window.location.href = "login.html?registered=1";
});