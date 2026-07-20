let input = document.getElementById("text");
let button = document.getElementById("btn");
let list = document.getElementById("list");

button.addEventListener("click", function(){

    if(input.value.trim() === ""){
        return;
    }

    let card = document.createElement("div");
    card.textContent = input.value;

    card.classList.add("card");

    list.append(card);

    input.value = "";
});