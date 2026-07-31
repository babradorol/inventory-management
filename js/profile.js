import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    get,
    update
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const form = document.getElementById("profileForm");

let currentUser = null;

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    currentUser = user;

    const snapshot = await get(
        ref(database, "users/" + user.uid)
    );

    if (snapshot.exists()) {

        const data = snapshot.val();

        document.getElementById("fullname").value = data.fullname;
        document.getElementById("email").value = data.email;
        document.getElementById("phone").value = data.phone;
        document.getElementById("role").value = data.role;

    }

});

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const fullname =
    document.getElementById("fullname").value.trim();

    const phone =
    document.getElementById("phone").value.trim();

    await update(

        ref(database, "users/" + currentUser.uid),

        {

            fullname: fullname,
            phone: phone

        }

    );

    alert("Profile Updated Successfully");

});