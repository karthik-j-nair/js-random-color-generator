let colordiv = document.querySelector(".color-div");
let btn = document.querySelector("#btn");

let c1 = Math.floor(Math.random() * 256);
let c2 = Math.floor(Math.random() * 256);
let c3 = Math.floor(Math.random() * 256);

btn.addEventListener("click", function () {
    let c1 = Math.floor(Math.random() * 256);
    let c2 = Math.floor(Math.random() * 256);
    let c3 = Math.floor(Math.random() * 256);
    colordiv.style.backgroundColor = `rgb(${c1}, ${c2}, ${c3})`;;
});