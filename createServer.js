/** @format */

var http = require("http");

http
  .createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });

    res.end(`<h1>Hello, Node!!!</h1>`);
  })
  .listen(3000);

console.log("Server running http://127.0.0.1:3000/");
