const nameInput = document.getElementById("nameInput");
const counter = document.getElementById("counter");
const check = document.getElementById("check");

nameInput.addEventListener("input", function() {
    counter.textContent = "現在"+nameInput.value.length+"文字"


if(nameInput.value.length > 0 && nameInput.value.length <= 10) {
    check.textContent = "OK";
    check.style.color = "blue";
} else if (nameInput.value.length >10 ) {
    check.textContent = "10文字以内にしてください";
    check.style.color = "red";
} else {
    check.textContent = "入力されていません";
    check.style.color = "black";
}
});
//10文字以内ならOK、１０文字以上は「１０文字以内にしてください」と表示