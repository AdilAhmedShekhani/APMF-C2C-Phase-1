// console.log("Connected")

// let title = document.getElementById("head")

// title.textContent = "Welcome to My Website"
// title.style.color = "Red"

// console.log(title.textContent)

// let para = document.getElementById("text")

// console.log(para.textContent)

// let btn = document.querySelector(".btn")

// console.log(btn.textContent)

// Event Listner

// btn.addEventListener("click", function () {
//     title.textContent = "Aap ne click kia hai";
//     title.style.color = "teal";
// });

// Direct Target Element
// function abc() {
//     title.textContent = "Aap ne click kia hai";
//     title.style.color = "yellow";
// }

// let toggle = document.querySelector("#toggle")

// toggle.addEventListener("click", function () {
//     document.body.classList.toggle("dark")
//     // toggle.textContent = "Light Mode"
// })

// Tasbeeh Counter

let count = 0;

let num = document.querySelector("#count")

// console.log(num)

document.querySelector("#plus").addEventListener("click", function () {

    count++;
    num.textContent = count;
})
document.querySelector("#minus").addEventListener("click", function () {

    count--;
    num.textContent = count;
})

document.querySelector("#more").addEventListener("click", function () {
    document.querySelector("#text").classList.toggle("hide")
})