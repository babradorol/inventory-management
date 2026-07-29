const toggle = document.getElementById("togglePassword");
const password = document.getElementById("password");

toggle.onclick = () => {
    password.type =
        password.type === "password"
        ? "text"
        : "password";
};

document.getElementById("loginForm").onsubmit = (e) => {

    e.preventDefault();

    alert("Login Successful");

    window.location.href = "supplier_dashboard.html";

};