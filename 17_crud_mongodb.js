// npm install express mongoose
// node 17_crud_mongodb.js

const express  = require("express");
const mongoose = require("mongoose");
const app      = express();
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentsdb")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

const Student = mongoose.model("Student", new mongoose.Schema({
  name:   String,
  course: String,
  marks:  { type: Number, default: 0 }
}));

// CREATE
app.post("/students", async (req, res) => {
  let s = await Student.create(req.body);
  res.status(201).json(s);
});

// READ ALL
app.get("/students", async (req, res) => {
  let all = await Student.find();
  res.json(all);
});

// READ ONE
app.get("/students/:id", async (req, res) => {
  let s = await Student.findById(req.params.id);
  s ? res.json(s) : res.status(404).json({ error: "Not found" });
});

// UPDATE
app.put("/students/:id", async (req, res) => {
  let s = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
  s ? res.json(s) : res.status(404).json({ error: "Not found" });
});

// DELETE
app.delete("/students/:id", async (req, res) => {
  await Student.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("CRUD API at http://localhost:5000"));
