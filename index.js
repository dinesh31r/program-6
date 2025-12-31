
const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Program 6 – Docker Automated Build Pipeline");
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});

