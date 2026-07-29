function approveOrder(button){

    let row = button.parentElement.parentElement;

    row.cells[3].textContent = "Approved";

    alert("Order Approved");

}

function rejectOrder(button){

    let row = button.parentElement.parentElement;

    row.cells[3].textContent = "Rejected";

    alert("Order Rejected");

}

function searchOrder(){

    let input = document
        .getElementById("search")
        .value
        .toUpperCase();

    let rows = document.querySelectorAll("#orderTable tbody tr");

    rows.forEach(row=>{

        let retailer = row.cells[0].textContent.toUpperCase();

        row.style.display =
            retailer.includes(input) ? "" : "none";

    });

}