// Add Product
function addProduct() {

    let product = document.getElementById("product").value;
    let category = document.getElementById("category").value;
    let price = document.getElementById("price").value;
    let quantity = document.getElementById("quantity").value;

    if(product=="" || category=="" || price=="" || quantity==""){

        alert("Please fill all fields.");
        return;

    }

    let table = document.querySelector("#productTable tbody");

    let row = table.insertRow();

    row.innerHTML = `
        <td>${product}</td>
        <td>${category}</td>
        <td>${price}</td>
        <td>${quantity}</td>
        <td>
            <button onclick="editProduct(this)">Edit</button>
            <button onclick="deleteProduct(this)">Delete</button>
        </td>
    `;

    document.getElementById("product").value = "";
    document.getElementById("category").selectedIndex = 0;
    document.getElementById("price").value = "";
    document.getElementById("quantity").value = "";
}

// Search Product
function searchProduct(){

    let input = document.getElementById("search").value.toUpperCase();

    let rows = document.querySelectorAll("#productTable tbody tr");

    rows.forEach(row=>{

        let product = row.cells[0].textContent.toUpperCase();

        row.style.display =
            product.includes(input) ? "" : "none";

    });

}

// Delete Product
function deleteProduct(button){

    if(confirm("Delete this product?")){

        button.parentElement.parentElement.remove();

    }

}

// Edit Product
function editProduct(button){

    let row = button.parentElement.parentElement;

    document.getElementById("product").value = row.cells[0].textContent;
    document.getElementById("category").value = row.cells[1].textContent;
    document.getElementById("price").value = row.cells[2].textContent;
    document.getElementById("quantity").value = row.cells[3].textContent;

    row.remove();

}