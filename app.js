let input = document.querySelector("#input");
let user = document.querySelector(".user");

function save() {
    printMessage();
    input.value = "";
}

function clearFields() {
    emptyMessage();
    // input.value = "";
}

function printMessage() {
    user.innerHTML = "Hallo " + input.value;
}

function emptyMessage() {
    user.innerHTML = "";
}


let body=document.querySelector("body")

function selectColor(color)
{
    body.style.backgroundColor=color
    // if (color==="")

}