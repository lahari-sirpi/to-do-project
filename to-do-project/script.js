const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskPriority = document.getElementById("taskPriority");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clearAllBtn = document.getElementById("clearAllBtn");

window.onload = loadTasks;


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
});


clearAllBtn.addEventListener("click", () => {
    taskList.innerHTML = "";
    saveTasks();
});

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    createTaskElement(text, taskCategory.value, taskPriority.value, false);

    taskInput.value = "";
    saveTasks();
}

function createTaskElement(text, category, priority, completed) {

    const li = document.createElement("li");
    li.className = "task-item";

    const categoryClass =
        category === "Work" ? "cat-work" :
        category === "Home" ? "cat-home" :
        category === "Study" ? "cat-study" :
        "cat-general";

    const priorityClass =
        priority === "High" ? "priority-high" :
        priority === "Low" ? "priority-low" :
        "priority-normal";

    li.innerHTML = `
        <div>
            <span class="task-chip ${categoryClass}">${category}</span>
            <span class="task-chip ${priorityClass}">${priority}</span>
            <span class="task-text ${completed ? "completed" : ""}">${text}</span>
        </div>

        <button class="delete-btn">Delete</button>
    `;


    li.querySelector(".task-text").addEventListener("click", function () {
        this.classList.toggle("completed");
        saveTasks();
    });

    li.querySelector(".delete-btn").addEventListener("click", function () {
        li.remove();
        saveTasks();
    });

    taskList.appendChild(li);
}


function saveTasks() {
    const tasks = [];

    document.querySelectorAll(".task-item").forEach(task => {
        tasks.push({
            text: task.querySelector(".task-text").innerText,
            completed: task.querySelector(".task-text").classList.contains("completed"),
            category: task.querySelector(".task-chip").innerText,
            priority: task.querySelectorAll(".task-chip")[1].innerText
        });
    });

    localStorage.setItem("todoTasks", JSON.stringify(tasks));
}

function loadTasks() {
    const stored = JSON.parse(localStorage.getItem("todoTasks")) || [];

    stored.forEach(task => {
        createTaskElement(task.text, task.category, task.priority, task.completed);
    });
}
