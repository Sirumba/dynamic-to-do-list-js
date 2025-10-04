// Setup Event Listener for Page Load
document.addEventListener('DOMContentLoaded', function() {
    
    // Select DOM Elements
    const addButton = document.getElementById('add-task-btn');
    const taskInput = document.getElementById('task-input');
    const taskList = document.getElementById('task-list');

    // Load tasks from Local Storage when page loads
    loadTasks();

    // Function to load tasks from Local Storage
    function loadTasks() {
        const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        storedTasks.forEach(taskText => addTask(taskText, false)); // Load without saving again
    }

    // Create the addTask Function with Local Storage support
    function addTask(taskText, save = true) {
        // If called from button/enter key, get the input value
        if (save) {
            taskText = taskInput.value.trim();
            
            // Check if taskText is not empty
            if (taskText === "") {
                alert("Please enter a task.");
                return;
            }
        }

        // Task Creation and Removal
        // Create a new li element
        const li = document.createElement('li');
        li.textContent = taskText;

        // Create a new button element for removing the task
        const removeButton = document.createElement('button');
        removeButton.textContent = "Remove";
        removeButton.classList.add('remove-btn');

        // Assign an onclick event to remove the li element
        removeButton.onclick = function() {
            taskList.removeChild(li);
            // Remove task from Local Storage
            removeTaskFromStorage(taskText);
        };

        // Append the remove button to the li element
        li.appendChild(removeButton);

        // Append the li to taskList
        taskList.appendChild(li);

        // Save to Local Storage if this is a new task
        if (save) {
            const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
            storedTasks.push(taskText);
            localStorage.setItem('tasks', JSON.stringify(storedTasks));
            
            // Clear the task input field
            taskInput.value = "";
        }
    }

    // Function to remove task from Local Storage
    function removeTaskFromStorage(taskText) {
        let storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
        // Filter out the removed task
        storedTasks = storedTasks.filter(task => task !== taskText);
        // Update Local Storage
        localStorage.setItem('tasks', JSON.stringify(storedTasks));
    }

    // Attach Event Listeners
    // Event listener for the "Add Task" button
    addButton.addEventListener('click', function() {
        addTask('', true);
    });

    // Event listener for the "Enter" key press in the input field
    taskInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTask('', true);
        }
    });
});