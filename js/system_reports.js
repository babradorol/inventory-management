import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    get
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

onAuthStateChanged(auth, async (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    const uid = user.uid;

    loadReports(uid);

});

async function loadReports(uid) {

    // TOTAL PRODUCTS
    let totalProducts = 0;
    let lowStock = 0;

    const productsSnapshot = await get(
        ref(database, "supplierProducts/" + uid)
    );

    if (productsSnapshot.exists()) {

        productsSnapshot.forEach(product => {

            totalProducts++;

            const data = product.val();

            if (Number(data.quantity) < 10) {

                lowStock++;

            }

        });

    }

    document.getElementById("totalProducts").textContent = totalProducts;
    document.getElementById("lowStock").textContent = lowStock;

    // ORDERS

    let totalOrders = 0;
    let approvedOrders = 0;
    let pendingOrders = 0;
    let rejectedOrders = 0;

    const ordersSnapshot = await get(
        ref(database, "orders")
    );

    if (ordersSnapshot.exists()) {

        ordersSnapshot.forEach(order => {

            const data = order.val();

            if (data.supplierId === uid) {

                totalOrders++;

                if (data.status === "Approved") {

                    approvedOrders++;

                }

                else if (data.status === "Pending") {

                    pendingOrders++;

                }

                else if (data.status === "Rejected") {

                    rejectedOrders++;

                }

            }

        });

    }

    document.getElementById("totalOrders").textContent = totalOrders;

    document.getElementById("approvedOrders").textContent = approvedOrders;

    document.getElementById("pendingOrders").textContent = pendingOrders;

    document.getElementById("rejectedOrders").textContent = rejectedOrders;

}