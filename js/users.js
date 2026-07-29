function searchUser(){

let input=document
.getElementById("search")
.value
.toUpperCase();

let rows=document.querySelectorAll("#userTable tbody tr");

rows.forEach(row=>{

let name=row.cells[0].textContent.toUpperCase();

row.style.display=
name.includes(input)?"":"none";

});

}