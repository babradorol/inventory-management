import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    onValue,
    update
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const table = document.querySelector("#orderTable tbody");

let supplier = null;

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    supplier = user;

    loadOrders();

});

function loadOrders() {

    const ordersRef = ref(database, "orders");

    onValue(ordersRef, (snapshot) => {

        table.innerHTML = "";

        if (!snapshot.exists()) {

            table.innerHTML =
                "<tr><td colspan='6'>No Orders Found</td></tr>";

            return;

        }

        snapshot.forEach((order) => {

            const data = order.val();

            // Show ONLY orders for this supplier
            if (data.supplierId !== supplier.uid) return;

            table.innerHTML += `

            <tr>

                <td>${data.retailerName}</td>

                <td>${data.product}</td>

                <td>${data.quantity}</td>

                <td>Ksh ${data.price}</td>

                <td>${data.status}</td>

                <td>

                    <button
                    onclick="approveOrder('${order.key}')">

                    Approve

                    </button>

                    <button
                    onclick="rejectOrder('${order.key}')">

                    Reject

                    </button>

                </td>

            </tr>

            `;

        });

    });

}

window.approveOrder = async function(orderId) {

    await update(
        ref(database, "orders/" + orderId),
        {
            status: "Approved"
        }
    );

    alert("Order Approved");

}

window.rejectOrder = async function(orderId) {

    await update(
        ref(database, "orders/" + orderId),
        {
            status: "Rejected"
        }
    );

    alert("Order Rejected");

}

document.getElementById("search").addEventListener("keyup", function () {

    const input = this.value.toUpperCase();

    const rows = document.querySelectorAll("#orderTable tbody tr");

    rows.forEach(row => {

        const retailer = row.cells[0].textContent.toUpperCase();

        row.style.display =
            retailer.includes(input) ? "" : "none";

    });

});