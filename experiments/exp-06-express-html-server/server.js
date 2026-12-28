const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

function serveHtml(res, fileName, statusCode = 200) {
  const filePath = path.join(__dirname, "views", fileName);
  fs.readFile(filePath, "utf-8", (err, html) => {
    if (err) {
      return res.status(500).type("text/plain").send("Error loading HTML file");
    }
    res.status(statusCode).type("text/html").send(html);
  });
}

app.get("/", (req, res) => serveHtml(res, "index.html"));
app.get("/about", (req, res) => serveHtml(res, "about.html"));
app.get("/contact", (req, res) => serveHtml(res, "contact.html"));

// Fallback 404 handler
app.use((req, res) => {
  res.status(404).type("text/html").send("<h1>404 - Page Not Found</h1><a href='/'>Go Home</a>");
});

app.listen(PORT, () => {
  console.log(`Express HTML server running at http://localhost:${PORT}`);
});
