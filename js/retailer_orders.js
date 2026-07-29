function placeOrder(){

    alert("Order placed successfully.");

}

function searchProduct(){

    let input=document
    .getElementById("search")
    .value
    .toUpperCase();

    let rows=document.querySelectorAll("#productTable tbody tr");

    rows.forEach(row=>{

        let product=row.cells[1].textContent.toUpperCase();

        row.style.display=
        product.includes(input)?"":"none";

    });

}