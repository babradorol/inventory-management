import { auth, database } from "./firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    set
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

document.getElementById("registerForm").onsubmit = function(e){

    e.preventDefault();

    const fullname = document.getElementById("fullname").value.trim();

    const email = document.getElementById("email").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const role = document.getElementById("role").value;

    const password = document.getElementById("password").value;

    const confirm = document.getElementById("confirmPassword").value;

    if(password !== confirm){

        alert("Passwords do not match.");

        return;

    }

    createUserWithEmailAndPassword(auth,email,password)

    .then((userCredential)=>{

        const user = userCredential.user;

        set(ref(database,"users/"+user.uid),{

            fullname: fullname,

            email: email,

            phone: phone,

            role: role

        })

        .then(()=>{

            alert("Registration Successful!");

            window.location.href="login.html";

        });

    })

    .catch((error)=>{

        alert(error.message);

    });

};