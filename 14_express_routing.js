// npm install express
// node 14_express_routing.js

const express = require("express");
const app = express();
app.use(express.json());

// Custom middleware
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

// Routes
app.get("/",           (req, res) => res.send("Home Page"));
app.get("/about",      (req, res) => res.json({ msg: "About" }));
app.get("/user/:id",   (req, res) => res.json({ id: req.params.id }));
app.get("/search",     (req, res) => res.json({ query: req.query }));

app.post("/data", (req, res) => {
  res.json({ received: req.body });
});

// 404
app.use((req, res) => res.status(404).json({ error: "Not found" }));

app.listen(3002, () => console.log("Express at http://localhost:3002"));
