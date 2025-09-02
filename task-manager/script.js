const newTaskButton = document.getElementById("newTaskButton");
const taskList = document.getElementById("taskList");

newTaskButton.addEventListener("click", (event) => {
    event.preventDefault();
    const taskDescription = document.getElementById("newTaskInput").value;
    taskList.innerHTML += `<div>${taskDescription}<button onClick="removeTask(this)">-</button></div>`;
});

const removeTask = (element) => {
    element.parentNode.remove();
}