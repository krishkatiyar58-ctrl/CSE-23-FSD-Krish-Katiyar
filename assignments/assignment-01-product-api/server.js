const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// In-memory product catalog
let products = [
  { id: 1, name: "Wireless Mouse", category: "Electronics", price: 799, quantity: 25 },
  { id: 2, name: "Mechanical Keyboard", category: "Electronics", price: 2499, quantity: 15 },
  { id: 3, name: "Data Structures Book", category: "Books", price: 550, quantity: 40 },
  { id: 4, name: "Ergonomic Chair", category: "Furniture", price: 8999, quantity: 8 },
];
let nextId = 5;

// GET /products - Display all products
app.get("/products", (req, res) => {
  res.status(200).json({ count: products.length, products });
});

// GET /products/category/:category - Filter products by category
// Defined before /products/:id so Express does not treat "category" as an :id
app.get("/products/category/:category", (req, res) => {
  const category = req.params.category.trim().toLowerCase();
  const filtered = products.filter((p) => p.category.toLowerCase() === category);

  if (filtered.length === 0) {
    return res.status(404).json({
      message: `No products found in category '${req.params.category}'`,
    });
  }

  res.status(200).json({ count: filtered.length, products: filtered });
});

// GET /products/:id - Display a particular product
app.get("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const product = products.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({
      message: `Product with ID ${req.params.id} not found`,
    });
  }

  res.status(200).json(product);
});

// POST /products - Add a new product
app.post("/products", (req, res) => {
  const { name, category, price, quantity } = req.body;

  if (!name || !category || price === undefined || quantity === undefined) {
    return res.status(400).json({
      message: "Fields 'name', 'category', 'price', and 'quantity' are all required",
    });
  }

  if (typeof price !== "number" || price < 0 || typeof quantity !== "number" || quantity < 0) {
    return res.status(400).json({
      message: "'price' and 'quantity' must be non-negative numbers",
    });
  }

  const newProduct = {
    id: nextId++,
    name: String(name).trim(),
    category: String(category).trim(),
    price,
    quantity,
  };

  products.push(newProduct);
  res.status(201).json({ message: "Product added successfully", product: newProduct });
});

// PUT /products/:id - Update an existing product
app.put("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: `Cannot update: Product with ID ${req.params.id} not found`,
    });
  }

  const { name, category, price, quantity } = req.body;

  if (price !== undefined && (typeof price !== "number" || price < 0)) {
    return res.status(400).json({ message: "'price' must be a non-negative number" });
  }
  if (quantity !== undefined && (typeof quantity !== "number" || quantity < 0)) {
    return res.status(400).json({ message: "'quantity' must be a non-negative number" });
  }

  products[index] = {
    ...products[index],
    ...(name !== undefined && { name: String(name).trim() }),
    ...(category !== undefined && { category: String(category).trim() }),
    ...(price !== undefined && { price }),
    ...(quantity !== undefined && { quantity }),
  };

  res.status(200).json({ message: "Product updated successfully", product: products[index] });
});

// DELETE /products/:id - Delete a product
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: `Cannot delete: Product with ID ${req.params.id} not found`,
    });
  }

  const [deleted] = products.splice(index, 1);
  res.status(200).json({ message: "Product deleted successfully", product: deleted });
});

// Fallback 404
app.use((req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} not found` });
});

app.listen(PORT, () => {
  console.log(`Product Management REST API running at http://localhost:${PORT}`);
});
