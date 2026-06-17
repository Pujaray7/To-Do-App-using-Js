let tasks = document.querySelector(".tasks");

let addBtn = document.querySelector("#addBtn");
let input = document.querySelector("#taskInput");
let tasksData = [];
// structure of tasksData
// tasksData = {
//     text:"Learn React",
//     completed: false,
// }



function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasksData))
    // it saves the tasksData with the name tasks
}

function loadTasks() {
    let savedTasks = localStorage.getItem("tasks");// it is a string

    if (savedTasks) {
        tasksData = JSON.parse(savedTasks);// this is an array
    }
}

function renderTasks() {

    tasks.innerHTML = "";

    tasksData.forEach(function (taskObj, index) {

        let task = document.createElement("div");
        task.classList.add("task");

        task.dataset.index = index;
          //dataset is used to  create custom HTML attributes that start with data-.
          // here it will a "data-index =a number" attribute every task element
          // the value of index will increase for each element because it is inside forEach
        let span = document.createElement("span");
        span.textContent = taskObj.text;

        if (taskObj.completed) {
            span.style.textDecoration = "line-through";
            span.style.color = "#8f8f8f";
        }

        let taskActions = document.createElement("div");
        taskActions.classList.add("task-actions");

        let completeBtn = document.createElement("button");
        completeBtn.innerText = "✓";
        completeBtn.classList.add("complete-btn");

        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "🗑";
        deleteBtn.classList.add("delete-btn");

        taskActions.append(completeBtn);
        taskActions.append(deleteBtn);

        task.append(span);
        task.append(taskActions);

        tasks.append(task);

    });

}
addBtn.addEventListener("click", function () {

    let save = {
        text: input.value,
        completed: false
    }
    tasksData.push(save);
    saveTasks();
    loadTasks();
    renderTasks();
    input.value = "";
})

tasks.addEventListener("click", function (e) {
    // console.log(e)
    if (e.target.classList.contains("delete-btn")) {

        const task = e.target.closest(".task");

        const index = task.dataset.index;

        tasksData.splice(index, 1);

        saveTasks();
        loadTasks();
        renderTasks();

    }
    else if (e.target.classList.contains("complete-btn")) {
        const task = e.target.closest(".task");
        const span = task.querySelector("span");

        let index = task.dataset.index;
        tasksData[index].completed = !tasksData[index].completed;
        saveTasks();
        loadTasks();
        renderTasks();


    };
});
loadTasks();
renderTasks();
