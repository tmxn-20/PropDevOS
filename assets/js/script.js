console.log("JavaScript is connected");

// Select the task form and task list

const taskForm = document.getElementById("new-task-form");
const taskList = document.getElementById("task-list");

// Task counter

let taskNumber = 0;

// Listen for task submissions

taskForm.addEventListener("submit", function (event) {

    // Prevent the webpage from refreshing

    event.preventDefault();

    // Retrieve information from the form

    const address = document.getElementById("property-address").value.trim();
    const task = document.getElementById("task-description").value.trim();
    const dueDate = document.getElementById("due-date").value;

    // Validate the information

    if (!address || !task || !dueDate) {
        alert("Please complete all fields.");
        return;
    }

    // Create a new task row

    const taskItem = document.createElement("li");
    taskItem.className = "task-item";

    // Generate a unique task number

    taskNumber++;

    // Create the checkbox

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `task-${taskNumber}`;

    // Create the task information container

    const taskDetails = document.createElement("label");
    taskDetails.className = "task-details";
    taskDetails.htmlFor = checkbox.id;

    // Create the property address

    const propertyAddress = document.createElement("span");
    propertyAddress.className = "task-address";
    propertyAddress.textContent = address;

    // Create the task description

    const taskDescription = document.createElement("span");
    taskDescription.className = "task-description";
    taskDescription.textContent = task;

    // Create the due date

    const taskDate = document.createElement("span");
    taskDate.className = "task-date";
    taskDate.textContent = dueDate.split("-").reverse().join("/");

    // Assemble the task information

    taskDetails.append(
        propertyAddress,
        taskDescription,
        taskDate
    );

    // Assemble the task row

    taskItem.append(checkbox, taskDetails);

    // Display the new task

    taskList.prepend(taskItem);
    taskList.parentElement.scrollTop = 0;

    // Clear the form

    taskForm.reset();

    // Close the form

    taskForm.closest("details").open = false;

});