// Run: node 13_nodejs_server.js
// Open: http://localhost:3001

const http = require("http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/" && req.method === "GET") {
    res.end(JSON.stringify({ message: "Hello from Node.js!" }));

  } else if (req.url === "/students" && req.method === "GET") {
    let students = [{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }];
    res.end(JSON.stringify(students));

  } else if (req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      let data = JSON.parse(body);
      res.writeHead(201);
      res.end(JSON.stringify({ message: "Created", data }));
    });

  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Not Found" }));
  }
});

server.listen(3001, () => console.log("Server at http://localhost:3001"));
