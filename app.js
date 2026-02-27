const express = require("express");
const app = express();

// ให้แอปอ่านข้อมูลแบบ JSON ได้
app.use(express.json());

// จำลอง Database ด้วย Array
let todos = [
  { id: 1, task: "เขียน Dockerfile" },
  { id: 2, task: "รันบน Minik444u44be" },
];

// API ดึงข้อมูล To-Do ทั้งหมด
app.get("/todos", (req, res) => {
  res.json(todos);
});

// API เพิ่ม To-Do ใหม่
app.post("/todos", (req, res) => {
  const newTodo = {
    id: Date.now(),
    task: req.body.task,
  };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

const PORT = 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`To-Do app listening on port ${PORT}`);
});
