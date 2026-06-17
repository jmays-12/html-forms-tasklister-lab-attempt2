function buildToDo(taskText) {
    const li = document.createElement("li");
    li.textContent = taskText;

    document.getElementById("tasks").appendChild(li);
}

const form = document.getElementById("create-task-form");
const input = document.getElementById("new-task-description");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = input.value;
    buildToDo(task);
});