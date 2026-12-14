const input = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoList  = document.getElementById("todoList");


addButton.addEventListener("click", function() {
    const text = input.value; //textに記載した内容を写し取る
    if (text === "") {
        return;
    } 
    const item = document.createElement("li");
    const finishBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    item.textContent = text;
    finishBtn.textContent = "完了";
    finishBtn.style.marginLeft = "20px";
    deleteBtn.textContent = "削除";
    deleteBtn.style.marginLeft = "10px";
    todoList.appendChild(item);
    item.appendChild(finishBtn);
    item.appendChild(deleteBtn);
    
    finishBtn.addEventListener("click", function() {
    item.style.textDecoration = "line-through";
    });

    input.value = "";

    let i = 0;
    finishBtn.addEventListener("click", function() {
        i++;
        if(i % 2 === 1) {
            item.style.textDecoration = "line-through";
        } else {
            item.style.textDecoration = "none";
        }
    });

    deleteBtn.addEventListener("click", function() {
        item.remove();
    })


 });

    
   
input.addEventListener("keydown", function(event) {
        if(event.key === "Enter" && !event.isComposing) {
            addButton.click();
        }
});