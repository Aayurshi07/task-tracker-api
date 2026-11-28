import express from "express";

const app = express();
app.use(express.json());

const tasks = [
  { id: 1, title: "Learn TypeScript", done: false },
];

app.get("/", (req, res) => {
  res.send("Task tracker is running");
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});