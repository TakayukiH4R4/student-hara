console.log("準備OK");

const title = document.getElementById("title");

console.log(title.textContent);

title.textContent = "JavaScriptで書き換えました";

//getElementByIdで取得したtitleはオブジェクトということがわかる
console.log(typeof title);
console.log(title.textContent);
console.log(title.id);
console.log(title.tagName);
console.log(title.outerHTML);

//cssみたいに要素のスタイルを変えることもできる
//#title { color: red; }みたいな感じ
title.style.color = "red";

//htmlにあるタグに要素を追加する
const list = document.getElementById("list");
const item = document.createElement("li");
item.textContent = "ぶどう";
list.appendChild(item);

//要素を削除する
const notice = document.getElementById("notice");
notice.remove();

//クリックイベントを作成する
const button = document.getElementById("changeBtn");
const message = document.getElementById("message");

let i = 0;

button.addEventListener("click", function(){
    i++;
        if (i % 2 === 1) {
        message.textContent = "ボタンが押されました";
        } else {
            message.textContent = "まだ押されていません";
        }

    //ボタンが押されたらメッセージを変更する処理(トグル式にしてみた)
});

const input = document.getElementById("nameInput");
const counter = document.getElementById("counter");

input.addEventListener("input", function() {
    counter.textContent = input.value.length + " 文字";
});