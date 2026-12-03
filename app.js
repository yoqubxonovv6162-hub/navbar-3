
let input = document.getElementById("input");
let cart = document.querySelectorAll("section");
let text = document.getElementById("text");

input.addEventListener("input", function () {

    let fuu = input.value.trim().toLowerCase();

    let matn = false;

    cart.forEach(hero => {

        let name = hero.querySelector("h1").textContent.toLowerCase();

        if (name.includes(fuu)) {
            hero.style.display = "block";
            matn = true;
        } else {
            hero.style.display = "none";
        }

    });

    if (matn) {
        text.style.display = "none";
    } else {
        text.style.display = "block";
    }

}); 