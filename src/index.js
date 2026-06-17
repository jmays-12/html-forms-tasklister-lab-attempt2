function buildToDo(taskText) {
    const li = document.createElement("li");
    li.textContent = taskText;

    document.getElementById("tasks").appendChild(li);
}

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("create-task-form")
        .addEventListener("submit", (event) => {
            event.preventDefault();

            const task = document.getElementById("new-task-description").value;

            buildToDo(task);
        });
});