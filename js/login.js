import { auth, database } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    get
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

console.log("login.js loaded");

const toggle = document.getElementById("togglePassword");
const password = document.getElementById("password");

toggle.onclick = () => {
    password.type = password.type === "password" ? "text" : "password";
};

document.getElementById("loginForm").onsubmit = function(e){

    e.preventDefault();

    console.log("Login clicked");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth,email,password)

    .then((userCredential)=>{

        console.log("Authentication successful");

        const uid = userCredential.user.uid;

        console.log("UID:", uid);

        return get(ref(database,"users/"+uid));

    })

    .then((snapshot)=>{

        console.log("Database snapshot:", snapshot.val());

        if(!snapshot.exists()){
            alert("User not found.");
            return;
        }

        const user = snapshot.val();

        console.log("Role:", user.role);

        if(user.role === "Supplier"){
            window.location.href = "supplier.html";
        }
        else if(user.role === "Retailer"){
            window.location.href = "retailer.html";
        }
        else if(user.role === "Admin"){
            window.location.href = "admin.html";
        }
        else{
            alert("Invalid user role.");
        }

    })

    .catch((error)=>{

        console.error(error);

        alert(error.message);

    });

};