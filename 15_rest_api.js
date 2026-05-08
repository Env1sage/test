// npm install express
// node 15_rest_api.js

const express = require("express");
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "Alice", marks: 90 },
  { id: 2, name: "Bob",   marks: 75 }
];
let nextId = 3;

app.get("/students",     (req, res) => res.json(students));

app.get("/students/:id", (req, res) => {
  let s = students.find(s => s.id == req.params.id);
  s ? res.json(s) : res.status(404).json({ error: "Not found" });
});

app.post("/students", (req, res) => {
  let s = { id: nextId++, ...req.body };
  students.push(s);
  res.status(201).json(s);
});

app.put("/students/:id", (req, res) => {
  let i = students.findIndex(s => s.id == req.params.id);
  if (i === -1) return res.status(404).json({ error: "Not found" });
  students[i] = { id: students[i].id, ...req.body };
  res.json(students[i]);
});

app.delete("/students/:id", (req, res) => {
  let i = students.findIndex(s => s.id == req.params.id);
  if (i === -1) return res.status(404).json({ error: "Not found" });
  students.splice(i, 1);
  res.json({ message: "Deleted" });
});

app.listen(4000, () => console.log("REST API at http://localhost:4000"));
