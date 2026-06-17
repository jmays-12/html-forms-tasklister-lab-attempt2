function buildToDo(taskText) {
    const li = document.createElement("li");
    li.textContent = taskText;

    const list = document.getElementById("tasks");
    list.appendChild(li);
};

document.addEventListener("DOMContentLoaded", () => {

    document
        .getElementById('create-task-form')
        .addEventListener('submit', (event) => {
            event.preventDefault();
            const task = event.target.elements["new-task-description"].value;
            buildToDo(task);
        });
});
