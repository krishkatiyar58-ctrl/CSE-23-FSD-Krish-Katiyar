const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory books store
let books = [
  { id: 1, title: "Clean Code", author: "Robert C. Martin", genre: "Programming", year: 2008, status: "Available" },
  { id: 2, title: "Eloquent JavaScript", author: "Marijn Haverbeke", genre: "Web Development", year: 2018, status: "Available" },
  { id: 3, title: "Designing Data-Intensive Applications", author: "Martin Kleppmann", genre: "Systems", year: 2017, status: "Issued" },
];
let nextId = 4;

// GET /books - Display all books
app.get("/books", (req, res) => {
  res.status(200).json(books);
});

// POST /books - Add a new book
app.post("/books", (req, res) => {
  const { title, author, genre, year, status } = req.body;

  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required." });
  }

  const newBook = {
    id: nextId++,
    title: String(title).trim(),
    author: String(author).trim(),
    genre: genre ? String(genre).trim() : "General",
    year: year ? Number(year) : new Date().getFullYear(),
    status: status === "Issued" ? "Issued" : "Available",
  };

  books.push(newBook);
  res.status(201).json(newBook);
});

// PUT /books/:id - Update book details
app.put("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Book with ID ${id} not found.` });
  }

  const { title, author, genre, year, status } = req.body;
  books[index] = {
    ...books[index],
    ...(title !== undefined && { title: String(title).trim() }),
    ...(author !== undefined && { author: String(author).trim() }),
    ...(genre !== undefined && { genre: String(genre).trim() }),
    ...(year !== undefined && { year: Number(year) }),
    ...(status !== undefined && { status: status === "Issued" ? "Issued" : "Available" }),
  };

  res.status(200).json(books[index]);
});

// DELETE /books/:id - Delete a book
app.delete("/books/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = books.findIndex((b) => b.id === id);

  if (index === -1) {
    return res.status(404).json({ message: `Book with ID ${id} not found.` });
  }

  const [deleted] = books.splice(index, 1);
  res.status(200).json({ message: "Book deleted successfully.", book: deleted });
});

app.listen(PORT, () => {
  console.log(`Library Management System running at http://localhost:${PORT}`);
});
