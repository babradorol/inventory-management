document.getElementById("registerForm").onsubmit=(e)=>{

e.preventDefault();

const password=document.getElementById("password").value;

const confirm=document.getElementById("confirmPassword").value;

if(password!==confirm){

alert("Passwords do not match");

return;

}

alert("Registration Successful");

window.location.href="login.html";

}