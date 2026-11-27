// The browser sends requests to Nginx. Nginx forwards /api to the backend.
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const message = document.getElementById("message");

async function loadTasks() {
  try {
    const response = await fetch("/api/tasks");
    if (!response.ok) throw new Error("Could not load tasks");
    const tasks = await response.json();
    list.innerHTML = "";

    tasks.forEach((task) => {
      const item = document.createElement("li");

      const taskText = document.createElement("span");
      taskText.textContent = task.title;
      taskText.className = task.completed ? "task-text completed" : "task-text";

      const actions = document.createElement("div");
      actions.className = "actions";

      const doneButton = document.createElement("button");
      doneButton.textContent = task.completed ? "Undo" : "Complete";
      doneButton.addEventListener("click", () => updateTask(task.id));

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";
      deleteButton.className = "delete";
      deleteButton.addEventListener("click", () => deleteTask(task.id));

      actions.append(doneButton, deleteButton);
      item.append(taskText, actions);
      list.appendChild(item);
    });
  } catch (error) {
    message.textContent = "Cannot connect to the backend. Is it running?";
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault(); // Stop the browser from refreshing the page.
  const title = input.value.trim();
  if (!title) return;

  const response = await fetch("/api/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title })
  });

  if (response.ok) {
    input.value = "";
    message.textContent = "Task added.";
    loadTasks();
  } else {
    message.textContent = "Could not add task.";
  }
});

async function updateTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "PATCH" });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, { method: "DELETE" });
  loadTasks();
}

loadTasks();
