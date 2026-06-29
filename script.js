/* ==========================================
   DAY 11 - TASK MANAGER
   PART 3A
========================================== */

// ==========================================
// SELECT ELEMENTS
// ==========================================

const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");

const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");

const taskList = document.getElementById("taskList");

const emptyState = document.getElementById("emptyState");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

// ==========================================
// VARIABLES
// ==========================================

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let editIndex = -1;

// ==========================================
// SAVE TO LOCAL STORAGE
// ==========================================

function saveTasks(){

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}

// ==========================================
// GET CURRENT DATE
// ==========================================

function getCurrentDate(){

    const today = new Date();

    return today.toLocaleDateString("en-US",{

        day:"numeric",

        month:"short",

        year:"numeric"

    });

}

// ==========================================
// UPDATE STATISTICS
// ==========================================

function updateStatistics(){

    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task=>task.completed).length;

    completedTasks.textContent = completed;

    pendingTasks.textContent = tasks.length - completed;

}

// ==========================================
// DISPLAY TASKS
// ==========================================

function displayTasks(taskArray = tasks){

    taskList.innerHTML = "";

    if(taskArray.length===0){

        emptyState.style.display="flex";

        updateStatistics();

        return;

    }

    emptyState.style.display="none";

    taskArray.forEach((task,index)=>{

        const taskCard=document.createElement("div");

        taskCard.className="task-card";

        if(task.completed){

            taskCard.classList.add("completed");

        }

        taskCard.innerHTML=`

        <div class="task-info">

            <input
                type="checkbox"
                ${task.completed ? "checked" : ""}
                onchange="toggleTask(${index})">

            <div>

                <h3>${task.name}</h3>

                <span>

                    Created: ${task.date}

                </span>

            </div>

        </div>

        <div class="task-actions">

            <button
            class="edit-btn"
            onclick="editTask(${index})">

            <i class="fa-solid fa-pen"></i>

            </button>

            <button
            class="delete-btn"
            onclick="deleteTask(${index})">

            <i class="fa-solid fa-trash"></i>

            </button>

        </div>

        `;

        taskList.appendChild(taskCard);

    });

    updateStatistics();

}

// ==========================================
// INITIAL LOAD
// ==========================================

displayTasks();

/* ==========================================
   DAY 11 - TASK MANAGER
   PART 3B
========================================== */

// ==========================================
// ADD TASK
// ==========================================

function addTask(){

    const taskName = taskInput.value.trim();

    if(taskName===""){

        alert("Please enter a task.");

        return;

    }

    const task={

        name:taskName,

        completed:false,

        date:getCurrentDate()

    };

    if(editIndex===-1){

        tasks.unshift(task);

    }

    else{

        task.completed=tasks[editIndex].completed;

        tasks[editIndex]=task;

        editIndex=-1;

        addTaskBtn.innerHTML=`
            <i class="fa-solid fa-plus"></i>
            Add Task
        `;

    }

    saveTasks();

    displayTasks();

    taskInput.value="";

    taskInput.focus();

}

// ==========================================
// EDIT TASK
// ==========================================

function editTask(index){

    taskInput.value=tasks[index].name;

    editIndex=index;

    addTaskBtn.innerHTML=`
        <i class="fa-solid fa-pen"></i>
        Update Task
    `;

    taskInput.focus();

}

// ==========================================
// DELETE TASK
// ==========================================

function deleteTask(index){

    const confirmDelete=confirm(
        "Delete this task?"
    );

    if(!confirmDelete){

        return;

    }

    tasks.splice(index,1);

    saveTasks();

    displayTasks();

}

// ==========================================
// TOGGLE COMPLETE
// ==========================================

function toggleTask(index){

    tasks[index].completed=!tasks[index].completed;

    saveTasks();

    displayTasks();

}

// ==========================================
// SEARCH TASKS
// ==========================================

searchInput.addEventListener("input",function(){

    const keyword=this.value.toLowerCase();

    const filtered=tasks.filter(task=>{

        return task.name
        .toLowerCase()
        .includes(keyword);

    });

    displayTasks(filtered);

});

// ==========================================
// FILTER TASKS
// ==========================================

filterSelect.addEventListener("change",function(){

    const value=this.value;

    if(value==="all"){

        displayTasks();

    }

    else if(value==="completed"){

        displayTasks(

            tasks.filter(task=>task.completed)

        );

    }

    else{

        displayTasks(

            tasks.filter(task=>!task.completed)

        );

    }

});

// ==========================================
// BUTTON EVENTS
// ==========================================

addTaskBtn.addEventListener("click",addTask);

// ==========================================
// ENTER KEY
// ==========================================

taskInput.addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        addTask();

    }

});

// ==========================================
// AUTO FOCUS
// ==========================================

window.addEventListener("load",function(){

    taskInput.focus();

});

// ==========================================
// INITIALIZE
// ==========================================

displayTasks();

console.log("Day 11 Task Manager Loaded Successfully");