const http = require("http");
const fs = require("fs");
const path = require("path");
const os = require("os");

const PORT = process.env.PORT || 3000;
const aboutPath = path.join(__dirname, "public", "about.html");

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const method = req.method;

  // Set common custom headers
  res.setHeader("X-Powered-By", "Node.js HTTP Module");
  res.setHeader("X-Custom-Header", "FSD-Workshop-Assignment-3");

  // GET / - Return plain text greeting with 200 status code
  if (method === "GET" && pathname === "/") {
    res.writeHead(200, {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    });
    return res.end("Hello! Welcome to the Static File & Custom Header Node.js HTTP Server.");
  }

  // GET /about - Return simple HTML page with custom headers
  if (method === "GET" && pathname === "/about") {
    return fs.readFile(aboutPath, "utf-8", (err, html) => {
      if (err) {
        res.writeHead(500, {
          "Content-Type": "text/plain; charset=utf-8",
          "Cache-Control": "no-store",
        });
        return res.end("Internal Server Error: Unable to load about.html");
      }

      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "public, max-age=300",
        "X-Page-Type": "Static-HTML",
      });
      res.end(html);
    });
  }

  // GET /info - Return server & request metadata in JSON
  if (method === "GET" && pathname === "/info") {
    const metadata = {
      server: {
        name: "Node.js Custom Header Server",
        nodeVersion: process.version,
        platform: os.platform(),
        uptimeSeconds: Math.round(process.uptime()),
        port: Number(PORT),
      },
      request: {
        method,
        url: req.url,
        pathname,
        userAgent: req.headers["user-agent"] || "unknown",
        timestamp: new Date().toISOString(),
      },
    };

    res.writeHead(200, {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Response-Format": "JSON",
    });
    return res.end(JSON.stringify(metadata, null, 2));
  }

  // ANY /* - Return 404 Not Found with error message
  res.writeHead(404, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(
    JSON.stringify(
      {
        statusCode: 404,
        error: "Not Found",
        message: `Cannot ${method} ${pathname}`,
      },
      null,
      2
    )
  );
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT} (Port: ${PORT})`);
});
