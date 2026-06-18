const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const category = document.getElementById("category");

const taskContainer = document.getElementById("taskContainer");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const pendingCount = document.getElementById("pendingCount");
const completionRate = document.getElementById("completionRate");

const summaryTotal = document.getElementById("summaryTotal");
const summaryCompleted = document.getElementById("summaryCompleted");
const summaryPending = document.getElementById("summaryPending");

const searchTask = document.getElementById("searchTask");
const filterCategory = document.getElementById("filterCategory");
const clearAll = document.getElementById("clearAll");

const activityLog = document.getElementById("activityLog");
const categoryOverview = document.getElementById("categoryOverview");

let taskId = Date.now();

console.log("Property:", taskInput.value);

console.log(
    "Attribute:",
    taskInput.getAttribute("value")
);

loadTasks();

taskForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") return;

    createTask(title, category.value);

    taskInput.value = "";

});

function createTask(title, taskCategory) {

    const emptyState =
        document.querySelector(".empty-state");

    if (emptyState) {
        emptyState.remove();
    }

    const task =
        document.createElement("div");

    task.className = "task-card";

    task.setAttribute("data-id", taskId++);
    task.setAttribute("data-status", "pending");
    task.setAttribute("data-category", taskCategory);

    task.innerHTML = `
    
        <div class="task-top">

            <h3>${title}</h3>

            <span class="badge ${taskCategory.toLowerCase()}">
                ${taskCategory}
            </span>

        </div>

        <p class="status">
            Pending
        </p>

        <div class="task-actions">

            <button class="edit-btn">
                Edit
            </button>

            <button class="complete-btn">
                Complete
            </button>

            <button class="delete-btn">
                Delete
            </button>

        </div>

    `;

    taskContainer.prepend(task);

    addActivity(`Added "${title}"`);

    updateCounts();
    updateCategories();
    saveTasks();
}

taskContainer.addEventListener("click", function (e) {

    const task =
        e.target.closest(".task-card");

    if (!task) return;

    if (e.target.classList.contains("delete-btn")) {

        const title =
            task.querySelector("h3").innerText;

        task.remove();

        addActivity(`Deleted "${title}"`);

        updateCounts();
        updateCategories();
        saveTasks();

        checkEmptyState();
    }

    if (e.target.classList.contains("complete-btn")) {

        task.classList.toggle("completed");

        const status =
            task.querySelector(".status");

        if (task.classList.contains("completed")) {

            status.innerText = "Completed";

            task.dataset.status =
                "completed";

            addActivity("Task Completed");

        } else {

            status.innerText = "Pending";

            task.dataset.status =
                "pending";
        }

        updateCounts();
        saveTasks();
    }

    if (e.target.classList.contains("edit-btn")) {

        const heading =
            task.querySelector("h3");

        const newTitle =
            prompt(
                "Edit Task",
                heading.innerText
            );

        if (newTitle) {

            heading.innerText = newTitle;

            addActivity(
                `Edited "${newTitle}"`
            );

            saveTasks();
        }
    }

});

searchTask.addEventListener("keyup", function () {

    const value =
        this.value.toLowerCase();

    const tasks =
        document.querySelectorAll(".task-card");

    tasks.forEach(task => {

        const title =
            task.querySelector("h3")
                .innerText
                .toLowerCase();

        task.style.display =
            title.includes(value)
                ? "block"
                : "none";

    });

});

filterCategory.addEventListener(
    "change",
    function () {

        const selected =
            this.value;

        const tasks =
            document.querySelectorAll(".task-card");

        tasks.forEach(task => {

            const category =
                task.dataset.category;

            if (
                selected === "All" ||
                selected === category
            ) {

                task.style.display = "block";

            } else {

                task.style.display = "none";

            }

        });

    });

clearAll.addEventListener("click", () => {

    if (confirm("Delete all tasks?")) {

        taskContainer.innerHTML = "";

        localStorage.removeItem("tasks");

        updateCounts();
        updateCategories();

        checkEmptyState();

        addActivity("Cleared all tasks");
    }

});

function updateCounts() {

    const tasks =
        document.querySelectorAll(".task-card");

    const completed =
        document.querySelectorAll(
            ".task-card.completed"
        );

    const total = tasks.length;

    const done = completed.length;

    const pending = total - done;

    totalCount.innerText = total;
    completedCount.innerText = done;
    pendingCount.innerText = pending;

    summaryTotal.innerText = total;
    summaryCompleted.innerText = done;
    summaryPending.innerText = pending;

    const rate =
        total === 0
            ? 0
            : Math.round((done / total) * 100);

    completionRate.innerText =
        rate + "%";

}

function updateCategories() {

    const tasks =
        document.querySelectorAll(".task-card");

    let study = 0;
    let work = 0;
    let personal = 0;
    let health = 0;

    tasks.forEach(task => {

        const cat =
            task.dataset.category;

        if (cat === "Study") study++;
        if (cat === "Work") work++;
        if (cat === "Personal") personal++;
        if (cat === "Health") health++;

    });

    categoryOverview.innerHTML = `
    
        <li>Study : ${study}</li>
        <li>Work : ${work}</li>
        <li>Personal : ${personal}</li>
        <li>Health : ${health}</li>

    `;

}

function addActivity(text) {

    if (
        activityLog.innerHTML
            .includes("No activity yet")
    ) {

        activityLog.innerHTML = "";
    }

    const li =
        document.createElement("li");

    li.innerText = text;

    activityLog.prepend(li);

}

function checkEmptyState() {

    const tasks =
        document.querySelectorAll(".task-card");

    if (tasks.length === 0) {

        taskContainer.innerHTML = `
        
        <div class="empty-state">

            <i class="fa-solid fa-clipboard-list"></i>

            <h3>No Tasks Yet</h3>

            <p>
                Add your first task
            </p>

        </div>
        
        `;
    }

}

function saveTasks() {

    localStorage.setItem(
        "tasks",
        taskContainer.innerHTML
    );

}

function loadTasks() {

    const saved =
        localStorage.getItem("tasks");

    if (saved) {

        taskContainer.innerHTML = saved;

    }

    updateCounts();
    updateCategories();
}

const menuItems =
    document.querySelectorAll(
        ".sidebar-menu li"
    );

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        document
            .querySelector(
                ".sidebar-menu li.active"
            )
            ?.classList.remove("active");

        item.classList.add("active");

    });

});