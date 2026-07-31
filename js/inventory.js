import { auth, database } from "./firebase.js";

import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
    ref,
    push,
    set,
    onValue,
    remove,
    get
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const form = document.getElementById("productForm");
const table = document.querySelector("#productTable tbody");

let currentUser = null;

onAuthStateChanged(auth, (user) => {

    if (!user) {

        window.location.href = "login.html";
        return;

    }

    currentUser = user;

    loadProducts();

});

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const product = document.getElementById("product").value.trim();
    const category = document.getElementById("category").value;
    const price = document.getElementById("price").value;
    const quantity = document.getElementById("quantity").value;

    if (!product || !category || !price || !quantity) {

        alert("Fill all fields.");
        return;

    }

    try {

        // Get supplier information
        const userSnapshot = await get(ref(database, "users/" + currentUser.uid));

        if (!userSnapshot.exists()) {

            alert("Supplier information not found.");
            return;

        }

        const supplier = userSnapshot.val();

        const productRef = push(
            ref(database, "supplierProducts/" + currentUser.uid)
        );

        await set(productRef, {

            product,
            category,
            price,
            quantity,
            supplierId: currentUser.uid,
            supplierName: supplier.fullname

        });

        alert("Product Added Successfully");

        form.reset();

    }

    catch(error){

        alert(error.message);

    }

});

function loadProducts() {

    const productsRef = ref(
        database,
        "supplierProducts/" + currentUser.uid
    );

    onValue(productsRef, (snapshot) => {

        table.innerHTML = "";

        snapshot.forEach((child) => {

            const data = child.val();

            table.innerHTML += `

            <tr>

            <td>${data.product}</td>

            <td>${data.category}</td>

            <td>${data.price}</td>

            <td>${data.quantity}</td>

            <td>

            <button class="delete"
            data-id="${child.key}">

            Delete

            </button>

            </td>

            </tr>

            `;

        });

        document.querySelectorAll(".delete").forEach(btn => {

            btn.onclick = () => {

                if(confirm("Delete Product?")){

                    remove(
                        ref(
                            database,
                            "supplierProducts/" +
                            currentUser.uid +
                            "/" +
                            btn.dataset.id
                        )
                    );

                }

            };

        });

    });

}