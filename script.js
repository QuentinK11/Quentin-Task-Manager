// Store all task objects in this array
const tasks = [];

// Select the form and task display area
const taskForm = document.getElementById("taskForm");
const taskManager = document.getElementById("taskmanager");
const taskCount = document.getElementById("taskCount");
const errorMessage = document.getElementById("errorMessage");

// Run this code whenever the form is submitted
taskForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const taskNameInput = document.getElementById("taskName");
    const priorityInput = document.getElementById("priority");
    const importantInput = document.getElementById("important");
    const completedInput = document.getElementById("completed");

    const taskName = taskNameInput.value.trim();
    // Prevent empty task names 
    if (taskName === "") {
        errorMessage.textContent = "Please enter a task name.";
        return;
    }
    errorMessage.textContent = "";

    // Create a task Object
    const newTask = {
        id: Date.now(),
        name: taskName,
        priority: priorityInput.value, 
        isImportant: importantInput.checked,
        isCompleted: completedInput.checked,
        date: new Date().toLocaleDateString()
    };
    // Add the task object to the array
    tasks.push(newTask);
    displayTasks();
    // Log the full task list to the console
    console.log(JSON.stringify(tasks));
    // Clear the form
    priorityInput.value = "Medium"
});
// Display every task on the page
function displayTasks() {
    taskManager.innerHTML = "";
    
    if (tasks.length === 0)  {
        taskManager.innerHTML =
        '<p class="empty-message">No tasks have been added yet.</p>';
        
        taskCount.textContent = "0 tasks";
        return;
    }
    tasks.forEach(function (task) {
        const taskCard = document.createElement("div");
        taskCard.className = 
           "task-card priority-" + task.priority.toLowerCase();
        // Important tasks must be highlighted using javascript style
        if (task.isImportant) {
            taskCard.style.backgroundColor = '#ffe1e6';
            taskCard.style.borderColor = "red";
        }
        // Completed tasks must use JavaScript style
        if (task.isCompleted) {
            taskCard.style.textDecoration= "line-through";
            taskCard.style.opacity = "0.65";
        }
        taskCard.innerHTML = `
        <h3>${task.name}</h3> 
        <p><strong>Priority:</strong> ${task.priority}</p>
        <p><strong>Date added:</strong> ${task.date}</p>
        <p>
           <strong>Important:</strong>
           ${task.isImportant ? "Yes" : "No"}
           </p>
           <label>
              <input
                 type"checkbox"
                 ${task.isCompleted ? "checked" : ""}
                 onchange="toggleTask(${task.id})"
                 >
                 Completed
           </label>
           <br>
           <button
              type="button"
              class="delete-button"
              onclick="deleteTask(${task.id})"
              >
                 Delete Task
            </button>
            `;
            taskManager.appendChild(taskCard);
    });
       updateTaskCount();
        
    }
    // Change a task's Completion status 
    function toggleTask(taskId) {
        const selectedTask = tasks.find(function (task) {
            return task.id === taskId;
        });
        if (selectedTask) {
            selectedTask.isCompleted = !selectedTask.isCompleted;
        }
        displayTasks();
        console.log(JSON.stringify(tasks));
    }
    //Delete a task from the asrray 
    function deleteTask(taskId) {
        const taskIndex = tasks.findIndex(function (task) {
            return task.id === taskId; 
        });
        if (taskIndex !== -1) {
            tasks.splice(taskIndex, 1);
        }
        displayTasks();
        console.log(JSON.stringify(tasks));
    }
    //Update the number of tasks shown
    function updateTaskCount() {
        const completedTasks = tasks.filter(function (task) {
            return task.isCompleted;
        }).length;
        taskCount.textContent = 
           completedTasks + " of " + tasks.length + " completed";
    }
    // Show the empty message when the page first loads 
    displayTasks();

