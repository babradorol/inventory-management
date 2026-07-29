function searchProduct(){

    let input=document
    .getElementById("search")
    .value
    .toUpperCase();

    let rows=document.querySelectorAll("#inventoryTable tbody tr");

    rows.forEach(row=>{

        let product=row.cells[0].textContent.toUpperCase();

        row.style.display=
        product.includes(input)?"":"none";

    });

}