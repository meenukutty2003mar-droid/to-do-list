// Move to todo page
document.getElementById("enterBtn").addEventListener("click", () => {
    document.getElementById("logoPage").style.display = "none";
    document.getElementById("appPage").style.display = "block";
});

// Add task
document.getElementById("addBtn").addEventListener("click", addTask);

function addTask(){
    let taskInput = document.getElementById("taskInput");
    let text = taskInput.value.trim();
    if(text === "") return;

    let li = document.createElement("li");
    li.className = "task";

    li.innerHTML = `
        <span class="taskText">${text}</span>
        <button class="tickBtn">✓</button>
        <button class="deleteBtn">Delete</button>
    `;

    document.getElementById("taskList").appendChild(li);
    taskInput.value = "";

    // Tick button
    li.querySelector(".tickBtn").addEventListener("click", () => {
        li.classList.add("done");
        li.querySelector(".tickBtn").style.display = "none";
        li.querySelector(".deleteBtn").style.display = "block";
    });

    // Delete button
    li.querySelector(".deleteBtn").addEventListener("click", () => {
        li.remove();
    });
}
