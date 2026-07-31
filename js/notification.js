import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const list = document.getElementById("notificationList");

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    loadNotifications(user.uid);

});

function loadNotifications(uid){

    const notificationsRef = ref(database, "notifications/" + uid);

    onValue(notificationsRef, (snapshot)=>{

        list.innerHTML = "";

        if(!snapshot.exists()){

            list.innerHTML = "<li>No notifications available.</li>";

            return;

        }

        snapshot.forEach((child)=>{

            const data = child.val();

            const li = document.createElement("li");

            li.innerHTML = `

            <strong>${data.title}</strong><br>
            ${data.message}<br>
            <small>${new Date(data.time).toLocaleString()}</small>

            `;

            list.prepend(li);

        });

    });

}