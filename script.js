var taskInput = document.getElementById("task");
var addBtn = document.getElementById("addBtn");
var taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask(){
    let taskText = taskInput.value.trim();
    if(taskText === "") return;

    let task = document.createElement("div");
    task.classList.add("task");
    task.innerText = taskText;

    task.addEventListener("click", function(){
        task.classList.toggle("completed");
    });

    taskList.appendChild(task);
    taskInput.value = "";
}