// Get HTML elements

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const activeTasks = document.getElementById("activeTasks");
const completedTasks = document.getElementById("completedTasks");

const filterButtons = document.querySelectorAll(".filter");

// Load tasks from Local Storage

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// Save tasks

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add new task

function addTask() {

    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    taskInput.value = "";

    renderTasks();
}

// Display tasks

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active") {
            return !task.completed;
        }

        if (currentFilter === "completed") {
            return task.completed;
        }

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.className = "task-item";

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <input type="checkbox"
                data-action="toggle"
                data-id="${task.id}"
                ${task.completed ? "checked" : ""}>

            <span></span>

            <button class="edit-btn"
                data-action="edit"
                data-id="${task.id}">
                Edit
            </button>

            <button class="delete-btn"
                data-action="delete"
                data-id="${task.id}">
                Delete
            </button>
        `;

        li.querySelector("span").textContent = task.text;

        taskList.appendChild(li);
    });

    emptyMessage.style.display =
        filteredTasks.length === 0 ? "block" : "none";

    updateStats();
}

// Update task statistics

function updateStats() {

    totalTasks.textContent = tasks.length;

    activeTasks.textContent =
        tasks.filter(task => !task.completed).length;

    completedTasks.textContent =
        tasks.filter(task => task.completed).length;
}

// Edit, delete and complete tasks
// Event delegation

taskList.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = Number(button.dataset.id);

    const action = button.dataset.action;

    if (action === "delete") {

        tasks = tasks.filter(task => task.id !== id);

        saveTasks();

        renderTasks();

    }

    if (action === "edit") {

        const task = tasks.find(task => task.id === id);

        const updatedText = prompt("Edit your task:", task.text);

        if (updatedText === null) return;

        if (updatedText.trim() === "") {
            alert("Task cannot be empty!");
            return;
        }

        task.text = updatedText.trim();

        saveTasks();

        renderTasks();
    }

});

// Complete task using checkbox

taskList.addEventListener("change", function(event) {

    if (event.target.dataset.action === "toggle") {

        const id = Number(event.target.dataset.id);

        const task = tasks.find(task => task.id === id);

        if (task) {
            task.completed = event.target.checked;
        }

        saveTasks();

        renderTasks();
    }

});

// Filter tasks

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        renderTasks();

    });

});

// Add button event

addBtn.addEventListener("click", addTask);

// Enter key event

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});

// Initial display

renderTasks();
