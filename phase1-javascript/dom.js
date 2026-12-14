const title = document.getElementById("title");
title.textContent = "このタイトルは書き換えられました";

title.style.color ="red";

const list = document.getElementById("list");

const names = ["サル","キジ","おじいさん"];
for (i=0; i < names.length; i++) {
    const item = document.createElement("li");
    item.textContent = names[i];
    list.appendChild(item);
}

