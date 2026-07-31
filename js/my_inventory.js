import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    onValue,
    update
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const table = document.querySelector("#inventoryTable tbody");

let retailer = null;

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    retailer = user;

    loadInventory();

});

function loadInventory() {

    const inventoryRef = ref(
        database,
        "retailerInventory/" + retailer.uid
    );

    onValue(inventoryRef, (snapshot) => {

        table.innerHTML = "";

        if (!snapshot.exists()) {

            table.innerHTML =
            "<tr><td colspan='6'>No Products In Inventory</td></tr>";

            return;

        }

        snapshot.forEach((child) => {

            const data = child.val();

            table.innerHTML += `

            <tr>

                <td>${data.product}</td>

                <td>${data.category}</td>

                <td>Ksh ${data.price}</td>

                <td>${data.quantity}</td>

                <td>

                    <input
                    type="number"
                    id="qty-${child.key}"
                    value="${data.quantity}"
                    min="0"
                    style="width:80px;">

                </td>

                <td>

                    <button
                    onclick="updateStock('${child.key}')">

                    Update

                    </button>

                </td>

            </tr>

            `;

        });

    });

}

window.updateStock = async function(productId){

    const quantity = Number(
        document.getElementById("qty-" + productId).value
    );

    await update(

        ref(
            database,
            "retailerInventory/" +
            retailer.uid +
            "/" +
            productId
        ),

        {
            quantity: quantity
        }

    );

    alert("Stock Updated Successfully");

}

document.getElementById("search").addEventListener("keyup", function(){

    let input = this.value.toUpperCase();

    let rows = document.querySelectorAll("#inventoryTable tbody tr");

    rows.forEach(row=>{

        let product = row.cells[0].textContent.toUpperCase();

        row.style.display =
            product.includes(input) ? "" : "none";

    });

});