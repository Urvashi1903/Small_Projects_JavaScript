let inp = document.querySelector("input");
let addTaskBtn = document.querySelector("#addTaskBtn");
let ol = document.querySelector("ol");

//to add task in ul list ------
addTaskBtn.addEventListener("click", function(){
    let newTaskLi = document.createElement("li");
    newTaskLi.innerText = inp.value;
    ol.appendChild(newTaskLi);
    inp.value = "";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete");
    newTaskLi.appendChild(deleteBtn);
})

//to delete task by delete button using EVENT DELEGATION method ------
ol.addEventListener("click", function(event){
    if(event.target.nodeName == "BUTTON"){
        event.target.parentElement.remove();
    }
})