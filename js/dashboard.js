const user = Auth.getCurrentUser();

if (user) {
    document.getElementById("userName").textContent = user.name;
    document.getElementById("userEmail").textContent = user.email;
}

document.getElementById("logoutButton").addEventListener("click", function () {
    Auth.logout();
    window.location.href = "login.html";
});