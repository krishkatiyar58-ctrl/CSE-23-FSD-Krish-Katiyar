const http = require("http");

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  // Set status code and response headers
  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "X-Custom-Header": "FSD-Workshop-I-25VA351",
    "Cache-Control": "no-cache",
  });

  // Send response body
  res.end("Hello World");
});

server.listen(PORT, () => {
  console.log(`HTTP server running at http://localhost:${PORT}`);
});
