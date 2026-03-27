let todoList = [];

function addTask(work) {
  todoList.push(work);
  console.log("Task added:", work);
}

function showTasks() {
  console.log("Your Tasks:");
  todoList.forEach((work, index) => {
    console.log(index + 1 + ". " + work);
  });
}

addTask("Study JavaScript");
addTask("Practice coding");
addTask("Impress with codes");
showTasks();
