const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json()); // Read JSON request bodies.

let tasks = [];
let nextId = 1;

// Health check endpoint.
app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is running" });
});

// Return all tasks.
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Create a task.
app.post("/api/tasks", (req, res) => {
  const title = req.body.title;

  if (!title || !title.trim()) {
    return res.status(400).json({ error: "Task title is required" });
  }

  const task = {
    id: nextId++,
    title: title.trim(),
    completed: false
  };

  tasks.push(task);
  res.status(201).json(task);
});

// Toggle a task's completed status.
app.patch("/api/tasks/:id", (req, res) => {
  const task = tasks.find((item) => item.id === Number(req.params.id));

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  task.completed = !task.completed;
  res.json(task);
});

// Delete a task.
app.delete("/api/tasks/:id", (req, res) => {
  const taskId = Number(req.params.id);
  const oldLength = tasks.length;
  tasks = tasks.filter((item) => item.id !== taskId);

  if (tasks.length === oldLength) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json({ message: "Task deleted" });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Backend listening on port ${PORT}`);
});
