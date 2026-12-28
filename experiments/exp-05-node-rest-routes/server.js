const http = require("http");

const PORT = process.env.PORT || 3000;

// In-memory store
let items = [
  { id: 1, name: "Notebook", category: "Stationery" },
  { id: 2, name: "Keyboard", category: "Electronics" },
];
let nextId = 3;

function sendJSON(res, statusCode, payload) {
  res.writeHead(statusCode, { "Content-Type": "application/json" });
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("Invalid JSON payload"));
      }
    });
    req.on("error", reject);
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const method = req.method;

  // Match /items/:id
  const idMatch = pathname.match(/^\/items\/(\d+)$/);

  try {
    // GET /items - Retrieve all items
    if (method === "GET" && pathname === "/items") {
      return sendJSON(res, 200, items);
    }

    // GET /items/:id - Retrieve a single item
    if (method === "GET" && idMatch) {
      const id = Number(idMatch[1]);
      const item = items.find((i) => i.id === id);
      if (!item) return sendJSON(res, 404, { message: "Item not found" });
      return sendJSON(res, 200, item);
    }

    // POST /items - Create a new item
    if (method === "POST" && pathname === "/items") {
      const body = await parseBody(req);
      if (!body.name || !body.category) {
        return sendJSON(res, 400, { message: "Both 'name' and 'category' are required" });
      }
      const newItem = { id: nextId++, name: body.name, category: body.category };
      items.push(newItem);
      return sendJSON(res, 201, { message: "Item created", data: newItem });
    }

    // PUT /items/:id - Update an existing item
    if (method === "PUT" && idMatch) {
      const id = Number(idMatch[1]);
      const index = items.findIndex((i) => i.id === id);
      if (index === -1) return sendJSON(res, 404, { message: "Item not found" });

      const body = await parseBody(req);
      items[index] = {
        ...items[index],
        ...(body.name !== undefined && { name: body.name }),
        ...(body.category !== undefined && { category: body.category }),
      };
      return sendJSON(res, 200, { message: "Item updated", data: items[index] });
    }

    // DELETE /items/:id - Delete an item
    if (method === "DELETE" && idMatch) {
      const id = Number(idMatch[1]);
      const index = items.findIndex((i) => i.id === id);
      if (index === -1) return sendJSON(res, 404, { message: "Item not found" });

      const [deleted] = items.splice(index, 1);
      return sendJSON(res, 200, { message: "Item deleted", data: deleted });
    }

    // Fallback 404
    sendJSON(res, 404, { message: `Route ${method} ${pathname} not found` });
  } catch (error) {
    sendJSON(res, 400, { message: error.message });
  }
});

server.listen(PORT, () => {
  console.log(`Node.js CRUD route server running at http://localhost:${PORT}`);
});
