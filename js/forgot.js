document.getElementById("forgotForm").onsubmit=(e)=>{

e.preventDefault();

alert("Password reset link sent.");

window.location.href="login.html";

}