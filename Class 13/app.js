// console.log("Connected")

// let form = document.querySelector("#f");

// console.log(form)

// form.addEventListener("submit", function (e) {
//     e.preventDefault();
//     let name = document.querySelector("#name").value.trim();
//     let msg = document.querySelector("#msg")

//     if (name === "") {
//         msg.textContent = "Please Enter Your name";
//         msg.style.color = "red";
//     }
// })

document.querySelector("#f").addEventListener("submit", function (e) {
    e.preventDefault();
    let email = document.querySelector("#email").value;
    let pw = document.querySelector("#pw").value;
    let msg = document.querySelector("#msg");

    if (!email.includes("@")) {
        msg.textContent = "Please Enter a Valid Email Address";
    } else if (pw.length < 10) {
        msg.textContent = "Password must be at least 10 character";
    }
    else {
        msg.textContent = "";
    }
});

// Password Match
// let p1 = document.querySelector("#p1");
// let p2 = document.querySelector("#p2");
// let msg = document.querySelector("#msg")

// function check() {
//     if (p1.value === p2.value && p1.value.length >= 8) {
//         msg.textContent = "Password Match";
//         msg.style.color = "green";
//     } else {
//         msg.textContent = "Password not matched";
//         msg.style.color = "Red";
//     }
// }

// p1.addEventListener("input", check)
// p2.addEventListener("input", check)