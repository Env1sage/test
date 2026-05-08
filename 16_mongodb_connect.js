// npm install mongoose
// node 16_mongodb_connect.js  (MongoDB must be running)

const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/examdb")
  .then(() => { console.log("Connected!"); run(); })
  .catch(err => console.log("Error:", err.message));

// Schema & Model
const studentSchema = new mongoose.Schema({
  name:   { type: String, required: true },
  age:    Number,
  course: String,
  marks:  { type: Number, default: 0 }
});

const Student = mongoose.model("Student", studentSchema);

async function run() {
  await Student.deleteMany({});                          // clear

  await Student.create({ name: "Alice", age: 20, course: "BCS", marks: 90 });
  await Student.create({ name: "Bob",   age: 21, course: "BIT", marks: 75 });

  let all = await Student.find();
  console.log("All:", all.map(s => s.name));

  let one = await Student.findOne({ name: "Alice" });
  console.log("Found:", one.name);

  await Student.updateOne({ name: "Bob" }, { marks: 80 });
  console.log("Updated Bob's marks");

  await Student.deleteOne({ name: "Alice" });
  console.log("Deleted Alice");

  let remaining = await Student.find();
  console.log("Remaining:", remaining.map(s => s.name));

  mongoose.connection.close();
}
