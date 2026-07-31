import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    get,
    push,
    set
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const table = document.querySelector("#inventoryTable tbody");

let retailer = null;

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    retailer = user;

    loadProducts();

});

async function loadProducts() {

    table.innerHTML = "";

    const snapshot = await get(ref(database, "supplierProducts"));

    if (!snapshot.exists()) {

        table.innerHTML =
        "<tr><td colspan='7'>No Products Available</td></tr>";

        return;

    }

    snapshot.forEach((supplier) => {

        const supplierId = supplier.key;

        supplier.forEach((product) => {

            const data = product.val();

            table.innerHTML += `

            <tr>

            <td>${data.product}</td>

            <td>${data.category}</td>

            <td>Ksh ${data.price}</td>

            <td>${data.quantity}</td>

            <td>${data.supplierName}</td>

            <td>

            <input
            type="number"
            id="qty-${product.key}"
            min="1"
            max="${data.quantity}"
            value="1"
            style="width:70px;">

            </td>

            <td>

            <button
            onclick="placeOrder(
            '${supplierId}',
            '${product.key}',
            '${data.product}',
            '${data.supplierName}',
            ${data.price}
            )">

            Order

            </button>

            </td>

            </tr>

            `;

        });

    });

}

window.placeOrder = async function(
    supplierId,
    productId,
    product,
    supplierName,
    price
) {

    const quantity =
    document.getElementById("qty-" + productId).value;

    const retailerSnapshot = await get(
        ref(database, "users/" + retailer.uid)
    );

    const retailerData = retailerSnapshot.val();

    const orderRef = push(ref(database, "orders"));

    await set(orderRef, {

        retailerId: retailer.uid,
        retailerName: retailerData.fullname,

        supplierId: supplierId,
        supplierName: supplierName,

        productId: productId,
        product: product,

        quantity: Number(quantity),
        price: Number(price),

        status: "Pending"

    });

    alert("Order Placed Successfully");

}

document.getElementById("search").addEventListener("keyup", function(){

    let input = this.value.toUpperCase();

    let rows = document.querySelectorAll("#inventoryTable tbody tr");

    rows.forEach(row => {

        let product = row.cells[0].textContent.toUpperCase();

        row.style.display =
        product.includes(input) ? "" : "none";

    });

});